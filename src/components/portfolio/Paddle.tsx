import { useId } from "react";

/** Competition table-tennis blade: laminated wood edge, sponge layer, textured red rubber, flared grip. */
export function Paddle({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="0 0 140 240" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}r`} cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#ff5a45" /><stop offset="0.55" stopColor="#d81f17" /><stop offset="1" stopColor="#8e0f0b" />
        </radialGradient>
        <pattern id={`${id}t`} width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.7" fill="#000" opacity="0.18" />
        </pattern>
        <linearGradient id={`${id}w`} x1="0" x2="1">
          <stop offset="0" stopColor="#7a4a22" /><stop offset="0.2" stopColor="#e2b27a" /><stop offset="0.4" stopColor="#a86c37" />
          <stop offset="0.6" stopColor="#f0c890" /><stop offset="0.8" stopColor="#9a5f2e" /><stop offset="1" stopColor="#5e3517" />
        </linearGradient>
        <linearGradient id={`${id}s`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.45" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* handle: flared laminated grip */}
      <path d="M56 140 L84 140 L88 205 Q90 232 70 234 Q50 232 52 205 Z" fill={`url(#${id}w)`} />
      <path d="M56 140 L84 140 L86 168 L54 168 Z" fill="#1c1c1c" />
      <path d="M58 172 L82 172 M57 186 L83 186 M56 200 L84 200" stroke="#3b220e" strokeOpacity="0.35" strokeWidth="1.2" />
      <rect x="62" y="150" width="16" height="10" rx="2" fill="#f3281f" />
      {/* blade: edge tape, wood ply, sponge, rubber */}
      <ellipse cx="70" cy="74" rx="64" ry="70" fill="#141414" />
      <ellipse cx="70" cy="74" rx="61" ry="67" fill={`url(#${id}w)`} />
      <ellipse cx="70" cy="73" rx="58.5" ry="64.5" fill="#f2b233" />
      <ellipse cx="70" cy="72" rx="57" ry="63" fill={`url(#${id}r)`} />
      <ellipse cx="70" cy="72" rx="57" ry="63" fill={`url(#${id}t)`} />
      <ellipse cx="70" cy="72" rx="57" ry="63" fill={`url(#${id}s)`} />
      <path d="M30 46 Q42 18 70 14" stroke="#fff" strokeOpacity="0.4" strokeWidth="4" fill="none" strokeLinecap="round" />
      <text x="70" y="126" textAnchor="middle" fontSize="7" fontFamily="monospace" letterSpacing="2" fill="#fff" opacity="0.55">PRO · ITTF</text>
    </svg>
  );
}
