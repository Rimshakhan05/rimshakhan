import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Editorial photo container: a small index caption ("FIG 01 — JAPAN") above a
 * clean, borderless, sharp-edged image. No frame, padding or shadow — the photo
 * sits flush on the page grid. Children are the image.
 */
export function EditorialFrame({
  index,
  meta,
  children,
  className,
  frameClassName,
}: {
  index: string;
  meta?: string;
  children: ReactNode;
  className?: string;
  frameClassName?: string;
}) {
  return (
    <div className={cn("group/frame", className)}>
      <div className="mb-3 flex items-baseline justify-between gap-4 font-mono text-[0.65rem] font-medium uppercase tracking-[0.18em]">
        <span className="text-foreground">{index}</span>
        {meta && <span className="truncate text-muted-foreground">{meta}</span>}
      </div>
      <div className={cn("overflow-hidden rounded-none bg-muted", frameClassName)}>{children}</div>
    </div>
  );
}
