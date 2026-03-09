// Background service worker for Slipx extension

const API_BASE = "http://localhost:3000/api";

interface SessionData {
  platform: string;
  contentTitle: string;
  contentSubtitle?: string;
  currentTimestamp: number;
  contentUrl?: string;
  rewindSeconds?: number;
}

// Store sessions locally when API is unavailable
async function storeSessionLocally(data: SessionData) {
  const { sessions = [] } = await chrome.storage.local.get("sessions");
  const safeResumeTimestamp = Math.max(
    0,
    data.currentTimestamp - (data.rewindSeconds || 30)
  );

  const session = {
    id: crypto.randomUUID(),
    ...data,
    safeResumeTimestamp,
    rewindApplied: data.rewindSeconds || 30,
    sleepSimulatedAt: new Date().toISOString(),
    status: "simulated_sleep",
    sourceType: "extension",
  };

  sessions.unshift(session);
  await chrome.storage.local.set({ sessions: sessions.slice(0, 50) });
  return session;
}

// Try to sync with backend API
async function syncWithBackend(data: SessionData) {
  try {
    const { authToken } = await chrome.storage.local.get("authToken");
    if (!authToken) return null;

    // Create session
    const createRes = await fetch(`${API_BASE}/sessions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        ...data,
        sourceType: "extension",
      }),
    });

    if (!createRes.ok) return null;
    const session = await createRes.json();

    // Simulate sleep
    const sleepRes = await fetch(
      `${API_BASE}/sessions/${session.data.id}/simulate-sleep`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          currentTimestamp: data.currentTimestamp,
          rewindSeconds: data.rewindSeconds || 30,
        }),
      }
    );

    if (sleepRes.ok) return await sleepRes.json();
    return null;
  } catch {
    return null;
  }
}

// Handle messages
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === "SAVE_SESSION") {
    (async () => {
      const data = message.data as SessionData;

      // Try API first, fall back to local storage
      const apiResult = await syncWithBackend(data);
      if (apiResult) {
        sendResponse({ success: true, source: "api", data: apiResult });
      } else {
        const localSession = await storeSessionLocally(data);
        sendResponse({ success: true, source: "local", data: localSession });
      }
    })();
    return true;
  }

  if (message.type === "GET_SESSIONS") {
    (async () => {
      const { sessions = [] } = await chrome.storage.local.get("sessions");
      sendResponse({ sessions });
    })();
    return true;
  }

  if (message.type === "GET_PREFERENCES") {
    (async () => {
      const { preferences = { rewindSeconds: 30 } } =
        await chrome.storage.local.get("preferences");
      sendResponse(preferences);
    })();
    return true;
  }

  if (message.type === "SET_PREFERENCES") {
    (async () => {
      await chrome.storage.local.set({ preferences: message.data });
      sendResponse({ success: true });
    })();
    return true;
  }
});
