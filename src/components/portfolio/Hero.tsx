import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, Pause, Play } from "lucide-react";
import { HeroMotion } from "./HeroMotion";
import { cn } from "@/lib/utils";

/** The flower burst finishes 6.72s into the 10s hero cycle (6.4s + stagger) — see .hero-* keyframes. */
const CYCLE_MS = 10_000;
export const BLOOM_END_MS = 6_720;
/** Past this scroll depth the visitor has moved on, so the auto-advance never fires. */
const MOVED_PAST_PX = 80;

const goToProfile = () => {
  // offsetTop ignores the Profile curtain's entry transform, so we land exactly on its top edge.
  const profile = document.getElementById("profile");
  if (profile) window.scrollTo({ top: profile.offsetTop, behavior: "smooth" });
};

/**
 * Once per visit, scroll down to Profile the moment the first flower burst ends,
 * unless the visitor has already scrolled, paused the intro, or prefers reduced motion.
 * Returns whether the intro is still counting down, plus a skip action.
 */
function useAutoAdvance(paused: boolean) {
  const done = useRef(false);
  const [playing, setPlaying] = useState(true);

  const finish = useCallback(() => {
    done.current = true;
    setPlaying(false);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) finish();
    const onScroll = () => {
      if (window.scrollY > MOVED_PAST_PX) finish();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [finish]);

  useEffect(() => {
    if (done.current || paused) return;
    // Sync to the running CSS animation clock rather than mount time.
    const anim = document.querySelector(".hero-row")?.getAnimations?.()[0];
    const t = typeof anim?.currentTime === "number" ? anim.currentTime : 0;
    const remaining = (((BLOOM_END_MS - (t % CYCLE_MS)) % CYCLE_MS) + CYCLE_MS) % CYCLE_MS;
    const id = window.setTimeout(() => {
      if (done.current) return;
      const scrolled = window.scrollY > MOVED_PAST_PX;
      finish();
      if (!scrolled) goToProfile();
    }, remaining);
    return () => window.clearTimeout(id);
  }, [paused, finish]);

  const skip = useCallback(() => {
    finish();
    goToProfile();
  }, [finish]);

  return { playing, skip };
}

export function Hero() {
  const [paused, setPaused] = useState(false);
  const { playing, skip } = useAutoAdvance(paused);
  return (
    <section
      id="top"
      data-cursor="text"
      className="relative h-[100svh] min-h-[560px] w-full overflow-hidden"
    >
      <HeroMotion paused={paused} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background via-background/60 to-transparent" />

      {/* Playback cue: tells visitors the intro is timed and moves on by itself. */}
      <div
        className={cn(
          "absolute inset-x-0 top-16 z-10 flex items-center justify-between gap-4 px-6 transition-opacity duration-700 md:top-20 md:px-10",
          !playing && "pointer-events-none opacity-0",
        )}
        aria-hidden={!playing}
      >
        <p
          className="flex items-center gap-2.5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-foreground md:text-[0.68rem]"
          role="status"
        >
          <span className="relative flex h-2 w-2">
            {!paused && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signature opacity-75" />
            )}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signature" />
          </span>
          {paused ? "Intro paused" : "Intro playing — auto-advancing…"}
        </p>
        <button
          type="button"
          onClick={skip}
          tabIndex={playing ? 0 : -1}
          className="group inline-flex items-center gap-2 rounded-full border border-border px-3.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-foreground transition-colors hover:bg-foreground hover:text-background md:text-[0.68rem]"
        >
          Skip intro
          <ArrowDown className="h-3 w-3 transition-transform duration-500 group-hover:translate-y-0.5" />
        </button>
      </div>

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

      {/* Progress bar along the bottom edge, timed to the moment the page moves on. */}
      <div
        className={cn(
          "absolute inset-x-0 bottom-0 h-[3px] bg-hairline transition-opacity duration-700",
          !playing && "opacity-0",
        )}
        aria-hidden="true"
      >
        <div
          className="intro-progress h-full origin-left bg-signature"
          data-paused={paused}
          style={{ animationDuration: `${BLOOM_END_MS}ms` }}
        />
      </div>
    </section>
  );
}
