import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, type MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Pop } from "@/content/portfolio";

/**
 * Two-part cursor: an instant centre dot + a spring-lagged ring.
 * Modes are driven by data attributes on the hovered element:
 *   data-cursor="text"                       → signature-red spotlight
 *   data-cursor="card" data-cursor-color=pop → tinted pill with label
 *   data-cursor-label="…"                    → pill label (default VIEW PROJECT)
 * Links and buttons get a compact "link" mode automatically.
 */
type Mode = "default" | "text" | "card" | "link";

const pillBg: Record<Pop, string> = {
  pink: "bg-pop-pink text-background",
  yellow: "bg-pop-yellow text-background",
  red: "bg-pop-red text-foreground",
};

const SIZES: Record<Mode, { w: number; h: number }> = {
  default: { w: 36, h: 36 },
  link: { w: 56, h: 56 },
  text: { w: 140, h: 140 },
  card: { w: 148, h: 40 },
};
/** The measured label includes its px-4 padding; reserve a small rounding margin. */
const PILL_PAD_X = 0;
const PILL_MIN_W = 96;

const POPS: Pop[] = ["pink", "yellow", "red"];

/** Light islands (white / stone sections) flip the cursor to dark ink. */
type Tone = "dark" | "light";
const LIGHT_SECTIONS = '.theme-light, html[data-page-tone="light"] main';

// translate3d keeps the follower on the compositor; -50% centres it on the pointer.
const centred = ({ x, y, scale }: { x?: unknown; y?: unknown; scale?: unknown }) =>
  `translate3d(${x}, ${y}, 0) translate(-50%, -50%) scale(${scale ?? 1})`;

function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return fine;
}

export function CustomCursor() {
  const enabled = useFinePointer();
  return <>{enabled && <CursorLayer />}<TouchIndicator /></>;
}

/** Passive touch listeners never capture gestures or prevent browser scrolling. */
export function TouchIndicator() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let release: ReturnType<typeof setTimeout> | undefined;
    const move = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      clearTimeout(release);
      x.set(touch.clientX);
      y.set(touch.clientY);
      setVisible(true);
    };
    const end = () => {
      clearTimeout(release);
      release = setTimeout(() => setVisible(false), 180);
    };
    window.addEventListener("touchstart", move, { passive: true });
    window.addEventListener("touchmove", move, { passive: true });
    window.addEventListener("touchend", end, { passive: true });
    window.addEventListener("touchcancel", end, { passive: true });
    return () => {
      clearTimeout(release);
      window.removeEventListener("touchstart", move);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("touchend", end);
      window.removeEventListener("touchcancel", end);
    };
  }, [x, y]);
  return <motion.div aria-hidden="true" data-touch-indicator data-active={visible}
    className="touch-indicator pointer-events-none fixed left-0 top-0 z-[102] grid h-9 w-9 place-items-center rounded-full"
    style={{ x, y }} transformTemplate={centred} initial={false}
    animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 1.3 }} transition={{ duration: 0.25 }}>
    <span className="h-1.5 w-1.5 rounded-full bg-signature" />
  </motion.div>;
}

function CursorLayer() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.6 });

  const [mode, setMode] = useState<Mode>("default");
  const [label, setLabel] = useState("VIEW PROJECT");
  const [pop, setPop] = useState<Pop>("pink");
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [tone, setTone] = useState<Tone>("dark");
  const lastEl = useRef<Element | null>(null);

  useEffect(() => {
    document.documentElement.classList.add("custom-cursor");

    const resolve = (target: EventTarget | null) => {
      if (target instanceof Element) setTone(target.closest(LIGHT_SECTIONS) ? "light" : "dark");
      const el = target instanceof Element ? target.closest("[data-cursor], a, button") : null;
      if (el === lastEl.current) return;
      lastEl.current = el;
      if (!el) return setMode("default");
      const kind = el.getAttribute("data-cursor");
      if (kind === "default") return setMode("default");
      if (kind === "text") return setMode("text");
      if (kind === "card") {
        const c = el.getAttribute("data-cursor-color") as Pop | null;
        setPop(c && POPS.includes(c) ? c : "pink");
        setLabel(el.getAttribute("data-cursor-label") ?? "VIEW PROJECT");
        return setMode("card");
      }
      setMode("link");
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      resolve(e.target);
    };
    // Content can scroll under a still pointer; re-check what sits beneath it.
    const onScroll = () => resolve(document.elementFromPoint(x.get(), y.get()));
    const leave = () => setVisible(false);
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      document.documentElement.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  const size = SIZES[mode];

  return (
    <>
      <Ring
        x={ringX}
        y={ringY}
        mode={mode}
        tone={tone}
        pop={pop}
        label={label}
        size={size}
        visible={visible}
        pressed={pressed}
      />
      <motion.div
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed left-0 top-0 z-[101] h-1.5 w-1.5 rounded-full will-change-transform",
          mode === "link" ? "bg-signature" : tone === "light" ? "bg-background" : "bg-foreground",
          (mode === "card" || !visible) && "opacity-0",
        )}
        style={{ x, y }}
        transformTemplate={centred}
      />
    </>
  );
}

function Ring({
  x,
  y,
  mode,
  tone,
  pop,
  label,
  size,
  visible,
  pressed,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  mode: Mode;
  tone: Tone;
  pop: Pop;
  label: string;
  size: { w: number; h: number };
  visible: boolean;
  pressed: boolean;
}) {
  const labelRef = useRef<HTMLSpanElement>(null);
  const [labelW, setLabelW] = useState(0);
  // The pill grows to fit its label, so long labels never clip or wrap.
  useLayoutEffect(() => {
    if (labelRef.current) setLabelW(labelRef.current.offsetWidth);
  }, [label]);
  const box = mode === "card" ? { w: Math.max(PILL_MIN_W, labelW + PILL_PAD_X + 2), h: size.h } : size;
  return (
    <motion.div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center overflow-hidden rounded-full will-change-transform",
        mode === "default" && "cursor-ring-default",
        mode === "link" && "cursor-ring-link",
        mode === "text" && "cursor-ring-text",
        mode === "card" && cn("cursor-ring-card", pillBg[pop]),
      )}
      data-tone={tone}
      style={{ x, y }}
      transformTemplate={centred}
      initial={false}
      animate={{
        width: box.w,
        height: box.h,
        opacity: visible ? 1 : 0,
        scale: pressed ? 0.82 : 1,
      }}
      transition={{
        type: "spring",
        stiffness: 420,
        damping: 34,
        mass: 0.7,
        opacity: { duration: 0.2 },
      }}
    >
      <motion.span
        ref={labelRef}
        className="inline-flex w-auto min-w-fit shrink-0 items-center justify-center whitespace-nowrap px-4 py-1.5 font-mono text-[0.68rem] font-medium leading-none"
        initial={false}
        animate={{ opacity: mode === "card" ? 1 : 0, y: mode === "card" ? 0 : 6 }}
        transition={{ duration: 0.25, delay: mode === "card" ? 0.08 : 0 }}
      >
        {label}
      </motion.span>
    </motion.div>
  );
}
