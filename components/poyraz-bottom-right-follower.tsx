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
const POSTER_SRC = "/media/cursor-portrait/poyraz-bottom-right-poster.webp";
const NIGHT_SRC = "/media/cursor-portrait/gece.webp";

/** Where the face sits inside the square portrait (fractions of its box). */
const FACE_ANCHOR_X = 0.5;
const FACE_ANCHOR_Y = 0.36;
const SETTLE_EPSILON = 0.01;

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

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new window.Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

function createLayer() {
  const canvas = document.createElement("canvas");
  canvas.width = GAZE_PATCH.width;
  canvas.height = GAZE_PATCH.height;
  return canvas.getContext("2d");
}

export function PoyrazBottomRightFollower() {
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

  // Load (and decode) the base frame and the head-pose sprite sheet once.
  useEffect(() => {
    if (displayMode !== "interactive" || assets || assetsFailed) return;

    let cancelled = false;
    Promise.all([loadImage(BASE_SRC), loadImage(PATCHES_SRC)])
      .then(async ([base, patches]) => {
        await Promise.all([base.decode?.(), patches.decode?.()]).catch(() => {});
        if (!cancelled) setAssets({ base, patches });
      })
      .catch(() => {
        if (!cancelled) setAssetsFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [displayMode, assets, assetsFailed]);

  useEffect(() => {
    if (displayMode !== "interactive" || !assets) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const rowLayerA = createLayer();
    const rowLayerB = createLayer();
    if (!container || !canvas || !context || !rowLayerA || !rowLayerB) return;

    const { base, patches } = assets;
    const columns = GAZE_YAWS.length;
    const rows = GAZE_PITCHES.length;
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

    /** Blend two horizontally adjacent frames of one sprite row into `layer`. */
    const drawRow = (
      layer: CanvasRenderingContext2D,
      row: number,
      column: number,
      nextColumn: number,
      weight: number,
    ) => {
      layer.globalAlpha = 1;
      layer.drawImage(
        patches,
        column * patchW,
        row * patchH,
        patchW,
        patchH,
        0,
        0,
        patchW,
        patchH,
      );
      if (weight > 0.001 && nextColumn !== column) {
        layer.globalAlpha = weight;
        layer.drawImage(
          patches,
          nextColumn * patchW,
          row * patchH,
          patchW,
          patchH,
          0,
          0,
          patchW,
          patchH,
        );
      }
    };

    const render = () => {
      const columnPosition = gridPosition(current.yaw, GAZE_YAWS);
      const rowPosition = gridPosition(current.pitch, GAZE_PITCHES);
      const column = Math.floor(columnPosition);
      const row = Math.floor(rowPosition);
      const nextColumn = Math.min(column + 1, columns - 1);
      const nextRow = Math.min(row + 1, rows - 1);
      const columnWeight = columnPosition - column;
      const rowWeight = rowPosition - row;

      drawRow(rowLayerA, row, column, nextColumn, columnWeight);
      context.globalAlpha = 1;
      context.drawImage(rowLayerA.canvas, patchX, patchY);

      if (rowWeight > 0.001 && nextRow !== row) {
        drawRow(rowLayerB, nextRow, column, nextColumn, columnWeight);
        context.globalAlpha = rowWeight;
        context.drawImage(rowLayerB.canvas, patchX, patchY);
        context.globalAlpha = 1;
      }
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
    context.drawImage(base, 0, 0, GAZE_FRAME_SIZE, GAZE_FRAME_SIZE);
    render();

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
      ) : showCanvas ? (
        <canvas
          ref={canvasRef}
          data-gaze-canvas
          width={GAZE_FRAME_SIZE}
          height={GAZE_FRAME_SIZE}
          className="h-full w-full bg-white"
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
