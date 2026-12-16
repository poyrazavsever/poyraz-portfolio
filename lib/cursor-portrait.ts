/**
 * Gaze grid for the bottom-right cursor portrait.
 *
 * The sprite sheet holds GRID_COLUMNS × GRID_ROWS frames. Columns go from
 * looking far to the viewer's left (0) to far right (4); rows go from looking
 * high up (0) to looking down (3). The centre column / level row is the
 * straight-ahead pose.
 */
export const GRID_COLUMNS = 5;
export const GRID_ROWS = 4;

/** Normalised yaw (-1 = far left, 1 = far right) each column represents. */
export const COLUMN_YAW = [-1, -0.5, 0, 0.5, 1] as const;
/** Normalised pitch (1 = high up, -1 = down) each row represents. */
export const ROW_PITCH = [1, 0.45, 0, -0.6] as const;

export const DEFAULT_COLUMN = 2;
export const DEFAULT_ROW = 2;

/**
 * How far (as a fraction of the viewport) the pointer must travel from the
 * face before the head is ~70% of the way to its maximum turn. Scaling by the
 * viewport keeps the in-between frames in use on large screens too.
 */
export const YAW_SOFTNESS_RATIO = 0.45;
export const PITCH_SOFTNESS_RATIO = 0.5;
const MIN_SOFTNESS = 180;
/**
 * The portrait sits in the bottom-right corner, so there is little room to its
 * right or below it: those directions react over a much shorter distance.
 */
const RIGHT_SOFTNESS = 50;
const DOWN_SOFTNESS = 70;
export const SMOOTHING = 0.2;
/** Extra distance a value must travel past a midpoint before switching frame. */
export const HYSTERESIS = 0.06;

export function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(Math.max(value, minimum), maximum);
}

/** Smoothly saturating map of a pixel offset into [-1, 1]. */
function soften(offset: number, softness: number) {
  return offset / Math.sqrt(offset * offset + softness * softness);
}

/**
 * Converts the pointer position relative to the portrait's face into a
 * normalised gaze (yaw, pitch).
 */
export function mapPointerToGaze(
  pointerX: number,
  pointerY: number,
  faceX: number,
  faceY: number,
  viewportWidth: number,
  viewportHeight: number,
) {
  const dx = pointerX - faceX;
  const dy = faceY - pointerY;
  const yawSoftness =
    dx > 0 ? RIGHT_SOFTNESS : Math.max(MIN_SOFTNESS, viewportWidth * YAW_SOFTNESS_RATIO);
  const pitchSoftness =
    dy < 0 ? DOWN_SOFTNESS : Math.max(MIN_SOFTNESS, viewportHeight * PITCH_SOFTNESS_RATIO);
  return {
    yaw: clamp(soften(dx, yawSoftness), -1, 1),
    pitch: clamp(soften(dy, pitchSoftness), -1, 1),
  };
}

/**
 * Picks the frame index whose value is closest to `value`, keeping the current
 * index unless the value has moved clearly past the midpoint to a neighbour.
 */
export function pickIndex(
  value: number,
  anchors: readonly number[],
  currentIndex: number,
) {
  let best = 0;
  let bestDistance = Infinity;
  anchors.forEach((anchor, index) => {
    const distance = Math.abs(value - anchor);
    if (distance < bestDistance) {
      best = index;
      bestDistance = distance;
    }
  });

  if (best === currentIndex) return best;
  const currentDistance = Math.abs(value - anchors[currentIndex]);
  return currentDistance - bestDistance > HYSTERESIS ? best : currentIndex;
}
