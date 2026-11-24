import { describe, expect, it } from "vitest";
import { stackedProjects } from "@/content/portfolio";
import { activeDeckIndex, deckWindow } from "./deck";

describe("Selected Work deck", () => {
  it("uses the exact six-project sequence", () => {
    expect(stackedProjects.map((project) => project.id)).toEqual(["renault", "nescafe", "womens-forum", "vivatech", "ketto", "nestle-asia"]);
  });
  it("selects each project and reverses with scroll progress", () => {
    const steps = [0, 1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6, 1, 4 / 6, 1 / 6, 0];
    expect(steps.map((progress) => activeDeckIndex(progress, 6))).toEqual([0, 1, 2, 3, 4, 5, 5, 4, 1, 0]);
  });
  it("overlaps the next entrance with the outgoing recession", () => {
    expect(deckWindow(1, 6).enterStart).toBeCloseTo(0.7 / 6);
    expect(deckWindow(0, 6).exitStart).toBeCloseTo(0.7 / 6);
    expect(deckWindow(1, 6).enterEnd).toBeCloseTo(1 / 6);
    expect(deckWindow(0, 6).exitEnd).toBeCloseTo(1 / 6);
  });
});
