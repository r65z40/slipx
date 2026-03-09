import type { PlatformProvider } from "./types";

export const disneyProvider: PlatformProvider = {
  platform: "disney",

  detect() {
    return window.location.hostname.includes("disneyplus.com");
  },

  getVideoElement() {
    return document.querySelector("video") as HTMLVideoElement | null;
  },

  getTitle() {
    return document.title.replace(" | Disney+", "").trim() || null;
  },

  getSubtitle() {
    return null;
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
