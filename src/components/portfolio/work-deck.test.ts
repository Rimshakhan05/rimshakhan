import { describe, expect, it } from "vitest";
import { stackedProjects } from "@/content/portfolio";
import { DECK_SPRING, deckFan, deckIndex, deckProgress } from "./work-deck";
describe("Scroll-linked playing-card deck", () => {
  it("keeps Renault, Nescafé, Women's Forum, VivaTech, Ketto and Nestlé Asia in order", () => {
    expect(stackedProjects.map(p => p.id)).toEqual(["renault", "nescafe", "womens-forum", "vivatech", "ketto", "nestle-asia"]);
  });
  it("maps vertical scroll to all six cards and reverses with the same coordinate", () => {
    for (const i of [0, 1, 2, 3, 4, 5, 4, 2, 0]) expect(deckIndex(deckProgress(i, 6), 6)).toBeCloseTo(i);
    expect(deckIndex(0, 6)).toBe(0);
    expect(deckIndex(1, 6)).toBe(5);
  });
  it("keeps arrow and swipe targets inside the section", () => {
    expect(deckProgress(-1, 6)).toBe(0.08);
    expect(deckProgress(6, 6)).toBe(0.92);
  });
  it("centers cards at full size and fans both neighbors with the requested depth", () => {
    expect(deckFan(0)).toEqual({ scale: 1, rotate: 0, y: 0, opacity: 1 });
    expect(deckFan(1)).toEqual({ scale: 0.88, rotate: 4, y: 18, opacity: 0.72 });
    expect(deckFan(-1)).toEqual({ scale: 0.88, rotate: -4, y: 18, opacity: 0.72 });
  });
  it("uses the requested smooth spring", () => expect(DECK_SPRING).toEqual({ stiffness: 120, damping: 24, mass: 0.5 }));
});
