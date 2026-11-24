import newspaper from "@/assets/japan_newspaper_feature.jpg.asset.json";
import hulaHoop from "@/assets/hula_hoop_record_2012.png.asset.json";
import { beyondTheBrief, storyCopy } from "@/content/portfolio";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

type Card = { id: string; label: string; img: string; alt: string; pos: string; stats: string[]; story: string[] };

const cards: Card[] = [
  {
    id: "japan", label: storyCopy.flip.japan, img: newspaper.url, pos: "object-center",
    alt: "Japanese newspaper article featuring Rimsha with her high school table tennis teammates",
    stats: storyCopy.flip.japanStats, story: beyondTheBrief.tableTennis,
  },
  {
    id: "hula", label: storyCopy.flip.hula, img: hulaHoop.url, pos: "object-[50%_60%]",
    alt: "Young Rimsha hula-hooping during her ten-hour India Book of Records attempt in 2012",
    stats: storyCopy.flip.hulaStats, story: [beyondTheBrief.hulaHoop],
  },
];

function useReduced() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setR(m.matches);
    on(); m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return r;
}

function FlipCard({ card, reduced }: { card: Card; reduced: boolean }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      data-cursor="default"
      aria-pressed={flipped}
      aria-label={`${card.label} — ${flipped ? storyCopy.flip.back : storyCopy.flip.front}`}
      onClick={() => setFlipped((f) => !f)}
      className="beyond-flip block w-full text-left outline-none focus-visible:ring-2 focus-visible:ring-signature"
    >
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 24 }}
      >
        <div className="absolute inset-0 overflow-hidden bg-muted [backface-visibility:hidden]" aria-hidden={flipped}>
          <img src={card.img} alt={card.alt} loading="lazy" className={`h-full w-full object-cover [filter:none] ${card.pos}`} />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-foreground/80 to-transparent p-4 pt-16 text-background sm:p-6">
            <p className="font-heavy text-lg leading-tight sm:text-2xl">{card.label}</p>
            <p className="shrink-0 font-mono text-[0.6rem] uppercase tracking-[0.18em]">{storyCopy.flip.front}</p>
          </div>
        </div>
        <div
          className="absolute inset-0 flex flex-col overflow-y-auto bg-foreground p-5 text-background [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-8"
          aria-hidden={!flipped}
        >
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-signature">{card.label}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {card.stats.map((s) => (
              <li key={s} className="border border-signature px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] sm:text-xs">{s}</li>
            ))}
          </ul>
          <div className="mt-4 space-y-3 text-[0.8rem] leading-relaxed sm:text-sm md:text-[0.95rem]">
            {card.story.map((p) => <p key={p}>{p}</p>)}
          </div>
          <p className="mt-auto pt-4 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-background/70">{storyCopy.flip.back}</p>
        </div>
      </motion.div>
    </button>
  );
}

function StackedCard({ card, i, p, reduced }: { card: Card; i: number; p: MotionValue<number>; reduced: boolean }) {
  const enter = i === 0 ? [0.05, 0.35] : [0.45, 0.8];
  const y = useTransform(p, enter, ["110%", "0%"]);
  const recedeScale = useTransform(p, [0.45, 0.8], [1, i === 0 ? 0.94 : 1]);
  const recedeY = useTransform(p, [0.45, 0.8], [0, i === 0 ? -16 : 0]);
  return (
    <motion.div style={reduced ? {} : { y }} className="absolute inset-0 flex items-center justify-center px-5" >
      <motion.div style={reduced ? {} : { scale: recedeScale, y: recedeY }} className="beyond-card-size">
        <FlipCard card={card} reduced={reduced} />
      </motion.div>
    </motion.div>
  );
}

export function BeyondTheBrief() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const titleOpacity = useTransform(scrollYProgress, [0, 0.2, 0.35], [1, 0.25, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 0.35], [1, 0.96]);
  const titleY = useTransform(scrollYProgress, [0, 0.35], [0, -24]);

  const title = (
    <div className="text-center">
      <p className="eyebrow mb-5"><span className="text-signature">03</span> — {storyCopy.flip.kicker}</p>
      <h2 className="display-xl mx-auto max-w-[14ch]">{storyCopy.flip.title}</h2>
    </div>
  );

  if (reduced) {
    return (
      <section id="beyond" className="relative px-5 py-24 text-foreground sm:px-8 md:py-36">
        {title}
        <div className="mt-14 grid justify-items-center gap-10">
          {cards.map((c) => <div key={c.id} className="beyond-card-size"><FlipCard card={c} reduced /></div>)}
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} id="beyond" className="relative h-[320svh] text-foreground">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div
          style={{ opacity: titleOpacity, scale: titleScale, y: titleY }}
          className="pointer-events-none absolute inset-x-0 top-24 z-0 px-5"
        >
          {title}
        </motion.div>
        <div className="absolute inset-0 z-10">
          {cards.map((c, i) => <StackedCard key={c.id} card={c} i={i} p={scrollYProgress} reduced={false} />)}
        </div>
      </div>
    </section>
  );
}
