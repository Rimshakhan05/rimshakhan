/** A single page-scroll coordinate owns the deck, including arrows and horizontal gestures. */
export const DECK_SPRING = { stiffness: 120, damping: 24, mass: 0.5 };
export const DECK_START = 0.08;
export const DECK_END = 0.92;
export function deckIndex(progress: number, count: number) {
  return Math.max(0, Math.min(1, (progress - DECK_START) / (DECK_END - DECK_START))) * Math.max(0, count - 1);
}
export function deckProgress(index: number, count: number) {
  return DECK_START + Math.max(0, Math.min(count - 1, index)) / Math.max(1, count - 1) * (DECK_END - DECK_START);
}
export function deckFan(distance: number) {
  const depth = Math.min(1, Math.abs(distance));
  return { scale: 1 - depth * 0.12, rotate: Math.max(-1, Math.min(1, distance)) * 4, y: depth * 18, opacity: 1 - depth * 0.28 };
}
