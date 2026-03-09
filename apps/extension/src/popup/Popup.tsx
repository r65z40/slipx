import React, { useState, useEffect } from "react";
import {
  Moon,
  Clock,
  Settings,
  History,
  CheckCircle,
  AlertCircle,
  Play,
  Youtube,
  Tv,
  Star,
  Globe,
} from "lucide-react";

type Screen = "main" | "history" | "settings" | "success";

interface VideoState {
  detected: boolean;
  platform?: string;
  title?: string;
  subtitle?: string;
  timestamp?: number;
  url?: string;
  isPlaying?: boolean;
  duration?: number;
}

interface StoredSession {
  id: string;
  platform: string;
  contentTitle: string;
  currentTimestamp: number;
  safeResumeTimestamp: number;
  sleepSimulatedAt: string;
  status: string;
}

const platformIcons: Record<string, React.ReactNode> = {
  youtube: <Youtube size={16} className="text-red-500" />,
  netflix: <Tv size={16} className="text-red-600" />,
  prime: <Play size={16} className="text-cyan-400" />,
  disney: <Star size={16} className="text-blue-500" />,
  other: <Globe size={16} className="text-zinc-400" />,
};

const platformLabels: Record<string, string> = {
  youtube: "YouTube",
  netflix: "Netflix",
  prime: "Prime Video",
  disney: "Disney+",
  other: "Navigateur",
};

function formatTime(s: number): string {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  if (h > 0) return `${h}:${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

export function Popup() {
  const [screen, setScreen] = useState<Screen>("main");
  const [videoState, setVideoState] = useState<VideoState>({ detected: false });
  const [loading, setLoading] = useState(false);
  const [sessions, setSessions] = useState<StoredSession[]>([]);
  const [rewindPref, setRewindPref] = useState(30);
  const [savedSession, setSavedSession] = useState<StoredSession | null>(null);

  useEffect(() => {
    // Get video state from active tab
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]?.id) {
        chrome.tabs.sendMessage(
          tabs[0].id,
          { type: "GET_VIDEO_STATE" },
          (response) => {
            if (chrome.runtime.lastError) {
              setVideoState({ detected: false });
            } else if (response) {
              setVideoState(response);
            }
          }
        );
      }
    });

    // Get preferences
    chrome.runtime.sendMessage({ type: "GET_PREFERENCES" }, (prefs) => {
      if (prefs?.rewindSeconds) setRewindPref(prefs.rewindSeconds);
    });
  }, []);

  function simulateSleep() {
    setLoading(true);

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]?.id) {
        chrome.tabs.sendMessage(
          tabs[0].id,
          { type: "SIMULATE_SLEEP" },
          (response) => {
            if (response?.success) {
              // Save to background
              chrome.runtime.sendMessage(
                {
                  type: "SAVE_SESSION",
                  data: {
                    ...response.data,
                    rewindSeconds: rewindPref,
                  },
                },
                (saveResult) => {
                  setLoading(false);
                  if (saveResult?.success) {
                    setSavedSession(saveResult.data);
                    setScreen("success");
                  }
                }
              );
            } else {
              setLoading(false);
            }
          }
        );
      }
    });
  }

  function loadHistory() {
    chrome.runtime.sendMessage({ type: "GET_SESSIONS" }, (result) => {
      if (result?.sessions) setSessions(result.sessions);
      setScreen("history");
    });
  }

  // ─── Main Screen ───────────────────────────────────────
  if (screen === "main") {
    return (
      <div className="w-[380px] min-h-[480px] bg-[#0a0a0a] p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Moon size={20} className="text-red-500" fill="currentColor" />
            <span className="text-lg font-bold text-white">
              Slip<span className="text-red-500">x</span>
            </span>
          </div>
          <div className="flex gap-1">
            <button
              onClick={loadHistory}
              className="p-2 text-zinc-500 hover:text-zinc-300 rounded-lg hover:bg-zinc-800 transition"
            >
              <History size={18} />
            </button>
            <button
              onClick={() => setScreen("settings")}
              className="p-2 text-zinc-500 hover:text-zinc-300 rounded-lg hover:bg-zinc-800 transition"
            >
              <Settings size={18} />
            </button>
          </div>
        </div>

        {/* Detection status */}
        <div className={`flex items-center gap-2 px-3 py-2 rounded-lg mb-4 ${
          videoState.detected
            ? "bg-emerald-900/20 border border-emerald-900/30"
            : "bg-zinc-900 border border-zinc-800"
        }`}>
          <div className={`w-2 h-2 rounded-full ${videoState.detected ? "bg-emerald-400 animate-pulse" : "bg-zinc-600"}`} />
          <span className="text-xs text-zinc-400">
            {videoState.detected
              ? `Contenu détecté — ${platformLabels[videoState.platform || "other"]}`
              : "Aucune vidéo détectée sur cette page"}
          </span>
        </div>

        {/* Video info */}
        {videoState.detected && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 mb-4">
            <div className="flex items-center gap-2 mb-2">
              {platformIcons[videoState.platform || "other"]}
              <span className="text-xs text-zinc-500">
                {platformLabels[videoState.platform || "other"]}
              </span>
            </div>
            <h3 className="text-zinc-200 font-medium text-sm truncate">
              {videoState.title || "Titre inconnu"}
            </h3>
            {videoState.subtitle && (
              <p className="text-zinc-500 text-xs truncate">{videoState.subtitle}</p>
            )}
            <div className="flex items-center gap-2 mt-2 text-xs text-zinc-400">
              <Clock size={12} />
              <span className="font-mono">
                {videoState.timestamp ? formatTime(videoState.timestamp) : "--:--"}
              </span>
              {videoState.duration && (
                <span className="text-zinc-600">/ {formatTime(videoState.duration)}</span>
              )}
            </div>
          </div>
        )}

        {/* Simulate button */}
        <div className="flex flex-col items-center py-6">
          <button
            onClick={simulateSleep}
            disabled={!videoState.detected || loading}
            className={`
              w-36 h-36 rounded-full
              bg-gradient-to-br from-red-600 to-red-900
              shadow-[0_0_30px_rgba(220,38,38,0.3)]
              hover:shadow-[0_0_50px_rgba(220,38,38,0.5)]
              active:scale-95
              transition-all duration-300
              flex flex-col items-center justify-center gap-1.5
              disabled:opacity-40 disabled:cursor-not-allowed
            `}
          >
            {loading ? (
              <svg className="animate-spin h-6 w-6 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            ) : (
              <>
                <Moon size={28} className="text-white" />
                <span className="text-white text-[10px] font-medium tracking-wider uppercase">
                  Simuler
                </span>
                <span className="text-white/60 text-[9px]">endormissement</span>
              </>
            )}
          </button>
          <p className="text-xs text-zinc-600 mt-4 text-center">
            Retour : -{rewindPref}s
          </p>
        </div>

        {/* Last save info */}
        <div className="text-center text-xs text-zinc-600">
          Slipx sauvegarde vos sessions en toute sécurité.
        </div>
      </div>
    );
  }

  // ─── Success Screen ────────────────────────────────────
  if (screen === "success") {
    const safeTs = savedSession
      ? Math.max(0, (savedSession.currentTimestamp || 0) - rewindPref)
      : 0;

    return (
      <div className="w-[380px] min-h-[480px] bg-[#0a0a0a] p-4 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-900/30 flex items-center justify-center mb-4">
          <CheckCircle size={32} className="text-emerald-400" />
        </div>
        <h2 className="text-lg font-bold text-zinc-100">Session enregistrée</h2>
        <p className="text-zinc-400 text-sm mt-2">
          Votre session a été sauvegardée avec succès.
        </p>
        {savedSession && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 mt-4 w-full">
            <p className="text-zinc-300 font-medium text-sm">{savedSession.contentTitle}</p>
            <p className="text-zinc-500 text-xs mt-1">
              Arrêt : {formatTime(savedSession.currentTimestamp)}
            </p>
            <p className="text-red-400 text-sm mt-2 font-mono">
              Point de reprise : {formatTime(safeTs)}
            </p>
          </div>
        )}
        <button
          onClick={() => setScreen("main")}
          className="mt-6 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm px-6 py-2 rounded-lg transition"
        >
          Retour
        </button>
      </div>
    );
  }

  // ─── History Screen ────────────────────────────────────
  if (screen === "history") {
    return (
      <div className="w-[380px] min-h-[480px] bg-[#0a0a0a] p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-zinc-100">Historique</h2>
          <button
            onClick={() => setScreen("main")}
            className="text-xs text-zinc-500 hover:text-zinc-300 transition"
          >
            Retour
          </button>
        </div>
        {sessions.length === 0 ? (
          <div className="text-center py-12 text-zinc-500 text-sm">
            Aucune session enregistrée.
          </div>
        ) : (
          <div className="space-y-2">
            {sessions.slice(0, 10).map((s) => (
              <div key={s.id} className="bg-zinc-900 border border-zinc-800 rounded-lg p-3">
                <div className="flex items-center gap-2">
                  {platformIcons[s.platform] || platformIcons.other}
                  <span className="text-zinc-200 text-sm font-medium truncate flex-1">
                    {s.contentTitle}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-1.5 text-xs text-zinc-500">
                  <span className="font-mono">{formatTime(s.safeResumeTimestamp)}</span>
                  <span>
                    {new Date(s.sleepSimulatedAt).toLocaleDateString("fr-FR", {
                      day: "numeric",
                      month: "short",
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ─── Settings Screen ───────────────────────────────────
  return (
    <div className="w-[380px] min-h-[480px] bg-[#0a0a0a] p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-zinc-100">Paramètres</h2>
        <button
          onClick={() => setScreen("main")}
          className="text-xs text-zinc-500 hover:text-zinc-300 transition"
        >
          Retour
        </button>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 mb-4">
        <h3 className="text-sm font-medium text-zinc-300 mb-3">Retour préféré</h3>
        <div className="grid grid-cols-4 gap-2">
          {[15, 30, 60, 120].map((val) => (
            <button
              key={val}
              onClick={() => {
                setRewindPref(val);
                chrome.runtime.sendMessage({
                  type: "SET_PREFERENCES",
                  data: { rewindSeconds: val },
                });
              }}
              className={`py-2 rounded-lg text-xs font-medium transition ${
                rewindPref === val
                  ? "bg-red-600 text-white"
                  : "bg-zinc-800 text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {val < 60 ? `${val}s` : `${val / 60}min`}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
        <h3 className="text-sm font-medium text-zinc-300 mb-2">À propos</h3>
        <p className="text-xs text-zinc-500">
          Slipx v0.1.0
          <br />
          Assistant de lecture intelligent.
          <br />
          Aucune donnée médicale collectée.
        </p>
      </div>
    </div>
  );
}
