import type { Transition, Variants } from "framer-motion";

/** Shared scroll-reveal settings: fire once, as soon as 15% of the block is on screen. */
export const VIEWPORT = { once: true, amount: 0.15 } as const;
/** Tall full-section wrappers need a smaller threshold so they fire as soon as they enter. */
export const SECTION_VIEWPORT = { once: true, amount: 0.02 } as const;

export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;
const expo = (duration: number, delay = 0): Transition => ({ duration, delay, ease: EASE_EXPO });
export const SNAPPY_SPRING: Transition = { type: "spring", stiffness: 120, damping: 20 };

const stagger = (each: number, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: each, delayChildren } },
});

/** Hero → Profile: architectural curtain rise. */
export const curtain = {
  section: {
    hidden: { y: 70, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { ...expo(1.1), staggerChildren: 0.12, delayChildren: 0.25 } },
  } satisfies Variants,
  item: {
    hidden: { y: 40, opacity: 0 },
    show: { y: 0, opacity: 1, transition: expo(0.9) },
  } satisfies Variants,
  list: stagger(0.12, 0.1),
};

/** Profile → Selected Work: vertical clip mask + scale-in. */
export const maskScale = {
  header: {
    hidden: { clipPath: "inset(100% 0% 0% 0%)" },
    show: { clipPath: "inset(0% 0% 0% 0%)", transition: expo(1.1) },
  } satisfies Variants,
  list: stagger(0.09),
  item: {
    hidden: { scale: 0.94, opacity: 0 },
    show: { scale: 1, opacity: 1, transition: expo(0.9) },
  } satisfies Variants,
};

/** Selected Work → Beyond the Brief: horizontal wipe + opposing glides. */
export const wipe = {
  section: {
    hidden: { clipPath: "inset(0% 100% 0% 0%)" },
    show: { clipPath: "inset(0% 0% 0% 0%)", transition: expo(1.2) },
  } satisfies Variants,
  fromLeft: {
    hidden: { x: -50, opacity: 0 },
    show: { x: 0, opacity: 1, transition: expo(1.1, 0.2) },
  } satisfies Variants,
  fromRight: {
    hidden: { x: 50, opacity: 0 },
    show: { x: 0, opacity: 1, transition: expo(1.1, 0.2) },
  } satisfies Variants,
  rise: {
    hidden: { y: 30, opacity: 0 },
    show: { y: 0, opacity: 1, transition: expo(0.9, 0.15) },
  } satisfies Variants,
};

/** Beyond the Brief → Skills & footer: architectural drop + row cascade. */
export const drop = {
  block: {
    hidden: { y: -30, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { ...SNAPPY_SPRING, staggerChildren: 0.05, delayChildren: 0.1 } },
  } satisfies Variants,
  row: {
    hidden: { y: -18, opacity: 0 },
    show: { y: 0, opacity: 1, transition: SNAPPY_SPRING },
  } satisfies Variants,
};
