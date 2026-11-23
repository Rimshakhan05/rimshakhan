import { act, cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TouchIndicator } from "./CustomCursor";

afterEach(() => { cleanup(); vi.useRealTimers(); });

describe("native touch feedback", () => {
  it("responds to touch starts and moves without cancelling native gestures", () => {
    const { container } = render(<TouchIndicator />);
    const start = new Event("touchstart", { cancelable: true });
    Object.defineProperty(start, "touches", { value: [{ clientX: 80, clientY: 120 }] });
    act(() => { window.dispatchEvent(start); });
    expect(container.querySelector("[data-touch-indicator]")?.getAttribute("data-active")).toBe("true");
    expect(start.defaultPrevented).toBe(false);
    const move = new Event("touchmove", { cancelable: true });
    Object.defineProperty(move, "touches", { value: [{ clientX: 90, clientY: 160 }] });
    act(() => { window.dispatchEvent(move); });
    expect(move.defaultPrevented).toBe(false);
  });
  it("dismisses feedback after release and cancellation", () => {
    vi.useFakeTimers();
    const { container } = render(<TouchIndicator />);
    for (const release of ["touchend", "touchcancel"]) {
      const start = new Event("touchstart");
      Object.defineProperty(start, "touches", { value: [{ clientX: 80, clientY: 120 }] });
      act(() => { window.dispatchEvent(start); });
      expect(container.querySelector("[data-touch-indicator]")?.getAttribute("data-active")).toBe("true");
      act(() => { window.dispatchEvent(new Event(release)); vi.advanceTimersByTime(180); });
      expect(container.querySelector("[data-touch-indicator]")?.getAttribute("data-active")).toBe("false");
    }
  });
});