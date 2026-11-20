import { useRef, useState, type PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { contact, popText, type Pop } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { Shape, type ShapeKind } from "./GeoShape";
import { SECTION_VIEWPORT, stage } from "./motion";

const MOTIF: { kind: ShapeKind; color: string }[] = [
  { kind: "petal", color: "text-pop-pink" },
  { kind: "ring", color: "text-pop-red" },
  { kind: "dots", color: "text-pop-yellow" },
  { kind: "square", color: "text-pop-green" },
];

/** A display line that leans toward the pointer, loosens its tracking on hover and can be tugged sideways. */
function KineticLine({ text, pop }: { text: string; pop: Pop }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 150, damping: 15, mass: 0.6 };
  const x = useSpring(mx, spring);
  const y = useSpring(my, spring);
  const rotateY = useTransform(x, [-24, 24], [-8, 8]);
  const rotateX = useTransform(y, [-14, 14], [10, -10]);

  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 48);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 28);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      drag={reduce ? false : "x"}
      dragSnapToOrigin
      dragElastic={0.2}
      dragTransition={{ bounceStiffness: 260, bounceDamping: 12 }}
      className="w-fit max-w-full cursor-grab select-none active:cursor-grabbing"
    >
      <motion.span
        onPointerMove={onMove}
        onPointerLeave={reset}
        data-cursor="text"
        style={{ x, y, rotateX, rotateY, transformPerspective: 800 }}
        initial={{ letterSpacing: "-0.035em" }}
        whileHover={{ letterSpacing: reduce ? "-0.035em" : "0.01em" }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="block font-heavy text-[clamp(2.6rem,6.4vw,7.75rem)] uppercase leading-[0.92] text-foreground"
      >
        {text}
        <span className={popText[pop]}>.</span>
      </motion.span>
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
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Email copied" : "Copy email address"}
      className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:bg-foreground hover:text-background"
    >
      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

const footerLink =
  "inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-foreground underline decoration-foreground/35 decoration-1 underline-offset-[6px] transition-colors hover:decoration-foreground";

export function ContactFooter() {
  const headline = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: headline,
    offset: ["start end", "center center"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);

  return (
    <motion.footer
      id="contact"
      variants={stage.section}
      initial="hidden"
      whileInView="show"
      viewport={SECTION_VIEWPORT}
      className="overflow-hidden border-t border-border px-6 pb-10 pt-8 md:px-10 md:pt-10"
    >
      {/* Status bar */}
      <motion.div
        variants={stage.item}
        className="flex flex-col gap-4 border-b border-border pb-5 font-mono text-[0.68rem] uppercase tracking-[0.16em] md:flex-row md:items-center md:justify-between"
      >
        <span className="text-muted-foreground">05 — Contact</span>
        <span className="flex flex-wrap items-center gap-x-4 gap-y-2 text-foreground">
          <span className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pop-green opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-pop-green" />
            </span>
            {contact.status.based}
          </span>
          <span className="h-3 w-px bg-border" aria-hidden="true" />
          <span>{contact.status.open}</span>
        </span>
        <span className="flex items-center gap-1.5" aria-hidden="true">
          {MOTIF.map((m, i) => (
            <span
              key={m.kind}
              className={cn("block h-4 w-4 animate-hoop", m.color)}
              style={{ animationDuration: `${8 + i * 2}s` }}
            >
              <Shape kind={m.kind} />
            </span>
          ))}
        </span>
      </motion.div>

      {/* Oversized statement */}
      <motion.div variants={stage.item} className="pt-20 md:pt-32">
        <motion.div ref={headline} style={{ scale, transformOrigin: "0% 50%" }}>
          {contact.statement.map((l) => (
            <KineticLine key={l.text} text={l.text} pop={l.pop} />
          ))}
        </motion.div>
      </motion.div>

      {/* Email — same spot beneath the headline, quieter size */}
      <motion.div
        variants={stage.item}
        className="mt-14 flex flex-wrap items-center gap-4 md:mt-20"
      >
        <a
          href={`mailto:${contact.email}`}
          className="link-underline group inline-flex items-center gap-2 break-all text-base font-medium md:text-lg"
        >
          {contact.email}
          <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
        <CopyEmail />
      </motion.div>

      {/* Geometric strip */}
      <motion.div
        variants={stage.item}
        aria-hidden="true"
        className="mt-16 overflow-hidden border-y border-border py-3 md:mt-24"
      >
        <div className="animate-marquee flex w-max gap-5">
          {Array.from({ length: 48 }).map((_, i) => {
            const m = MOTIF[i % MOTIF.length] as (typeof MOTIF)[number];
            return (
              <span key={i} className={cn("block h-3.5 w-3.5 opacity-80", m.color)}>
                <Shape kind={m.kind} />
              </span>
            );
          })}
        </div>
      </motion.div>

      {/* Links row */}
      <motion.div
        variants={stage.item}
        className="flex flex-col gap-6 pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className={footerLink}>
            LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a href={contact.cv} target="_blank" rel="noreferrer" className={footerLink}>
            Resume / CV <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <span className="font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} Rimsha Khan
          </span>
        </div>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={cn(footerLink, "group self-start sm:self-auto")}
        >
          Back to the top
          <ArrowUp className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5" />
        </button>
      </motion.div>
    </motion.footer>
  );
}
