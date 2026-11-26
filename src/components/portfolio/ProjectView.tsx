import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { VisualProject } from "@/content/portfolio";
import { useContent } from "@/lib/i18n";
import { EditorialView } from "./EditorialView";
import { WORK_TEXT_VIEWPORT, workTypography } from "./motion";

export function ProjectView({ project, onClose, onReturnFocus, onPrevious, onNext }: {
  project: VisualProject | null;
  onClose: () => void;
  onReturnFocus: () => void;
  onPrevious: (() => void) | null;
  onNext: (() => void) | null;
}) {
  const { projectCopy, projectCaseStudies, ui } = useContent();
  const study = project ? projectCaseStudies[project.id] : null;
  return (
    <EditorialView viewKey={project?.id ?? null} onClose={onClose} onReturnFocus={onReturnFocus} back={projectCopy.close} describedBy="project-role">
      {project && (
        <div key={project.id} className={project.editorial ? "mx-auto max-w-4xl" : "grid min-w-0 items-start gap-10 lg:grid-cols-2 lg:gap-16"}>
          {!project.editorial && <div className="min-w-0 space-y-8">
            {project.videoSrc ? (
              <div className="space-y-3" data-cursor="default">
                <video src={project.videoSrc} poster={project.preview} controls playsInline preload="metadata" aria-label={`${project.title} — ${ui.video}`} className="aspect-video w-full object-contain" />
              </div>
            ) : (
              <img src={project.preview} alt={project.alt} className="mx-auto max-h-[75svh] w-full object-contain object-top" />
            )}
            {project.campaign && (
              <figure>
                <img src={project.campaign.src} alt={project.campaign.caption} className="mx-auto h-auto max-h-[85svh] w-full object-contain" />
                <figcaption className="mt-3 font-mono text-xs uppercase text-muted-foreground">{project.campaign.caption}</figcaption>
              </figure>
            )}
          </div>}
          <motion.div initial="hidden" animate="show" className="min-w-0">
            <motion.p variants={workTypography.headline} className="eyebrow mb-6">{project.org} · {project.place}</motion.p>
            <Dialog.Title asChild>
              <motion.h3 variants={workTypography.headline} className="font-heavy text-4xl leading-tight sm:text-5xl lg:text-6xl">{project.title}</motion.h3>
            </Dialog.Title>
            <motion.p id="project-role" variants={workTypography.headline} className="mt-5 text-xl leading-relaxed">{project.role}</motion.p>
            <motion.p variants={workTypography.headline} className="mt-3 font-mono text-xs uppercase text-muted-foreground">{project.period} · {project.client}</motion.p>
            <motion.span variants={workTypography.rule} aria-hidden="true" className="my-8 block h-px w-full origin-left bg-border" />
            {project.overview && <motion.p variants={workTypography.bullet} className="mb-8 text-lg leading-relaxed text-muted-foreground">{project.overview}</motion.p>}
            {study && <div className="mb-10 space-y-7">
              <div><h4 className="eyebrow mb-3">{projectCopy.challenge}</h4><p className="text-base leading-relaxed md:text-lg">{study.challenge}</p></div>
              <div><h4 className="eyebrow mb-3">{projectCopy.approach}</h4><p className="text-base leading-relaxed md:text-lg">{study.approach}</p></div>
            </div>}
            <h4 className="eyebrow mb-6">{projectCopy.missions}</h4>
            <motion.ol initial="hidden" whileInView="show" viewport={WORK_TEXT_VIEWPORT} variants={workTypography.bullets} className="space-y-5">
              {project.missions.map((mission, index) => (
                <motion.li key={mission.text} variants={workTypography.bullet} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 border-b border-border pb-5 last:border-0">
                  <span className="pt-1 font-mono text-xs text-signature">{String(index + 1).padStart(2, "0")}</span>
                  <p className="text-base leading-relaxed md:text-lg">{mission.title && <strong>{mission.title}: </strong>}{mission.text}</p>
                </motion.li>
              ))}
            </motion.ol>
          </motion.div>
        </div>
      )}
      {project && <nav aria-label={ui.work} className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
        <Button variant="ghost" disabled={!onPrevious} onClick={() => onPrevious?.()} className="min-h-11 gap-2"><ArrowLeft className="h-4 w-4" />{projectCopy.previous}</Button>
        <Button variant="ghost" disabled={!onNext} onClick={() => onNext?.()} className="min-h-11 gap-2">{projectCopy.next}<ArrowRight className="h-4 w-4" /></Button>
      </nav>}
    </EditorialView>
  );
}