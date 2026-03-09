"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Moon,
  LayoutDashboard,
  History,
  Smartphone,
  Settings,
  Shield,
  LogOut,
  Menu,
  X,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/history", label: "Historique", icon: History },
  { href: "/devices", label: "Appareils", icon: Smartphone },
  { href: "/settings", label: "Paramètres", icon: Settings },
  { href: "/privacy", label: "Confidentialité", icon: Shield },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:sticky top-0 left-0 z-50 h-screen w-64
          bg-zinc-950 border-r border-zinc-800
          flex flex-col
          transition-transform duration-200
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <div className="h-16 flex items-center px-6 border-b border-zinc-800">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Moon size={22} className="text-red-500" fill="currentColor" />
            <span className="text-xl font-bold text-white">
              Slip<span className="text-red-500">x</span>
            </span>
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                  ${isActive
                    ? "bg-red-600/10 text-red-400 border border-red-900/30"
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900"
                  }
                `}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-zinc-800">
          <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900 w-full transition-colors">
            <LogOut size={18} />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-h-screen">
        {/* Mobile header */}
        <div className="md:hidden h-16 flex items-center px-4 border-b border-zinc-800 sticky top-0 bg-[#0a0a0a] z-30">
          <button onClick={() => setSidebarOpen(true)} className="text-zinc-400">
            <Menu size={24} />
          </button>
          <div className="flex-1 flex justify-center">
            <span className="text-lg font-bold text-white">
              Slip<span className="text-red-500">x</span>
            </span>
          </div>
        </div>

        <div className="p-6 md:p-8 max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
