import { motion } from "framer-motion";
import { capabilities, type CapabilityIcon } from "@/content/portfolio";
import { SplitText } from "./Reveal";
import { VIEWPORT } from "./motion";

const ease = [0.22, 1, 0.36, 1] as const;

function Glyph({ kind }: { kind: CapabilityIcon }) {
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 3 } as const;
  const r = "var(--signature)";
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden>
      {kind === "target" && (<><circle cx="24" cy="24" r="20" {...s} /><circle cx="24" cy="24" r="11" {...s} /><circle cx="24" cy="24" r="4" fill={r} /></>)}
      {kind === "orbit" && (<><circle cx="24" cy="24" r="18" {...s} /><ellipse cx="24" cy="24" rx="18" ry="7" {...s} className="origin-center animate-[spin_6s_linear_infinite]" style={{ transformBox: "fill-box" }} /><circle cx="42" cy="24" r="4" fill={r} /></>)}
      {kind === "nodes" && (<><path d="M10 34 24 12 38 34Z" {...s} /><circle cx="10" cy="34" r="5" fill={r} /><circle cx="24" cy="12" r="5" fill="currentColor" /><circle cx="38" cy="34" r="5" fill="currentColor" /></>)}
      {kind === "eye" && (<><path d="M4 24c8-12 32-12 40 0-8 12-32 12-40 0Z" {...s} /><circle cx="24" cy="24" r="7" fill={r} /></>)}
      {kind === "diamond" && (<><path d="M24 4 42 20 24 44 6 20Z" {...s} /><path d="M6 20h36M24 4v40" {...s} strokeWidth={1.5} /><circle cx="24" cy="20" r="4" fill={r} /></>)}
      {kind === "radar" && (<><path d="M8 40V8M8 40h32" {...s} /><path d="M14 32l8-10 6 6 10-14" {...s} stroke={r} /></>)}
    </svg>
  );
}

export function MyThing() {
  return (
    <section id="thing" className="relative overflow-x-clip py-24 md:py-36">
      <div className="mb-14 px-6 md:mb-20 md:px-10">
        <p className="eyebrow mb-6">Skills &amp; Capabilities</p>
        <SplitText as="h2" className="display-xl uppercase" text="This is my thing" />
      </div>
      <div className="relative px-6 md:px-10">
        <motion.span
          aria-hidden
          className="absolute left-6 top-0 h-full w-px origin-top bg-signature md:left-10"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 1.6, ease }}
        />
        <ol>
          {capabilities.map((c, i) => (
            <motion.li
              key={c.first}
              initial="hidden"
              whileInView="show"
              whileHover="hover"
              whileTap="hover"
              viewport={VIEWPORT}
              variants={{ hidden: { y: 28, opacity: 0 }, show: { y: 0, opacity: 1, transition: { duration: 0.6, ease, delay: 0.05 } } }}
              className="group relative border-b border-border py-8 pl-8 md:py-12 md:pl-14"
            >
              <span className="absolute left-0 top-1/2 h-2.5 w-2.5 -translate-x-[4.5px] -translate-y-1/2 rounded-full bg-foreground transition-colors group-hover:bg-signature" />
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
                <h3 className="flex flex-wrap items-center gap-x-3 font-heavy uppercase leading-[0.9] tracking-tight text-[clamp(2.25rem,8vw,6.5rem)] md:gap-x-5">
                  <span>{c.first}</span>
                  <motion.span
                    className="inline-flex h-[0.8em] w-[0.8em] shrink-0"
                    variants={{
                      hidden: { scale: 0, rotate: -20 },
                      show: { scale: 1, rotate: 0, transition: { type: "spring", stiffness: 260, damping: 14, delay: 0.2 } },
                      hover: { scale: 1.2, rotate: 12, transition: { type: "spring", stiffness: 300, damping: 12 } },
                    }}
                  >
                    <Glyph kind={c.icon} />
                  </motion.span>
                  <span>{c.second}</span>
                </h3>
                <p className="max-w-sm text-base text-muted-foreground md:text-lg">
                  <span className="mr-2 font-mono text-xs text-signature">{String(i + 1).padStart(2, "0")}</span>
                  {c.text}
                </p>
              </div>
              <span className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-foreground transition-transform duration-500 group-hover:scale-x-100" />
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
