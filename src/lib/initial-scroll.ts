/** Called after hydration, never during SSR or module evaluation. */
export function resetInitialScroll() {
  window.history.scrollRestoration = "manual";
  if (window.location.hash) {
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${window.location.search}`,
    );
  }
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

export function initializePageScroll() {
  resetInitialScroll();
  // One post-layout reset catches native fragment positioning during hydration.
  const frame = window.requestAnimationFrame(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  });
  const onPageShow = (event: PageTransitionEvent) => {
    if (event.persisted) resetInitialScroll();
  };
  window.addEventListener("pageshow", onPageShow);
  return () => {
    window.cancelAnimationFrame(frame);
    window.removeEventListener("pageshow", onPageShow);
  };
}