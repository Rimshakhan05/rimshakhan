export type HeroGlyphKind = "flower" | "ring" | "cross" | "circle";

/** Clean, single-colour motifs for the particle cascade and its opposing tracks. */
export function HeroGlyph({ kind }: { kind: HeroGlyphKind }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
      {kind === "flower" && (
        <g fill="currentColor">
          <circle cx="31" cy="31" r="25" />
          <circle cx="69" cy="31" r="25" />
          <circle cx="31" cy="69" r="25" />
          <circle cx="69" cy="69" r="25" />
        </g>
      )}
      {kind === "ring" && Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={50 + 35 * Math.cos(i * Math.PI / 6)} cy={50 + 35 * Math.sin(i * Math.PI / 6)} r="7" fill="currentColor" />
      ))}
      {kind === "cross" && (
        <g fill="currentColor" transform="rotate(45 50 50)">
          {[[40, 6], [40, 23], [6, 40], [23, 40], [40, 40], [57, 40], [74, 40], [40, 57], [40, 74]].map(([x, y], i) => (
            <rect key={i} x={x} y={y} width="16" height="16" />
          ))}
        </g>
      )}
      {kind === "circle" && <circle cx="50" cy="50" r="42" fill="currentColor" />}
    </svg>
  );
}