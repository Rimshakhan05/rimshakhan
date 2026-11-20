import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { stackedProjects, type VisualProject } from "@/content/portfolio";
import { Button } from "@/components/ui/button";
import { ProjectView } from "./ProjectView";
import { activeDeckIndex, deckWindow } from "./deck";
import { cn } from "@/lib/utils";

function FlashCard({ project, index, progress, active, reduced, onOpen }: {
  project: VisualProject; index: number; progress: MotionValue<number>; active: boolean;
  reduced: boolean; onOpen: (project: VisualProject, trigger: HTMLButtonElement) => void;
}) {
  const count = stackedProjects.length;
  const window = deckWindow(index, count);
  // The first card is already seated as the stage enters the viewport.
  const stops = index === 0
    ? [0, window.exitStart, window.exitEnd, 1]
    : [0, window.enterStart, window.enterEnd, window.exitStart, window.exitEnd, 1];
  const y = useTransform(progress, stops, index === 0 ? ["0%", "0%", "-6%", "-6%"] : ["110%", "110%", "0%", "0%", "-6%", "-6%"]);
  const scale = useTransform(progress, stops, index === 0 ? [1, 1, 0.92, 0.92] : [1, 1, 1, 1, 0.92, 0.92]);
  const opacity = useTransform(progress, stops, index === 0 ? [1, 1, 0.35, 0.35] : [0, 0, 1, 1, 0.35, 0.35]);
  return (
    <motion.article className={cn("work-flash-card", project.editorial && "work-flash-editorial")}
      style={reduced ? {} : { y, scale, opacity, zIndex: index + 1 }}
      data-project={project.id} aria-hidden={!active && !reduced} inert={!active && !reduced}>
      <Button variant="ghost" type="button" aria-label={`View ${project.title} project`} aria-haspopup="dialog"
        onClick={(event) => onOpen(project, event.currentTarget)}
        data-cursor="card" data-cursor-color="red" data-cursor-label="VIEW PROJECT"
        className="group flex h-full w-full flex-col items-stretch justify-between gap-4 whitespace-normal rounded-none border-t border-border bg-background p-0 pt-4 text-left text-foreground hover:bg-background hover:text-foreground">
        <span className="flex shrink-0 items-start justify-between gap-4">
          <span className="min-w-0">
            <span className="block font-mono text-[0.65rem] uppercase text-muted-foreground">{project.org} · {project.period} · {project.place}</span>
            <span className="mt-2 block font-heavy text-3xl leading-none tracking-normal sm:text-5xl lg:text-6xl">{project.title}</span>
          </span>
          <ArrowUpRight className="mt-2 h-7 w-7 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
        </span>
        {project.editorial ? (
          <span className="work-editorial-body">
            <span className="block max-w-3xl font-heavy text-2xl leading-tight tracking-normal sm:text-4xl lg:text-5xl">{project.role}</span>
            <span className="mt-5 grid max-w-3xl gap-3 sm:mt-8 sm:gap-5">
              {project.missions.map((mission, i) => <span key={mission.text} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-3 text-sm leading-relaxed sm:text-lg">
                <span className="font-mono text-xs text-signature">{String(i + 1).padStart(2, "0")}</span><span>{mission.text}</span>
              </span>)}
            </span>
          </span>
        ) : (
          <span className={cn("work-flash-media", project.id === "renault" && "work-flash-renault")}>
            <span className="relative block min-h-0 min-w-0 overflow-hidden">
              <img src={project.preview} alt={project.alt} loading="eager" className="h-full w-full object-contain" />
              {project.videoId && <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background/80 text-foreground" aria-hidden="true"><Play className="h-4 w-4" /></span>}
            </span>
            {project.id === "renault" && project.campaign && <img src={project.campaign.src} alt={project.campaign.caption} className="h-full min-h-0 w-full object-contain" />}
          </span>
        )}
        <span className="flex shrink-0 items-center justify-between gap-4 border-t border-border pt-3 font-mono text-[0.65rem] uppercase text-muted-foreground">
          <span className="min-w-0">{project.role}</span><span className="shrink-0 text-foreground">{String(index + 1).padStart(2, "0")} / 05</span>
        </span>
      </Button>
    </motion.article>
  );
}

export function SelectedWork() {
  const trackRef = useRef<HTMLElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [project, setProject] = useState<VisualProject | null>(null);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (value) => setActive(activeDeckIndex(value, stackedProjects.length)));
  return (
    <section id="work" ref={trackRef} className="work-scroll-track relative z-10 border-t border-border bg-background" data-reduced={reduced}>
      <div className="work-sticky-stage">
        <div className="work-stage-heading flex items-end justify-between gap-4">
          <h2 className="font-heavy text-3xl leading-none tracking-normal sm:text-4xl lg:text-5xl" data-cursor="text">Selected Work</h2>
          <span className="shrink-0 font-mono text-xs text-muted-foreground" aria-label="Current project" aria-live="polite">{String(active + 1).padStart(2, "0")} / 05</span>
        </div>
        <div className="work-deck-stage">
          {stackedProjects.map((item, index) => <FlashCard key={item.id} project={item} index={index} progress={scrollYProgress}
            active={active === index} reduced={reduced} onOpen={(selected, trigger) => { triggerRef.current = trigger; setProject(selected); }} />)}
        </div>
        <motion.div style={{ scaleX: scrollYProgress }} className="work-deck-progress h-px origin-left bg-signature" aria-hidden="true" />
      </div>
      <ProjectView project={project} onClose={() => setProject(null)} onReturnFocus={() => triggerRef.current?.focus({ preventScroll: true })} />
    </section>
  );
}
