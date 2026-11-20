import newspaper from "@/assets/japan_newspaper_feature.jpg.asset.json";
import hulaHoop from "@/assets/hula_hoop_record_2012.png.asset.json";
import { beyondTheBrief, storyCopy } from "@/content/portfolio";
import { EditorialFrame } from "./EditorialFrame";
import { Button } from "@/components/ui/button";
import { StoryView, type StoryId } from "./StoryView";
import { useRef, useState, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import { SplitText } from "./Reveal";
import { EASE_EXPO, VIEWPORT, iris } from "./motion";

/** Glides in from one side, then drifts vertically against the scroll (opposite per side). */
function Glide({
  from,
  children,
  className,
}: {
  from: "left" | "right";
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], from === "left" ? [36, -36] : [-36, 36]);
  return (
    <motion.div
      ref={ref}
      variants={from === "left" ? iris.fromLeft : iris.fromRight}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      className={className}
    >
      <motion.div style={reduce ? {} : { y }}>{children}</motion.div>
    </motion.div>
  );
}

function Rise({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const variants: Variants = {
    hidden: iris.rise.hidden,
    show: { y: 0, opacity: 1, transition: { duration: 0.9, delay: 0.15 + delay, ease: EASE_EXPO } },
  };
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Centre-out iris tied to scroll: as the section's top travels from the bottom of the
 * screen to the top, a white circle centred on the screen grows until it covers it.
 */
function useIris(entry: MotionValue<number>, exit: MotionValue<number>, ref: { current: HTMLElement | null }) {
  return useTransform([entry, exit], (values) => {
    const entering = Number(values[0] ?? 0);
    const leaving = Number(values[1] ?? 0);
    const p = Math.min(entering, 1 - leaving);
    if (typeof window === "undefined" || p <= 0) return "circle(0px at 50% 0px)";
    if (p >= 0.999) return "none";
    const vh = window.innerHeight;
    const diag = Math.hypot(window.innerWidth, vh);
    const eased = 1 - Math.pow(1 - p, 2.2);
    const cy = leaving > 0 ? (ref.current?.offsetHeight ?? vh) + vh * (leaving - 0.5) : vh * (entering - 0.5);
    return `circle(${(eased * diag * 0.75).toFixed(1)}px at 50% ${cy.toFixed(1)}px)`;
  });
}

export function BeyondTheBrief() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [story, setStory] = useState<StoryId | null>(null);
  const { scrollYProgress: entry } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const { scrollYProgress: exit } = useScroll({ target: ref, offset: ["end end", "end start"] });
  const clipPath = useIris(entry, exit, ref);
  return (
    // The outer section stays unclipped (page black shows around the iris); only the white layer is clipped.
    <section ref={ref} id="beyond" className="theme-light relative text-foreground">
      <motion.div
        style={reduce ? {} : { clipPath }}
        className="bg-background px-6 py-24 md:px-10 md:py-36"
      >
        <div className="mb-14 md:mb-20">
          <p className="eyebrow mb-6">
            <span className="text-signature">03</span> — Beyond the brief
          </p>
          <SplitText as="h2" className="display-xl max-w-[12ch]" text="Beyond the Brief" />
          <div className="mt-8 h-1 w-24 bg-signature" />
        </div>

        <div className="grid gap-px bg-border">
          <div className="grid items-center gap-10 bg-background py-10 md:grid-cols-12 md:gap-16">
            <Glide from="left" className="md:col-span-7">
              <Button variant="ghost" onClick={() => setStory("japan")} aria-label="View table tennis story" data-cursor="card" data-cursor-color="red" data-cursor-label="VIEW STORY" className="group block h-auto w-full whitespace-normal rounded-none p-0 text-left hover:bg-transparent">
                <EditorialFrame index={beyondTheBrief.figures.newspaper.index} meta={beyondTheBrief.figures.newspaper.meta}>
                  <img src={newspaper.url} alt="Japanese newspaper article featuring Rimsha with her high school table tennis teammates" loading="lazy" className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]" />
                </EditorialFrame>
              </Button>
            </Glide>
            <Rise className="grid grid-cols-2 gap-6 md:col-span-5 md:grid-cols-1 md:gap-12">
              <div>
                <p className="font-heavy text-4xl text-signature sm:text-5xl lg:text-6xl">{storyCopy.japan.stat}</p>
              </div>
              <div>
                <p className="font-heavy text-4xl text-signature sm:text-5xl lg:text-6xl">{storyCopy.japan.levels}</p>
                <p className="mt-4 text-sm text-muted-foreground">{storyCopy.japan.detail}</p>
              </div>
            </Rise>
          </div>
          <div className="grid items-center gap-10 bg-background py-12 md:grid-cols-12 md:gap-16">
            <Rise className="md:col-span-7">
              <p className="mb-8 font-heavy text-3xl text-signature">{storyCopy.record.stat}</p>
              <h3 className="font-heavy text-4xl leading-tight sm:text-5xl lg:text-6xl">{storyCopy.record.title}</h3>
            </Rise>
            <Glide from="right" className="mx-auto w-full max-w-sm md:col-span-5">
              <Button variant="ghost" onClick={() => setStory("record")} aria-label="View hula hoop story" data-cursor="card" data-cursor-color="red" data-cursor-label="VIEW STORY" className="group block h-auto w-full whitespace-normal rounded-none p-0 text-left hover:bg-transparent">
                <EditorialFrame index={beyondTheBrief.figures.hulaHoop.index} meta={beyondTheBrief.figures.hulaHoop.meta} frameClassName="aspect-[3/4]">
                  <img src={hulaHoop.url} alt="Young Rimsha hula-hooping during her ten-hour India Book of Records attempt in 2012" loading="lazy" className="h-full w-full object-cover object-[50%_60%] transition-transform duration-700 group-hover:scale-[1.02]" />
                </EditorialFrame>
              </Button>
            </Glide>
          </div>
        </div>
      </motion.div>
      <StoryView story={story} onClose={() => setStory(null)} />
    </section>
  );
}
