import type { RefObject } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Paddle } from "./Paddle";

/** Scroll-scrubbed props for Beyond the Brief: ball rests left, racket right, they converge into a smash at the
 *  section's exit. Every transform is driven by scroll progress, so scrolling up rewinds it. Never locks scroll. */
export function SmashTransition({ target, reduced }: { target: RefObject<HTMLElement | null>; reduced: boolean }) {
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 150, damping: 24, mass: 0.4 });

  const layer = useTransform(p, [0.06, 0.12, 0.88, 0.95], [0, 1, 1, 0]);
  const ballX = useTransform(p, [0.1, 0.2, 0.68, 0.8, 0.88], ["-12vw", "0vw", "0vw", "42vw", "-60vw"]);
  const ballY = useTransform(p, [0.68, 0.74, 0.8, 0.88], ["0vh", "-8vh", "0vh", "22vh"]);
  const ballScale = useTransform(p, [0.8, 0.88], [1, 1.7]);
  const padX = useTransform(p, [0.1, 0.2, 0.68, 0.8], ["14vw", "0vw", "0vw", "-38vw"]);
  const padRot = useTransform(p, [0.68, 0.8, 0.88], [18, -12, -40]);
  const padScale = useTransform(p, [0.8, 0.88], [1, 1.08]);
  const ring = useTransform(p, [0.8, 0.84, 0.9], [0.2, 1, 2.4]);
  const ringOp = useTransform(p, [0.79, 0.81, 0.9], [0, 1, 0]);

  if (reduced) return null;
  return (
    <motion.div aria-hidden="true" style={{ opacity: layer }}
      className="pointer-events-none fixed inset-0 z-20 overflow-x-clip [will-change:opacity]">
      <motion.span style={{ x: ballX, y: ballY, scale: ballScale }}
        className="absolute left-[4vw] top-1/2 block h-4 w-4 rounded-full bg-white shadow-[inset_-3px_-3px_6px_rgba(0,0,0,0.25)] [will-change:transform] sm:h-7 sm:w-7">
        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#ef4444]/70" />
      </motion.span>
      <motion.div style={{ x: padX, rotate: padRot, scale: padScale }}
        className="absolute right-[4vw] top-[48%] w-16 origin-bottom -translate-y-1/2 [will-change:transform] sm:w-32">
        <Paddle className="h-auto w-full" />
      </motion.div>
      <motion.span style={{ scale: ring, opacity: ringOp }}
        className="absolute left-1/2 top-1/2 -ml-16 -mt-16 block h-32 w-32 rounded-full border-2 border-[#ef4444] shadow-[0_0_0_10px_rgba(255,255,255,0.08)] [will-change:transform,opacity]" />
    </motion.div>
  );
}
