import { motion } from "framer-motion";
import portrait from "@/assets/rimsha_portrait.jpg.asset.json";
import { education } from "@/content/portfolio";
import { SplitText } from "./Reveal";
import { VIEWPORT, curtain } from "./motion";

export function Profile() {
  return (
    <motion.section
      id="profile"
      variants={curtain.section}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      style={{ transformPerspective: 1200, transformOrigin: "50% 0%" }}
      className="theme-stone bg-background px-6 py-24 text-foreground md:px-10 md:py-36"
    >
      <div className="grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <motion.p variants={curtain.item} className="eyebrow mb-6">
            <span className="text-foreground">01</span> — Profile
          </motion.p>
          <motion.div
            variants={curtain.item}
            className="group relative aspect-[4/5] overflow-hidden bg-muted"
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
                className="h-full w-full object-cover grayscale transition-all duration-1000 ease-expo group-hover:scale-105 group-hover:grayscale-0"
              />
              <span className="absolute bottom-4 left-4 h-3 w-3 rounded-full bg-foreground" />
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col justify-between gap-16 md:col-span-8 md:pl-10">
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
                  className="grid gap-2 py-5 md:grid-cols-[1fr_auto] md:gap-8"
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
      </div>
    </motion.section>
  );
}
