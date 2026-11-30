import { useEffect, useRef } from "react";

const R = 19; // ball radius in px

/** Interactive ping-pong ball confined to its positioned parent: drifts, dodges the cursor, smashes on click/tap. */
export function PingPongBall() {
  const box = useRef<HTMLDivElement>(null);
  const ball = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = ball.current, wrap = box.current;
    if (!el || !wrap) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = { x: 80, y: 260, vx: 0.6, vy: -0.4, rot: 0, spin: 0.6, squash: 0 };
    let mouse: { x: number; y: number } | null = null;
    let visible = false, raf = 0, t = 0;

    const draw = () => {
      const k = 1 - s.squash * 0.25;
      el.style.transform = `translate3d(${s.x - R}px, ${s.y - R}px, 0) rotate(${s.rot}deg) scale(${2 - k}, ${k})`;
    };
    const step = () => {
      const w = wrap.clientWidth, h = wrap.clientHeight;
      t += 0.016;
      // gentle zero-gravity drift
      s.vx += Math.sin(t * 0.7) * 0.012;
      s.vy += Math.cos(t * 0.5) * 0.012;
      if (mouse) {
        const dx = s.x - mouse.x, dy = s.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 85 && d > 0.1) {
          const f = (85 - d) / 85 * 1.6;
          s.vx += (dx / d) * f; s.vy += (dy / d) * f; s.spin += f * 4;
        }
      }
      s.vx *= 0.985; s.vy *= 0.985; s.spin *= 0.98;
      const sp = Math.hypot(s.vx, s.vy);
      if (sp > 28) { s.vx *= 28 / sp; s.vy *= 28 / sp; }
      if (sp < 0.35) { s.vx += (Math.random() - 0.5) * 0.2; s.vy += (Math.random() - 0.5) * 0.2; }
      s.x += s.vx; s.y += s.vy;
      const hit = (v: number) => { s.squash = Math.min(1, Math.abs(v) / 20); return -v * 0.82; };
      if (s.x < R) { s.x = R; s.vx = hit(s.vx); }
      if (s.x > w - R) { s.x = w - R; s.vx = hit(s.vx); }
      if (s.y < R) { s.y = R; s.vy = hit(s.vy); }
      if (s.y > h - R) { s.y = h - R; s.vy = hit(s.vy); }
      s.squash *= 0.8;
      s.rot += s.spin + s.vx;
      draw();
      if (visible) raf = requestAnimationFrame(step);
    };

    const smash = (e: PointerEvent) => {
      e.stopPropagation();
      const r = wrap.getBoundingClientRect();
      const dx = s.x - (e.clientX - r.left), dy = s.y - (e.clientY - r.top);
      const d = Math.hypot(dx, dy) || 1;
      const a = d < 4 ? Math.random() * Math.PI * 2 : Math.atan2(dy, dx);
      s.vx = Math.cos(a) * 26; s.vy = Math.sin(a) * 26; s.spin = 30 * (Math.random() > 0.5 ? 1 : -1);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = wrap.getBoundingClientRect();
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    s.y = Math.min(260, wrap.clientHeight / 3);
    draw();
    if (reduced) {
      s.x = wrap.clientWidth - 48; s.y = 140; draw();
      return;
    }
    const io = new IntersectionObserver(([en]) => {
      visible = !!en?.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(step);
    });
    io.observe(wrap);
    el.addEventListener("pointerdown", smash);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      io.disconnect(); cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", smash);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div ref={box} className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">
      <button
        ref={ball}
        type="button"
        tabIndex={-1}
        data-cursor="default"
        data-testid="ping-pong-ball"
        className="pointer-events-auto absolute left-0 top-0 grid place-items-center rounded-full will-change-transform [-webkit-tap-highlight-color:transparent]"
        style={{
          width: R * 2, height: R * 2,
          background: "radial-gradient(circle at 32% 28%, #ffffff 0%, #f4f1ea 45%, #d9d4c8 100%)",
          boxShadow: "0 10px 18px -6px rgba(0,0,0,0.55), inset -3px -4px 8px rgba(0,0,0,0.12)",
        }}
      >
        <span className="font-mono text-[0.5rem] font-bold leading-none text-signature">3★</span>
      </button>
    </div>
  );
}
