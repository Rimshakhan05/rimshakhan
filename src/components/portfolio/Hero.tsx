import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { HeroMotion } from "./HeroMotion";

export function Hero() {
  const [paused, setPaused] = useState(false);
  return (
    <section id="top" data-cursor="text" className="relative h-[100svh] min-h-[560px] w-full overflow-hidden">
      <HeroMotion paused={paused} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background via-background/60 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-8 px-6 pb-8 md:px-10 md:pb-10">
        <div className="max-w-2xl">
          <p className="eyebrow mb-3">Portfolio — Paris</p>
          <h1 className="text-2xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-3xl md:text-4xl lg:text-5xl">
            Communications Professional &amp; Brand Strategist shaping global narratives.
          </h1>
        </div>
        <div className="flex items-end gap-6">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-foreground hover:text-background"
            aria-label={paused ? "Play intro animation" : "Pause intro animation"}
          >
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
          <a href="#profile" className="hidden flex-col items-center gap-3 md:flex" aria-label="Scroll to content">
            <span className="eyebrow [writing-mode:vertical-rl]">Scroll</span>
            <span className="relative block h-16 w-px overflow-hidden bg-hairline">
              <span className="animate-scroll-cue absolute inset-0 bg-foreground" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
