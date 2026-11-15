import portrait from "@/assets/rimsha_portrait.jpg.asset.json";
import { education } from "@/content/portfolio";
import { Reveal, SplitText } from "./Reveal";

export function Profile() {
  return (
    <section id="profile" className="border-t border-border px-6 py-24 md:px-10 md:py-36">
      <div className="grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <Reveal>
            <p className="eyebrow mb-6">01 — Profile</p>
          </Reveal>
          <Reveal delay={100} className="group relative aspect-[4/5] overflow-hidden bg-muted">
            <div data-cursor="card" data-cursor-color="pink" data-cursor-label="HELLO, I’M RIMSHA" className="h-full w-full">
            <img
              src={portrait.url}
              alt="Portrait of Rimsha Khan"
              loading="lazy"
              className="h-full w-full object-cover grayscale transition-all duration-1000 ease-expo group-hover:scale-105 group-hover:grayscale-0"
            />
            <span className="absolute bottom-4 left-4 h-3 w-3 rounded-full bg-pop-pink" />
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col justify-between gap-16 md:col-span-8 md:pl-10">
          <SplitText
            as="h2"
            className="display-lg max-w-[18ch]"
            text="Turning briefs into campaigns that travel across markets, teams and cultures."
          />
          <div className="grid gap-10 sm:grid-cols-2">
            <Reveal delay={150}>
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                Communications professional pursuing an MBA in International Communication
                (Luxury &amp; Brand Management) at ISCOM, with hands-on experience at
                Publicis Conseil in global campaign management, account coordination and
                integrated strategy.
              </p>
            </Reveal>
            <Reveal delay={250}>
              <ul className="divide-y divide-border border-y border-border">
                {education.map((e) => (
                  <li key={e.school} className="py-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-medium text-foreground">{e.school}</span>
                      <span className="font-mono text-xs text-muted-foreground">{e.period}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{e.degree}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
