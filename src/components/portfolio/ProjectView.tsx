import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import type { VisualProject } from "@/content/portfolio";
import { useContent } from "@/lib/i18n";
import { EditorialView } from "./EditorialView";
import { WORK_TEXT_VIEWPORT, workTypography } from "./motion";

export function ProjectView({ project, onClose, onReturnFocus }: {
  project: VisualProject | null;
  onClose: () => void;
  onReturnFocus: () => void;
}) {
  const { projectCopy, ui } = useContent();
  return (
    <EditorialView viewKey={project?.id ?? null} onClose={onClose} onReturnFocus={onReturnFocus} back={projectCopy.back} describedBy="project-role">
      {project && (
        <div className={project.editorial ? "mx-auto max-w-4xl" : "grid min-w-0 items-start gap-10 lg:grid-cols-2 lg:gap-16"}>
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
            <p className="eyebrow mb-6">{projectCopy.missions}</p>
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
    </EditorialView>
  );
}