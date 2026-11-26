/** Snap positions are relative to the first card, preserving the rail's leading inset. */
export function railPosition(offsets: number[], index: number) {
  const first = offsets[0] ?? 0;
  return Math.max(0, (offsets[index] ?? first) - first);
}

export function activeRailIndex(scrollLeft: number, offsets: number[]) {
  return offsets.reduce((nearest, _, index) =>
    Math.abs(railPosition(offsets, index) - scrollLeft) < Math.abs(railPosition(offsets, nearest) - scrollLeft) ? index : nearest, 0);
}

export function nextRailIndex(active: number, direction: number, count: number) {
  return Math.max(0, Math.min(count - 1, active + direction));
}