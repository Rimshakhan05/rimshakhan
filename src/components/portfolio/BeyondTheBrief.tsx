import newspaper from "@/assets/japan_newspaper_feature.jpg.asset.json";
import hulaHoop from "@/assets/hula_hoop_record_2012.png.asset.json";
import { beyondTheBrief } from "@/content/portfolio";
import { EditorialFrame } from "./EditorialFrame";
import { useRef, type ReactNode } from "react";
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
      <motion.div style={{ y }}>{children}</motion.div>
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
function useIris(progress: MotionValue<number>) {
  return useTransform(progress, (p) => {
    // p = 0 renders identically on the server and the first client paint.
    if (typeof window === "undefined" || p <= 0) return "circle(0px at 50% 0px)";
    if (p >= 0.999) return "none";
    const vh = window.innerHeight;
    const diag = Math.hypot(window.innerWidth, vh);
    const eased = 1 - Math.pow(1 - p, 2.2);
    // Screen centre, measured from the section's top edge.
    const cy = vh * (p - 0.5);
    return `circle(${(eased * diag * 0.75).toFixed(1)}px at 50% ${cy.toFixed(1)}px)`;
  });
}

export function BeyondTheBrief() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const clipPath = useIris(scrollYProgress);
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

        <div className="grid gap-px bg-border md:grid-cols-12">
          {/* Newspaper feature */}
          <div className="group bg-background p-6 md:col-span-7 md:row-span-2 md:p-10">
            <Glide from="left">
              <figure data-cursor="card" data-cursor-color="red" data-cursor-label="READ THE STORY">
                <EditorialFrame
                  index={beyondTheBrief.figures.newspaper.index}
                  meta={beyondTheBrief.figures.newspaper.meta}
                >
                  <img
                    src={newspaper.url}
                    alt="Japanese newspaper article featuring Rimsha with her high school table tennis teammates"
                    loading="lazy"
                    className="block h-auto w-full"
                  />
                </EditorialFrame>
                <figcaption className="mt-10">
                  <span className="inline-block border border-signature px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-signature">
                    In the press · Japan
                  </span>
                  <p className="mt-5 font-heavy text-2xl md:text-3xl">国際交流が良い刺激に</p>
                  <p className="mt-2 max-w-md text-sm text-muted-foreground">
                    “International exchange, a great stimulus” — a newspaper feature on Rimsha
                    training with the table tennis club at Fukuchiyama Seibi High School (second
                    from left).
                  </p>
                </figcaption>
              </figure>
            </Glide>
          </div>

          {/* Table tennis story */}
          <Rise
            delay={0.1}
            className="flex flex-col justify-between gap-10 bg-background p-6 md:col-span-5 md:p-10"
          >
            <div className="flex items-center justify-between">
              <span className="border border-signature px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-signature">
                Sport
              </span>
              <span className="relative h-10 w-10 rounded-full bg-signature">
                <span className="absolute -right-1 bottom-0 h-3 w-3 rounded-full bg-foreground" />
              </span>
            </div>
            <div>
              <h3 className="display-lg">Elite table tennis</h3>
              <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
                {beyondTheBrief.tableTennis.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </div>
          </Rise>

          <Rise delay={0.2} className="grid grid-cols-2 gap-px bg-border md:col-span-5">
            <div className="bg-background p-6 md:p-8">
              <p className="font-heavy text-5xl text-signature md:text-6xl">1 yr</p>
              <p className="mt-3 text-sm text-muted-foreground">
                Living, training &amp; competing in Japan
              </p>
            </div>
            <div className="bg-background p-6 md:p-8">
              <p className="font-heavy text-5xl text-signature md:text-6xl">3</p>
              <p className="mt-3 text-sm text-muted-foreground">
                Levels represented: school, city, country
              </p>
            </div>
          </Rise>

          {/* Record */}
          <div className="group relative overflow-hidden bg-background p-6 md:col-span-12 md:p-12">
            <div className="grid items-center gap-12 md:grid-cols-12">
              <Rise className="md:col-span-7">
                <span className="inline-flex items-center gap-3 rounded-full border border-signature py-1.5 pl-1.5 pr-4">
                  <span className="flex h-9 items-center rounded-full bg-foreground px-3 font-heavy text-lg text-background">
                    10<span className="text-signature">h</span>
                  </span>
                  <span className="eyebrow">Non-stop</span>
                </span>
                <h3 className="mt-8 font-heavy text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92]">
                  India Book of Records <span className="text-signature">· 2012</span>
                </h3>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-foreground/80">
                  {beyondTheBrief.hulaHoop}
                </p>
              </Rise>
              <Glide from="right" className="mx-auto w-64 md:col-span-5 md:w-80">
                <figure
                  data-cursor="card"
                  data-cursor-color="red"
                  data-cursor-label="RECORD · 2012"
                >
                  <EditorialFrame
                    index={beyondTheBrief.figures.hulaHoop.index}
                    meta={beyondTheBrief.figures.hulaHoop.meta}
                    frameClassName="aspect-[3/4]"
                  >
                    <img
                      src={hulaHoop.url}
                      alt="Young Rimsha hula-hooping during her ten-hour India Book of Records attempt in 2012"
                      loading="lazy"
                      className="h-full w-full object-cover object-[50%_60%] transition-transform duration-1000 ease-expo group-hover/frame:scale-105"
                    />
                  </EditorialFrame>
                </figure>
              </Glide>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
