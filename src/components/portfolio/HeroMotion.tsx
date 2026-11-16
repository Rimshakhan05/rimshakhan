import type { CSSProperties } from "react";
import { popText, type Pop } from "@/content/portfolio";

const LINES = ["THE WORK", "OF RIMSHA"];
const ROWS = 8;
const COLS = 12;
type ShapeKind = "petal" | "ring" | "dots" | "square";
const ORDER: ShapeKind[] = ["petal", "ring", "dots", "square"];
// No blue anywhere: the ring takes the signature red alongside the squares.
const SHAPE_COLOR: Record<ShapeKind, Pop> = { petal: "pink", ring: "red", dots: "yellow", square: "red" };

function Shape({ kind }: { kind: ShapeKind }) {
  if (kind === "petal") {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        {[0, 60, 120].map((r) => (
          <ellipse key={r} cx="50" cy="50" rx="17" ry="44" fill="currentColor" transform={`rotate(${r} 50 50)`} opacity="0.92" />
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
          [22, 50, 78].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="10" fill="currentColor" />),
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

export function HeroMotion({ paused }: { paused: boolean }) {
  return (
    <div
      className="hero-motion pointer-events-none absolute inset-0 overflow-hidden bg-background"
      data-paused={paused}
      aria-hidden="true"
    >
      {/* Scene 2 — geometric bloom */}
      <div className="absolute left-1/2 top-1/2 flex w-[150vmax] -translate-x-1/2 -translate-y-1/2 -rotate-[14deg] flex-col">
        {Array.from({ length: ROWS }).map((_, r) => (
          <div
            key={r}
            className="hero-row flex"
            style={{ "--dir": r % 2 === 0 ? 1 : -1 } as CSSProperties}
          >
            {Array.from({ length: COLS }).map((_, c) => {
              const kind = ORDER[(r + c * 3) % 4] as ShapeKind;
              return (
                <div key={c} className="aspect-square w-[12.5vmax] p-[1.4vmax]">
                  <div
                    className={`hero-shape h-full w-full ${popText[SHAPE_COLOR[kind]]}`}
                    style={{ "--d": r + c } as CSSProperties}
                  >
                    <Shape kind={kind} />
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Scene 1 — title split */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {LINES.map((line, li) => {
          const chars = line.split("");
          const mid = (chars.length - 1) / 2;
          return (
            <div key={line} className="display-hero whitespace-pre text-foreground">
              {chars.map((ch, ci) => {
                const off = ci - mid;
                const style = {
                  "--i": ci + li * 4,
                  "--dx": `${off * 9}vw`,
                  "--dy": `${(li === 0 ? -1 : 1) * (8 + Math.abs(off) * 3)}vh`,
                  "--rot": `${off * 7}deg`,
                } as CSSProperties;
                return (
                  <span key={ci} className="hero-letter" style={style}>
                    {ch === " " ? "\u00A0" : ch}
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Scene 3 — final line + badge */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-[5vh] px-6 text-center">
        <p className="hero-final display-xl max-w-[16ch] uppercase text-foreground">
          The part you don’t see in the brief
        </p>
        <svg viewBox="0 0 120 120" className="h-[14vh] w-[14vh]">
          {[
            { cx: 60, cy: 26, k: "pink" as Pop },
            { cx: 94, cy: 60, k: "red" as Pop },
            { cx: 60, cy: 94, k: "yellow" as Pop },
            { cx: 26, cy: 60, k: "red" as Pop },
            { cx: 60, cy: 60, k: null },
          ].map((d, i) => (
            <circle
              key={i}
              cx={d.cx}
              cy={d.cy}
              r={d.k ? 20 : 9}
              fill="currentColor"
              className={`hero-badge-dot ${d.k ? popText[d.k] : "text-foreground"}`}
              style={{ "--i": i, transformBox: "fill-box", transformOrigin: "center" } as CSSProperties}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
