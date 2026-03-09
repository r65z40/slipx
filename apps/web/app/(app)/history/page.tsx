"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Filter, Clock, Youtube, Tv, Play, Star, Globe } from "lucide-react";

const platformIcons: Record<string, React.ReactNode> = {
  youtube: <Youtube size={18} className="text-red-500" />,
  netflix: <Tv size={18} className="text-red-600" />,
  prime: <Play size={18} className="text-cyan-400" />,
  disney: <Star size={18} className="text-blue-500" />,
  other: <Globe size={18} className="text-zinc-400" />,
};

const platformLabels: Record<string, string> = {
  youtube: "YouTube", netflix: "Netflix", prime: "Prime Video",
  disney: "Disney+", other: "Navigateur",
};

const statusConfig: Record<string, { label: string; class: string }> = {
  simulated_sleep: { label: "Endormi", class: "bg-red-900/50 text-red-300 border border-red-800/50" },
  completed: { label: "Terminé", class: "bg-zinc-800 text-zinc-400" },
  resumed: { label: "Repris", class: "bg-blue-900/50 text-blue-300 border border-blue-800/50" },
};

function formatTime(s: number): string {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  if (h > 0) return `${h}:${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

const allSessions = [
  { id: "1", platform: "netflix", contentTitle: "Stranger Things", season: 4, episode: 7, currentTimestamp: 4354, safeResumeTimestamp: 4324, status: "simulated_sleep", date: "8 mars 2026" },
  { id: "2", platform: "youtube", contentTitle: "The Art of Programming", season: null, episode: null, currentTimestamp: 7821, safeResumeTimestamp: 7791, status: "simulated_sleep", date: "7 mars 2026" },
  { id: "3", platform: "disney", contentTitle: "The Mandalorian", season: 3, episode: 5, currentTimestamp: 2134, safeResumeTimestamp: 2104, status: "completed", date: "6 mars 2026" },
  { id: "4", platform: "prime", contentTitle: "The Boys", season: 4, episode: 2, currentTimestamp: 3200, safeResumeTimestamp: 3170, status: "resumed", date: "5 mars 2026" },
  { id: "5", platform: "netflix", contentTitle: "Wednesday", season: 1, episode: 8, currentTimestamp: 2800, safeResumeTimestamp: 2770, status: "completed", date: "4 mars 2026" },
];

export default function HistoryPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = allSessions.filter((s) => {
    const matchSearch = s.contentTitle.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || s.platform === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-100 mb-1">Historique</h1>
      <p className="text-zinc-500 mb-6">Toutes vos sessions de visionnage.</p>

      {/* Search & filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Rechercher un titre..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-700 rounded-lg text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition text-sm"
          />
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2.5 text-zinc-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/50"
        >
          <option value="all">Toutes les plateformes</option>
          <option value="netflix">Netflix</option>
          <option value="youtube">YouTube</option>
          <option value="disney">Disney+</option>
          <option value="prime">Prime Video</option>
          <option value="other">Autre</option>
        </select>
      </div>

      <div className="space-y-3">
        {filtered.map((session) => {
          const st = statusConfig[session.status] || statusConfig.completed;
          return (
            <Link
              key={session.id}
              href={`/history/${session.id}`}
              className="block bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="mt-0.5">{platformIcons[session.platform]}</div>
                  <div className="min-w-0">
                    <h3 className="text-zinc-100 font-medium truncate">{session.contentTitle}</h3>
                    <div className="flex items-center gap-3 mt-1 text-sm text-zinc-500">
                      <span>{platformLabels[session.platform]}</span>
                      {session.season && <span>S{session.season}E{session.episode}</span>}
                      <span className="flex items-center gap-1">
                        <Clock size={12} /> {formatTime(session.currentTimestamp)}
                      </span>
                      <span>{session.date}</span>
                    </div>
                  </div>
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium shrink-0 ${st.class}`}>
                  {st.label}
                </span>
              </div>
            </Link>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center py-12 text-zinc-500">
            Aucune session trouvée.
          </div>
        )}
      </div>
    </div>
  );
}
