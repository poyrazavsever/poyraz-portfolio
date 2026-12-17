"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  FOLLOW_TIME_CONSTANT_MS,
  gridPosition,
  mapPointerToPose,
  NEUTRAL_POSE,
  type HeadPose,
} from "@/lib/cursor-portrait";
import { GAZE_DAY } from "@/lib/gaze-meta/day";
import { GAZE_NIGHT } from "@/lib/gaze-meta/night";

type Variant = "day" | "night";

/**
 * Day: awake, eyes following the cursor. Night (dark theme): asleep in a
 * nightcap, eyes closed, head still drifting toward the cursor.
 */
const VARIANTS = {
  day: {
    base: "/media/cursor-portrait/gaze/base.webp",
    patches: "/media/cursor-portrait/gaze/patches.webp",
    poster: "/media/cursor-portrait/gaze/poster.webp",
    meta: GAZE_DAY,
  },
  night: {
    base: "/media/cursor-portrait/gaze-night/base.webp",
    patches: "/media/cursor-portrait/gaze-night/patches.webp",
    poster: "/media/cursor-portrait/gaze-night/poster.webp",
    meta: GAZE_NIGHT,
  },
} as const;

/** Where the face sits inside the square portrait (fractions of its box). */
const FACE_ANCHOR_X = 0.5;
const FACE_ANCHOR_Y = 0.33;
const SETTLE_EPSILON = 0.01;

type DisplayMode = "pending" | "interactive" | "poster" | "hidden";

/** Below this width the portrait is not shown at all (matches Tailwind `md`). */
const MIN_VISIBLE_WIDTH_QUERY = "(min-width: 768px)";

function subscribeToMediaQuery(query: MediaQueryList, listener: () => void) {
  if (typeof query.addEventListener === "function") {
    query.addEventListener("change", listener);
    return () => query.removeEventListener("change", listener);
  }

  query.addListener(listener);
  return () => query.removeListener(listener);
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new window.Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

type PoyrazGazePortraitProps = {
  /** Sizing / placement classes for the square portrait box. */
  className?: string;
  /** Rendered pixel size hint for the static images. */
  sizes?: string;
};

/**
 * A portrait of Poyraz that turns its head and eyes toward the mouse cursor.
 * Touch devices and reduced-motion users get a static poster; dark theme shows
 * the sleeping variant; narrow (mobile) screens show nothing.
 */
export function PoyrazGazePortrait({
  className = "",
  sizes = "128px",
}: PoyrazGazePortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [displayMode, setDisplayMode] = useState<DisplayMode>("pending");
  const [variant, setVariant] = useState<Variant>("day");
  const [assets, setAssets] = useState<
    Partial<Record<Variant, { base: HTMLImageElement; patches: HTMLImageElement }>>
  >({});
  const [failedVariants, setFailedVariants] = useState<Partial<Record<Variant, true>>>({});

  useEffect(() => {
    const finePointerQuery = window.matchMedia("(pointer: fine)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const visibleWidthQuery = window.matchMedia(MIN_VISIBLE_WIDTH_QUERY);

    const updateDisplayMode = () => {
      if (!visibleWidthQuery.matches) {
        setDisplayMode("hidden");
        return;
      }

      setVariant(document.documentElement.dataset.poyrazTheme === "dark" ? "night" : "day");
      const canFollow = finePointerQuery.matches && !reducedMotionQuery.matches;
      setDisplayMode(canFollow ? "interactive" : "poster");
    };

    updateDisplayMode();
    const unsubscribeFinePointer = subscribeToMediaQuery(
      finePointerQuery,
      updateDisplayMode,
    );
    const unsubscribeReducedMotion = subscribeToMediaQuery(
      reducedMotionQuery,
      updateDisplayMode,
    );
    const unsubscribeVisibleWidth = subscribeToMediaQuery(
      visibleWidthQuery,
      updateDisplayMode,
    );
    const themeObserver = new MutationObserver(updateDisplayMode);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-poyraz-theme"],
    });

    return () => {
      unsubscribeFinePointer();
      unsubscribeReducedMotion();
      unsubscribeVisibleWidth();
      themeObserver.disconnect();
    };
  }, []);

  // Load (and decode) the base frame and the head-pose sprite sheet once.
  useEffect(() => {
    if (displayMode !== "interactive" || assets[variant] || failedVariants[variant]) return;

    let cancelled = false;
    const { base: baseSrc, patches: patchesSrc } = VARIANTS[variant];
    const load = () => {
      Promise.all([loadImage(baseSrc), loadImage(patchesSrc)])
        .then(async ([base, patches]) => {
          await Promise.all([base.decode?.(), patches.decode?.()]).catch(() => {});
          if (!cancelled) setAssets((loaded) => ({ ...loaded, [variant]: { base, patches } }));
        })
        .catch(() => {
          if (!cancelled) setFailedVariants((failed) => ({ ...failed, [variant]: true }));
        });
    };

    // The sprite is large; fetch it once the page has finished its own work.
    // The static poster (same face, same pose) is shown until then.
    const idleId =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(load, { timeout: 2000 })
        : window.setTimeout(load, 300);

    return () => {
      cancelled = true;
      if (typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      } else {
        window.clearTimeout(idleId);
      }
    };
  }, [displayMode, variant, assets, failedVariants]);

  useEffect(() => {
    const loaded = assets[variant];
    if (displayMode !== "interactive" || !loaded) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!container || !canvas || !context) return;

    const { base, patches } = loaded;
    const { frameSize, patch, yaws, pitches } = VARIANTS[variant].meta;
    const { x: patchX, y: patchY, width: patchW, height: patchH } = patch;

    const target: HeadPose = { ...NEUTRAL_POSE };
    const current: HeadPose = { ...NEUTRAL_POSE };
    let rafId: number | null = null;
    let lastTimestamp: number | null = null;
    let faceX = 0;
    let faceY = 0;
    let lastPointer: { x: number; y: number } | null = null;

    const measureFace = () => {
      const rect = container.getBoundingClientRect();
      faceX = rect.left + rect.width * FACE_ANCHOR_X;
      faceY = rect.top + rect.height * FACE_ANCHOR_Y;
    };

    let drawnColumn = -1;
    let drawnRow = -1;

    /**
     * Draws the frame nearest to the current pose. The grid is dense (3°), so
     * picking the nearest frame keeps the face crisp instead of cross-fading
     * two poses into a soft double image.
     */
    // Full-resolution frame, assembled 1:1 (no scaling, so neighbouring sprite
    // cells never bleed in), then scaled onto the visible canvas in one draw.
    const frame = document.createElement("canvas");
    frame.width = frameSize;
    frame.height = frameSize;
    const frameContext = frame.getContext("2d");
    if (!frameContext) return;
    frameContext.drawImage(base, 0, 0);

    const present = () => {
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(frame, 0, 0, canvas.width, canvas.height);
    };

    const render = () => {
      const column = Math.round(gridPosition(current.yaw, yaws));
      const row = Math.round(gridPosition(current.pitch, pitches));
      if (column === drawnColumn && row === drawnRow) return;
      drawnColumn = column;
      drawnRow = row;

      // The patch is the full frame inside its box (alpha included), so it
      // replaces whatever was drawn there before.
      frameContext.clearRect(patchX, patchY, patchW, patchH);
      frameContext.drawImage(
        patches,
        column * patchW,
        row * patchH,
        patchW,
        patchH,
        patchX,
        patchY,
        patchW,
        patchH,
      );
      present();
    };

    /** Matches the canvas backing store to its on-screen size × device pixel ratio. */
    const fitCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const pixels = Math.max(1, Math.round(rect.width * (window.devicePixelRatio || 1)));
      if (canvas.width !== pixels) {
        canvas.width = pixels;
        canvas.height = pixels;
      }
      drawnColumn = -1;
      drawnRow = -1;
      render();
    };

    const tick = (timestamp: number) => {
      rafId = null;
      if (document.hidden) return;

      const elapsed = lastTimestamp === null ? 16 : Math.min(timestamp - lastTimestamp, 64);
      lastTimestamp = timestamp;
      const easing = 1 - Math.exp(-elapsed / FOLLOW_TIME_CONSTANT_MS);

      const deltaYaw = target.yaw - current.yaw;
      const deltaPitch = target.pitch - current.pitch;
      const settled =
        Math.abs(deltaYaw) < SETTLE_EPSILON && Math.abs(deltaPitch) < SETTLE_EPSILON;

      current.yaw = settled ? target.yaw : current.yaw + deltaYaw * easing;
      current.pitch = settled ? target.pitch : current.pitch + deltaPitch * easing;
      render();

      if (settled) {
        lastTimestamp = null;
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (rafId !== null || document.hidden) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const aimAt = (x: number, y: number) => {
      const pose = mapPointerToPose(
        x,
        y,
        faceX,
        faceY,
        window.innerWidth,
        window.innerHeight,
      );
      target.yaw = pose.yaw;
      target.pitch = pose.pitch;
      startLoop();
    };

    const returnToNeutral = () => {
      lastPointer = null;
      target.yaw = NEUTRAL_POSE.yaw;
      target.pitch = NEUTRAL_POSE.pitch;
      startLoop();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      lastPointer = { x: event.clientX, y: event.clientY };
      aimAt(event.clientX, event.clientY);
    };

    const handleResize = () => {
      measureFace();
      fitCanvas();
      if (lastPointer) aimAt(lastPointer.x, lastPointer.y);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (rafId !== null) window.cancelAnimationFrame(rafId);
        rafId = null;
        lastTimestamp = null;
        return;
      }
      startLoop();
    };

    measureFace();
    fitCanvas();

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", returnToNeutral);
    window.addEventListener("blur", returnToNeutral);
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("scroll", measureFace, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", returnToNeutral);
      window.removeEventListener("blur", returnToNeutral);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", measureFace);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [displayMode, variant, assets]);

  const showNight = variant === "night";
  const showCanvas =
    displayMode === "interactive" && Boolean(assets[variant]) && !failedVariants[variant];
  const { poster, meta } = VARIANTS[variant];

  if (displayMode === "hidden") return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-cursor-portrait
      data-portrait-mode={showNight ? "night" : "day"}
      className={`pointer-events-none relative aspect-square shrink-0 select-none overflow-hidden ${className}`}
    >
      {showCanvas ? (
        <canvas
          // A fresh element per variant: its context is redrawn from scratch.
          key={variant}
          ref={canvasRef}
          data-gaze-canvas
          width={meta.frameSize}
          height={meta.frameSize}
          className="h-full w-full"
        />
      ) : (
        <Image
          src={poster}
          alt=""
          fill
          sizes={sizes}
          draggable={false}
          className="object-contain"
        />
      )}
      {showNight ? (
        <>
          <span
            data-sleepy-z="1"
            className="animate-sleepy-z absolute top-[16%] left-[24%] z-10 font-secondary text-[clamp(11px,1vw,15px)] font-bold text-red-100 drop-shadow-[0_0_5px_rgba(248,113,113,0.75)]"
          >
            Z
          </span>
          <span
            data-sleepy-z="2"
            className="animate-sleepy-z absolute top-[8%] left-[15%] z-10 font-secondary text-[clamp(13px,1.15vw,18px)] font-bold text-red-100 drop-shadow-[0_0_6px_rgba(248,113,113,0.8)]"
          >
            Z
          </span>
          <span
            data-sleepy-z="3"
            className="animate-sleepy-z absolute top-[0%] left-[6%] z-10 font-secondary text-[clamp(15px,1.3vw,21px)] font-bold text-red-100 drop-shadow-[0_0_7px_rgba(248,113,113,0.85)]"
          >
            Z
          </span>
        </>
      ) : null}
    </div>
  );
}
