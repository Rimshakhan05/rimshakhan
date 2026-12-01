import { useEffect, useRef, useState } from "react";
import { Paddle } from "./Paddle";

type Stroke = "fore" | "back";

/** Resting paddle (right) + ball (left) inside Beyond the Brief; a forehand smash plays when scrolling down into
 *  This Is My Thing and a backhand return volley when scrolling back up. Never locks scroll. */
export function SmashTransition() {
  const sentinel = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const [stroke, setStroke] = useState<Stroke | null>(null);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    let side: "above" | "below" = "above";
    let lastY = window.scrollY;
    let goingDown = true;
    const onScroll = () => { const y = window.scrollY; goingDown = y >= lastY; lastY = y; };
    window.addEventListener("scroll", onScroll, { passive: true });
    const fire = (s: Stroke) => { setRun((r) => r + 1); setStroke(s); };
    const io = new IntersectionObserver(([en]) => {
      if (!en) return;
      if (en.isIntersecting) {
        if (side === "above" && goingDown) fire("fore");
        side = "below";
      } else if (en.boundingClientRect.top > window.innerHeight * 0.5) {
        if (side === "below" && !goingDown) fire("back");
        side = "above";
      }
    }, { rootMargin: "0px 0px -35% 0px" });
    io.observe(el);
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
        <div className={`sticky top-0 h-svh smash-rest ${stroke ? "is-away" : ""}`}>
          <span className="smash-rest-ball" />
          <Paddle className="smash-rest-paddle" />
        </div>
      </div>
      <div ref={sentinel} aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px" />
      {stroke && (
        <div key={run} className={`smash-stage smash-${stroke}`} aria-hidden="true" onAnimationEnd={(e) => {
          if (e.target === e.currentTarget) setStroke(null);
        }}>
          <Paddle className="smash-racquet" />
          <span className="smash-wave" />
          <span className="smash-ball" />
        </div>
      )}
    </>
  );
}
