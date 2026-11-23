import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { HeroMotion } from "./HeroMotion";
import { Button } from "@/components/ui/button";

export function Hero() {
  const [paused, setPaused] = useState(false);
  return (
    <section
      id="top"
      data-cursor="text"
      className="hero-stage relative h-[100svh] min-h-[560px] w-full overflow-hidden"
    >
      <HeroMotion paused={paused} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background via-background/60 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 px-5 pb-8 sm:px-8 md:px-10 md:pb-10">
        <div className="min-w-0 max-w-2xl">
          <p className="eyebrow mb-3">Portfolio — Paris</p>
          <h1 className="text-2xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-3xl md:text-4xl lg:text-5xl">
            Communications Professional &amp; Brand Strategist shaping global narratives.
          </h1>
        </div>
        <div className="flex items-end gap-6">
          <Button variant="ghost"
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-foreground hover:text-background"
            aria-label={paused ? "Play intro animation" : "Pause intro animation"}
          >
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-hairline" aria-hidden="true">
        <div className="intro-progress h-full origin-left bg-signature" data-paused={paused} />
      </div>
    </section>
  );
}
