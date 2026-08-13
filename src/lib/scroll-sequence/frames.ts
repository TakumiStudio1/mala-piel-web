const BASE_PATH = "/sequences/mala-piel/frames";
export const DESKTOP_FRAME_COUNT = 56;

function frameUrl(oneIndexed: number): string {
  return `${BASE_PATH}/frame-${String(oneIndexed).padStart(3, "0")}.webp`;
}

/** All 56 real frames, in order. */
export function buildDesktopFrameList(): string[] {
  return Array.from({ length: DESKTOP_FRAME_COUNT }, (_, i) => frameUrl(i + 1));
}

/** Odd frames only (1,3,5…55) — 28 frames, per the asset README's mobile guidance. */
export function buildMobileFrameList(): string[] {
  const frames: string[] = [];
  for (let i = 1; i <= DESKTOP_FRAME_COUNT; i += 2) frames.push(frameUrl(i));
  return frames;
}

/**
 * Frame indices to preload first, evenly spread across the sequence
 * (start / quarter / half / three-quarter / end) so the first paint and
 * the sequence's key beats are ready before the rest streams in.
 */
export function priorityIndices(length: number): number[] {
  const fractions = [0, 0.25, 0.5, 0.75, 1];
  const set = new Set(fractions.map((f) => Math.round(f * (length - 1))));
  return Array.from(set).sort((a, b) => a - b);
}
