import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { VisualProject } from "@/content/portfolio";
import { useContent } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { ProjectView } from "./ProjectView";
import { nextRailIndex } from "./work-rail";
import { controlPreview, shouldPlayPreview } from "./preview-video";
import { DECK_SPRING, deckFan, deckIndex, deckProgress } from "./work-deck";

function PlayingCard({ project, index, count, position, active, playbackEnabled, onOpen }: {
  project: VisualProject; index: number; count: number; position: MotionValue<number>; active: boolean;
  playbackEnabled: boolean; onOpen: (project: VisualProject, trigger: HTMLButtonElement) => void;
}) {
  const { ui, workRailCopy, projectTags } = useContent();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const scale = useTransform(position, p => deckFan(index - p).scale);
  const rotate = useTransform(position, p => deckFan(index - p).rotate);
  const y = useTransform(position, p => deckFan(index - p).y);
  const opacity = useTransform(position, p => deckFan(index - p).opacity);
  const zIndex = useTransform(position, p => 20 - Math.round(Math.abs(index - p)));
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    controlPreview(video, active && playbackEnabled);
    return () => video.pause();
  }, [active, playbackEnabled]);
  return (
    <motion.article className="work-portrait-card" data-project={project.id} data-active={active} style={{ scale, rotate, y, opacity, zIndex }}>
      <Button variant="ghost" type="button" aria-label={`${ui.view} ${project.title} ${ui.project}`.trim()} aria-haspopup="dialog"
        onClick={event => onOpen(project, event.currentTarget)} onDragStart={event => event.preventDefault()}
        data-cursor="card" data-cursor-color="red" data-cursor-label={ui.viewProject}
        className="work-playing-button group h-full w-full flex-col items-stretch justify-start gap-0 whitespace-normal rounded-lg p-0 text-left text-foreground hover:bg-transparent hover:text-foreground">
        <span className="work-card-index font-mono text-xs"><span>{String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span><span className="work-active-dot" aria-hidden="true" /></span>
        <span className="work-portrait-frame">
          {project.videoSrc ? <video ref={videoRef} src={project.videoSrc} poster={project.preview} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} className="work-portrait-media pointer-events-none" />
            : project.editorial ? <span className="work-editorial-cover"><span className="font-mono text-xs text-muted-foreground">{project.org}</span><span className="work-editorial-number font-heavy" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span></span>
            : <img src={project.preview} alt={project.alt} draggable={false} loading="lazy" className="work-portrait-media" />}
        </span>
        <span className="work-card-caption">
          <span className="work-card-title font-heavy">{project.title}</span>
          <span className="work-card-role text-muted-foreground">{project.role}</span>
          <span className="work-card-bottom"><span className="font-mono text-muted-foreground">{(projectTags[project.id] ?? []).map(tag => `#${tag}`).join(" ")}</span><span className="work-open-badge">{workRailCopy.discover}<ArrowUpRight className="h-3.5 w-3.5 shrink-0" /></span></span>
        </span>
      </Button>
    </motion.article>
  );
}

export function SelectedWork() {
  const content = useContent();
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const returnScroll = useRef(0);
  const drag = useRef<{ x: number; y: number; index: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const [project, setProject] = useState<VisualProject | null>(null);
  const [active, setActive] = useState(0);
  const [pageVisible, setPageVisible] = useState(true);
  const count = content.stackedProjects.length;
  const visible = useInView(stageRef, { amount: 0.3 });
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const target = useTransform(scrollYProgress, p => deckIndex(p, count));
  const smooth = useSpring(target, DECK_SPRING);
  const position = reduce ? target : smooth;
  const step = useMotionValue(300);
  const cardWidth = useMotionValue(360);
  const x = useTransform(() => -cardWidth.get() / 2 - position.get() * step.get());
  useMotionValueEvent(position, "change", p => setActive(Math.round(p)));
  useEffect(() => {
    const track = trackRef.current;
    const first = track?.firstElementChild;
    if (!(first instanceof HTMLElement) || !track) return;
    const measure = () => {
      cardWidth.set(first.offsetWidth);
      const second = first.nextElementSibling;
      step.set(second instanceof HTMLElement ? second.offsetLeft - first.offsetLeft : first.offsetWidth);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(first);
    return () => observer.disconnect();
  }, [cardWidth, step]);
  useEffect(() => {
    const update = () => setPageVisible(document.visibilityState === "visible");
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  const goTo = (index: number, behavior: ScrollBehavior = "smooth") => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const travel = Math.max(0, section.offsetHeight - stage.offsetHeight);
    window.scrollTo({ top: top + travel * deckProgress(index, count), behavior: reduce ? "instant" : behavior });
  };
  const modalIndex = content.stackedProjects.findIndex(p => p.id === project?.id);
  return (
    <section ref={sectionRef} id="work" className="work-section relative z-10 border-t border-border bg-background">
      <div ref={stageRef} className="work-deck-stage">
        <div className="work-rail-heading flex flex-wrap items-end justify-between gap-3">
          <h2 className="work-section-title min-w-0 font-heavy leading-none" data-cursor="text">{content.ui.work}</h2>
          <div className="flex items-center gap-2" data-cursor="default">
            <span className="mr-2 font-mono text-xs text-muted-foreground" aria-label={content.ui.current} aria-live="polite">{String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
            <Button variant="outline" size="icon" className="h-11 w-11 rounded-full bg-transparent" aria-label={content.workRailCopy.previous} disabled={active === 0} onClick={() => goTo(nextRailIndex(active, -1, count))}><ArrowLeft /></Button>
            <Button variant="outline" size="icon" className="h-11 w-11 rounded-full bg-transparent" aria-label={content.workRailCopy.next} disabled={active === count - 1} onClick={() => goTo(nextRailIndex(active, 1, count))}><ArrowRight /></Button>
          </div>
        </div>
        <div className="work-deck-window" role="region" aria-label={content.ui.work}
          onPointerDown={event => { if (event.button !== 0 || project) return; suppressClick.current = false; drag.current = { x: event.clientX, y: event.clientY, index: target.get(), moved: false }; }}
          onPointerMove={event => {
            const start = drag.current;
            if (!start) return;
            const dx = event.clientX - start.x;
            const dy = event.clientY - start.y;
            if (!start.moved && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) { drag.current = null; return; }
            if (!start.moved && Math.abs(dx) > 8) { start.moved = true; suppressClick.current = true; event.currentTarget.setPointerCapture(event.pointerId); }
            if (start.moved) { if (event.pointerType === "mouse") event.preventDefault(); goTo(start.index - dx / step.get(), "instant"); }
          }}
          onPointerUp={event => { const start = drag.current; drag.current = null; if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId); if (start?.moved) goTo(Math.round(target.get())); }}
          onPointerCancel={() => { drag.current = null; }}
          onClickCapture={event => { if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false; } }}>
          <motion.div ref={trackRef} className="work-rail" style={{ x }}>
            {content.stackedProjects.map((item, index) => <PlayingCard key={item.id} project={item} index={index} count={count} position={position} active={active === index}
              playbackEnabled={shouldPlayPreview(true, visible, project !== null, pageVisible)} onOpen={(selected, trigger) => { returnScroll.current = window.scrollY; triggerRef.current = trigger; setProject(selected); }} />)}
          </motion.div>
        </div>
      </div>
      <ProjectView project={project && (content.stackedProjects.find(p => p.id === project.id) ?? project)} onClose={() => setProject(null)} onReturnFocus={() => { window.scrollTo({ top: returnScroll.current, behavior: "instant" }); triggerRef.current?.focus({ preventScroll: true }); }}
        onPrevious={modalIndex > 0 ? () => setProject(content.stackedProjects[modalIndex - 1] ?? null) : null}
        onNext={modalIndex >= 0 && modalIndex < count - 1 ? () => setProject(content.stackedProjects[modalIndex + 1] ?? null) : null} />
    </section>
  );
}
