"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Clock, Tv, Play, RotateCcw, CheckCircle, Trash2, Moon } from "lucide-react";

function formatTime(s: number): string {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  if (h > 0) return `${h}:${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

export default function SessionDetailPage() {
  // Mock data
  const session = {
    id: "1",
    platform: "netflix",
    contentTitle: "Stranger Things",
    contentSubtitle: "Le monde à l'envers",
    season: 4,
    episode: 7,
    currentTimestamp: 4354,
    safeResumeTimestamp: 4324,
    rewindApplied: 30,
    status: "simulated_sleep",
    sleepSimulatedAt: "2026-03-08T23:42:00Z",
    startedAt: "2026-03-08T21:15:00Z",
    sourceType: "extension",
    contentUrl: "https://netflix.com/watch/123",
    notes: null,
  };

  const events = [
    { type: "play", timestamp: 0, time: "21:15" },
    { type: "pause", timestamp: 2100, time: "22:30" },
    { type: "play", timestamp: 2100, time: "22:31" },
    { type: "sleep_simulated", timestamp: 4354, time: "23:42" },
  ];

  return (
    <div>
      <Link href="/history" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-300 transition mb-6">
        <ArrowLeft size={16} /> Retour à l&apos;historique
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-20 h-12 bg-gradient-to-br from-red-900 to-red-950 rounded-lg flex items-center justify-center shrink-0">
                <Tv size={20} className="text-red-400" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-zinc-100">{session.contentTitle}</h1>
                <p className="text-zinc-500">{session.contentSubtitle}</p>
                <p className="text-zinc-500 text-sm mt-1">
                  Netflix · S{session.season}E{session.episode}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-zinc-800">
              <div>
                <p className="text-xs text-zinc-500">Position actuelle</p>
                <p className="text-zinc-200 font-mono mt-1">{formatTime(session.currentTimestamp)}</p>
              </div>
              <div>
                <p className="text-xs text-zinc-500">Point de reprise</p>
                <p className="text-red-400 font-mono mt-1">{formatTime(session.safeResumeTimestamp)}</p>
              </div>
              <div>
                <p className="text-xs text-zinc-500">Rewind appliqué</p>
                <p className="text-zinc-200 mt-1">-{session.rewindApplied}s</p>
              </div>
              <div>
                <p className="text-xs text-zinc-500">Source</p>
                <p className="text-zinc-200 mt-1 capitalize">{session.sourceType}</p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <h2 className="text-sm font-medium text-zinc-400 mb-4">Chronologie</h2>
            <div className="space-y-4">
              {events.map((event, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-16 text-xs text-zinc-500 text-right">{event.time}</div>
                  <div className={`w-2 h-2 rounded-full ${event.type === "sleep_simulated" ? "bg-red-500" : "bg-zinc-600"}`} />
                  <div className="text-sm text-zinc-300">
                    {event.type === "play" && "Lecture démarrée"}
                    {event.type === "pause" && "Pause"}
                    {event.type === "sleep_simulated" && (
                      <span className="text-red-400">Endormissement simulé à {formatTime(event.timestamp)}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-zinc-900 to-red-950/20 border border-zinc-800 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Moon size={18} className="text-red-500" />
              <h2 className="text-sm font-medium text-zinc-300">Reprise</h2>
            </div>
            <p className="text-red-400 font-mono text-2xl font-bold">
              {formatTime(session.safeResumeTimestamp)}
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              Dernier arrêt simulé le 8 mars à 23:42
            </p>
            <div className="space-y-2 mt-4">
              <button className="w-full bg-red-600 hover:bg-red-700 text-white text-sm py-2.5 rounded-lg flex items-center justify-center gap-2 transition">
                <Play size={14} /> Reprendre ici
              </button>
              <button className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm py-2 rounded-lg flex items-center justify-center gap-2 transition">
                <RotateCcw size={14} /> Revenir 30s avant
              </button>
              <button className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm py-2 rounded-lg flex items-center justify-center gap-2 transition">
                <RotateCcw size={14} /> Revoir 2 dernières min
              </button>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <h2 className="text-sm font-medium text-zinc-400 mb-4">Actions</h2>
            <div className="space-y-2">
              <button className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm py-2 rounded-lg flex items-center justify-center gap-2 transition">
                <CheckCircle size={14} /> Marquer comme terminé
              </button>
              <button className="w-full text-red-400 hover:bg-red-900/20 text-sm py-2 rounded-lg flex items-center justify-center gap-2 transition">
                <Trash2 size={14} /> Supprimer la session
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
