import type { CapabilityIcon } from "@/content/portfolio";

/** Bespoke outlined stickers, sharing the roadmap's scoped semantic palette. */
export function CapabilitySticker({ kind }: { kind: CapabilityIcon }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M24 13 71 8 92 31 87 77 62 94 17 83 7 49Z" className="thing-sticker-shadow" strokeWidth="5" />
      <path d="M22 8 69 3 90 26 85 72 60 89 15 78 5 44Z" className="thing-sticker-paper" strokeWidth="3" />
      {kind === "target" && <>
        <path d="M32 48c-16-24 22-44 34-19 5 11-3 18-9 24l-2 13H39l-2-12Z" className="thing-sticker-red" strokeWidth="3" />
        <path d="M39 72h15M42 78h9M43 62V45l6 5 6-6" className="thing-sticker-ink" strokeWidth="3" />
        <path d="m66 65 12-25 8 4-12 25-10 9Z" className="thing-sticker-paper" strokeWidth="3" />
        <path d="m20 28-5-4M50 16v-6M76 24l5-4" className="thing-sticker-ink" strokeWidth="3" />
      </>}
      {kind === "orbit" && <>
        <path d="m19 35 30-16 30 16v34L49 85 19 69Z" className="thing-sticker-red" strokeWidth="3" />
        <path d="m19 35 30 17 30-17M49 52v33" className="thing-sticker-ink" strokeWidth="3" />
        <circle cx="49" cy="39" r="15" className="thing-sticker-paper" strokeWidth="2" />
        <ellipse cx="49" cy="39" rx="7" ry="15" className="thing-sticker-ink" strokeWidth="2" />
        <path d="M34 39h30" className="thing-sticker-ink" strokeWidth="2" />
      </>}
      {kind === "nodes" && <>
        <path d="m26 29 47 7-22 36-25-43Z" className="thing-sticker-ink" strokeWidth="5" />
        <circle cx="26" cy="29" r="12" className="thing-sticker-red" strokeWidth="3" />
        <circle cx="73" cy="36" r="12" className="thing-sticker-paper" strokeWidth="3" />
        <circle cx="51" cy="72" r="12" className="thing-sticker-red" strokeWidth="3" />
        <path d="m31 47 9-7 11 5 9-3 10 13-18 12-18-11Z" className="thing-sticker-paper" strokeWidth="3" />
        <path d="m42 47 9 7 7-4M47 58l8 6" className="thing-sticker-ink" strokeWidth="2" />
      </>}
      {kind === "eye" && <>
        <path d="M15 51c18-25 50-25 68 0-18 25-50 25-68 0Z" className="thing-sticker-paper" strokeWidth="3" />
        <circle cx="49" cy="51" r="16" className="thing-sticker-red" strokeWidth="3" />
        <circle cx="49" cy="51" r="6" className="thing-sticker-solid" />
        <path d="m72 16 3 8 9 3-9 3-3 9-3-9-8-3 8-3Z" className="thing-sticker-red" strokeWidth="2" />
        <path d="m24 30-5-7M49 25v-8M23 75l-5 5" className="thing-sticker-ink" strokeWidth="3" />
      </>}
      {kind === "diamond" && <>
        <path d="m16 39 17-18h33l18 18-34 43Z" className="thing-sticker-red" strokeWidth="3" />
        <path d="M16 39h68M33 21l-5 18 22 43 22-43-6-18M28 39l22-18 22 18" className="thing-sticker-ink" strokeWidth="2" />
        <path d="m79 61 3 7 8 3-8 3-3 8-3-8-7-3 7-3Z" className="thing-sticker-paper" strokeWidth="2" />
      </>}
      {kind === "radar" && <>
        <circle cx="47" cy="47" r="29" className="thing-sticker-paper" strokeWidth="3" />
        <circle cx="47" cy="47" r="19" className="thing-sticker-ink" strokeWidth="2" />
        <circle cx="47" cy="47" r="9" className="thing-sticker-ink" strokeWidth="2" />
        <path d="M47 18v29l23-18" className="thing-sticker-ink" strokeWidth="3" />
        <path d="m31 72 15-13 13 5 21-27" className="thing-sticker-red-line" strokeWidth="6" />
        <path d="m69 37 11-1 1 12" className="thing-sticker-red-line" strokeWidth="4" />
      </>}
    </svg>
  );
}