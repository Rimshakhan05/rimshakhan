import { describe, expect, it } from "vitest";
import { previewVideoUrl, shouldPlayPreview } from "./preview-video";

describe("active campaign previews", () => {
  it("autoplays only the active on-screen card", () => {
    expect(shouldPlayPreview(true, true, false, true)).toBe(true);
    expect(shouldPlayPreview(false, true, false, true)).toBe(false);
    expect(shouldPlayPreview(true, false, false, true)).toBe(false);
  });
  it("stops previews while details or another browser tab are open", () => {
    expect(shouldPlayPreview(true, true, true, true)).toBe(false);
    expect(shouldPlayPreview(true, true, false, false)).toBe(false);
  });
  it.each(["HCYpmvGe4PU", "qClSSSAgbNM"])("uses the requested muted looping embed for %s", (id) => {
    expect(previewVideoUrl(id)).toBe(`https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&modestbranding=1&rel=0&playsinline=1`);
  });
});