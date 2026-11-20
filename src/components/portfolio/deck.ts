/** Five equal scroll segments; the next card rises during the final 30% of each segment. */
export function activeDeckIndex(progress: number, count: number) {
  return Math.max(0, Math.min(count - 1, Math.floor(progress * count + 0.3)));
}

export function deckWindow(index: number, count: number) {
  return {
    enterStart: Math.max(0, (index - 0.3) / count),
    enterEnd: index / count,
    exitStart: (index + 0.7) / count,
    exitEnd: (index + 1) / count,
  };
}