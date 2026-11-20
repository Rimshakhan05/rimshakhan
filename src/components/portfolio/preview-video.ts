export function shouldPlayPreview(active: boolean, onScreen: boolean, detailsOpen: boolean, pageVisible: boolean) {
  return active && onScreen && !detailsOpen && pageVisible;
}

export function previewVideoUrl(videoId: string) {
  return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&modestbranding=1&rel=0&playsinline=1`;
}