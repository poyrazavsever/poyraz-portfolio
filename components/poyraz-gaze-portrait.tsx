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
import {
  GAZE_FRAME_SIZE,
  GAZE_PATCH,
  GAZE_PITCHES,
  GAZE_YAWS,
} from "@/lib/cursor-portrait-meta";

const BASE_SRC = "/media/cursor-portrait/gaze/base.webp";
const PATCHES_SRC = "/media/cursor-portrait/gaze/patches.webp";
const POSTER_SRC = "/media/cursor-portrait/gaze/poster.webp";
const NIGHT_SRC = "/media/cursor-portrait/gaze/night.webp";

/** Where the face sits inside the square portrait (fractions of its box). */
const FACE_ANCHOR_X = 0.5;
const FACE_ANCHOR_Y = 0.33;
const SETTLE_EPSILON = 0.01;

type DisplayMode = "pending" | "interactive" | "poster" | "night-static" | "hidden";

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
  const [assets, setAssets] = useState<{
    base: HTMLImageElement;
    patches: HTMLImageElement;
  } | null>(null);
  const [assetsFailed, setAssetsFailed] = useState(false);

  useEffect(() => {
    const finePointerQuery = window.matchMedia("(pointer: fine)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const visibleWidthQuery = window.matchMedia(MIN_VISIBLE_WIDTH_QUERY);

    const updateDisplayMode = () => {
      if (!visibleWidthQuery.matches) {
        setDisplayMode("hidden");
        return;
      }

      if (document.documentElement.dataset.poyrazTheme === "dark") {
        setDisplayMode("night-static");
        return;
      }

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
    if (displayMode !== "interactive" || assets || assetsFailed) return;

    let cancelled = false;
    const load = () => {
      Promise.all([loadImage(BASE_SRC), loadImage(PATCHES_SRC)])
        .then(async ([base, patches]) => {
          await Promise.all([base.decode?.(), patches.decode?.()]).catch(() => {});
          if (!cancelled) setAssets({ base, patches });
        })
        .catch(() => {
          if (!cancelled) setAssetsFailed(true);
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
  }, [displayMode, assets, assetsFailed]);

  useEffect(() => {
    if (displayMode !== "interactive" || !assets) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!container || !canvas || !context) return;

    const { base, patches } = assets;
    const { x: patchX, y: patchY, width: patchW, height: patchH } = GAZE_PATCH;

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
    frame.width = GAZE_FRAME_SIZE;
    frame.height = GAZE_FRAME_SIZE;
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
      const column = Math.round(gridPosition(current.yaw, GAZE_YAWS));
      const row = Math.round(gridPosition(current.pitch, GAZE_PITCHES));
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
  }, [displayMode, assets]);

  const showNight = displayMode === "night-static";
  const showCanvas = displayMode === "interactive" && assets !== null && !assetsFailed;

  if (displayMode === "hidden") return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-cursor-portrait
      data-portrait-mode={showNight ? "night" : "day"}
      className={`pointer-events-none relative aspect-square shrink-0 select-none overflow-hidden ${className}`}
    >
      {showNight ? (
        <>
          <Image
            src={NIGHT_SRC}
            alt=""
            fill
            sizes={sizes}
            draggable={false}
            className="object-contain"
          />
          <span
            data-sleepy-z="1"
            className="animate-sleepy-z absolute top-[22%] left-[31%] z-10 font-secondary text-[clamp(11px,1vw,15px)] font-bold text-red-100 drop-shadow-[0_0_5px_rgba(248,113,113,0.75)]"
          >
            Z
          </span>
          <span
            data-sleepy-z="2"
            className="animate-sleepy-z absolute top-[13%] left-[22%] z-10 font-secondary text-[clamp(13px,1.15vw,18px)] font-bold text-red-100 drop-shadow-[0_0_6px_rgba(248,113,113,0.8)]"
          >
            Z
          </span>
          <span
            data-sleepy-z="3"
            className="animate-sleepy-z absolute top-[3%] left-[12%] z-10 font-secondary text-[clamp(15px,1.3vw,21px)] font-bold text-red-100 drop-shadow-[0_0_7px_rgba(248,113,113,0.85)]"
          >
            Z
          </span>
        </>
      ) : showCanvas ? (
        <canvas
          ref={canvasRef}
          data-gaze-canvas
          width={GAZE_FRAME_SIZE}
          height={GAZE_FRAME_SIZE}
          className="h-full w-full"
        />
      ) : (
        <Image
          src={POSTER_SRC}
          alt=""
          fill
          sizes={sizes}
          draggable={false}
          className="object-contain"
        />
      )}
    </div>
  );
}
