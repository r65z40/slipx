"use client";

import React from "react";
import { Shield, Database, Trash2, AlertCircle, Lock, Eye } from "lucide-react";

export default function PrivacyPage() {
  const sections = [
    {
      icon: <Database size={20} />,
      title: "Données minimales",
      content:
        "Slipx collecte uniquement les données strictement nécessaires au fonctionnement du service : identifiant de session, timestamp, plateforme et titre du contenu. Aucune donnée biométrique n'est collectée.",
    },
    {
      icon: <Lock size={20} />,
      title: "Contrôle total",
      content:
        "Vous pouvez exporter, modifier ou supprimer vos données à tout moment depuis les paramètres de votre compte. Vos données ne sont jamais partagées avec des tiers.",
    },
    {
      icon: <Trash2 size={20} />,
      title: "Suppression facile",
      content:
        "La suppression de votre compte entraîne la suppression immédiate et irréversible de toutes vos données. Aucune sauvegarde n'est conservée après suppression.",
    },
    {
      icon: <Eye size={20} />,
      title: "Pas de tracking tiers",
      content:
        "Slipx n'intègre aucun outil d'analytics tiers, aucun cookie de tracking publicitaire, aucun pixel de suivi. Votre activité reste privée.",
    },
    {
      icon: <AlertCircle size={20} />,
      title: "Pas de promesse médicale",
      content:
        "Slipx est un assistant de lecture intelligent. Il ne détecte pas le sommeil, ne fournit aucun diagnostic médical et ne se substitue en aucun cas à un avis médical. Le bouton \"Simuler endormissement\" est une fonctionnalité manuelle.",
    },
  ];

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Shield size={24} className="text-red-500" />
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Confidentialité</h1>
          <p className="text-zinc-500">Comment Slipx protège vos données.</p>
        </div>
      </div>

      <div className="space-y-4 max-w-3xl">
        {sections.map((section, i) => (
          <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="text-red-500">{section.icon}</div>
              <h2 className="text-lg font-semibold text-zinc-200">{section.title}</h2>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed">{section.content}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 max-w-3xl">
        <p className="text-sm text-zinc-500">
          Pour toute question relative à vos données personnelles, contactez-nous à{" "}
          <span className="text-red-400">privacy@slipx.app</span>.
        </p>
      </div>
    </div>
  );
}
