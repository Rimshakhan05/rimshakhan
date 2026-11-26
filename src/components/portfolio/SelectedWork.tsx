import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { stackedProjects, type VisualProject } from "@/content/portfolio";
import { useContent } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { ProjectView } from "./ProjectView";
import { activeDeckIndex, deckWindow } from "./deck";
import { cn } from "@/lib/utils";
import { controlPreview, shouldPlayPreview } from "./preview-video";

function FlashCard({ project, index, progress, active, reduced, playbackEnabled, onOpen }: {
  project: VisualProject; index: number; progress: MotionValue<number>; active: boolean;
  reduced: boolean; playbackEnabled: boolean; onOpen: (project: VisualProject, trigger: HTMLButtonElement) => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    controlPreview(video, active && playbackEnabled);
    return () => video.pause();
  }, [active, playbackEnabled, project.videoSrc]);
  const { ui } = useContent();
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
      <Button variant="ghost" type="button" aria-label={`${ui.view} ${project.title} ${ui.project}`.trim()} aria-haspopup="dialog"
        onClick={(event) => onOpen(project, event.currentTarget)}
        data-cursor="card" data-cursor-color="red" data-cursor-label={ui.viewProject}
        className="group flex h-full w-full flex-col items-stretch justify-between gap-4 whitespace-normal rounded-none border-t border-border bg-background p-0 pt-4 text-left text-foreground hover:bg-background hover:text-foreground">
        <span className="grid shrink-0 grid-cols-[minmax(0,1fr)_auto] items-start gap-4 sm:flex sm:justify-between">
          <span className="min-w-0">
            <span className="block font-mono text-[0.65rem] uppercase text-muted-foreground">{project.org} · {project.period} · {project.place}</span>
            <span className="work-project-title mt-2 block font-heavy leading-none tracking-normal">{project.title}</span>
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
          <span className="work-flash-media">
            <span className="relative block min-h-0 min-w-0 overflow-hidden">
              {project.videoSrc ? (
                <video ref={videoRef} src={project.videoSrc} poster={project.preview} muted loop playsInline preload="auto" controls={false}
                  aria-hidden="true" tabIndex={-1} className="pointer-events-none h-full w-full border-0 object-cover" />
              ) : <img src={project.preview} alt={project.alt} loading="eager" className="h-full w-full object-contain" />}
              <span className="pointer-events-auto absolute inset-0 cursor-none" aria-hidden="true" />
            </span>
          </span>
        )}
        <span className="grid shrink-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t border-border pt-3 font-mono text-[0.65rem] uppercase text-muted-foreground">
          <span className="min-w-0">{project.role}<span className="touch-project-badge mt-2 items-center gap-2 text-signature">{ui.viewProject} <ArrowUpRight className="h-3 w-3" /></span></span><span className="shrink-0 text-foreground">{String(index + 1).padStart(2, "0")} / 06</span>
        </span>
      </Button>
    </motion.article>
  );
}

export function SelectedWork() {
  const content = useContent();
  const trackRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const onScreen = useInView(stageRef, { amount: 0.25 });
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [project, setProject] = useState<VisualProject | null>(null);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  useEffect(() => {
    const update = () => setPageVisible(document.visibilityState === "visible");
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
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
      <div ref={stageRef} className="work-sticky-stage">
        <div className="work-stage-heading grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
          <h2 className="work-section-title min-w-0 font-heavy leading-none tracking-normal" data-cursor="text">{content.ui.work}</h2>
          <span className="shrink-0 font-mono text-xs text-muted-foreground" aria-label={content.ui.current} aria-live="polite">{String(active + 1).padStart(2, "0")} / 06</span>
        </div>
        <div className="work-deck-stage">
          {content.stackedProjects.map((item, index) => <FlashCard key={item.id} project={item} index={index} progress={scrollYProgress}
            active={active === index} reduced={reduced}
            playbackEnabled={shouldPlayPreview(true, onScreen && !reduced, project !== null, pageVisible)}
            onOpen={(selected, trigger) => { triggerRef.current = trigger; setProject(selected); }} />)}
        </div>
        <motion.div style={{ scaleX: scrollYProgress }} className="work-deck-progress h-px origin-left bg-signature" aria-hidden="true" />
      </div>
      <ProjectView project={project && (content.stackedProjects.find((p) => p.id === project.id) ?? project)} onClose={() => setProject(null)} onReturnFocus={() => triggerRef.current?.focus({ preventScroll: true })} />
    </section>
  );
}
