/** The hero bloom's geometric vocabulary, reused as small motifs elsewhere on the page. */
export type ShapeKind = "petal" | "ring" | "dots" | "square";

export function Shape({ kind }: { kind: ShapeKind }) {
  if (kind === "petal") {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        {[0, 60, 120].map((r) => (
          <ellipse
            key={r}
            cx="50"
            cy="50"
            rx="17"
            ry="44"
            fill="currentColor"
            transform={`rotate(${r} 50 50)`}
            opacity="0.92"
          />
        ))}
        <circle cx="50" cy="50" r="11" className="text-background" fill="currentColor" />
      </svg>
    );
  }
  if (kind === "ring") {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        <circle cx="50" cy="50" r="42" fill="currentColor" />
        <circle cx="50" cy="50" r="18" className="text-background" fill="currentColor" />
      </svg>
    );
  }
  if (kind === "dots") {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        {[22, 50, 78].flatMap((y) =>
          [22, 50, 78].map((x) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="10" fill="currentColor" />
          )),
        )}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
      <rect x="14" y="14" width="72" height="72" fill="currentColor" />
    </svg>
  );
}
