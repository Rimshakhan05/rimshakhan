import { useState } from "react";
import { ArrowDown, Pause, Play } from "lucide-react";
import { HeroMotion } from "./HeroMotion";
import { Button } from "@/components/ui/button";
import { heroIntro } from "@/content/portfolio";

const goToProfile = () => {
  const profile = document.getElementById("profile");
  if (profile) window.scrollTo({ top: profile.offsetTop, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
};

export function Hero() {
  const [paused, setPaused] = useState(false);
  return (
    <section
      id="top"
      data-cursor="text"
      className="relative h-[100svh] min-h-[560px] w-full overflow-hidden"
    >
      <HeroMotion paused={paused} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background via-background/60 to-transparent" />

      <div className="absolute inset-x-0 top-16 z-10 flex flex-wrap items-center justify-between gap-3 px-6 md:top-20 md:px-10">
        <p className="flex items-center gap-2.5 font-mono text-[0.62rem] uppercase text-foreground md:text-[0.68rem]" role="status">
          <span className="relative flex h-2 w-2 shrink-0">
            {!paused && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signature opacity-75" />}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signature" />
          </span>
          {paused ? heroIntro.paused : heroIntro.playing}
        </p>
        <Button type="button" variant="outline" onClick={goToProfile} className="group rounded-full border-border bg-transparent font-mono text-[0.62rem] uppercase text-foreground hover:bg-foreground hover:text-background">
          {heroIntro.enter}<ArrowDown className="h-3 w-3 transition-transform group-hover:translate-y-0.5" />
        </Button>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-8 px-6 pb-8 md:px-10 md:pb-10">
        <div className="max-w-2xl">
          <p className="eyebrow mb-3">Portfolio — Paris</p>
          <h1 className="text-2xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-3xl md:text-4xl lg:text-5xl">
            Communications Professional &amp; Brand Strategist shaping global narratives.
          </h1>
        </div>
        <div className="flex items-end gap-6">
          <Button variant="ghost"
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-foreground hover:text-background"
            aria-label={paused ? "Play intro animation" : "Pause intro animation"}
          >
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </Button>
          <a
            href="#profile"
            className="hidden flex-col items-center gap-3 md:flex"
            aria-label="Scroll to content"
          >
            <span className="eyebrow [writing-mode:vertical-rl]">Scroll</span>
            <span className="relative block h-16 w-px overflow-hidden bg-hairline">
              <span className="animate-scroll-cue absolute inset-0 bg-foreground" />
            </span>
          </a>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-hairline" aria-hidden="true">
        <div className="intro-progress h-full origin-left bg-signature" data-paused={paused} />
      </div>
    </section>
  );
}
