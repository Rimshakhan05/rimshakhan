import { useEffect, useRef, useState } from "react";
import { motion, useAnimationControls, useInView } from "framer-motion";
import portrait from "@/assets/rimsha_graduation.jpg.asset.json";
import { PROFILE_ASSEMBLY_VIEWPORT, PORTRAIT_GRID, profileAssembly } from "./motion";

/** Static crops share one full-size image; the final original removes all compositing seams. */
export function PortraitAssembly() {
  const [assembled, setAssembled] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const active = useRef(false);
  const controls = useAnimationControls();
  const visible = useInView(frame, PROFILE_ASSEMBLY_VIEWPORT);
  useEffect(() => {
    active.current = visible;
    controls.stop();
    setAssembled(false);
    controls.set("hidden");
    if (visible) void controls.start("show");
  }, [visible, controls]);
  return (
    <div ref={frame} className="relative mx-auto w-full max-w-md"
      data-portrait-assembled={assembled} data-cursor="card" data-cursor-color="pink" data-cursor-label="HELLO, I’M RIMSHA">
      <img src={portrait.url} alt="Rimsha Khan at her graduation, raising her cap" loading="lazy"
        className={`profile-portrait block h-auto w-full ${assembled ? "opacity-100" : "opacity-0"}`} />
      <motion.div initial="hidden" animate={controls} variants={profileAssembly.tiles}
        className={`pointer-events-none absolute inset-0 ${assembled ? "opacity-0" : "opacity-100"}`} aria-hidden="true">
      {Array.from({ length: PORTRAIT_GRID ** 2 }, (_, i) => {
        const row = Math.floor(i / PORTRAIT_GRID);
        const column = i % PORTRAIT_GRID;
        return (
          <motion.div key={i} custom={i} variants={profileAssembly.tile}
            data-portrait-tile={i}
            onAnimationComplete={(definition) => { if (i === PORTRAIT_GRID ** 2 - 1 && definition === "show" && active.current) setAssembled(true); }}
            className="pointer-events-none absolute inset-0 will-change-[transform,opacity]"
            style={{ clipPath: `inset(${row * 100 / PORTRAIT_GRID}% ${(PORTRAIT_GRID - 1 - column) * 100 / PORTRAIT_GRID}% ${(PORTRAIT_GRID - 1 - row) * 100 / PORTRAIT_GRID}% ${column * 100 / PORTRAIT_GRID}%)`, transformOrigin: `${(column + 0.5) * 100 / PORTRAIT_GRID}% ${(row + 0.5) * 100 / PORTRAIT_GRID}%` }}
            aria-hidden="true">
            <img src={portrait.url} alt="" className="profile-portrait block h-auto w-full" />
            <motion.span variants={{ hidden: { opacity: 0.6 }, show: { opacity: 0, transition: { duration: 1.55 } } }}
              className="absolute border border-background"
              style={{ top: `${row * 100 / PORTRAIT_GRID}%`, left: `${column * 100 / PORTRAIT_GRID}%`, width: `${100 / PORTRAIT_GRID}%`, height: `${100 / PORTRAIT_GRID}%` }} />
          </motion.div>
        );
      })}
      </motion.div>
    </div>
  );
}