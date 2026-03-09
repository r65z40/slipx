import { detectPlatform } from "../providers";

// Listen for messages from popup/background
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === "GET_VIDEO_STATE") {
    const provider = detectPlatform();
    if (provider) {
      const video = provider.getVideoElement();
      sendResponse({
        detected: true,
        platform: provider.platform,
        title: provider.getTitle(),
        subtitle: provider.getSubtitle(),
        timestamp: provider.getTimestamp(),
        url: provider.getUrl(),
        isPlaying: video ? !video.paused : false,
        duration: video ? video.duration : null,
      });
    } else {
      sendResponse({ detected: false });
    }
    return true;
  }

  if (message.type === "SIMULATE_SLEEP") {
    const provider = detectPlatform();
    if (provider) {
      const timestamp = provider.getTimestamp();
      const title = provider.getTitle();
      const subtitle = provider.getSubtitle();
      const url = provider.getUrl();

      // Pause the video
      provider.pause();

      sendResponse({
        success: true,
        data: {
          platform: provider.platform,
          contentTitle: title,
          contentSubtitle: subtitle,
          currentTimestamp: timestamp,
          contentUrl: url,
        },
      });
    } else {
      sendResponse({ success: false, error: "No video detected" });
    }
    return true;
  }
});

// Notify background that content script is ready
chrome.runtime.sendMessage({ type: "CONTENT_SCRIPT_READY" });
