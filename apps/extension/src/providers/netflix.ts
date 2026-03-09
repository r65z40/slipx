import type { PlatformProvider } from "./types";

export const netflixProvider: PlatformProvider = {
  platform: "netflix",

  detect() {
    return window.location.hostname.includes("netflix.com");
  },

  getVideoElement() {
    return document.querySelector("video") as HTMLVideoElement | null;
  },

  getTitle() {
    const el = document.querySelector(
      '[data-uia="video-title"] span, .ellipsize-text .title'
    );
    return el?.textContent?.trim() || document.title.replace(" | Netflix", "").trim() || null;
  },

  getSubtitle() {
    const el = document.querySelector(
      '[data-uia="video-title"] .episode-title'
    );
    return el?.textContent?.trim() || null;
  },

  getTimestamp() {
    const video = this.getVideoElement();
    return video ? video.currentTime : null;
  },

  pause() {
    const video = this.getVideoElement();
    if (video && !video.paused) video.pause();
  },

  getUrl() {
    return window.location.href;
  },
};
