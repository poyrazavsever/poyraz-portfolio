import { GAZE_PITCHES, GAZE_YAWS } from "@/lib/cursor-portrait-meta";

/**
 * Cursor → head pose mapping for the bottom-right portrait.
 *
 * The portrait frames are LivePortrait renders of one photo on a dense
 * yaw × pitch grid (see lib/cursor-portrait-meta.ts). The pointer offset from
 * the face is turned into a continuous pose, which the component draws by
 * blending the four nearest frames, so the head moves smoothly instead of
 * jumping between a few poses.
 */

/**
 * Fraction of the viewport the pointer must travel from the face before the
 * head is ~70% of the way to its maximum turn.
 */
const YAW_SOFTNESS_RATIO = 0.45;
const PITCH_SOFTNESS_RATIO = 0.5;
const MIN_SOFTNESS = 180;
/**
 * The portrait sits in the bottom-right corner, so there is little room to its
 * right or below it: those directions react over a much shorter distance.
 */
const RIGHT_SOFTNESS = 60;
const DOWN_SOFTNESS = 70;

/** Time constant (ms) of the follow easing: small enough to feel immediate. */
export const FOLLOW_TIME_CONSTANT_MS = 55;

const MAX_LOOK_LEFT = Math.max(...GAZE_YAWS);
const MAX_LOOK_RIGHT = -Math.min(...GAZE_YAWS);
const MAX_LOOK_UP = -Math.min(...GAZE_PITCHES);
const MAX_LOOK_DOWN = Math.max(...GAZE_PITCHES);

export function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(Math.max(value, minimum), maximum);
}

/** Smoothly saturating map of a pixel offset into [-1, 1]. */
function soften(offset: number, softness: number) {
  return offset / Math.sqrt(offset * offset + softness * softness);
}

export type HeadPose = { yaw: number; pitch: number };

/**
 * Converts the pointer position relative to the portrait's face into a head
 * pose in degrees, in the same convention as the frame grid
 * (yaw > 0 looks to the viewer's left, pitch < 0 looks up).
 */
export function mapPointerToPose(
  pointerX: number,
  pointerY: number,
  faceX: number,
  faceY: number,
  viewportWidth: number,
  viewportHeight: number,
): HeadPose {
  const dx = pointerX - faceX;
  const dy = faceY - pointerY;

  const horizontal = soften(
    dx,
    dx > 0 ? RIGHT_SOFTNESS : Math.max(MIN_SOFTNESS, viewportWidth * YAW_SOFTNESS_RATIO),
  );
  const vertical = soften(
    dy,
    dy < 0 ? DOWN_SOFTNESS : Math.max(MIN_SOFTNESS, viewportHeight * PITCH_SOFTNESS_RATIO),
  );

  return {
    yaw: horizontal < 0 ? -horizontal * MAX_LOOK_LEFT : -horizontal * MAX_LOOK_RIGHT,
    pitch: vertical > 0 ? -vertical * MAX_LOOK_UP : -vertical * MAX_LOOK_DOWN,
  };
}

/**
 * Continuous index of `value` within evenly spaced, monotonic `anchors`
 * (e.g. 2.4 = 40% of the way from frame 2 to frame 3).
 */
export function gridPosition(value: number, anchors: readonly number[]) {
  const first = anchors[0];
  const last = anchors[anchors.length - 1];
  const progress = (value - first) / (last - first);
  return clamp(progress, 0, 1) * (anchors.length - 1);
}

export const NEUTRAL_POSE: HeadPose = { yaw: 0, pitch: 0 };
