import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useContent } from "@/lib/i18n";
import { CapabilitySticker } from "./CapabilitySticker";
import { ROADMAP_CURVES, milestoneWindow } from "./roadmap";

function Milestone({ index, progress, reachedAt, reduced }: {
  index: number; progress: MotionValue<number>; reachedAt: number; reduced: boolean;
}) {
  const opacity = useTransform(progress, milestoneWindow(reachedAt), [0.35, 1]);
  const scale = useTransform(progress, milestoneWindow(reachedAt), [0.85, 1]);
  const rotate = useTransform(progress, milestoneWindow(reachedAt), [-12, 0]);
  const { capabilities } = useContent();
  const capability = capabilities[index];
  if (!capability) return null;
  return (
    <li className={`thing-milestone thing-milestone-${index}`}>
      <motion.h3 className="thing-title" style={reduced ? { opacity: 1, scale: 1 } : { opacity, scale }}>
        <span>{capability.first}</span>
        <motion.span className="thing-sticker" style={reduced ? { rotate: 0 } : { rotate }}
          whileHover={reduced ? {} : { scale: 1.12, rotate: 8 }}
          whileTap={reduced ? {} : { scale: 1.12, rotate: 8 }}>
          <CapabilitySticker kind={capability.icon} />
        </motion.span>
        <span>{capability.second}</span>
      </motion.h3>
    </li>
  );
}

export function MyThing() {
  const { capabilities, capabilityHeading } = useContent();
  const track = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [stops, setStops] = useState<number[]>([]);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 0.75", "end 0.7"] });
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.0001 });
  const curves = mobile ? ROADMAP_CURVES.mobile : ROADMAP_CURVES.desktop;
  const path = `${curves.start} ${curves.segments.join(" ")}`;

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setMobile(media.matches);
      setReduced(preference.matches);
    };
    update();
    media.addEventListener("change", update);
    preference.addEventListener("change", update);
    return () => {
      media.removeEventListener("change", update);
      preference.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const measure = document.createElementNS("http://www.w3.org/2000/svg", "path");
    measure.setAttribute("d", path);
    const total = measure.getTotalLength();
    setStops(curves.segments.map((_, i) => {
      measure.setAttribute("d", `${curves.start} ${curves.segments.slice(0, i + 1).join(" ")}`);
      return measure.getTotalLength() / total;
    }));
  }, [curves, path]);

  return (
    <section id="thing" className="thing-section relative overflow-x-clip py-24 md:py-36" data-cursor="default">
      <motion.h2 className="thing-heading font-heavy uppercase" initial={false}
        whileInView={{ opacity: 1 }} viewport={{ once: false, amount: 0.15 }}>
        {capabilityHeading.map((line) => <span key={line}>{line}</span>)}
      </motion.h2>
      <div ref={track} className="thing-roadmap">
        <svg className="thing-trail" viewBox={mobile ? "0 0 360 1800" : "0 0 1200 1800"}
          preserveAspectRatio="none" fill="none" aria-hidden="true">
          <path d={path} className="thing-trail-track" strokeWidth="6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <motion.path d={path} className="thing-trail-fill" strokeWidth="6" strokeLinecap="round"
            vectorEffect="non-scaling-stroke" style={{ pathLength: reduced ? 1 : progress }} />
          <g transform={mobile ? "translate(280 40)" : "translate(1020 40)"}>
            <ellipse cy="7" rx="20" ry="18" className="thing-pin-shadow" strokeWidth="3" />
            <circle r="20" className="thing-pin" strokeWidth="3" />
            <path d="M-10-6c2-6 8-8 13-6" className="thing-pin-highlight" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
        <ol className="thing-milestones">
          {capabilities.map((c, index) => <Milestone key={c.icon} index={index}
            progress={progress} reachedAt={stops[index] ?? (index + 1) / capabilities.length} reduced={reduced} />)}
        </ol>
      </div>
    </section>
  );
}
