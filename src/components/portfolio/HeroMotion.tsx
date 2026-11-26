import type { CSSProperties } from "react";
import { heroGreetings } from "@/content/portfolio";
import { useContent } from "@/lib/i18n";
import { HeroGlyph, type HeroGlyphKind } from "./HeroGlyph";

const MOTIFS: HeroGlyphKind[] = ["flower", "ring", "cross", "circle"];
const GREET_FONT: Record<(typeof heroGreetings)[number]["font"], string> = {
  en: "greet-en",
  ja: "greet-ja",
  hi: "greet-hi",
  fr: "greet-fr",
};

function GeometricTracks() {
  return (
    <div className="hero-geometric">
      {[0, 1].map((row) => (
        <div key={row} className="hero-marquee-window">
          <div className="hero-marquee-track" data-row={row}>
            {[0, 1].map((copy) => (
              <div key={copy} className="hero-marquee-set">
                {Array.from({ length: 12 }, (_, i) => {
                  const kind = MOTIFS[(i + row) % MOTIFS.length];
                  if (!kind) return null;
                  const direction = (i + row) % 2 === 0 ? 1 : -1;
                  return (
                    <div
                      key={i}
                      className="hero-particle"
                      style={{
                        color: BLOOM[(i + row * 2) % BLOOM.length],
                        "--flight-x": `${direction * (12 + i % 5 * 9)}cqw`,
                        "--flight-y": `${direction * (14 + i % 4 * 8)}dvh`,
                        "--particle-scale": 0.6 + i % 4 * 0.2,
                        "--particle-opacity": 0.65 + i % 3 * 0.15,
                        "--particle-phase": (i * 3 + row * 2) % 9,
                      } as CSSProperties}
                    >
                      <div className="hero-particle-pulse"><HeroGlyph kind={kind} /></div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const BLOOM = ["var(--bloom-1)", "var(--bloom-2)", "var(--bloom-3)", "var(--bloom-4)", "var(--bloom-5)", "var(--hero-ink)"];

function Dispersing({ text }: { text: string }) {
  const chars = Array.from(text);
  let n = 0;
  return (
    <>
      {text.split(" ").map((word, wi) => (
        <span key={wi}>
          {wi > 0 ? " " : null}
          <span className="hero-phrase-word">
            {Array.from(word).map((ch) => {
              const k = n++;
              const angle = (k / chars.length) * Math.PI * 2 + (k % 3) * 0.7;
              const dist = 28 + (k % 4) * 8;
              const sign = k % 2 ? 1 : -1;
              return (
                <span key={k} className="hero-disperse" style={{
                  "--dx": `${(Math.cos(angle) * dist).toFixed(1)}cqw`,
                  "--dy": `${(Math.sin(angle) * dist * 0.9).toFixed(1)}dvh`,
                  "--dr": `${sign * (15 + (k * 7) % 31)}deg`,
                } as CSSProperties}>{ch}</span>
              );
            })}
          </span>
        </span>
      ))}
    </>
  );
}

function TaglineSequence() {
  const { heroTaglines } = useContent();
  const last = heroTaglines.length - 1;
  return (
    <div className="hero-lockup">
      {heroTaglines.map((line, i) => (
        <p key={line} data-step={i} className="hero-phrase">
          {i === last ? <Dispersing text={`\u201C${line}\u201D`} /> : line}
        </p>
      ))}
    </div>
  );
}

function FlowerMorph() {
  return (
    <>
      <div className="hero-flower">
        {[-1, 1].flatMap((y) => [-1, 1].map((x) => (
          <div
            key={`${x}-${y}`}
            className="hero-corner-circle"
            style={{
              "--petal-color": BLOOM[(x + 1) / 2 + (y + 1)],
              "--corner-x": `${x * 45}vw`,
              "--corner-y": `${y * 45}dvh`,
              "--petal-x": x < 0 ? "0%" : "44%",
              "--petal-y": y < 0 ? "0%" : "44%",
            } as CSSProperties}
          >
            <span className="hero-inner-dot" />
          </div>
        )))}
      </div>
      <svg viewBox="0 0 160 160" className="hero-emblem" aria-hidden="true">
        <circle cx="80" cy="80" r="30" fill="none" stroke="currentColor" strokeWidth="10" />
        <circle cx="80" cy="80" r="10" className="text-hero-ink" fill="currentColor" />
        {[[80, 15], [145, 80], [80, 145], [15, 80]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="10" fill={BLOOM[(i + 1) % 5]} />
        ))}
        {[[26, 26], [118, 26], [26, 118], [118, 118]].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="16" height="16" fill={BLOOM[(i + 3) % 5]} />
        ))}
      </svg>
    </>
  );
}

export function HeroMotion({ paused }: { paused: boolean }) {
  return (
    <div
      className="hero-motion pointer-events-none absolute inset-0 overflow-hidden"
      data-paused={paused}
      aria-hidden="true"
    >
      <div className="hero-scene-frame">
        <div className="hero-greetings">
          {heroGreetings.map((g, i) => {
            // Segment by grapheme, never by code unit: Hindi vowel marks stay attached.
            const graphemes = g.lang === "hi"
              ? Array.from(new Intl.Segmenter("hi", { granularity: "grapheme" }).segment(g.text), (part) => part.segment)
              : [];
            return (
              <div key={g.lang} className="hero-greeting" style={{ "--i": i } as CSSProperties}>
                <span lang={g.lang} className={`hero-greet ${GREET_FONT[g.font]} ${g.lang === "hi" ? "hero-greet-hindi" : ""}`}>
                  {g.lang === "hi" ? graphemes.map((part, ci) => {
                    const offset = ci - (graphemes.length - 1) / 2;
                    return (
                      <span key={ci} className="hero-hindi-letter" style={{
                        "--split-x": `${offset * 22}cqw`,
                        "--split-y": `${(ci % 2 ? -1 : 1) * 24}dvh`,
                        "--split-rotate": `${offset * 28}deg`,
                      } as CSSProperties}>{part}</span>
                    );
                  }) : g.text}
                </span>
                <span className="hero-greet-label eyebrow mt-4 inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-hero-accent" />
                  {g.label}
                </span>
              </div>
            );
          })}
        </div>
        <GeometricTracks />
        <TaglineSequence />
        <FlowerMorph />
      </div>
    </div>
  );
}
