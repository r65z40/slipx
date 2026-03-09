import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Slipx — Never lose your place at night",
  description:
    "Slipx est votre assistant de lecture intelligent. Reprenez exactement là où votre soirée s'est arrêtée.",
  keywords: ["streaming", "resume", "sleep", "video", "bookmark"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="dark">
      <body className="bg-[#0a0a0a] text-zinc-100 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
