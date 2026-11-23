import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { contact } from "@/content/portfolio";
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

/** Separate scroll, mask and magnetic layers keep every transform independent. */
function KineticLine({ text, drift }: { text: string; drift: MotionValue<number> }) {
  const reduce = useContactReducedMotion();
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFine(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 150, damping: 15, mass: 0.6 };
  const x = useSpring(mx, spring);
  const y = useSpring(my, spring);
  const rotateY = useTransform(x, [-24, 24], [-5, 5]);
  const rotateX = useTransform(y, [-14, 14], [6, -6]);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 24);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 14);
  };
  const reset = () => { mx.set(0); my.set(0); };

  return (
    <motion.div
      initial={reduce ? false : "hidden"}
      whileInView="show"
      {...(reduce ? { animate: "show" } : {})}
      viewport={CONTACT_VIEWPORT}
      variants={reduce ? still : stage.words}
      className="max-w-full"
    >
      <motion.div style={{ x: reduce ? 0 : drift }} viewport={CONTACT_VIEWPORT}>
        <motion.div
          drag={reduce || !fine ? false : "x"}
          dragSnapToOrigin
          dragElastic={0.2}
          dragTransition={{ bounceStiffness: 260, bounceDamping: 12 }}
          onPointerMove={onMove}
          onPointerLeave={reset}
          data-cursor="text"
          style={reduce ? {} : { x, y, rotateX, rotateY, transformPerspective: 800 }}
          whileHover={{ scale: reduce ? 1 : 1.01 }}
          viewport={CONTACT_VIEWPORT}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          className="contact-display flex w-fit max-w-full select-none flex-wrap gap-x-[0.22em] font-heavy uppercase leading-[0.98] tracking-normal text-foreground"
          aria-label={`${text}.`}
        >
          {text.split(" ").map((word, i, words) => (
            <span key={`${word}-${i}`} className="-my-[0.12em] overflow-hidden py-[0.12em]" aria-hidden="true">
              <motion.span variants={reduce ? still : stage.word} viewport={CONTACT_VIEWPORT} className="inline-block origin-bottom-left">
                {word}{i === words.length - 1 ? "." : ""}
              </motion.span>
            </span>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function CopyEmail() {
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
      aria-label={copied ? "Email copied" : "Copy email address"}
      className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:bg-foreground hover:text-background"
    >
      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
      {copied ? "Copied" : "Copy"}
    </Button>
  );
}

const footerLink = "link-underline inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-foreground transition-colors hover:text-signature focus-visible:text-signature";

export function ContactFooter() {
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
            {contact.statement.map((line, i) => <KineticLine key={line.text} text={line.text} drift={i === 0 ? left : right} />)}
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
            <motion.a variants={reduce ? still : stage.item} viewport={CONTACT_VIEWPORT} href={contact.cv} target="_blank" rel="noreferrer" className={footerLink}>
              Resume / CV <ArrowUpRight className="h-3.5 w-3.5" />
            </motion.a>
            <motion.span variants={reduce ? still : stage.item} viewport={CONTACT_VIEWPORT} className="font-mono text-xs text-muted-foreground">© {new Date().getFullYear()} Rimsha Khan</motion.span>
          </motion.div>
          <motion.div variants={reduce ? still : stage.item} viewport={CONTACT_VIEWPORT} initial="rest" whileHover="hover" animate="rest" className="self-start sm:self-auto">
            <Button variant="ghost" type="button" onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" })} className={footerLink}>
              Back to the top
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
