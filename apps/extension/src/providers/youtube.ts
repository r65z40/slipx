import type { PlatformProvider } from "./types";

export const youtubeProvider: PlatformProvider = {
  platform: "youtube",

  detect() {
    return window.location.hostname.includes("youtube.com");
  },

  getVideoElement() {
    return document.querySelector("video.html5-main-video") as HTMLVideoElement | null;
  },

  getTitle() {
    const el = document.querySelector(
      "h1.ytd-watch-metadata yt-formatted-string, #title h1"
    );
    return el?.textContent?.trim() || null;
  },

  getSubtitle() {
    const el = document.querySelector("#owner #channel-name a");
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
