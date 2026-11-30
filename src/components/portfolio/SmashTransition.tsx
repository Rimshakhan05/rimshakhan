import { useEffect, useRef, useState } from "react";

/** One-shot racquet smash played when scrolling down out of Beyond the Brief into This Is My Thing. */
export function SmashTransition() {
  const sentinel = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    let armed = true;
    let lastY = window.scrollY;
    let goingDown = true;
    const onScroll = () => { const y = window.scrollY; goingDown = y >= lastY; lastY = y; };
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(([en]) => {
      if (!en) return;
      if (en.isIntersecting && armed && goingDown) {
        armed = false;
        setRun((r) => r + 1);
        setActive(true);
      } else if (!en.isIntersecting && en.boundingClientRect.top > window.innerHeight * 0.5) {
        armed = true; // scrolled back up above the boundary
      }
    }, { rootMargin: "0px 0px -35% 0px" });
    io.observe(el);
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <>
      <div ref={sentinel} aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px" />
      {active && (
        <div key={run} className="smash-stage" aria-hidden="true" onAnimationEnd={(e) => {
          if (e.target === e.currentTarget) setActive(false);
        }}>
          <svg className="smash-racquet" viewBox="0 0 120 200">
            <rect x="52" y="110" width="16" height="80" rx="6" fill="#1a1a1a" />
            <rect x="52" y="110" width="16" height="14" fill="#f3281f" opacity="0.6" />
            <ellipse cx="60" cy="62" rx="56" ry="60" fill="#111" />
            <ellipse cx="60" cy="60" rx="50" ry="54" fill="#f3281f" />
            <path d="M28 40c6-14 20-22 34-22" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="5" fill="none" strokeLinecap="round" />
          </svg>
          <span className="smash-wave" />
          <span className="smash-ball" />
        </div>
      )}
    </>
  );
}
