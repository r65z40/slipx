"use client";

import React, { useState } from "react";
import {
  Moon,
  Clock,
  TrendingUp,
  Play,
  RotateCcw,
  CheckCircle,
  Trash2,
  Youtube,
  Tv,
  Star,
  Globe,
} from "lucide-react";

// Mock data for demo
const mockSessions = [
  {
    id: "1",
    platform: "netflix" as const,
    contentTitle: "Stranger Things",
    contentSubtitle: "Le monde à l'envers",
    season: 4,
    episode: 7,
    currentTimestamp: 4354,
    safeResumeTimestamp: 4324,
    rewindApplied: 30,
    status: "simulated_sleep" as const,
    sleepSimulatedAt: "2026-03-08T23:42:00Z",
    sourceType: "extension" as const,
  },
  {
    id: "2",
    platform: "youtube" as const,
    contentTitle: "The Art of Programming - Full Course",
    contentSubtitle: null,
    season: null,
    episode: null,
    currentTimestamp: 7821,
    safeResumeTimestamp: 7791,
    rewindApplied: 30,
    status: "simulated_sleep" as const,
    sleepSimulatedAt: "2026-03-07T22:15:00Z",
    sourceType: "extension" as const,
  },
  {
    id: "3",
    platform: "disney" as const,
    contentTitle: "The Mandalorian",
    contentSubtitle: "Le rachat",
    season: 3,
    episode: 5,
    currentTimestamp: 2134,
    safeResumeTimestamp: 2104,
    rewindApplied: 30,
    status: "completed" as const,
    sleepSimulatedAt: "2026-03-06T21:30:00Z",
    sourceType: "web" as const,
  },
];

const platformIcons: Record<string, React.ReactNode> = {
  youtube: <Youtube size={20} className="text-red-500" />,
  netflix: <Tv size={20} className="text-red-600" />,
  prime: <Play size={20} className="text-cyan-400" />,
  disney: <Star size={20} className="text-blue-500" />,
  other: <Globe size={20} className="text-zinc-400" />,
};

const platformLabels: Record<string, string> = {
  youtube: "YouTube",
  netflix: "Netflix",
  prime: "Prime Video",
  disney: "Disney+",
  other: "Navigateur",
};

function formatTime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

const statusConfig: Record<string, { label: string; class: string }> = {
  active: { label: "En cours", class: "bg-emerald-900/50 text-emerald-300 border border-emerald-800/50" },
  paused: { label: "En pause", class: "bg-amber-900/50 text-amber-300 border border-amber-800/50" },
  simulated_sleep: { label: "Endormi", class: "bg-red-900/50 text-red-300 border border-red-800/50" },
  resumed: { label: "Repris", class: "bg-blue-900/50 text-blue-300 border border-blue-800/50" },
  completed: { label: "Terminé", class: "bg-zinc-800 text-zinc-400" },
};

export default function DashboardPage() {
  const [sessions] = useState(mockSessions);
  const lastSession = sessions[0];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-100">Dashboard</h1>
        <p className="text-zinc-500 mt-1">Bienvenue sur Slipx.</p>
      </div>

      {/* Resume banner */}
      {lastSession && lastSession.status === "simulated_sleep" && (
        <div className="bg-gradient-to-r from-zinc-900 via-zinc-900 to-red-950/30 border border-zinc-800 rounded-xl p-6 mb-8">
          <p className="text-zinc-400 text-sm mb-1">
            Reprenez là où votre nuit s&apos;est arrêtée
          </p>
          <div className="flex items-center gap-3 mt-2">
            {platformIcons[lastSession.platform]}
            <div>
              <p className="text-zinc-100 font-medium text-lg">{lastSession.contentTitle}</p>
              <p className="text-zinc-500 text-sm">
                {platformLabels[lastSession.platform]}
                {lastSession.season && ` · S${lastSession.season}`}
                {lastSession.episode && `E${lastSession.episode}`}
              </p>
            </div>
          </div>
          <p className="text-sm text-zinc-400 mt-3">
            Retour recommandé : <span className="text-red-400 font-mono font-medium">{formatTime(lastSession.safeResumeTimestamp)}</span>
            <span className="text-zinc-600 ml-2">(-{lastSession.rewindApplied}s)</span>
          </p>
          <div className="flex gap-2 mt-4">
            <button className="bg-red-600 hover:bg-red-700 text-white text-sm px-5 py-2 rounded-lg flex items-center gap-2 transition">
              <Play size={14} /> Reprendre
            </button>
            <button className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm px-4 py-2 rounded-lg transition">
              -30s
            </button>
            <button className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm px-4 py-2 rounded-lg transition">
              -2min
            </button>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-zinc-500">Sessions cette semaine</p>
              <p className="text-2xl font-bold text-zinc-100 mt-1">3</p>
            </div>
            <TrendingUp size={20} className="text-red-500/70" />
          </div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-zinc-500">Temps sauvegardé</p>
              <p className="text-2xl font-bold text-zinc-100 mt-1">1h 30m</p>
            </div>
            <Clock size={20} className="text-red-500/70" />
          </div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-zinc-500">Sessions en attente</p>
              <p className="text-2xl font-bold text-zinc-100 mt-1">2</p>
            </div>
            <Moon size={20} className="text-red-500/70" />
          </div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-zinc-500">Plateformes</p>
              <div className="flex gap-2 mt-2">
                {["netflix", "youtube", "disney"].map((p) => (
                  <span key={p}>{platformIcons[p]}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Simulate sleep demo */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-8">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-lg font-semibold text-zinc-200 mb-2">Mode Démo</h2>
          <p className="text-sm text-zinc-500 mb-6 max-w-md">
            Testez la simulation d&apos;endormissement directement depuis le dashboard.
          </p>
          <button className="w-40 h-40 rounded-full bg-gradient-to-br from-red-600 to-red-900 shadow-[0_0_40px_rgba(220,38,38,0.3)] hover:shadow-[0_0_60px_rgba(220,38,38,0.5)] active:scale-95 transition-all duration-300 flex flex-col items-center justify-center gap-2 group">
            <Moon size={36} className="text-white drop-shadow-lg" />
            <span className="text-white text-xs font-medium tracking-wide uppercase">Simuler</span>
            <span className="text-white/70 text-[10px]">endormissement</span>
          </button>
        </div>
      </div>

      {/* Recent sessions */}
      <div>
        <h2 className="text-lg font-semibold text-zinc-200 mb-4">Dernières sessions</h2>
        <div className="space-y-3">
          {sessions.map((session) => {
            const st = statusConfig[session.status];
            return (
              <div
                key={session.id}
                className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="mt-1">{platformIcons[session.platform]}</div>
                    <div className="min-w-0">
                      <h3 className="text-zinc-100 font-medium truncate">{session.contentTitle}</h3>
                      {session.contentSubtitle && (
                        <p className="text-zinc-500 text-sm truncate">{session.contentSubtitle}</p>
                      )}
                      {(session.season || session.episode) && (
                        <p className="text-zinc-500 text-sm">
                          {session.season && `S${session.season}`}
                          {session.episode && `E${session.episode}`}
                        </p>
                      )}
                      <div className="flex items-center gap-3 mt-2 text-sm text-zinc-400">
                        <span>{platformLabels[session.platform]}</span>
                        <span className="flex items-center gap-1">
                          <Clock size={14} /> {formatTime(session.currentTimestamp)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${st.class}`}>
                    {st.label}
                  </span>
                </div>

                {session.status === "simulated_sleep" && (
                  <div className="mt-4 pt-4 border-t border-zinc-800">
                    <p className="text-sm text-zinc-400 mb-3">
                      Point de reprise prêt : <span className="text-red-400 font-medium">{formatTime(session.safeResumeTimestamp)}</span>
                      <span className="text-zinc-600 ml-2">(-{session.rewindApplied}s)</span>
                    </p>
                    <div className="flex gap-2">
                      <button className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-1.5 rounded-lg transition">
                        <RotateCcw size={14} /> Reprendre
                      </button>
                      <button className="inline-flex items-center gap-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm px-3 py-1.5 rounded-lg transition">
                        <CheckCircle size={14} /> Terminé
                      </button>
                      <button className="inline-flex items-center gap-1.5 text-zinc-500 hover:text-zinc-300 text-sm px-3 py-1.5 rounded-lg transition">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
