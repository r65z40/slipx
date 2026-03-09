import React from "react";
import { Moon } from "lucide-react";

interface SlipxLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

const sizes = {
  sm: { icon: 18, text: "text-lg" },
  md: { icon: 24, text: "text-2xl" },
  lg: { icon: 36, text: "text-4xl" },
};

export function SlipxLogo({ size = "md", showText = true }: SlipxLogoProps) {
  const s = sizes[size];
  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <Moon size={s.icon} className="text-red-500" fill="currentColor" />
        <div className="absolute inset-0 blur-sm opacity-50">
          <Moon size={s.icon} className="text-red-500" fill="currentColor" />
        </div>
      </div>
      {showText && (
        <span className={`${s.text} font-bold tracking-tight text-white`}>
          Slip<span className="text-red-500">x</span>
        </span>
      )}
    </div>
  );
}
