"use client";

import React from "react";
import { Monitor, Smartphone, Chrome, Wifi, WifiOff, Plus } from "lucide-react";

const devices = [
  {
    id: "1",
    name: "MacBook Pro — Chrome",
    type: "browser",
    icon: <Monitor size={22} />,
    lastSynced: "Il y a 5 minutes",
    isActive: true,
  },
  {
    id: "2",
    name: "Extension Chrome",
    type: "extension",
    icon: <Chrome size={22} />,
    lastSynced: "Il y a 5 minutes",
    isActive: true,
  },
  {
    id: "3",
    name: "iPhone 15 Pro",
    type: "mobile",
    icon: <Smartphone size={22} />,
    lastSynced: "Il y a 2 heures",
    isActive: true,
  },
];

export default function DevicesPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Appareils</h1>
          <p className="text-zinc-500 mt-1">Gérez vos appareils connectés.</p>
        </div>
        <button className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-sm px-4 py-2 rounded-lg transition">
          <Plus size={16} /> Ajouter
        </button>
      </div>

      <div className="space-y-3">
        {devices.map((device) => (
          <div
            key={device.id}
            className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-400">
                {device.icon}
              </div>
              <div>
                <h3 className="text-zinc-200 font-medium">{device.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  {device.isActive ? (
                    <Wifi size={12} className="text-emerald-400" />
                  ) : (
                    <WifiOff size={12} className="text-zinc-600" />
                  )}
                  <span className="text-xs text-zinc-500">
                    Synchronisé {device.lastSynced}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${device.isActive ? "bg-emerald-400" : "bg-zinc-600"}`}
              />
              <span className="text-xs text-zinc-500">
                {device.isActive ? "Actif" : "Inactif"}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-zinc-900/50 border border-zinc-800 border-dashed rounded-xl p-8 text-center">
        <p className="text-zinc-500 text-sm">
          Connectez votre extension Chrome ou votre app mobile pour synchroniser automatiquement vos sessions.
        </p>
      </div>
    </div>
  );
}
