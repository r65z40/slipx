"use client";

import React from "react";
import {
  Moon,
  Play,
  Clock,
  Shield,
  Smartphone,
  Chrome,
  Monitor,
  ChevronDown,
  Pause,
  RotateCcw,
  Zap,
  Eye,
  Lock,
  ArrowRight,
} from "lucide-react";

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <Moon size={28} className="text-red-500" fill="currentColor" />
      </div>
      <span className="text-2xl font-bold tracking-tight text-white">
        Slip<span className="text-red-500">x</span>
      </span>
    </div>
  );
}

function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-zinc-800/50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
          <a href="#features" className="hover:text-white transition">Fonctionnalités</a>
          <a href="#how" className="hover:text-white transition">Comment ça marche</a>
          <a href="#privacy" className="hover:text-white transition">Vie privée</a>
          <a href="#faq" className="hover:text-white transition">FAQ</a>
        </nav>
        <div className="flex items-center gap-3">
          <a href="/login" className="text-sm text-zinc-400 hover:text-white transition px-4 py-2">
            Connexion
          </a>
          <a
            href="/signup"
            className="text-sm bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg transition shadow-lg shadow-red-900/20"
          >
            Essayer Slipx
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto text-center relative">
        <div className="inline-flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-full px-4 py-1.5 mb-8">
          <Moon size={14} className="text-red-500" />
          <span className="text-sm text-zinc-400">Assistant de lecture intelligent</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
          Never lose your
          <br />
          <span className="text-red-500">place at night.</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          Vous vous endormez devant un film ? Slipx sauvegarde votre progression
          et vous propose une reprise intelligente le lendemain matin.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/signup"
            className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-3.5 rounded-lg font-medium transition shadow-lg shadow-red-900/30 text-base"
          >
            Essayer gratuitement <ArrowRight size={18} />
          </a>
          <a
            href="#how"
            className="inline-flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 px-8 py-3.5 rounded-lg font-medium transition text-base"
          >
            <Play size={18} /> Voir la démo
          </a>
        </div>

        {/* Mock product preview */}
        <div className="mt-16 relative">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 max-w-lg mx-auto shadow-2xl shadow-black/50">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-sm text-zinc-400">Session en cours</span>
            </div>
            <div className="bg-zinc-950 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-16 h-10 bg-gradient-to-br from-red-900 to-red-950 rounded-lg flex items-center justify-center">
                  <Play size={16} className="text-red-400" />
                </div>
                <div className="flex-1">
                  <p className="text-zinc-200 font-medium text-sm">The Last of Us</p>
                  <p className="text-zinc-500 text-xs">Netflix · S1E3 · 43:12</p>
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-zinc-500">Point de reprise</p>
                <p className="text-red-400 font-mono font-medium">42:42</p>
              </div>
              <button className="bg-red-600 text-white text-sm px-4 py-2 rounded-lg flex items-center gap-2">
                <Moon size={14} /> Simuler endormissement
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      icon: <Play size={24} />,
      title: "Regardez",
      desc: "Lancez votre série ou film sur n'importe quelle plateforme.",
    },
    {
      icon: <Moon size={24} />,
      title: "Simulez",
      desc: 'Cliquez sur "Simuler endormissement" quand vous sentez le sommeil arriver.',
    },
    {
      icon: <Pause size={24} />,
      title: "On sauvegarde",
      desc: "Slipx mémorise votre position et calcule un point de reprise intelligent.",
    },
    {
      icon: <RotateCcw size={24} />,
      title: "Reprenez",
      desc: "Le lendemain, reprenez exactement au bon moment. Sans chercher.",
    },
  ];

  return (
    <section id="how" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold">Comment ça marche</h2>
          <p className="mt-3 text-zinc-400">Quatre étapes. Zéro complication.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="text-center">
              <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto text-red-500 mb-4">
                {step.icon}
              </div>
              <div className="text-xs text-red-500/70 font-medium mb-1">
                Étape {i + 1}
              </div>
              <h3 className="text-lg font-semibold text-zinc-100">{step.title}</h3>
              <p className="mt-2 text-sm text-zinc-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      icon: <Zap size={22} />,
      title: "Reprise intelligente",
      desc: "Slipx recule automatiquement de 30 secondes pour ne rien rater du contexte.",
    },
    {
      icon: <Clock size={22} />,
      title: "Historique complet",
      desc: "Retrouvez toutes vos sessions de visionnage, triées par date et plateforme.",
    },
    {
      icon: <Eye size={22} />,
      title: "Multi-plateforme",
      desc: "YouTube, Netflix, Prime Video, Disney+ et tout lecteur HTML5.",
    },
    {
      icon: <Shield size={22} />,
      title: "Vie privée respectée",
      desc: "Données minimales, contrôle total, aucune promesse médicale.",
    },
  ];

  return (
    <section id="features" className="py-20 px-6 bg-zinc-950/50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold">Pourquoi Slipx</h2>
          <p className="mt-3 text-zinc-400">
            Un assistant de lecture pensé pour vos soirées écran.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-colors"
            >
              <div className="text-red-500 mb-3">{f.icon}</div>
              <h3 className="text-lg font-semibold text-zinc-100">{f.title}</h3>
              <p className="mt-2 text-sm text-zinc-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SmartResume() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">
              Reprise
              <br />
              <span className="text-red-500">intelligente</span>
            </h2>
            <p className="mt-4 text-zinc-400 leading-relaxed">
              Le lendemain matin, Slipx vous accueille avec un résumé clair de
              votre dernière session. Trois options s&apos;offrent à vous :
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Reprendre au point de reprise calculé",
                "Revenir 30 secondes avant l'arrêt",
                "Revoir les 2 dernières minutes",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-zinc-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <p className="text-zinc-500 text-sm mb-2">Bonjour ! Hier soir :</p>
            <div className="bg-zinc-950 rounded-xl p-4 mb-4">
              <p className="text-zinc-200 font-medium">Stranger Things</p>
              <p className="text-zinc-500 text-sm">Netflix · S4E7</p>
              <p className="text-zinc-500 text-sm mt-1">
                Arrêté à <span className="text-red-400 font-mono">1:12:34</span>
              </p>
            </div>
            <p className="text-sm text-zinc-400 mb-4">
              Point de reprise prêt : <span className="text-red-400 font-mono">1:12:04</span>
            </p>
            <div className="flex gap-2 flex-wrap">
              <button className="bg-red-600 text-white text-sm px-4 py-2 rounded-lg flex items-center gap-2">
                <Play size={14} /> Reprendre
              </button>
              <button className="bg-zinc-800 text-zinc-300 text-sm px-4 py-2 rounded-lg">
                -30s
              </button>
              <button className="bg-zinc-800 text-zinc-300 text-sm px-4 py-2 rounded-lg">
                -2min
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Platforms() {
  const platforms = [
    { icon: <Monitor size={28} />, name: "Web App", desc: "Dashboard complet" },
    { icon: <Chrome size={28} />, name: "Extension Chrome", desc: "Contrôle direct" },
    { icon: <Smartphone size={28} />, name: "App Mobile", desc: "Reprise partout" },
  ];

  return (
    <section className="py-20 px-6 bg-zinc-950/50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold">Disponible partout</h2>
        <p className="mt-3 text-zinc-400">
          Web, extension navigateur et application mobile compagnon.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {platforms.map((p, i) => (
            <div
              key={i}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center hover:border-red-900/50 transition-colors"
            >
              <div className="text-red-500 flex justify-center mb-4">{p.icon}</div>
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="text-sm text-zinc-500 mt-1">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Privacy() {
  return (
    <section id="privacy" className="py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <Lock size={32} className="text-red-500 mx-auto mb-4" />
        <h2 className="text-3xl md:text-4xl font-bold">Votre vie privée, notre priorité</h2>
        <p className="mt-4 text-zinc-400 leading-relaxed max-w-xl mx-auto">
          Slipx collecte uniquement les données nécessaires au fonctionnement du
          service. Aucune analyse médicale, aucune promesse scientifique. Vous
          gardez le contrôle total et pouvez supprimer vos données à tout moment.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">
          {[
            { label: "Données minimales", desc: "Seulement le nécessaire" },
            { label: "Contrôle total", desc: "Export et suppression" },
            { label: "Pas de tracking", desc: "Zéro analytics tiers" },
          ].map((item, i) => (
            <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
              <p className="text-zinc-200 font-medium text-sm">{item.label}</p>
              <p className="text-zinc-500 text-xs mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      q: "Slipx détecte-t-il vraiment le sommeil ?",
      a: "Non. Le MVP fonctionne avec un bouton manuel \"Simuler endormissement\". C'est un assistant de lecture intelligent, pas un outil médical.",
    },
    {
      q: "Quelles plateformes sont supportées ?",
      a: "YouTube, Netflix, Prime Video, Disney+ et tout lecteur HTML5 dans votre navigateur.",
    },
    {
      q: "Mes données sont-elles en sécurité ?",
      a: "Absolument. Nous collectons le minimum nécessaire et vous pouvez supprimer votre compte à tout moment.",
    },
    {
      q: "C'est gratuit ?",
      a: "Le MVP est entièrement gratuit. Des fonctionnalités premium seront proposées ultérieurement.",
    },
    {
      q: "Comment fonctionne la reprise ?",
      a: "Slipx recule automatiquement de 30 secondes (configurable) par rapport à votre dernier point d'arrêt pour vous remettre dans le contexte.",
    },
  ];

  return (
    <section id="faq" className="py-20 px-6 bg-zinc-950/50">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">FAQ</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <details key={i} className="group bg-zinc-900 border border-zinc-800 rounded-xl">
              <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                <span className="text-zinc-200 font-medium">{faq.q}</span>
                <ChevronDown
                  size={18}
                  className="text-zinc-500 group-open:rotate-180 transition-transform"
                />
              </summary>
              <div className="px-5 pb-5 text-sm text-zinc-400 leading-relaxed">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Retrouvez exactement où votre
          <br />
          <span className="text-red-500">soirée s&apos;est arrêtée.</span>
        </h2>
        <p className="mt-4 text-zinc-400">
          Rejoignez Slipx et ne perdez plus jamais votre place.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/signup"
            className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-3.5 rounded-lg font-medium transition shadow-lg shadow-red-900/30"
          >
            Essayer Slipx <ArrowRight size={18} />
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 px-8 py-3.5 rounded-lg font-medium transition"
          >
            <Chrome size={18} /> Télécharger l&apos;extension
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-zinc-800/50 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <Logo />
        <nav className="flex items-center gap-6 text-sm text-zinc-500">
          <a href="/privacy" className="hover:text-zinc-300 transition">Confidentialité</a>
          <a href="#faq" className="hover:text-zinc-300 transition">FAQ</a>
          <a href="/login" className="hover:text-zinc-300 transition">Connexion</a>
        </nav>
        <p className="text-xs text-zinc-600">
          &copy; {new Date().getFullYear()} Slipx. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <HowItWorks />
      <Features />
      <SmartResume />
      <Platforms />
      <Privacy />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
