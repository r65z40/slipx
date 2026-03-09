const API_BASE = "http://localhost:3000/api";

let authToken: string | null = null;

export function setToken(token: string | null) {
  authToken = token;
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: "Network error" }));
    throw new Error(error.error || `HTTP ${res.status}`);
  }

  return res.json();
}

export const api = {
  // Auth
  signup: (data: { name: string; email: string; password: string }) =>
    request("/auth/signup", { method: "POST", body: JSON.stringify(data) }),

  login: (data: { email: string; password: string }) =>
    request("/auth/login", { method: "POST", body: JSON.stringify(data) }),

  // Sessions
  getSessions: (params?: { platform?: string; status?: string }) => {
    const query = new URLSearchParams(params as Record<string, string>).toString();
    return request(`/sessions${query ? `?${query}` : ""}`);
  },

  getSession: (id: string) => request(`/sessions/${id}`),

  createSession: (data: Record<string, unknown>) =>
    request("/sessions", { method: "POST", body: JSON.stringify(data) }),

  simulateSleep: (id: string, data: { currentTimestamp: number; rewindSeconds?: number }) =>
    request(`/sessions/${id}/simulate-sleep`, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  resumeSession: (id: string) =>
    request(`/sessions/${id}/resume`, { method: "POST" }),

  updateSession: (id: string, data: Record<string, unknown>) =>
    request(`/sessions/${id}`, { method: "PATCH", body: JSON.stringify(data) }),

  deleteSession: (id: string) =>
    request(`/sessions/${id}`, { method: "DELETE" }),

  // Devices
  getDevices: () => request("/devices"),

  // Preferences
  getPreferences: () => request("/preferences"),

  updatePreferences: (data: Record<string, unknown>) =>
    request("/preferences", { method: "PATCH", body: JSON.stringify(data) }),
};
