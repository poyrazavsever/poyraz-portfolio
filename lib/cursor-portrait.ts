import { GAZE_DAY } from "@/lib/gaze-meta/day";

// Day and night grids are rendered on the same yaw/pitch angles.
const GAZE_YAWS = GAZE_DAY.yaws;
const GAZE_PITCHES = GAZE_DAY.pitches;

/**
 * Cursor → head pose mapping for the gaze portrait.
 *
 * The portrait frames are LivePortrait renders of one photo on a dense
 * yaw × pitch grid (see lib/gaze-meta/); in the day set the pupils turn along
 * with the head. The pointer offset from the face is turned into a continuous,
 * eased pose and the component draws the nearest frame of the 3° grid.
 */

/**
 * Fraction of the viewport the pointer must travel from the face before the
 * head is ~70% of the way to its maximum turn.
 */
const YAW_SOFTNESS_RATIO = 0.32;
const PITCH_SOFTNESS_RATIO = 0.35;
const MIN_SOFTNESS = 160;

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
  const horizontal = soften(
    pointerX - faceX,
    Math.max(MIN_SOFTNESS, viewportWidth * YAW_SOFTNESS_RATIO),
  );
  const vertical = soften(
    faceY - pointerY,
    Math.max(MIN_SOFTNESS, viewportHeight * PITCH_SOFTNESS_RATIO),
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
