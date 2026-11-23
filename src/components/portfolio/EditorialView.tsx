import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { EASE_EXPO } from "./motion";

/** Shared architectural curtain for stories and projects; Radix owns focus and scroll locking. */
export function EditorialView({ viewKey, onClose, back, describedBy, children, onReturnFocus }: {
  viewKey: string | null;
  onClose: () => void;
  back: string;
  describedBy: string;
  children: ReactNode;
  onReturnFocus?: () => void;
}) {
  const reduce = useReducedMotion();
  return (
    <Dialog.Root open={viewKey !== null} onOpenChange={(open) => { if (!open) onClose(); }}>
      <Dialog.Portal forceMount>
        <AnimatePresence>
          {viewKey && (
            <Dialog.Content forceMount asChild aria-describedby={describedBy} onCloseAutoFocus={(event) => {
              if (onReturnFocus) { event.preventDefault(); onReturnFocus(); }
            }}>
              <motion.div key={viewKey} data-cursor="default"
                initial={reduce ? false : { x: "100%" }} animate={{ x: 0 }}
                exit={{ x: reduce ? 0 : "100%", opacity: reduce ? 0 : 1 }}
                transition={{ duration: reduce ? 0 : 0.7, ease: EASE_EXPO }}
                className="theme-light fixed inset-0 z-[80] overflow-x-clip overflow-y-auto overscroll-contain bg-background px-5 pb-12 pt-6 text-foreground outline-none sm:px-8 md:px-10 md:py-10"
              >
                <Dialog.Close asChild>
                  <Button variant="ghost" data-cursor="default" className="mb-10 h-auto max-w-full justify-start whitespace-normal rounded-none px-0 py-3 text-left font-mono text-xs uppercase hover:bg-transparent hover:text-signature">
                    <ArrowLeft />{back}
                  </Button>
                </Dialog.Close>
                {children}
              </motion.div>
            </Dialog.Content>
          )}
        </AnimatePresence>
      </Dialog.Portal>
    </Dialog.Root>
  );
}