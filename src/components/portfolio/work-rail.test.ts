import { describe, expect, it } from "vitest";
import { stackedProjects } from "@/content/portfolio";
import { activeRailIndex, nextRailIndex, railPosition } from "./work-rail";

describe("Selected Work portrait rail", () => {
  it("preserves the six requested projects in order", () => {
    expect(stackedProjects.map((p) => p.id)).toEqual(["renault", "nescafe", "womens-forum", "vivatech", "ketto", "nestle-asia"]);
  });
  it("reaches all six focal slots and reverses without skipping", () => {
    const offsets = [24, 322, 620, 918, 1216, 1514];
    expect([0, 298, 596, 894, 1192, 1490, 596, 0].map((x) => activeRailIndex(x, offsets))).toEqual([0, 1, 2, 3, 4, 5, 2, 0]);
    expect(railPosition(offsets, 5)).toBe(1490);
  });
  it("stops arrows at 01/06 and 06/06 without wrapping", () => {
    expect(nextRailIndex(0, -1, 6)).toBe(0);
    expect(nextRailIndex(5, 1, 6)).toBe(5);
    expect(nextRailIndex(0, 1, 6)).toBe(1);
    expect(nextRailIndex(5, -1, 6)).toBe(4);
  });
});