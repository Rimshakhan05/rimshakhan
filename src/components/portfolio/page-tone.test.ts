import { describe, expect, it } from "vitest";
import { toneAt } from "./page-tone";

const bands = [{ top: 0, tone: 0 }, { top: 1000, tone: 1 }, { top: 2000, tone: 0 }, { top: 5000, tone: 0 }];
describe("page tone", () => {
  it("is black inside the hero and white inside Profile", () => {
    expect(toneAt(300, bands, 200)).toBe(0);
    expect(toneAt(1500, bands, 200)).toBe(1);
  });
  it("blends halfway exactly at a boundary, in both directions", () => {
    expect(toneAt(1000, bands, 200)).toBeCloseTo(0.5);
    expect(toneAt(2000, bands, 200)).toBeCloseTo(0.5);
  });
  it("stays black across two black sections", () => {
    expect(toneAt(5000, bands, 200)).toBe(0);
  });
});

import { SECTION_TONES } from "./page-tone";
describe("section order", () => {
  it("makes This Is My Thing and Toolkit black, Contact white", () => {
    const m = Object.fromEntries(SECTION_TONES);
    expect(m["thing"]).toBe(0); expect(m["skills"]).toBe(0); expect(m["contact"]).toBe(1);
  });
});
