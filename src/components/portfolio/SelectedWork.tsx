import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { VisualProject } from "@/content/portfolio";
import { useContent } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { ProjectView } from "./ProjectView";
import { activeRailIndex, nextRailIndex, railPosition } from "./work-rail";
import { controlPreview, shouldPlayPreview } from "./preview-video";

function PortraitCard({ project, index, count, active, playbackEnabled, onOpen }: {
  project: VisualProject; index: number; count: number; active: boolean;
  playbackEnabled: boolean; onOpen: (project: VisualProject, trigger: HTMLButtonElement) => void;
}) {
  const { ui, workRailCopy, projectTags } = useContent();
  const cardRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const visible = useInView(cardRef, { amount: 0.4 });
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    controlPreview(video, active && visible && playbackEnabled);
    return () => video.pause();
  }, [active, visible, playbackEnabled]);
  return (
    <article ref={cardRef} className="work-portrait-card" data-project={project.id} data-active={active}>
      <div className="mb-3 flex items-center justify-between border-t border-border pt-3 font-mono text-xs text-muted-foreground">
        <span className={active ? "text-foreground" : ""}>{String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
        <span className="work-active-dot" aria-hidden="true" />
      </div>
      <Button variant="ghost" type="button" aria-label={`${ui.view} ${project.title} ${ui.project}`.trim()} aria-haspopup="dialog"
        onClick={(event) => onOpen(project, event.currentTarget)}
        data-cursor="card" data-cursor-color="red" data-cursor-label={ui.viewProject}
        className="group flex h-auto w-full flex-col items-stretch justify-start gap-0 whitespace-normal rounded-none p-0 text-left text-foreground hover:bg-transparent hover:text-foreground">
        <span className="work-portrait-frame">
          {project.videoSrc ? (
            <video ref={videoRef} src={project.videoSrc} poster={project.preview} muted loop playsInline preload="metadata"
              aria-hidden="true" tabIndex={-1} className="work-portrait-media pointer-events-none" />
          ) : project.editorial ? (
            <span className="work-editorial-cover">
              <span className="font-mono text-xs uppercase text-muted-foreground">{project.org}</span>
              <span className="work-editorial-name font-heavy">{project.title}</span>
              <span className="work-editorial-number font-heavy" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span className="font-mono text-xs uppercase text-muted-foreground">{project.place} · {project.period}</span>
            </span>
          ) : <img src={project.preview} alt={project.alt} draggable={false} loading="lazy" className="work-portrait-media" />}
        </span>
        <span className="mt-5 block font-heavy text-2xl leading-tight sm:text-3xl">{project.title}</span>
        <span className="mt-2 block min-h-12 text-sm leading-relaxed text-muted-foreground">{project.role}</span>
        <span className="mt-3 flex flex-wrap gap-2">
          {(projectTags[project.id] ?? []).map((tag) => <span key={tag} className="rounded-full border border-border px-2.5 py-1 font-mono text-[0.65rem] text-muted-foreground">#{tag}</span>)}
        </span>
        <span className="mt-5 flex min-h-11 items-center gap-3 border-b border-border pb-3 text-sm">{workRailCopy.discover}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
      </Button>
    </article>
  );
}

export function SelectedWork() {
  const content = useContent();
  const railRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dragging = useRef<{ x: number; scroll: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const [project, setProject] = useState<VisualProject | null>(null);
  const [active, setActive] = useState(0);
  const [pageVisible, setPageVisible] = useState(true);
  const count = content.stackedProjects.length;
  useEffect(() => {
    const update = () => setPageVisible(document.visibilityState === "visible");
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const move = (event: MouseEvent) => {
      const drag = dragging.current;
      if (!drag) return;
      const delta = event.clientX - drag.x;
      if (Math.abs(delta) > 6) {
        drag.moved = true;
        suppressClick.current = true;
        rail.dataset['dragging'] = "true";
      }
      if (drag.moved) { event.preventDefault(); rail.scrollLeft = drag.scroll - delta; }
    };
    const finish = () => {
      const drag = dragging.current;
      dragging.current = null;
      delete rail.dataset['dragging'];
      if (drag?.moved) {
        const offsets = Array.from(rail.children).map((item) => (item as HTMLElement).offsetLeft);
        rail.scrollTo({ left: railPosition(offsets, activeRailIndex(rail.scrollLeft, offsets)), behavior: "smooth" });
      }
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", finish);
    window.addEventListener("blur", finish);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", finish);
      window.removeEventListener("blur", finish);
    };
  }, []);
  const navigate = (direction: number) => {
    const rail = railRef.current;
    if (!rail) return;
    suppressClick.current = false;
    const offsets = Array.from(rail.children).map((item) => (item as HTMLElement).offsetLeft);
    const next = nextRailIndex(activeRailIndex(rail.scrollLeft, offsets), direction, count);
    rail.scrollTo({ left: railPosition(offsets, next), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  return (
    <section id="work" className="work-section relative z-10 border-t border-border bg-background">
      <div className="work-rail-heading flex flex-wrap items-end justify-between gap-5">
        <h2 className="work-section-title min-w-0 font-heavy leading-none" data-cursor="text">{content.ui.work}</h2>
        <div className="flex items-center gap-3" data-cursor="default">
          <span className="mr-2 font-mono text-xs text-muted-foreground" aria-label={content.ui.current} aria-live="polite">{String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
          <Button variant="outline" size="icon" className="h-11 w-11 rounded-full bg-transparent" aria-label={content.workRailCopy.previous} disabled={active === 0} onClick={() => navigate(-1)}><ArrowLeft /></Button>
          <Button variant="outline" size="icon" className="h-11 w-11 rounded-full bg-transparent" aria-label={content.workRailCopy.next} disabled={active === count - 1} onClick={() => navigate(1)}><ArrowRight /></Button>
        </div>
      </div>
      <motion.div ref={railRef} className="work-rail" role="region" aria-label={content.ui.work}
        onScroll={(event) => {
          const rail = event.currentTarget;
          setActive(activeRailIndex(rail.scrollLeft, Array.from(rail.children).map((item) => (item as HTMLElement).offsetLeft)));
        }}
        onMouseDown={(event) => {
          if (event.button !== 0) return;
          suppressClick.current = false;
          dragging.current = { x: event.clientX, scroll: event.currentTarget.scrollLeft, moved: false };
        }}
        onClickCapture={(event) => { if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false; } }}>
        {content.stackedProjects.map((item, index) => <PortraitCard key={item.id} project={item} index={index} count={count}
          active={active === index} playbackEnabled={shouldPlayPreview(true, true, project !== null, pageVisible)}
          onOpen={(selected, trigger) => { triggerRef.current = trigger; setProject(selected); }} />)}
      </motion.div>
      <ProjectView project={project && (content.stackedProjects.find((p) => p.id === project.id) ?? project)} onClose={() => setProject(null)} onReturnFocus={() => triggerRef.current?.focus({ preventScroll: true })} />
    </section>
  );
}
