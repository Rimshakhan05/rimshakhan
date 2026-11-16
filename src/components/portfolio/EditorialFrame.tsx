import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Editorial photo frame: a signature-red index bar ("FIG 01 — JAPAN"),
 * a 1px red hairline around the image and red corner crop marks that
 * drift outward on hover. Children are the image (or image wrapper).
 */
const CORNERS = [
  "left-0 top-0 group-hover/frame:-translate-x-1 group-hover/frame:-translate-y-1",
  "right-0 top-0 rotate-90 group-hover/frame:translate-x-1 group-hover/frame:-translate-y-1",
  "bottom-0 right-0 rotate-180 group-hover/frame:translate-x-1 group-hover/frame:translate-y-1",
  "bottom-0 left-0 -rotate-90 group-hover/frame:-translate-x-1 group-hover/frame:translate-y-1",
];

function CropMark({ className }: { className: string }) {
  // Two short strokes sitting just outside the corner, collinear with the frame edges.
  return (
    <span aria-hidden="true" className={cn("pointer-events-none absolute h-0 w-0 transition-transform duration-700 ease-expo", className)}>
      <span className="absolute -left-[18px] top-0 h-px w-3 bg-signature" />
      <span className="absolute -top-[18px] left-0 h-3 w-px bg-signature" />
    </span>
  );
}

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
      <div className="mb-3 flex items-baseline justify-between gap-4 border-b border-signature pb-2 font-mono text-[0.65rem] font-medium uppercase tracking-[0.18em]">
        <span className="text-signature">{index}</span>
        {meta && <span className="truncate text-muted-foreground">{meta}</span>}
      </div>
      <div className="relative">
        {CORNERS.map((c) => (
          <CropMark key={c} className={c} />
        ))}
        <div className={cn("overflow-hidden border border-signature bg-muted", frameClassName)}>{children}</div>
      </div>
    </div>
  );
}
