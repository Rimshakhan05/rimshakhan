import { useState } from "react";
import { motion } from "framer-motion";
import portrait from "@/assets/rimsha_graduation.jpg.asset.json";
import { PROFILE_ASSEMBLY_VIEWPORT, profileAssembly } from "./motion";

/** Static crops share one full-size image; the final original removes all compositing seams. */
export function PortraitAssembly() {
  const [assembled, setAssembled] = useState(false);
  return (
    <motion.div initial="hidden" whileInView="show" viewport={PROFILE_ASSEMBLY_VIEWPORT}
      variants={profileAssembly.tiles} className="relative mx-auto w-full max-w-md"
      data-portrait-assembled={assembled} data-cursor="card" data-cursor-color="pink" data-cursor-label="HELLO, I’M RIMSHA">
      <img src={portrait.url} alt="Rimsha Khan at her graduation, raising her cap" loading="lazy"
        className={`profile-portrait block h-auto w-full ${assembled ? "opacity-100" : "opacity-0"}`} />
      {!assembled && Array.from({ length: 9 }, (_, i) => {
        const row = Math.floor(i / 3);
        const column = i % 3;
        return (
          <motion.div key={i} custom={i} variants={profileAssembly.tile}
            onAnimationComplete={(definition) => { if (i === 8 && definition === "show") setAssembled(true); }}
            className="pointer-events-none absolute inset-0 will-change-[transform,opacity]"
            style={{ clipPath: `inset(${row * 100 / 3}% ${(2 - column) * 100 / 3}% ${(2 - row) * 100 / 3}% ${column * 100 / 3}%)`, transformOrigin: `${(column + 0.5) * 100 / 3}% ${(row + 0.5) * 100 / 3}%` }}
            aria-hidden="true">
            <img src={portrait.url} alt="" className="profile-portrait block h-auto w-full" />
            <motion.span variants={{ hidden: { opacity: 0.6 }, show: { opacity: 0, transition: { duration: 1.65 } } }}
              className="absolute border border-background"
              style={{ top: `${row * 100 / 3}%`, left: `${column * 100 / 3}%`, width: `${100 / 3}%`, height: `${100 / 3}%` }} />
          </motion.div>
        );
      })}
    </motion.div>
  );
}