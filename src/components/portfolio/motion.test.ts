import { describe, expect, it } from "vitest";
import { ELASTIC_SPRING, SECTION_VIEWPORT, VIEWPORT } from "./motion";

describe("Repeated section motion", () => {
  it("replays element entrances on every scroll pass at 20% visibility", () => {
    expect(VIEWPORT.once).toBe(false);
    expect(VIEWPORT.amount).toBe(0.2);
  });
  it("also replays tall section entrances", () => {
    expect(SECTION_VIEWPORT.once).toBe(false);
  });
  it("uses the requested elastic cascade physics", () => {
    expect(ELASTIC_SPRING).toMatchObject({ stiffness: 180, damping: 14 });
  });
});