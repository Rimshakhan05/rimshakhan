import { useEffect, useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { SECTION_TONES, TONE_SPRING, toneAt, type ToneBand } from "./page-tone";

/** Morphs the page's semantic colour tokens between black and white as sections cross the viewport centre. */
export function PageTone({ children }: { children: ReactNode }) {
  const target = useMotionValue(0);
  const t = useSpring(target, TONE_SPRING);
  const bands = useRef<ToneBand[]>([]);

  useEffect(() => {
    const measure = () => {
      bands.current = SECTION_TONES.flatMap(([id, tone]) => {
        const el = document.getElementById(id);
        return el ? [{ top: el.getBoundingClientRect().top + window.scrollY, tone }] : [];
      });
    };
    const update = () => {
      const vh = window.innerHeight;
      const v = toneAt(window.scrollY + vh * 0.5, bands.current, vh * 0.35);
      target.set(v);
      document.documentElement.dataset["pageTone"] = v > 0.5 ? "light" : "dark";
    };
    const onResize = () => { measure(); update(); };
    measure();
    t.jump(toneAt(window.scrollY + window.innerHeight * 0.5, bands.current, window.innerHeight * 0.35));
    update();
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", onResize);
    return () => { ro.disconnect(); window.removeEventListener("scroll", update); window.removeEventListener("resize", onResize); };
  }, [target, t]);

  const c = (dark: string, light: string) => useTransform(t, [0, 1], [dark, light]);
  const style = {
    "--background": c("#0a0a0a", "#ffffff"),
    "--foreground": c("#ffffff", "#0a0a0a"),
    "--card": c("#1c1c1c", "#f5f5f5"),
    "--card-foreground": c("#fafafa", "#0a0a0a"),
    "--muted": c("#262626", "#f2f2f2"),
    "--muted-foreground": c("#9e9e9e", "#5e5e5e"),
    "--border": c("rgba(255,255,255,0.14)", "rgba(10,10,10,0.12)"),
    "--hairline": c("rgba(255,255,255,0.08)", "rgba(10,10,10,0.06)"),
  } as Record<string, unknown>;

  return (
    <motion.main style={style as never} className="page-tone overflow-x-clip bg-background text-foreground">
      {children}
    </motion.main>
  );
}
