export function shouldPlayPreview(active: boolean, onScreen: boolean, detailsOpen: boolean, pageVisible: boolean) {
  return active && onScreen && !detailsOpen && pageVisible;
}

export function controlPreview(video: Pick<HTMLVideoElement, "pause" | "play" | "currentTime" | "muted">, enabled: boolean) {
  if (!enabled) {
    video.pause();
    return;
  }
  video.muted = true;
  video.currentTime = 0;
  // Autoplay may be refused by power-saving policies; leave the poster visible.
  void video.play().catch(() => {});
}