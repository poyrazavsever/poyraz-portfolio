"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  COLUMN_YAW,
  DEFAULT_COLUMN,
  DEFAULT_ROW,
  GRID_COLUMNS,
  GRID_ROWS,
  mapPointerToGaze,
  pickIndex,
  ROW_PITCH,
  SMOOTHING,
} from "@/lib/cursor-portrait";

const SPRITE_SRC = "/media/cursor-portrait/poyraz-gaze-sprite.webp";
const POSTER_SRC = "/media/cursor-portrait/poyraz-bottom-right-poster.webp";
const NIGHT_SRC = "/media/cursor-portrait/gece.webp";

/** Where the face sits inside the square portrait (fractions of its box). */
const FACE_ANCHOR_X = 0.5;
const FACE_ANCHOR_Y = 0.35;
const SETTLE_EPSILON = 0.002;

type DisplayMode =
  | "pending"
  | "interactive"
  | "poster-reduced"
  | "night-static"
  | "hidden-mobile";

function subscribeToMediaQuery(query: MediaQueryList, listener: () => void) {
  if (typeof query.addEventListener === "function") {
    query.addEventListener("change", listener);
    return () => query.removeEventListener("change", listener);
  }

  query.addListener(listener);
  return () => query.removeListener(listener);
}

function framePosition(column: number, row: number) {
  const x = (column / (GRID_COLUMNS - 1)) * 100;
  const y = (row / (GRID_ROWS - 1)) * 100;
  return `${x}% ${y}%`;
}

export function PoyrazBottomRightFollower() {
  const containerRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<HTMLDivElement>(null);
  const [displayMode, setDisplayMode] = useState<DisplayMode>("pending");
  const [spriteReady, setSpriteReady] = useState(false);
  const [spriteFailed, setSpriteFailed] = useState(false);

  useEffect(() => {
    const finePointerQuery = window.matchMedia("(pointer: fine)");
    const desktopQuery = window.matchMedia("(min-width: 840px)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateDisplayMode = () => {
      if (!desktopQuery.matches || !finePointerQuery.matches) {
        setDisplayMode("hidden-mobile");
        return;
      }

      if (document.documentElement.dataset.poyrazTheme === "dark") {
        setDisplayMode("night-static");
        return;
      }

      setDisplayMode(reducedMotionQuery.matches ? "poster-reduced" : "interactive");
    };

    updateDisplayMode();
    const unsubscribeFinePointer = subscribeToMediaQuery(
      finePointerQuery,
      updateDisplayMode,
    );
    const unsubscribeDesktop = subscribeToMediaQuery(desktopQuery, updateDisplayMode);
    const unsubscribeReducedMotion = subscribeToMediaQuery(
      reducedMotionQuery,
      updateDisplayMode,
    );
    const themeObserver = new MutationObserver(updateDisplayMode);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-poyraz-theme"],
    });

    return () => {
      unsubscribeFinePointer();
      unsubscribeDesktop();
      unsubscribeReducedMotion();
      themeObserver.disconnect();
    };
  }, []);

  // Preload the sprite sheet so the first frame swap never flashes.
  useEffect(() => {
    if (displayMode !== "interactive" || spriteReady || spriteFailed) return;

    const image = new window.Image();
    image.decoding = "async";
    image.onload = () => setSpriteReady(true);
    image.onerror = () => setSpriteFailed(true);
    image.src = SPRITE_SRC;

    return () => {
      image.onload = null;
      image.onerror = null;
    };
  }, [displayMode, spriteReady, spriteFailed]);

  useEffect(() => {
    if (displayMode !== "interactive" || !spriteReady) return;

    const container = containerRef.current;
    const sprite = spriteRef.current;
    if (!container || !sprite) return;

    const target: { yaw: number; pitch: number } = {
      yaw: COLUMN_YAW[DEFAULT_COLUMN],
      pitch: ROW_PITCH[DEFAULT_ROW],
    };
    const current = { ...target };
    let column = DEFAULT_COLUMN;
    let row = DEFAULT_ROW;
    let rafId: number | null = null;
    let faceX = 0;
    let faceY = 0;
    let lastPointer: { x: number; y: number } | null = null;

    const measureFace = () => {
      const rect = container.getBoundingClientRect();
      faceX = rect.left + rect.width * FACE_ANCHOR_X;
      faceY = rect.top + rect.height * FACE_ANCHOR_Y;
    };

    const applyFrame = () => {
      const nextColumn = pickIndex(current.yaw, COLUMN_YAW, column);
      const nextRow = pickIndex(current.pitch, ROW_PITCH, row);
      if (nextColumn === column && nextRow === row) return;

      column = nextColumn;
      row = nextRow;
      sprite.style.backgroundPosition = framePosition(column, row);
    };

    const tick = () => {
      rafId = null;
      if (document.hidden) return;

      const dYaw = target.yaw - current.yaw;
      const dPitch = target.pitch - current.pitch;
      const settled =
        Math.abs(dYaw) < SETTLE_EPSILON && Math.abs(dPitch) < SETTLE_EPSILON;

      current.yaw = settled ? target.yaw : current.yaw + dYaw * SMOOTHING;
      current.pitch = settled ? target.pitch : current.pitch + dPitch * SMOOTHING;
      applyFrame();

      if (!settled) rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId !== null || document.hidden) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const aimAt = (x: number, y: number) => {
      const gaze = mapPointerToGaze(
        x,
        y,
        faceX,
        faceY,
        window.innerWidth,
        window.innerHeight,
      );
      target.yaw = gaze.yaw;
      target.pitch = gaze.pitch;
      startLoop();
    };

    const returnToDefault = () => {
      lastPointer = null;
      target.yaw = COLUMN_YAW[DEFAULT_COLUMN];
      target.pitch = ROW_PITCH[DEFAULT_ROW];
      startLoop();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      lastPointer = { x: event.clientX, y: event.clientY };
      aimAt(event.clientX, event.clientY);
    };

    const handleResize = () => {
      measureFace();
      if (lastPointer) aimAt(lastPointer.x, lastPointer.y);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (rafId !== null) window.cancelAnimationFrame(rafId);
        rafId = null;
        return;
      }
      startLoop();
    };

    measureFace();
    sprite.style.backgroundPosition = framePosition(column, row);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", returnToDefault);
    window.addEventListener("blur", returnToDefault);
    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", returnToDefault);
      window.removeEventListener("blur", returnToDefault);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [displayMode, spriteReady]);

  const showNight = displayMode === "night-static";
  const showSprite = displayMode === "interactive" && spriteReady && !spriteFailed;

  if (displayMode === "pending" || displayMode === "hidden-mobile") {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-cursor-portrait
      data-portrait-mode={showNight ? "night" : "day"}
      className={`pointer-events-none fixed right-6 bottom-0 z-40 aspect-square w-[clamp(110px,11vw,170px)] select-none ${showNight ? "bg-transparent" : "bg-white"}`}
    >
      {showNight ? (
        <>
          <Image
            src={NIGHT_SRC}
            alt=""
            fill
            sizes="(max-width: 1545px) 11vw, 170px"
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
      ) : showSprite ? (
        <div
          ref={spriteRef}
          data-gaze-sprite
          className="h-full w-full bg-white bg-no-repeat"
          style={{
            backgroundImage: `url(${SPRITE_SRC})`,
            backgroundSize: `${GRID_COLUMNS * 100}% ${GRID_ROWS * 100}%`,
            backgroundPosition: framePosition(DEFAULT_COLUMN, DEFAULT_ROW),
          }}
        />
      ) : (
        <Image
          src={POSTER_SRC}
          alt=""
          fill
          sizes="(max-width: 1545px) 11vw, 170px"
          draggable={false}
          className="object-contain"
        />
      )}
    </div>
  );
}
