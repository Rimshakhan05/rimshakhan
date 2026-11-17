import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Editorial photo frame: a signature-red index bar ("FIG 01 — JAPAN"),
 * a bold 2px signature-red frame with sharp corners around the image,
 * red corner crop marks that drift outward on hover, and a crisp red
 * offset shadow that appears on hover. Children are the image.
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
      <span className="absolute -left-[20px] top-0 h-0.5 w-3.5 bg-signature" />
      <span className="absolute -top-[20px] left-0 h-3.5 w-0.5 bg-signature" />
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
      <div className="mb-3 flex items-baseline justify-between gap-4 border-b-2 border-signature pb-2 font-mono text-[0.65rem] font-medium uppercase tracking-[0.18em]">
        <span className="text-signature">{index}</span>
        {meta && <span className="truncate text-muted-foreground">{meta}</span>}
      </div>
      <div className="relative">
        {CORNERS.map((c) => (
          <CropMark key={c} className={c} />
        ))}
        <div
          className={cn(
            "rounded-none border-2 border-signature bg-signature p-2 transition-shadow duration-500 ease-expo group-hover/frame:shadow-[8px_8px_0_0] group-hover/frame:shadow-signature md:p-2.5",
            className === undefined && "",
          )}
        >
          <div className={cn("overflow-hidden bg-muted", frameClassName)}>{children}</div>
        </div>
      </div>
    </div>
  );
}
