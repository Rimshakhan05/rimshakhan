import { describe, expect, it } from "vitest";
import { controlPreview, shouldPlayPreview } from "./preview-video";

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
  it("starts each fresh entry muted from zero and pauses inactive films", async () => {
    let playing = false;
    const video = { currentTime: 18, muted: false, play: async () => { playing = true; }, pause: () => { playing = false; } };
    controlPreview(video, true);
    expect(video.currentTime).toBe(0);
    expect(video.muted).toBe(true);
    expect(playing).toBe(true);
    video.currentTime = 6;
    controlPreview(video, false);
    expect(playing).toBe(false);
    expect(video.currentTime).toBe(6);
    controlPreview(video, true);
    expect(video.currentTime).toBe(0);
    expect(playing).toBe(true);
  });
  it("handles browsers refusing autoplay without an unhandled rejection", async () => {
    const video = { currentTime: 0, muted: false, play: async () => { throw new Error("Autoplay blocked"); }, pause: () => {} };
    controlPreview(video, true);
    await Promise.resolve();
    expect(video.muted).toBe(true);
  });
});