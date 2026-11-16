import portrait from "@/assets/rimsha_portrait.jpg.asset.json";
import { education } from "@/content/portfolio";
import { Reveal, SplitText } from "./Reveal";

export function Profile() {
  return (
    <section id="profile" className="theme-stone bg-background px-6 py-24 text-foreground md:px-10 md:py-36">
      <div className="grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <Reveal>
            <p className="eyebrow mb-6">
              <span className="text-signature">01</span> — Profile
            </p>
          </Reveal>
          <Reveal delay={100} className="group relative aspect-[4/5] overflow-hidden bg-muted">
            <div data-cursor="card" data-cursor-color="pink" data-cursor-label="HELLO, I’M RIMSHA" className="h-full w-full">
            <img
              src={portrait.url}
              alt="Portrait of Rimsha Khan"
              loading="lazy"
              className="h-full w-full object-cover grayscale transition-all duration-1000 ease-expo group-hover:scale-105 group-hover:grayscale-0"
            />
            <span className="absolute bottom-4 left-4 h-3 w-3 rounded-full bg-signature" />
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col justify-between gap-16 md:col-span-8 md:pl-10">
          <SplitText
            as="h2"
            className="display-lg max-w-[18ch]"
            text="Turning briefs into campaigns that travel across markets, teams and cultures."
          />
          <Reveal delay={150}>
            <p className="eyebrow mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-signature" />
              Education
            </p>
            <ul className="divide-y divide-border border-y border-border">
              {education.map((e) => (
                <li key={e.school} className="grid gap-2 py-5 md:grid-cols-[1fr_auto] md:gap-8">
                  <div>
                    <p className="text-base font-medium leading-snug text-foreground md:text-lg">{e.degree}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {e.school} · {e.place}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-signature md:pt-1 md:text-right">{e.period}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
