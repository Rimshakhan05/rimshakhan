import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationControls,
  type LegacyAnimationControls as AnimationControls,
  useScroll,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { useContent } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Shape, type ShapeKind } from "./GeoShape";
import { CONTACT_VIEWPORT, stage } from "./motion";

function useContactReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

const still: Variants = {
  hidden: { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, scaleX: 1 },
  show: { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, scaleX: 1 },
};

const MOTIF: ShapeKind[] = ["petal", "ring", "dots", "square"];

const ANCHORS = new Set(["BRIEF", "STRATEGY", "STRATÉGIE"]);
const PLAY_SPRING = { type: "spring", stiffness: 320, damping: 14 } as const;
/** Deterministic per-letter tilt so server and client render identically. */
const tilt = (n: number) => ((Math.sin(n * 12.9898) * 43758.5453) % 1) * 10;

const charVariants: Variants = {
  hidden: (n: number) => ({ y: 40, opacity: 0, rotate: tilt(n), scaleY: 1.25 }),
  show: { y: 0, opacity: 1, rotate: 0, scaleY: 1, transition: { type: "spring", stiffness: 260, damping: 16 } },
};

function Letter({ ch, n, anchor, reduce, register }: {
  ch: string; n: number; anchor: boolean; reduce: boolean; register: (n: number, c: AnimationControls) => void;
}) {
  const controls = useAnimationControls();
  useEffect(() => register(n, controls), [n, controls, register]);
  return (
    <motion.span custom={n} variants={reduce ? still : charVariants} className="inline-block origin-bottom">
      <motion.span data-char={n} animate={controls} className="inline-block origin-bottom">
        {anchor && !reduce ? (
          <motion.span className="inline-block origin-bottom"
            animate={{ y: [0, -5, 0], rotate: [-3, 3, -3], scaleY: [1, 1.08, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: (n % 9) * 0.12 }}>
            {ch}
          </motion.span>
        ) : ch}
      </motion.span>
    </motion.span>
  );
}

/** Character-split headline: elastic entrance, ambient anchor words, and letter "play" on hover/touch. */
function KineticLine({ text, drift }: { text: string; drift: MotionValue<number> }) {
  const reduce = useContactReducedMotion();
  const controls = useRef(new Map<number, AnimationControls>());
  const last = useRef(-1);
  const register = useCallback((n: number, c: AnimationControls) => { controls.current.set(n, c); }, []);

  const play = (n: number) => {
    if (reduce || n === last.current) return;
    last.current = n;
    [n - 1, n, n + 1].forEach((k) => {
      const c = controls.current.get(k);
      if (!c) return;
      const main = k === n;
      const dir = k % 2 ? 1 : -1;
      void c.start({ y: main ? -12 : -5, scaleY: main ? 1.18 : 1.07, scaleX: main ? 0.92 : 0.97, rotate: (main ? 8 : 3) * dir, color: "#ef4444", transition: PLAY_SPRING })
        .then(() => c.start({ y: 0, scaleY: 1, scaleX: 1, rotate: 0, color: "#0a0a0a", transition: PLAY_SPRING, transitionEnd: { color: "" } }));
    });
  };
  const hit = (x: number, y: number) => {
    const el = document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-char]");
    if (el) play(Number(el.dataset["char"]));
  };

  let n = 0;
  return (
    <motion.div style={{ x: reduce ? 0 : drift }} className="max-w-full">
      <motion.div
        initial={reduce ? false : "hidden"}
        whileInView="show"
        {...(reduce ? { animate: "show" } : {})}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ staggerChildren: 0.025 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.025 } } }}
        onPointerMove={(e) => { if (e.pointerType === "mouse") hit(e.clientX, e.clientY); }}
        onPointerLeave={() => { last.current = -1; }}
        onTouchStart={(e) => { const t = e.touches[0]; if (t) hit(t.clientX, t.clientY); }}
        onTouchMove={(e) => { const t = e.touches[0]; if (t) hit(t.clientX, t.clientY); }}
        onTouchEnd={() => { last.current = -1; }}
        data-cursor="text"
        className="contact-display flex w-fit max-w-full select-none flex-wrap gap-x-[0.22em] font-heavy uppercase leading-[0.98] tracking-normal text-foreground"
        aria-label={`${text}.`}
      >
        {text.split(" ").map((word, i, words) => {
          const clean = word.replace(/[^\p{L}']/gu, "").toUpperCase();
          const anchor = ANCHORS.has(clean);
          const chars = [...word + (i === words.length - 1 ? "." : "")];
          return (
            <span key={`${word}-${i}`} aria-hidden="true"
              className={cn("inline-block whitespace-nowrap", anchor && "contact-anchor")}>
              {chars.map((ch) => { const k = n++; return <Letter key={k} ch={ch} n={k} anchor={anchor && ch !== "."} reduce={reduce} register={register} />; })}
            </span>
          );
        })}
      </motion.div>
    </motion.div>
  );
}

function CopyEmail() {
  const { contact, ui } = useContent();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };
  return (
    <Button variant="ghost" type="button" onClick={copy}
      aria-label={copied ? ui.copiedAria : ui.copyAria}
      className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:bg-foreground hover:text-background"
    >
      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
      {copied ? ui.copied : ui.copy}
    </Button>
  );
}

const footerLink = "link-underline inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-foreground transition-colors hover:text-signature focus-visible:text-signature";

export function ContactFooter() {
  const { contact, ui } = useContent();
  const footer = useRef<HTMLElement>(null);
  const reduce = useContactReducedMotion();
  const { scrollYProgress } = useScroll({
    target: footer,
    // The finale reaches its resting pose at the actual bottom of the document.
    offset: ["start end", "end end"],
  });
  const left = useTransform(scrollYProgress, [0, 1], [-18, 0]);
  const right = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const reveal = { initial: reduce ? false as const : "hidden", whileInView: "show", ...(reduce ? { animate: "show" } : {}), viewport: CONTACT_VIEWPORT };

  return (
    <motion.footer ref={footer} id="contact" {...reveal}
      className="editorial-container relative overflow-hidden bg-background px-5 pb-10 pt-8 text-foreground sm:px-8 md:px-10 md:pt-10"
    >
      <motion.div variants={reduce ? still : stage.section} viewport={CONTACT_VIEWPORT} className="relative origin-bottom">
        <motion.div {...reveal} className="pointer-events-none absolute -top-8 -mx-6 w-[calc(100%+3rem)] md:-top-10 md:-mx-10 md:w-[calc(100%+5rem)]" aria-hidden="true">
          <motion.div variants={reduce ? still : stage.rule} viewport={CONTACT_VIEWPORT} className="h-px origin-left bg-foreground" />
        </motion.div>

        <div className="flex items-center justify-between gap-4 border-b border-border pb-5 font-mono text-[0.68rem] uppercase tracking-[0.16em]">
          <span className="text-muted-foreground">05 — Contact</span>
          <motion.div {...reveal} variants={stage.bloom} className="flex shrink-0 items-center gap-2 text-foreground" aria-hidden="true">
            {MOTIF.map((kind) => (
              <motion.span key={kind} variants={reduce ? still : stage.shape} viewport={CONTACT_VIEWPORT} className="block h-6 w-6 md:h-9 md:w-9">
                <Shape kind={kind} />
              </motion.span>
            ))}
          </motion.div>
        </div>

        <div className="pt-16 md:pt-24">
          <div className="grid gap-3 md:gap-4">
            {contact.statement.map((line, i) => <KineticLine key={`${i}-${line.text}`} text={line.text} drift={i === 0 ? left : right} />)}
          </div>
        </div>

        <motion.div {...reveal} variants={stage.cascade} className="mt-14 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:flex-wrap md:mt-20">
          <motion.a variants={reduce ? still : stage.item} viewport={CONTACT_VIEWPORT} href={`mailto:${contact.email}`}
            className="link-underline group inline-flex min-h-11 min-w-0 items-center gap-2 break-all text-base font-medium transition-colors hover:text-signature focus-visible:text-signature md:text-lg">
            {contact.email}
            <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </motion.a>
          <motion.div variants={reduce ? still : stage.item} viewport={CONTACT_VIEWPORT}><CopyEmail /></motion.div>
        </motion.div>

        <motion.div {...reveal} className="mt-16 md:mt-24" aria-hidden="true">
          <motion.div variants={reduce ? still : stage.item} viewport={CONTACT_VIEWPORT} className="overflow-hidden border-y border-border py-3">
            <div className={cn("flex w-max gap-5 text-foreground", !reduce && "animate-marquee")}>
              {Array.from({ length: 48 }).map((_, i) => {
                const kind = MOTIF[i % MOTIF.length];
                return kind ? <span key={i} className="block h-3.5 w-3.5 opacity-80"><Shape kind={kind} /></span> : null;
              })}
            </div>
          </motion.div>
        </motion.div>

        <motion.div {...reveal} variants={stage.cascade} className="flex flex-col gap-6 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <motion.div variants={stage.cascade} viewport={CONTACT_VIEWPORT} className="grid gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-x-8">
            <motion.a variants={reduce ? still : stage.item} viewport={CONTACT_VIEWPORT} href={contact.linkedin} target="_blank" rel="noopener noreferrer" className={footerLink}>
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
            </motion.a>
            <motion.div variants={reduce ? still : stage.item} viewport={CONTACT_VIEWPORT} className="flex items-center gap-3">
              <Button asChild variant="ghost" className="link-underline group min-h-11 rounded-none border-b border-foreground px-3 font-mono text-sm font-semibold uppercase tracking-normal text-foreground hover:bg-transparent hover:text-signature active:text-signature">
                <a href={contact.cv} target="_blank" rel="noopener noreferrer" data-cursor="default">
                  {contact.resumeLabel} <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Button>
              <Button asChild variant="ghost" size="icon" className="min-h-11 min-w-11 rounded-none text-foreground hover:bg-transparent hover:text-signature active:text-signature">
                <a href={contact.cv} download="Rimsha_Khan_CV.pdf" aria-label={contact.resumeDownloadLabel} title={contact.resumeDownloadLabel} data-cursor="default">
                  <Download />
                </a>
              </Button>
            </motion.div>
            <motion.span variants={reduce ? still : stage.item} viewport={CONTACT_VIEWPORT} className="font-mono text-xs text-muted-foreground">© {new Date().getFullYear()} Rimsha Khan</motion.span>
          </motion.div>
          <motion.div variants={reduce ? still : stage.item} viewport={CONTACT_VIEWPORT} initial="rest" whileHover="hover" animate="rest" className="self-start sm:self-auto">
            <Button variant="ghost" type="button" onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" })} className={footerLink}>
              {ui.top}
              <motion.span viewport={CONTACT_VIEWPORT} variants={{ rest: { y: 0 }, hover: { y: reduce ? 0 : [0, -5, 0], transition: { duration: 0.45, repeat: reduce ? 0 : Infinity, repeatDelay: 0.15 } } }}>
                <ArrowUp className="h-3.5 w-3.5" />
              </motion.span>
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.footer>
  );
}
