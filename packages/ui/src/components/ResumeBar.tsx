import React from "react";
import { RotateCcw, Rewind, Play } from "lucide-react";
import { Button } from "./Button";

interface ResumeBarProps {
  contentTitle: string;
  resumeTimestamp: string;
  onResume: () => void;
  onRewind30: () => void;
  onRewind120: () => void;
}

export function ResumeBar({
  contentTitle,
  resumeTimestamp,
  onResume,
  onRewind30,
  onRewind120,
}: ResumeBarProps) {
  return (
    <div className="bg-gradient-to-r from-zinc-900 via-zinc-900 to-red-950/30 border border-zinc-800 rounded-xl p-5">
      <p className="text-zinc-400 text-sm mb-1">
        Reprenez là où votre nuit s&apos;est arrêtée
      </p>
      <p className="text-zinc-100 font-medium text-lg">{contentTitle}</p>
      <p className="text-red-400 text-sm mt-1">
        Retour recommandé : {resumeTimestamp}
      </p>
      <div className="flex gap-2 mt-4">
        <Button onClick={onResume}>
          <Play size={16} /> Reprendre
        </Button>
        <Button variant="secondary" onClick={onRewind30}>
          <Rewind size={16} /> -30s
        </Button>
        <Button variant="secondary" onClick={onRewind120}>
          <RotateCcw size={16} /> -2min
        </Button>
      </div>
    </div>
  );
}
