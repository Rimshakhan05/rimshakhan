import { describe, expect, it } from "vitest";
import { stackedProjects } from "@/content/portfolio";
import { activeDeckIndex, deckWindow } from "./deck";

describe("Selected Work deck", () => {
  it("uses the exact five-project sequence", () => {
    expect(stackedProjects.map((project) => project.id)).toEqual(["renault", "nescafe", "womens-forum", "ketto", "nestle-asia"]);
  });
  it("selects each project and reverses with scroll progress", () => {
    expect([0, 0.2, 0.4, 0.6, 0.8, 1, 0.6, 0.2, 0].map((progress) => activeDeckIndex(progress, 5))).toEqual([0, 1, 2, 3, 4, 4, 3, 1, 0]);
  });
  it("overlaps the next entrance with the outgoing recession", () => {
    expect(deckWindow(1, 5).enterStart).toBeCloseTo(0.14);
    expect(deckWindow(0, 5).exitStart).toBeCloseTo(0.14);
    expect(deckWindow(1, 5).enterEnd).toBe(0.2);
    expect(deckWindow(0, 5).exitEnd).toBe(0.2);
  });
});