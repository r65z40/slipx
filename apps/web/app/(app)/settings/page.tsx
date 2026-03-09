"use client";

import React, { useState } from "react";
import { Save, AlertTriangle } from "lucide-react";

export default function SettingsPage() {
  const [rewind, setRewind] = useState(30);
  const [behavior, setBehavior] = useState("pause_only");
  const [morningNotif, setMorningNotif] = useState(true);
  const [webNotif, setWebNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(true);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-100 mb-1">Paramètres</h1>
      <p className="text-zinc-500 mb-8">Personnalisez votre expérience Slipx.</p>

      <div className="space-y-8 max-w-2xl">
        {/* Rewind preference */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-zinc-200 mb-1">Retour automatique</h2>
          <p className="text-sm text-zinc-500 mb-4">
            Temps de recul appliqué au point de reprise après simulation d&apos;endormissement.
          </p>
          <div className="grid grid-cols-4 gap-2">
            {[15, 30, 60, 120].map((val) => (
              <button
                key={val}
                onClick={() => setRewind(val)}
                className={`py-2.5 rounded-lg text-sm font-medium transition ${
                  rewind === val
                    ? "bg-red-600 text-white"
                    : "bg-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-700"
                }`}
              >
                {val < 60 ? `${val}s` : `${val / 60}min`}
              </button>
            ))}
          </div>
        </div>

        {/* Sleep behavior */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-zinc-200 mb-1">Comportement après simulation</h2>
          <p className="text-sm text-zinc-500 mb-4">
            Que doit faire Slipx quand vous simulez un endormissement ?
          </p>
          <div className="space-y-2">
            {[
              { value: "pause_only", label: "Pause seulement", desc: "Met la vidéo en pause et sauvegarde la session." },
              { value: "pause_banner", label: "Pause + bannière", desc: "Met en pause et affiche un message de reprise." },
              { value: "record_only", label: "Enregistrer seulement", desc: "Sauvegarde la session sans mettre en pause." },
            ].map((opt) => (
              <label
                key={opt.value}
                className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition ${
                  behavior === opt.value
                    ? "bg-red-600/10 border border-red-900/30"
                    : "bg-zinc-950 border border-transparent hover:border-zinc-700"
                }`}
              >
                <input
                  type="radio"
                  name="behavior"
                  value={opt.value}
                  checked={behavior === opt.value}
                  onChange={(e) => setBehavior(e.target.value)}
                  className="mt-1 accent-red-600"
                />
                <div>
                  <p className="text-zinc-200 text-sm font-medium">{opt.label}</p>
                  <p className="text-zinc-500 text-xs">{opt.desc}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-zinc-200 mb-4">Notifications</h2>
          <div className="space-y-3">
            {[
              { label: "Rappel matinal", desc: "Recevez un rappel le matin avec votre dernière session.", value: morningNotif, setter: setMorningNotif },
              { label: "Notifications web", desc: "Notifications dans le navigateur.", value: webNotif, setter: setWebNotif },
              { label: "Notifications push", desc: "Notifications sur votre mobile.", value: pushNotif, setter: setPushNotif },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between py-2">
                <div>
                  <p className="text-zinc-200 text-sm font-medium">{item.label}</p>
                  <p className="text-zinc-500 text-xs">{item.desc}</p>
                </div>
                <button
                  onClick={() => item.setter(!item.value)}
                  className={`relative w-11 h-6 rounded-full transition-colors ${
                    item.value ? "bg-red-600" : "bg-zinc-700"
                  }`}
                >
                  <div
                    className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                      item.value ? "translate-x-5" : ""
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Save */}
        <button
          onClick={handleSave}
          className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-lg font-medium transition"
        >
          <Save size={16} />
          {saved ? "Sauvegardé !" : "Enregistrer les préférences"}
        </button>

        {/* Danger zone */}
        <div className="bg-zinc-900 border border-red-900/30 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle size={18} className="text-red-500" />
            <h2 className="text-lg font-semibold text-red-400">Zone de danger</h2>
          </div>
          <p className="text-sm text-zinc-500 mb-4">
            Supprimer votre compte effacera toutes vos données de manière irréversible.
          </p>
          <button className="bg-red-900/30 hover:bg-red-900/50 text-red-300 text-sm px-4 py-2 rounded-lg border border-red-800/50 transition">
            Supprimer mon compte
          </button>
        </div>
      </div>
    </div>
  );
}
