import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";

/** Radix owns focus, dismissal and scroll locking; the deck remains mounted behind the sheet. */
export function EditorialView({ viewKey, onClose, back, describedBy, children, onReturnFocus }: {
  viewKey: string | null; onClose: () => void; back: string; describedBy: string; children: ReactNode; onReturnFocus?: () => void;
}) {
  const reduce = useReducedMotion();
  const { lang, setLang } = useLanguage();
  return (
    <Dialog.Root open={viewKey !== null} onOpenChange={open => { if (!open) onClose(); }}>
      <Dialog.Portal forceMount>
        <AnimatePresence>
          {viewKey && <Dialog.Overlay forceMount asChild>
            <motion.div key="project-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] bg-hero-ground" />
          </Dialog.Overlay>}
          {viewKey && <Dialog.Content forceMount asChild aria-describedby={describedBy} onCloseAutoFocus={event => { if (onReturnFocus) { event.preventDefault(); onReturnFocus(); } }}>
            <motion.div key="project-sheet" data-cursor="default" initial={reduce ? false : { y: 80, scale: 0.97, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: reduce ? 0 : 60, opacity: 0 }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 24, mass: 0.5 }}
              className="project-sheet theme-light fixed inset-x-3 top-4 z-[81] mx-auto max-w-7xl overflow-x-clip overflow-y-auto overscroll-contain rounded-lg bg-background text-foreground outline-none sm:inset-x-6">
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border bg-background px-5 py-3 sm:px-8">
                <div className="flex gap-1" aria-label="Language">
                  {(["en", "fr"] as const).map(value => <Button key={value} variant="ghost" size="sm" aria-pressed={lang === value} onClick={() => setLang(value)} className={lang === value ? "text-signature" : "text-muted-foreground"}>{value.toUpperCase()}</Button>)}
                </div>
                <Dialog.Close asChild><Button variant="ghost" className="min-h-11 gap-2 font-mono text-xs uppercase hover:text-signature">{back}<X className="h-4 w-4" /></Button></Dialog.Close>
              </div>
              <div className="px-5 py-8 sm:px-8 md:px-10 md:py-10">{children}</div>
            </motion.div>
          </Dialog.Content>}
        </AnimatePresence>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
