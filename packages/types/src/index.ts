// ─── Enums ───────────────────────────────────────────────

export type Platform = "youtube" | "netflix" | "prime" | "disney" | "other";

export type SessionStatus =
  | "active"
  | "paused"
  | "simulated_sleep"
  | "resumed"
  | "completed";

export type SourceType = "extension" | "mobile" | "web";

export type RewindPreference = 15 | 30 | 60 | 120;

export type SleepBehavior = "pause_only" | "pause_banner" | "record_only";

// ─── Models ──────────────────────────────────────────────

export interface User {
  id: string;
  email: string;
  name: string | null;
  avatarUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Device {
  id: string;
  userId: string;
  name: string;
  type: "browser" | "mobile" | "extension";
  lastSyncedAt: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface ViewingSession {
  id: string;
  userId: string;
  deviceId: string | null;
  platform: Platform;
  contentTitle: string;
  contentSubtitle: string | null;
  season: number | null;
  episode: number | null;
  contentUrl: string | null;
  thumbnailUrl: string | null;
  currentTimestamp: number;
  safeResumeTimestamp: number;
  rewindApplied: number;
  startedAt: string;
  stoppedAt: string | null;
  sleepSimulatedAt: string | null;
  sourceType: SourceType;
  status: SessionStatus;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ResumePoint {
  id: string;
  sessionId: string;
  timestamp: number;
  safeTimestamp: number;
  rewindSeconds: number;
  createdAt: string;
}

export interface UserPreference {
  id: string;
  userId: string;
  rewindPreference: RewindPreference;
  sleepBehavior: SleepBehavior;
  morningNotifications: boolean;
  webNotifications: boolean;
  pushNotifications: boolean;
  updatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  sessionId: string | null;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export interface PlaybackEvent {
  id: string;
  sessionId: string;
  eventType: "play" | "pause" | "seek" | "sleep_simulated" | "resumed";
  timestamp: number;
  metadata: Record<string, unknown> | null;
  createdAt: string;
}

// ─── API Types ───────────────────────────────────────────

export interface CreateSessionInput {
  platform: Platform;
  contentTitle: string;
  contentSubtitle?: string;
  season?: number;
  episode?: number;
  contentUrl?: string;
  thumbnailUrl?: string;
  currentTimestamp: number;
  sourceType: SourceType;
  deviceId?: string;
}

export interface SimulateSleepInput {
  currentTimestamp: number;
  rewindSeconds?: number;
}

export interface SimulateSleepResult {
  session: ViewingSession;
  resumePoint: ResumePoint;
  message: string;
}

export interface UpdatePreferencesInput {
  rewindPreference?: RewindPreference;
  sleepBehavior?: SleepBehavior;
  morningNotifications?: boolean;
  webNotifications?: boolean;
  pushNotifications?: boolean;
}

export interface DashboardStats {
  lastSession: ViewingSession | null;
  sessionsThisWeek: number;
  totalTimeSaved: number;
  recentPlatforms: Platform[];
  recentSessions: ViewingSession[];
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

// ─── Platform Detection ──────────────────────────────────

export interface PlatformDetector {
  platform: Platform;
  detect: () => boolean;
  getVideoElement: () => HTMLVideoElement | null;
  getTitle: () => string | null;
  getTimestamp: () => number | null;
  pause: () => void;
}

export const PLATFORM_LABELS: Record<Platform, string> = {
  youtube: "YouTube",
  netflix: "Netflix",
  prime: "Prime Video",
  disney: "Disney+",
  other: "Navigateur",
};

export const REWIND_OPTIONS: { value: RewindPreference; label: string }[] = [
  { value: 15, label: "15 secondes" },
  { value: 30, label: "30 secondes" },
  { value: 60, label: "1 minute" },
  { value: 120, label: "2 minutes" },
];
