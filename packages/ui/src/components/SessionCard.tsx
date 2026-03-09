import React from "react";
import { Clock, RotateCcw, CheckCircle, Trash2 } from "lucide-react";
import type { ViewingSession } from "@slipx/types";
import { PLATFORM_LABELS } from "@slipx/types";
import { Card } from "./Card";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { PlatformIcon } from "./PlatformIcon";

interface SessionCardProps {
  session: ViewingSession;
  onResume?: () => void;
  onComplete?: () => void;
  onDelete?: () => void;
  onClick?: () => void;
  compact?: boolean;
}

function formatTime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

const statusBadge: Record<string, { label: string; variant: "success" | "warning" | "danger" | "info" | "default" }> = {
  active: { label: "En cours", variant: "success" },
  paused: { label: "En pause", variant: "warning" },
  simulated_sleep: { label: "Endormi", variant: "danger" },
  resumed: { label: "Repris", variant: "info" },
  completed: { label: "Terminé", variant: "default" },
};

export function SessionCard({
  session,
  onResume,
  onComplete,
  onDelete,
  onClick,
  compact = false,
}: SessionCardProps) {
  const status = statusBadge[session.status] || statusBadge.active;

  return (
    <Card hover={!!onClick} onClick={onClick}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 min-w-0">
          <div className="mt-1">
            <PlatformIcon platform={session.platform} size={24} />
          </div>
          <div className="min-w-0">
            <h3 className="text-zinc-100 font-medium truncate">
              {session.contentTitle}
            </h3>
            {session.contentSubtitle && (
              <p className="text-zinc-500 text-sm truncate">
                {session.contentSubtitle}
              </p>
            )}
            {(session.season || session.episode) && (
              <p className="text-zinc-500 text-sm">
                {session.season && `S${session.season}`}
                {session.episode && `E${session.episode}`}
              </p>
            )}
            <div className="flex items-center gap-3 mt-2 text-sm text-zinc-400">
              <span>{PLATFORM_LABELS[session.platform]}</span>
              <span className="flex items-center gap-1">
                <Clock size={14} />
                {formatTime(session.currentTimestamp)}
              </span>
            </div>
          </div>
        </div>
        <Badge variant={status.variant}>{status.label}</Badge>
      </div>

      {!compact && session.status === "simulated_sleep" && (
        <div className="mt-4 pt-4 border-t border-zinc-800">
          <p className="text-sm text-zinc-400 mb-3">
            Point de reprise prêt : <span className="text-red-400 font-medium">{formatTime(session.safeResumeTimestamp)}</span>
            <span className="text-zinc-600 ml-2">(-{session.rewindApplied}s)</span>
          </p>
          <div className="flex gap-2">
            {onResume && (
              <Button size="sm" onClick={(e) => { e.stopPropagation(); onResume(); }}>
                <RotateCcw size={14} /> Reprendre
              </Button>
            )}
            {onComplete && (
              <Button size="sm" variant="secondary" onClick={(e) => { e.stopPropagation(); onComplete(); }}>
                <CheckCircle size={14} /> Terminé
              </Button>
            )}
            {onDelete && (
              <Button size="sm" variant="ghost" onClick={(e) => { e.stopPropagation(); onDelete(); }}>
                <Trash2 size={14} />
              </Button>
            )}
          </div>
        </div>
      )}
    </Card>
  );
}
