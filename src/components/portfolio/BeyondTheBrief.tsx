import newspaper from "@/assets/japan_newspaper_feature.jpg.asset.json";
import hulaHoop from "@/assets/hula_hoop_record_2012.png.asset.json";
import { useContent } from "@/lib/i18n";
import { SmashTransition } from "./SmashTransition";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

type Card = { id: string; label: string; img: string; alt: string; pos: string; stats: string[]; story: string[] };

function buildCards({ beyondTheBrief, storyCopy }: ReturnType<typeof useContent>): Card[] {
  return [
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
}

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
  const { storyCopy } = useContent();
  return (
    <button
      type="button"
      style={{ height: "100%" }}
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
          className="absolute inset-0 flex flex-col overflow-y-auto bg-foreground p-6 text-background [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-8"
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

function FloatCard({ card, i, p, reduced }: { card: Card; i: number; p: MotionValue<number>; reduced: boolean }) {
  const left = i === 0;
  const [hover, setHover] = useState(false);
  const par = useTransform(p, [0, 1], left ? [40, -40] : [-30, 50]);
  const enterFrom = left ? { x: -40, y: 70, rotate: -3, opacity: 0 } : { x: 40, y: 110, rotate: 3, opacity: 0 };
  const enterTo = { x: 0, y: 0, rotate: left ? -1 : 1, opacity: 1 };
  return (
    <motion.div
      style={reduced ? {} : { y: par }}
      className={`relative mx-auto w-full max-w-md md:mx-0 md:max-w-none md:w-[48%] lg:w-[49%] ${left ? "md:mr-auto" : "md:ml-auto md:mt-28"}`}
    >
      <motion.div
        initial={reduced ? false : enterFrom}
        whileInView={enterTo}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: left ? 0 : 0.12 }}
      >
        <motion.div
          onHoverStart={() => setHover(true)}
          onHoverEnd={() => setHover(false)}
          animate={reduced || hover ? { y: 0 } : { y: [0, -10, 0] }}
          transition={reduced || hover ? { duration: 0.4 } : { duration: left ? 4.5 : 5.2, repeat: Infinity, ease: "easeInOut" }}
          className="aspect-[4/5] min-h-[420px] sm:min-h-[480px] md:min-h-[540px] lg:min-h-[600px]"
        >
          <FlipCard card={card} reduced={reduced} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function BeyondTheBrief() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReduced();
  const content = useContent();
  const { storyCopy } = content;
  const cards = buildCards(content);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const titleOpacity = useTransform(scrollYProgress, [0.15, 0.4], [1, 0.18]);
  const titleScale = useTransform(scrollYProgress, [0.15, 0.4], [1, 0.96]);

  return (
    <section ref={ref} id="beyond" className="relative pb-28 pt-24 text-foreground md:pb-40 md:pt-32">
      <SmashTransition target={ref} reduced={reduced} />
      <div className="sticky top-28 z-0 h-0 pointer-events-none px-5">
        <motion.div style={reduced ? {} : { opacity: titleOpacity, scale: titleScale }} className="text-center">
          <p className="eyebrow mb-5"><span className="text-signature">03</span> — {storyCopy.flip.kicker}</p>
          <h2 className="display-xl mx-auto max-w-[14ch]">{storyCopy.flip.title}</h2>
        </motion.div>
      </div>
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-10 px-6 pt-[60svh] md:flex-row md:items-start md:gap-0 lg:px-12">
        {cards.map((c, i) => <FloatCard key={c.id} card={c} i={i} p={scrollYProgress} reduced={reduced} />)}
      </div>
    </section>
  );
}
