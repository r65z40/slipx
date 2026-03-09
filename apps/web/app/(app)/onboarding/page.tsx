"use client";

import React, { useState } from "react";
import { Moon, ArrowRight, Youtube, Tv, Play, Star, Clock } from "lucide-react";

const steps = [
  { id: 1, title: "Bienvenue" },
  { id: 2, title: "Rewind" },
  { id: 3, title: "Plateformes" },
  { id: 4, title: "C'est prêt" },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [rewind, setRewind] = useState(30);
  const [platforms, setPlatforms] = useState<string[]>([]);

  function togglePlatform(p: string) {
    setPlatforms((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        {/* Progress */}
        <div className="flex gap-1 mb-8">
          {steps.map((s) => (
            <div
              key={s.id}
              className={`h-1 flex-1 rounded-full transition-colors ${
                s.id <= step ? "bg-red-600" : "bg-zinc-800"
              }`}
            />
          ))}
        </div>

        {step === 1 && (
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-red-600/20 flex items-center justify-center mx-auto mb-6">
              <Moon size={36} className="text-red-500" />
            </div>
            <h1 className="text-2xl font-bold text-zinc-100">Bienvenue sur Slipx</h1>
            <p className="text-zinc-400 mt-3 leading-relaxed">
              Configurons votre expérience en quelques secondes.
              <br />
              Ne perdez plus jamais votre place.
            </p>
            <button
              onClick={() => setStep(2)}
              className="mt-8 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-medium transition inline-flex items-center gap-2"
            >
              Commencer <ArrowRight size={16} />
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Clock size={20} className="text-red-500" />
              <h2 className="text-xl font-bold text-zinc-100">Retour automatique</h2>
            </div>
            <p className="text-zinc-500 text-sm mb-6">
              De combien de temps voulez-vous reculer automatiquement lors d&apos;une reprise ?
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: 15, label: "15 secondes", desc: "Rapide" },
                { value: 30, label: "30 secondes", desc: "Recommandé" },
                { value: 60, label: "1 minute", desc: "Confortable" },
                { value: 120, label: "2 minutes", desc: "Contexte complet" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setRewind(opt.value)}
                  className={`p-4 rounded-xl text-left transition ${
                    rewind === opt.value
                      ? "bg-red-600/10 border-2 border-red-600"
                      : "bg-zinc-900 border-2 border-zinc-800 hover:border-zinc-700"
                  }`}
                >
                  <p className="text-zinc-200 font-medium">{opt.label}</p>
                  <p className="text-zinc-500 text-xs mt-1">{opt.desc}</p>
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(3)}
              className="mt-6 w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-medium transition inline-flex items-center justify-center gap-2"
            >
              Continuer <ArrowRight size={16} />
            </button>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-xl font-bold text-zinc-100 mb-1">Vos plateformes</h2>
            <p className="text-zinc-500 text-sm mb-6">
              Quelles plateformes utilisez-vous le soir ?
            </p>
            <div className="space-y-2">
              {[
                { id: "netflix", icon: <Tv size={20} />, label: "Netflix", color: "text-red-600" },
                { id: "youtube", icon: <Youtube size={20} />, label: "YouTube", color: "text-red-500" },
                { id: "prime", icon: <Play size={20} />, label: "Prime Video", color: "text-cyan-400" },
                { id: "disney", icon: <Star size={20} />, label: "Disney+", color: "text-blue-500" },
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => togglePlatform(p.id)}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl transition ${
                    platforms.includes(p.id)
                      ? "bg-red-600/10 border-2 border-red-600"
                      : "bg-zinc-900 border-2 border-zinc-800 hover:border-zinc-700"
                  }`}
                >
                  <span className={p.color}>{p.icon}</span>
                  <span className="text-zinc-200 font-medium">{p.label}</span>
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(4)}
              className="mt-6 w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-medium transition inline-flex items-center justify-center gap-2"
            >
              Continuer <ArrowRight size={16} />
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-emerald-900/30 flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">✓</span>
            </div>
            <h1 className="text-2xl font-bold text-zinc-100">Tout est prêt !</h1>
            <p className="text-zinc-400 mt-3 leading-relaxed">
              Votre préférence de retour est de {rewind < 60 ? `${rewind}s` : `${rewind / 60}min`}.
              <br />
              Commencez à sauvegarder vos sessions dès maintenant.
            </p>
            <a
              href="/dashboard"
              className="mt-8 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-medium transition inline-flex items-center gap-2"
            >
              Aller au dashboard <ArrowRight size={16} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
