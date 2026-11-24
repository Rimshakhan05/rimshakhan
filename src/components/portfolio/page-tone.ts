/** Page-wide colour tone: 0 = pitch black (#0a0a0a), 1 = gallery white (#ffffff). */
export const SECTION_TONES = [
  ["top", 0],
  ["profile", 1],
  ["work", 0],
  ["beyond", 1],
  ["thing", 0],
  ["skills", 0],
  ["contact", 1],
] as const;

export const TONE_SPRING = { stiffness: 120, damping: 24 } as const;

export type ToneBand = { top: number; tone: number };

/** Tone at viewport centre `mid`; blends linearly within ±`half` px of each boundary between differently toned sections. */
export function toneAt(mid: number, bands: ToneBand[], half: number): number {
  if (bands.length === 0) return 0;
  let t = bands[0]!.tone;
  for (let i = 1; i < bands.length; i++) {
    const prev = bands[i - 1]!;
    const band = bands[i]!;
    if (mid < band.top - half) break;
    if (mid >= band.top + half || prev.tone === band.tone) { t = band.tone; continue; }
    const p = (mid - (band.top - half)) / (2 * half);
    return prev.tone + (band.tone - prev.tone) * p;
  }
  return t;
}
