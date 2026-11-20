import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Play, ArrowUpRight } from "lucide-react";
import { visualProjects, workIndex, popBg, type VisualProject } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { EditorialFrame } from "./EditorialFrame";
import { ProjectView } from "./ProjectView";
import { WORK_VIEWPORT, WORK_TEXT_VIEWPORT, workEntrance, workTypography } from "./motion";

function VisualCard({ project, index, onOpen }: { project: VisualProject; index: number; onOpen: (project: VisualProject, trigger: HTMLButtonElement) => void }) {
  return (
    <motion.article initial="hidden" whileInView="show" viewport={WORK_TEXT_VIEWPORT} variants={workEntrance.card} className={cn("min-w-0", index === 0 && "md:col-span-2")}>
      <Button variant="ghost" type="button" onClick={(event) => onOpen(project, event.currentTarget)}
        aria-label={`View ${project.title} project`} aria-haspopup="dialog"
        data-cursor="card" data-cursor-color="red" data-cursor-label="VIEW PROJECT"
        className="group block h-auto w-full whitespace-normal rounded-none p-0 text-left hover:bg-transparent hover:text-foreground">
        <span className="relative block aspect-video overflow-hidden bg-card">
          <img src={project.preview} alt={project.alt} loading="lazy" className="h-full w-full object-cover object-[50%_35%] transition-transform duration-700 ease-expo group-hover:scale-[1.02]" />
          {project.videoId && <span aria-hidden="true" className="absolute bottom-5 left-5 flex h-12 w-12 items-center justify-center rounded-full bg-background/80 text-foreground"><Play className="h-5 w-5" /></span>}
        </span>
        <span className="flex min-w-0 items-start justify-between gap-4 py-5">
          <span className="min-w-0">
            <motion.span variants={workTypography.headline} className="block font-heavy text-3xl leading-tight md:text-4xl">{project.title}</motion.span>
            <span className="mt-2 block font-mono text-xs uppercase text-muted-foreground">{project.client}</span>
          </span>
          <ArrowUpRight aria-hidden="true" className="mt-2 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
        </span>
      </Button>
    </motion.article>
  );
}

type Media = NonNullable<(typeof workIndex)[number]["media"]>;

function ProjectMedia({ media, pop }: { media: Media; pop: (typeof workIndex)[number]["pop"] }) {
  const portrait = media.orientation === "portrait";
  return (
    <figure
      data-cursor="card"
      data-cursor-color={pop}
      data-cursor-label="VIEW PROJECT"
      className={cn("w-full", portrait && "max-w-sm md:justify-self-start")}
    >
      <EditorialFrame index={media.fig} meta={media.label}>
        <img
          src={media.src}
          alt={media.alt}
          loading="lazy"
          className={cn(
            "w-full object-cover transition-transform duration-1000 ease-expo group-hover/frame:scale-105",
            portrait ? "aspect-[4/5] object-[50%_55%]" : "aspect-video",
          )}
        />
      </EditorialFrame>
      <figcaption className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
        {media.caption}
      </figcaption>
    </figure>
  );
}

function IndexRow({ item, index }: { item: (typeof workIndex)[number]; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.li initial="hidden" whileInView="show" viewport={WORK_TEXT_VIEWPORT} className="group relative">
      <Button
        variant="ghost"
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        data-cursor="card"
        data-cursor-color={item.pop}
        data-cursor-label={open ? "CLOSE PROJECT" : "VIEW PROJECT"}
        className="grid h-auto w-full grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-4 whitespace-normal rounded-none px-0 py-6 text-left hover:bg-transparent hover:text-foreground md:grid-cols-[4rem_minmax(0,1.4fr)_minmax(0,1fr)_8rem_3rem] md:py-8"
      >
        <span className="font-mono text-xs text-muted-foreground">
          {String(index + 2).padStart(2, "0")}
        </span>
        <span className="flex min-w-0 items-center gap-4">
          <span
            className={cn(
              "h-0 w-0 shrink-0 rounded-full transition-all duration-700 ease-expo group-hover:h-5 group-hover:w-5 md:group-hover:h-7 md:group-hover:w-7",
              open && "h-5 w-5 md:h-7 md:w-7",
              popBg[item.pop],
            )}
          />
          <motion.span variants={workTypography.headline} className="min-w-0 font-heavy text-2xl md:text-4xl">
            {item.client}
          </motion.span>
          {item.media && (
            <span className="hidden shrink-0 rounded-full border border-border px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground lg:inline-block">
              + Visual
            </span>
          )}
        </span>
        <motion.span variants={workTypography.headline} className="hidden text-sm text-muted-foreground md:block">
          {item.role}
          <br />
          <span className="text-foreground/70">{item.org}</span>
        </motion.span>
        <span className="hidden font-mono text-xs text-muted-foreground md:block">
          {item.period} · {item.place}
        </span>
        <span className="flex h-9 w-9 items-center justify-center justify-self-end rounded-full border border-border transition-colors group-hover:bg-foreground group-hover:text-background">
          <Plus className={cn("h-4 w-4 transition-transform duration-500", open && "rotate-45")} />
        </span>
      </Button>
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-700 ease-expo",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div className="grid gap-6 pb-10 md:grid-cols-[4rem_1fr_1fr] md:gap-8">
            <span className="hidden md:block" />
            <div className={cn("space-y-4", !item.media && "md:col-span-2")}>
              <div className="md:hidden">
                <motion.p initial="hidden" whileInView={open ? "show" : "hidden"} viewport={WORK_TEXT_VIEWPORT} variants={workTypography.headline} className="text-sm text-muted-foreground">
                  {item.role} — {item.org}
                </motion.p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  {item.period} · {item.place}
                </p>
              </div>
              <motion.ul initial="hidden" whileInView={open ? "show" : "hidden"} viewport={WORK_TEXT_VIEWPORT} variants={workTypography.bullets} className="space-y-3">
                {item.points.map((p) => (
                  <motion.li variants={workTypography.bullet} key={p} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                    <span
                      className={cn("mt-2 h-1.5 w-1.5 shrink-0 rounded-full", popBg[item.pop])}
                    />
                    {p}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
            {item.media && <ProjectMedia media={item.media} pop={item.pop} />}
          </div>
        </div>
      </div>
      <motion.span variants={workTypography.rule} aria-hidden="true" className="block h-px w-full origin-left bg-border" />
    </motion.li>
  );
}

export function SelectedWork() {
  const [project, setProject] = useState<VisualProject | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  return (
    // Stationary section shell keeps the Profile boundary and scroll measurements stable.
    <motion.section
      id="work"
      initial="hidden"
      whileInView="show"
      viewport={WORK_VIEWPORT}
      className="relative z-10 overflow-x-clip border-t border-border bg-background"
    >
      <div className="relative px-6 py-24 md:px-10 md:py-36">
        <motion.div variants={workEntrance.card} className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-6">02 — Selected work</p>
            <motion.h2
              initial="hidden"
              whileInView="show"
              viewport={WORK_TEXT_VIEWPORT}
              variants={workTypography.heading}
              whileHover={{ x: 6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap gap-x-[0.16em] font-heavy text-5xl leading-none tracking-normal md:text-7xl lg:text-8xl"
              data-cursor="text"
              aria-label="Selected Work"
            >
              {"Selected Work".split(" ").map((word) => (
                <span key={word} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em]">
                  <motion.span variants={workTypography.word} className="inline-block origin-bottom-left">{word}</motion.span>
                </span>
              ))}
            </motion.h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Global campaigns, multi-market coordination and brand communication — from brief to
            delivery.
          </p>
        </motion.div>

        <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 md:gap-y-14">
          {visualProjects.map((item, index) => (
            <VisualCard key={item.id} project={item} index={index} onOpen={(selected, trigger) => {
              triggerRef.current = trigger;
              setProject(selected);
            }} />
          ))}
        </div>

        <motion.div
          variants={workEntrance.list}
          initial="hidden"
          whileInView="show"
          viewport={WORK_VIEWPORT}
          className="mt-16"
        >
          <motion.div
            variants={workEntrance.card}
            className="hidden grid-cols-[4rem_1.4fr_1fr_8rem_3rem] gap-4 border-b border-border pb-3 md:grid"
          >
            <span className="eyebrow">No.</span>
            <span className="eyebrow">Client</span>
            <span className="eyebrow">Role</span>
            <span className="eyebrow">Year</span>
            <span />
          </motion.div>
          <ul>
            {workIndex.map((item, i) => !item.media && (
              <IndexRow key={item.client} item={item} index={i} />
            ))}
          </ul>
        </motion.div>
      </div>
      <ProjectView project={project} onClose={() => setProject(null)} onReturnFocus={() => triggerRef.current?.focus({ preventScroll: true })} />
    </motion.section>
  );
}
