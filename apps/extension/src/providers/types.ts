export interface PlatformProvider {
  platform: string;
  detect: () => boolean;
  getVideoElement: () => HTMLVideoElement | null;
  getTitle: () => string | null;
  getSubtitle: () => string | null;
  getTimestamp: () => number | null;
  pause: () => void;
  getUrl: () => string;
}
