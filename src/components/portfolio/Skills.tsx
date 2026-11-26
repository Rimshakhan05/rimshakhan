import { popBg, tools } from "@/content/portfolio";
import { useContent } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { SplitText } from "./Reveal";
import { SECTION_VIEWPORT, VIEWPORT, blind } from "./motion";

const inView = { initial: "hidden", whileInView: "show", viewport: VIEWPORT } as const;

export function Skills() {
  const { languages, ui } = useContent();
  return (
    // Observer on the unclipped section; the blind clips the inner layer top-down.
    <motion.section
      id="skills"
      initial="hidden"
      whileInView="show"
      viewport={SECTION_VIEWPORT}
      className="border-t border-border"
    >
      <motion.div variants={blind.section} style={{ transformPerspective: 1200, transformOrigin: "50% 0%" }} className="bg-background py-24 md:py-36">
        <motion.div variants={blind.block} {...inView} className="mb-14 px-6 md:mb-20 md:px-10">
          <motion.p variants={blind.pill} className="eyebrow mb-6">
            05 — {ui.toolkit}
          </motion.p>
          <SplitText as="h2" className="display-xl" key={ui.toolkit} text={ui.toolkit} />
        </motion.div>

        {/* Tools marquee */}
        <motion.div
          variants={blind.block}
          {...inView}
          className="overflow-hidden border-y border-border py-6"
        >
          <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
            {[...tools, ...tools].map((t, i) => (
              <span key={i} className="flex items-center gap-12 font-heavy text-4xl md:text-6xl">
                {t}
                <span
                  className={cn(
                    "h-3 w-3 rounded-full",
                    popBg[(["pink", "red", "yellow", "red"] as const)[i % 4] ?? "pink"],
                  )}
                />
              </span>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-px bg-border md:grid-cols-2">
          <motion.div variants={blind.block} {...inView} className="bg-background p-6 md:p-10">
            <motion.p variants={blind.pill} className="eyebrow mb-8">
              {ui.toolsLabel}
            </motion.p>
            <ul className="flex flex-wrap gap-2">
              {tools.map((t) => (
                <motion.li
                  variants={blind.pill}
                  key={t}
                  className="rounded-full border border-border px-4 py-2 text-sm transition-colors hover:bg-foreground hover:text-background"
                >
                  {t}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={blind.block} {...inView} className="bg-background p-6 md:p-10">
            <motion.p variants={blind.pill} className="eyebrow mb-8">
              {ui.languagesLabel}
            </motion.p>
            <ul className="space-y-6">
              {languages.map((l) => (
                <motion.li variants={blind.pill} key={l.pct + l.level + l.pop + l.name}>
                  <div className="flex items-baseline justify-between">
                    <span className="font-heavy text-2xl">{l.name}</span>
                    <span className="font-mono text-xs text-muted-foreground">{l.level}</span>
                  </div>
                  <div className="mt-3 h-1 w-full bg-muted">
                    <div className={cn("h-full", popBg[l.pop])} style={{ width: `${l.pct}%` }} />
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
}
