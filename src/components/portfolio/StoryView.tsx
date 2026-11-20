import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { beyondTheBrief, storyCopy } from "@/content/portfolio";
import newspaper from "@/assets/japan_newspaper_feature.jpg.asset.json";
import hulaHoop from "@/assets/hula_hoop_record_2012.png.asset.json";
import { EASE_EXPO } from "./motion";

export type StoryId = "japan" | "record";

/** Accessible, focus-trapped editorial story with an animated curtain on entry and return. */
export function StoryView({ story, onClose }: { story: StoryId | null; onClose: () => void }) {
  const reduce = useReducedMotion();
  const japan = story === "japan";
  const copy = japan ? storyCopy.japan : storyCopy.record;
  const paragraphs = japan ? beyondTheBrief.tableTennis : [beyondTheBrief.hulaHoop];
  return (
    <Dialog.Root open={story !== null} onOpenChange={(open) => { if (!open) onClose(); }}>
      <Dialog.Portal forceMount>
        <AnimatePresence>
          {story && (
            <Dialog.Content forceMount asChild aria-describedby="story-paragraphs">
              <motion.div
                key={story}
                initial={reduce ? false : { x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: reduce ? 0 : "100%", opacity: reduce ? 0 : 1 }}
                transition={{ duration: reduce ? 0 : 0.7, ease: EASE_EXPO }}
                className="theme-light fixed inset-0 z-[80] overflow-y-auto bg-background px-6 pb-12 pt-6 text-foreground outline-none md:px-10 md:py-10"
              >
                <Dialog.Close asChild>
                  <Button variant="ghost" className="mb-10 h-auto max-w-full justify-start whitespace-normal rounded-none px-0 py-3 text-left font-mono text-xs uppercase hover:bg-transparent hover:text-signature">
                    <ArrowLeft />{storyCopy.back}
                  </Button>
                </Dialog.Close>
                <div className="grid min-w-0 items-start gap-10 lg:grid-cols-2 lg:gap-16">
                  <img
                    src={japan ? newspaper.url : hulaHoop.url}
                    alt={japan ? "Japanese newspaper feature of Rimsha and her table tennis teammates" : "Rimsha's ten-hour hula hoop record attempt in 2012"}
                    className="mx-auto min-w-0 max-h-[75svh] w-full max-w-full object-contain object-top"
                  />
                  <motion.div className="min-w-0" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.13, delayChildren: reduce ? 0 : 0.35 } } }}>
                    <Dialog.Title asChild>
                      <motion.h3 variants={{ hidden: { opacity: 0, y: reduce ? 0 : 30 }, show: { opacity: 1, y: 0 } }} className="mb-8 font-heavy text-4xl leading-tight sm:text-5xl lg:text-6xl">
                        {copy.title}
                      </motion.h3>
                    </Dialog.Title>
                    <div id="story-paragraphs" className="space-y-6">
                      {paragraphs.map((paragraph) => (
                        <motion.p key={paragraph} variants={{ hidden: { opacity: 0, y: reduce ? 0 : 30 }, show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.65, ease: EASE_EXPO } } }} className="max-w-xl text-lg leading-relaxed md:text-xl">
                          {paragraph}
                        </motion.p>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </Dialog.Content>
          )}
        </AnimatePresence>
      </Dialog.Portal>
    </Dialog.Root>
  );
}