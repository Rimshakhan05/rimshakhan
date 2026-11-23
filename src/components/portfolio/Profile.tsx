import { motion } from "framer-motion";
import portrait from "@/assets/rimsha_portrait.jpg.asset.json";
import { education } from "@/content/portfolio";
import { SplitText } from "./Reveal";
import { VIEWPORT, curtain } from "./motion";

export function Profile() {
  return (
    <section
      id="profile"
      className="theme-stone relative z-0 overflow-x-clip bg-background px-5 py-24 text-foreground sm:px-8 md:px-10 md:py-36"
    >
      <motion.div variants={curtain.section} initial="hidden" whileInView="show" viewport={VIEWPORT} className="grid min-w-0 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-4">
          <motion.p variants={curtain.item} className="eyebrow mb-6">
            <span className="text-foreground">01</span> — Profile
          </motion.p>
          <motion.div
            variants={curtain.item}
            className="group relative aspect-[4/5] w-full max-w-md overflow-hidden bg-muted"
          >
            <div
              data-cursor="card"
              data-cursor-color="pink"
              data-cursor-label="HELLO, I’M RIMSHA"
              className="h-full w-full"
            >
              <img
                src={portrait.url}
                alt="Portrait of Rimsha Khan"
                loading="lazy"
                className="profile-portrait h-full w-full object-cover transition-transform duration-1000 ease-expo group-hover:scale-105"
              />
              <span className="absolute bottom-4 left-4 h-3 w-3 rounded-full bg-foreground" />
            </div>
          </motion.div>
        </div>

        <div className="flex min-w-0 flex-col justify-between gap-16 lg:col-span-8 lg:pl-10">
          <SplitText
            as="h2"
            className="display-lg max-w-[18ch]"
            text="Turning briefs into campaigns that travel across markets, teams and cultures."
          />
          <motion.div variants={curtain.item}>
            <p className="eyebrow mb-4 flex items-center gap-3 text-foreground">
              <span className="h-px w-8 bg-foreground" />
              Education
            </p>
            <motion.ul
              variants={curtain.list}
              className="divide-y divide-border border-y border-border"
            >
              {education.map((e) => (
                <motion.li
                  key={e.school}
                  variants={curtain.row}
                  className="grid min-w-0 gap-2 py-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-8"
                >
                  <div>
                    <p className="text-base font-medium leading-snug text-foreground md:text-lg">
                      {e.degree}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {e.school} · {e.place}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-foreground md:pt-1 md:text-right">
                    {e.period}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
