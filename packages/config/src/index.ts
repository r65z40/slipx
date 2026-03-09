export const APP_NAME = "Slipx";
export const APP_DESCRIPTION = "Never lose your place at night.";
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const DEFAULT_REWIND_SECONDS = 30;
export const MIN_REWIND_SECONDS = 15;
export const MAX_REWIND_SECONDS = 120;

export const REWIND_OPTIONS = [15, 30, 60, 120] as const;

export const PLATFORMS = {
  youtube: { name: "YouTube", color: "#FF0000", icon: "youtube" },
  netflix: { name: "Netflix", color: "#E50914", icon: "tv" },
  prime: { name: "Prime Video", color: "#00A8E1", icon: "play" },
  disney: { name: "Disney+", color: "#113CCF", icon: "star" },
  other: { name: "Navigateur", color: "#888888", icon: "globe" },
} as const;

export const SESSION_STATUSES = {
  active: { label: "En cours", color: "green" },
  paused: { label: "En pause", color: "yellow" },
  simulated_sleep: { label: "Endormi", color: "red" },
  resumed: { label: "Repris", color: "blue" },
  completed: { label: "Terminé", color: "gray" },
} as const;

export function calculateSafeResumePoint(
  currentTimestamp: number,
  rewindSeconds: number = DEFAULT_REWIND_SECONDS
): number {
  return Math.max(0, currentTimestamp - rewindSeconds);
}

export function formatTimestamp(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) {
    return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  }
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${Math.round(seconds)}s`;
  if (seconds < 3600) return `${Math.round(seconds / 60)}min`;
  const h = Math.floor(seconds / 3600);
  const m = Math.round((seconds % 3600) / 60);
  return `${h}h${m > 0 ? ` ${m}min` : ""}`;
}
