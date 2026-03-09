import type { PlatformProvider } from "./types";

export const primeProvider: PlatformProvider = {
  platform: "prime",

  detect() {
    return window.location.hostname.includes("primevideo.com");
  },

  getVideoElement() {
    return document.querySelector("video") as HTMLVideoElement | null;
  },

  getTitle() {
    const el = document.querySelector(".atvwebplayersdk-title-text, [data-automation-id='title']");
    return el?.textContent?.trim() || document.title.replace(" - Prime Video", "").trim() || null;
  },

  getSubtitle() {
    const el = document.querySelector(".atvwebplayersdk-subtitle-text");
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
