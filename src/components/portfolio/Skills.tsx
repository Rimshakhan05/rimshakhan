import { competencies, languages, popBg, tools } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { Reveal, SplitText } from "./Reveal";

export function Skills() {
  return (
    <section id="skills" className="border-t border-border py-24 md:py-36">
      <div className="mb-14 px-6 md:mb-20 md:px-10">
        <Reveal>
          <p className="eyebrow mb-6">04 — Toolkit</p>
        </Reveal>
        <SplitText as="h2" className="display-xl" text="Stack & Skills" />
      </div>

      {/* Tools marquee */}
      <div className="overflow-hidden border-y border-border py-6">
        <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
          {[...tools, ...tools].map((t, i) => (
            <span key={i} className="flex items-center gap-12 font-heavy text-4xl md:text-6xl">
              {t}
              <span className={cn("h-3 w-3 rounded-full", popBg[(["pink", "blue", "yellow", "red"] as const)[i % 4] ?? "pink"])} />
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-px bg-border md:grid-cols-3">
        <Reveal className="bg-background p-6 md:p-10">
          <p className="eyebrow mb-8">Tools &amp; platforms</p>
          <ul className="flex flex-wrap gap-2">
            {tools.map((t) => (
              <li
                key={t}
                className="rounded-full border border-border px-4 py-2 text-sm transition-colors hover:bg-foreground hover:text-background"
              >
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100} className="bg-background p-6 md:p-10">
          <p className="eyebrow mb-8">Core competencies</p>
          <ul className="divide-y divide-hairline">
            {competencies.map((c, i) => (
              <li key={c} className="group flex items-center justify-between py-3">
                <span className="text-foreground transition-transform duration-500 ease-expo group-hover:translate-x-1">{c}</span>
                <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={200} className="bg-background p-6 md:p-10">
          <p className="eyebrow mb-8">Languages</p>
          <ul className="space-y-6">
            {languages.map((l) => (
              <li key={l.name}>
                <div className="flex items-baseline justify-between">
                  <span className="font-heavy text-2xl">{l.name}</span>
                  <span className="font-mono text-xs text-muted-foreground">{l.level}</span>
                </div>
                <div className="mt-3 h-1 w-full bg-muted">
                  <div className={cn("h-full", popBg[l.pop])} style={{ width: `${l.pct}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
