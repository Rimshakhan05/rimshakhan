import { describe, expect, it } from "vitest";
import { ELASTIC_SPRING, SECTION_VIEWPORT, VIEWPORT, WORK_VIEWPORT, WORK_TRANSITION, workEntrance, PROFILE_ASSEMBLY_VIEWPORT, profileAssembly } from "./motion";

describe("Repeated section motion", () => {
  it("locks the portrait after its first entrance at 35% visibility", () => {
    expect(PROFILE_ASSEMBLY_VIEWPORT).toEqual({ once: true, amount: 0.35 });
  });
  it("converges portrait tiles in 1.65 seconds with a 0.04-second stagger", () => {
    expect(profileAssembly.tile.show).toMatchObject({ x: "0%", y: "0%", rotate: 0, scale: 1, opacity: 1, transition: { duration: 1.65, ease: [0.22, 1, 0.36, 1] } });
    expect(profileAssembly.tiles["show"]).toMatchObject({ transition: { staggerChildren: 0.04 } });
  });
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
  it("starts Work on every pass at the requested early threshold and margin", () => {
    expect(WORK_VIEWPORT).toEqual({ once: false, amount: 0.02, margin: "0px 0px -50px 0px" });
  });
  it("reveals Work in 0.45 seconds without delay using the requested easing", () => {
    expect(WORK_TRANSITION).toEqual({ duration: 0.45, delay: 0, ease: [0.22, 1, 0.36, 1] });
  });
  it("slides Work from 30px with tight 0.06-second project staggering", () => {
    expect(workEntrance.card.hidden).toMatchObject({ y: 30, opacity: 0 });
    expect(workEntrance.card.show).toMatchObject({ y: 0, opacity: 1 });
    expect(workEntrance.list["show"]).toMatchObject({ transition: { staggerChildren: 0.06, delayChildren: 0 } });
  });
});