import type { Transition, Variants } from "framer-motion";

/** Shared scroll-reveal settings: replay in both directions, as soon as 20% of the block is on screen. */
export const VIEWPORT = { once: false, amount: 0.2 } as const;
/** Tall full-section wrappers need a smaller threshold so they fire as soon as they enter. */
export const SECTION_VIEWPORT = { once: false, amount: 0.02 } as const;

export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;
const expo = (duration: number, delay = 0): Transition => ({ duration, delay, ease: EASE_EXPO });
export const SNAPPY_SPRING: Transition = { type: "spring", stiffness: 120, damping: 20 };
/** Bouncy spring for the Skills pill cascade. */
export const ELASTIC_SPRING: Transition = { type: "spring", stiffness: 180, damping: 14 };

const stagger = (each: number, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: each, delayChildren } },
});

/** Hero → Profile: 3D perspective curtain lift that snaps flat; rows slice in from the left. */
export const curtain = {
  section: {
    hidden: { rotateX: 8, y: 90, scale: 0.95, opacity: 0 },
    show: {
      rotateX: 0,
      y: 0,
      scale: 1,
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

/** Profile → Selected Work: diagonal split-shutter (red blade leads the content) + spring cards. */
export const shutter = {
  blade: {
    hidden: { clipPath: "polygon(0% 0%, 0% 0%, -35% 100%, -35% 100%)" },
    show: { clipPath: "polygon(0% 0%, 135% 0%, 100% 100%, 0% 100%)", transition: expo(1.1) },
  } satisfies Variants,
  content: {
    hidden: { clipPath: "polygon(0% 0%, 0% 0%, -35% 100%, -35% 100%)" },
    show: {
      clipPath: "polygon(0% 0%, 135% 0%, 100% 100%, 0% 100%)",
      transition: expo(1.25, 0.18),
    },
  } satisfies Variants,
  list: stagger(0.1),
  card: {
    hidden: { y: 80, rotate: -1.5, opacity: 0 },
    show: {
      y: 0,
      rotate: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 110, damping: 16 },
    },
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
