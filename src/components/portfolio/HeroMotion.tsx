import type { CSSProperties } from "react";
import { heroGreetings } from "@/content/portfolio";

const LINES = ["THE WORK", "OF RIMSHA"];
const ROWS = 8;
const COLS = 12;
type ShapeKind = "petal" | "ring" | "dots" | "square";
const ORDER: ShapeKind[] = ["petal", "ring", "dots", "square"];
// Multicolour bloom; red is a minor accent (1 slot in 13).
const BLOOM_COLORS = [
  "text-pop-pink",
  "text-pop-yellow",
  "text-pop-green",
  "text-pop-orange",
  "text-pop-violet",
  "text-pop-cyan",
  "text-pop-pink",
  "text-pop-yellow",
  "text-pop-green",
  "text-pop-orange",
  "text-pop-violet",
  "text-pop-cyan",
  "text-pop-red",
];
const GREET_FONT: Record<(typeof heroGreetings)[number]["font"], string> = {
  en: "greet-en",
  ja: "greet-ja",
  hi: "greet-hi",
  fr: "greet-fr",
};
const GREET_DOT = ["bg-pop-pink", "bg-pop-yellow", "bg-pop-green", "bg-pop-cyan"];

function Shape({ kind }: { kind: ShapeKind }) {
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

export function HeroMotion({ paused }: { paused: boolean }) {
  return (
    <div
      className="hero-motion pointer-events-none absolute inset-0 overflow-hidden bg-background"
      data-paused={paused}
      aria-hidden="true"
    >
      {/* Scene 0 — multilingual greeting */}
      <div className="absolute inset-0 grid place-items-center text-foreground">
        {heroGreetings.map((g, i) => (
          <div key={g.lang} className="flex flex-col items-center [grid-area:1/1]">
            <div className="overflow-hidden px-[0.12em] py-[0.08em]">
              <span
                lang={g.lang}
                className={`hero-greet block ${GREET_FONT[g.font]}`}
                style={{ "--i": i } as CSSProperties}
              >
                {g.text}
              </span>
            </div>
            <span
              className="hero-greet-label eyebrow mt-5 flex items-center gap-2"
              style={{ "--i": i } as CSSProperties}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${GREET_DOT[i]}`} />
              {g.label}
            </span>
          </div>
        ))}
      </div>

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
                    className={`hero-shape h-full w-full ${BLOOM_COLORS[(r * 5 + c * 7) % BLOOM_COLORS.length]}`}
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
            { cx: 60, cy: 26, k: "text-pop-pink" },
            { cx: 94, cy: 60, k: "text-pop-yellow" },
            { cx: 60, cy: 94, k: "text-pop-green" },
            { cx: 26, cy: 60, k: "text-pop-violet" },
            { cx: 60, cy: 60, k: null },
          ].map((d, i) => (
            <circle
              key={i}
              cx={d.cx}
              cy={d.cy}
              r={d.k ? 20 : 9}
              fill="currentColor"
              className={`hero-badge-dot ${d.k ?? "text-foreground"}`}
              style={
                { "--i": i, transformBox: "fill-box", transformOrigin: "center" } as CSSProperties
              }
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
