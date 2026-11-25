import { afterEach, describe, expect, it, vi } from "vitest";
import { initializePageScroll } from "./initial-scroll";

afterEach(() => {
  vi.restoreAllMocks();
  window.history.replaceState(null, "", "/");
});

describe("Fresh page scroll", () => {
  it("removes a stale Contact anchor, preserves query and history state, and starts at (0, 0)", () => {
    window.history.replaceState({ key: "visit" }, "", "/?preview=1#contact");
    const scroll = vi.spyOn(window, "scrollTo");
    const cleanup = initializePageScroll();
    expect(window.location.hash).toBe("");
    expect(window.location.search).toBe("?preview=1");
    expect(window.history.state).toEqual({ key: "visit" });
    expect(window.history.scrollRestoration).toBe("manual");
    expect(scroll).toHaveBeenCalledWith({ top: 0, left: 0, behavior: "instant" });
    cleanup();
  });

  it("does not strip intentional section navigation after initialization", () => {
    const cleanup = initializePageScroll();
    const scroll = vi.spyOn(window, "scrollTo");
    scroll.mockClear();
    window.history.replaceState(null, "", "/#work");
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    expect(window.location.hash).toBe("#work");
    expect(scroll).not.toHaveBeenCalled();
    cleanup();
  });

  it("resets a browser-cached reopen and removes its stale hash", () => {
    const cleanup = initializePageScroll();
    window.history.replaceState(null, "", "/#contact");
    const scroll = vi.spyOn(window, "scrollTo");
    scroll.mockClear();
    window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true }));
    expect(window.location.hash).toBe("");
    expect(scroll).toHaveBeenCalledWith({ top: 0, left: 0, behavior: "instant" });
    cleanup();
  });
});