import type { PlatformProvider } from "./types";

export const genericProvider: PlatformProvider = {
  platform: "other",

  detect() {
    return !!document.querySelector("video");
  },

  getVideoElement() {
    return document.querySelector("video") as HTMLVideoElement | null;
  },

  getTitle() {
    return document.title || null;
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
