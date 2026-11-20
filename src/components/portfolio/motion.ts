import type { Transition, Variants } from "framer-motion";

/** Shared scroll-reveal settings: replay in both directions, as soon as 20% of the block is on screen. */
export const VIEWPORT = { once: false, amount: 0.2 } as const;
/** Tall full-section wrappers need a smaller threshold so they fire as soon as they enter. */
export const SECTION_VIEWPORT = { once: false, amount: 0.02 } as const;
/** Work starts at the viewport edge, with no delayed second heading observer. */
export const WORK_VIEWPORT = { once: false, amount: 0.02, margin: "0px 0px -50px 0px" } as const;
export const WORK_TRANSITION: Transition = { duration: 0.45, delay: 0, ease: [0.22, 1, 0.36, 1] };

export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;
const expo = (duration: number, delay = 0): Transition => ({ duration, delay, ease: EASE_EXPO });
export const SNAPPY_SPRING: Transition = { type: "spring", stiffness: 120, damping: 20 };
/** Bouncy spring for the Skills pill cascade. */
export const ELASTIC_SPRING: Transition = { type: "spring", stiffness: 180, damping: 14 };

const stagger = (each: number, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: each, delayChildren } },
});

/** Profile content rises inside a stationary section; no perspective at the Work boundary. */
export const curtain = {
  section: {
    hidden: { y: 30, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: { ...expo(1.2), staggerChildren: 0.12, delayChildren: 0.3 },
    },
  } satisfies Variants,
  item: {
    hidden: { y: 40, opacity: 0 },
    show: { y: 0, opacity: 1, transition: expo(0.9) },
  } satisfies Variants,
  list: stagger(0.14, 0.15),
  row: {
    hidden: { x: -120, opacity: 0, clipPath: "inset(0% 100% 0% 0%)" },
    show: { x: 0, opacity: 1, clipPath: "inset(0% 0% 0% 0%)", transition: expo(1) },
  } satisfies Variants,
};

/** Work uses one transform per content block, never a clipped/transformed section shell. */
export const workEntrance = {
  list: stagger(0.06),
  card: {
    hidden: { y: 30, opacity: 0, transition: WORK_TRANSITION },
    show: {
      y: 0,
      opacity: 1,
      transition: WORK_TRANSITION,
    },
  } satisfies Variants,
};

/** Typography observes each visible text block, independent of tall project shells. */
export const WORK_TEXT_VIEWPORT = { once: false, amount: 0.05 } as const;
export const workTypography = {
  heading: stagger(0.04),
  word: {
    hidden: { y: "110%", rotate: 4, opacity: 0 },
    show: { y: "0%", rotate: 0, opacity: 1, transition: { ...WORK_TRANSITION, duration: 0.5 } },
  } satisfies Variants,
  headline: {
    hidden: { x: -24, opacity: 0 },
    show: { x: 0, opacity: 1, transition: WORK_TRANSITION },
  } satisfies Variants,
  rule: {
    hidden: { scaleX: 0 },
    show: { scaleX: 1, transition: WORK_TRANSITION },
  } satisfies Variants,
  bullets: stagger(0.06),
  bullet: {
    hidden: { y: 16, opacity: 0 },
    show: { y: 0, opacity: 1, transition: WORK_TRANSITION },
  } satisfies Variants,
};

/** Selected Work → Beyond the Brief: scroll-linked centre-out iris + opposing photo flights. */
export const iris = {
  fromLeft: {
    hidden: { x: -90, opacity: 0 },
    show: { x: 0, opacity: 1, transition: expo(1.1, 0.2) },
  } satisfies Variants,
  fromRight: {
    hidden: { x: 90, opacity: 0 },
    show: { x: 0, opacity: 1, transition: expo(1.1, 0.2) },
  } satisfies Variants,
  rise: {
    hidden: { y: 30, opacity: 0 },
    show: { y: 0, opacity: 1, transition: expo(0.9, 0.15) },
  } satisfies Variants,
};

/** Beyond the Brief → Skills: vertical blind drops top-down, then an elastic cascade. */
export const blind = {
  section: {
    hidden: { clipPath: "inset(0% 0% 100% 0%)", y: -40, rotateX: -8 },
    show: { clipPath: "inset(0% 0% 0% 0%)", y: 0, rotateX: 0, transition: expo(1.1) },
  } satisfies Variants,
  block: {
    hidden: { y: -30, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: { ...ELASTIC_SPRING, staggerChildren: 0.045, delayChildren: 0.1 },
    },
  } satisfies Variants,
  pill: {
    hidden: { y: -26, scale: 0.6, opacity: 0 },
    show: { y: 0, scale: 1, opacity: 1, transition: ELASTIC_SPRING },
  } satisfies Variants,
};

/** Skills → Contact: heavy stage curtain pulling up from behind. */
export const stage = {
  section: {
    hidden: { y: 110, scale: 0.96, opacity: 0 },
    show: {
      y: 0,
      scale: 1,
      opacity: 1,
      transition: { ...expo(1.4), staggerChildren: 0.1, delayChildren: 0.35 },
    },
  } satisfies Variants,
  item: {
    hidden: { y: 30, opacity: 0 },
    show: { y: 0, opacity: 1, transition: expo(0.9) },
  } satisfies Variants,
};
