import { useRef } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import portrait from "@/assets/rimsha_graduation.jpg.asset.json";
import { education } from "@/content/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEW = { once: false, amount: 0.15 } as const;
const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const rise: Variants = {
  hidden: { y: 28, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: EASE } },
};
const rule: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.7, ease: EASE } },
};

export function Profile() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.06, 1]);

  return (
    <section
      ref={ref}
      id="profile"
      className="theme-stone relative z-0 overflow-x-clip bg-background px-5 py-24 text-foreground sm:px-8 md:px-10 md:py-36"
    >
      <div className="grid min-w-0 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-5">
          <motion.p variants={rise} initial="hidden" whileInView="show" viewport={VIEW} className="eyebrow mb-6">
            <span className="text-foreground">01</span> — Profile
          </motion.p>
          <motion.div initial="hidden" whileInView="show" viewport={VIEW}>
          <motion.div
            variants={{ hidden: { clipPath: "inset(100% 0% 0% 0%)" }, show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.75, ease: EASE } } }}
            className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden bg-muted"
            data-cursor="card"
            data-cursor-color="pink"
            data-cursor-label="HELLO, I’M RIMSHA"
          >
            <motion.img
              src={portrait.url}
              alt="Rimsha Khan at her graduation, raising her cap"
              loading="lazy"
              style={{ y, scale }}
              className="profile-portrait h-full w-full object-cover object-top"
            />
          </motion.div>
          </motion.div>
        </div>

        <motion.div
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={VIEW}
          className="flex min-w-0 flex-col justify-center lg:col-span-7 lg:pl-10"
        >
          <motion.h2 variants={rise} className="display-lg mb-10">Education</motion.h2>
          <ul>
            {education.map((e) => (
              <motion.li key={e.school} variants={rise} whileHover={{ x: 6 }} className="relative">
                <motion.span variants={rule} style={{ originX: 0 }} className="absolute inset-x-0 top-0 block h-px bg-border" />
                <div className="grid min-w-0 gap-2 py-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-8">
                  <div>
                    <p className="text-base font-medium leading-snug text-foreground md:text-lg">{e.degree}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{e.school} · {e.place}</p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-foreground md:pt-1 lg:text-right">{e.period}</span>
                </div>
              </motion.li>
            ))}
            <motion.li variants={rule} style={{ originX: 0 }} className="block h-px bg-border" aria-hidden />
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
