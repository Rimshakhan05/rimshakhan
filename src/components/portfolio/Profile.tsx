import { motion, type Variants } from "framer-motion";
import { useContent } from "@/lib/i18n";
import { PortraitAssembly } from "./PortraitAssembly";
import { PROFILE_ASSEMBLY_VIEWPORT } from "./motion";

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
  const { education, ui } = useContent();
  return (
    <section
      id="profile"
      className="relative z-0 overflow-x-clip bg-background px-5 py-24 text-foreground sm:px-8 md:px-10 md:py-36"
    >
      <div className="grid min-w-0 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-5">
          <motion.p variants={rise} initial="hidden" whileInView="show" viewport={VIEW} className="eyebrow mb-6">
            <span className="text-foreground">01</span> — {ui.profile}
          </motion.p>
          <PortraitAssembly />
        </div>

        <motion.div
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={PROFILE_ASSEMBLY_VIEWPORT}
          className="flex min-w-0 flex-col justify-center lg:col-span-7 lg:pl-10"
        >
          <motion.h2 variants={rise} className="display-lg mb-10">{ui.education}</motion.h2>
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
