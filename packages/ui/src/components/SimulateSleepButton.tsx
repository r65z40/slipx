import React from "react";
import { Moon } from "lucide-react";

interface SimulateSleepButtonProps {
  onClick: () => void;
  loading?: boolean;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
}

const buttonSizes = {
  sm: "w-36 h-36",
  md: "w-44 h-44",
  lg: "w-56 h-56",
};

const iconSizes = { sm: 28, md: 36, lg: 48 };

export function SimulateSleepButton({
  onClick,
  loading = false,
  disabled = false,
  size = "md",
}: SimulateSleepButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        ${buttonSizes[size]}
        relative rounded-full
        bg-gradient-to-br from-red-600 to-red-900
        shadow-[0_0_40px_rgba(220,38,38,0.3)]
        hover:shadow-[0_0_60px_rgba(220,38,38,0.5)]
        active:scale-95
        transition-all duration-300 ease-out
        disabled:opacity-50 disabled:cursor-not-allowed
        flex flex-col items-center justify-center gap-2
        group
      `}
    >
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-red-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      {loading ? (
        <svg className="animate-spin h-8 w-8 text-white" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      ) : (
        <>
          <Moon size={iconSizes[size]} className="text-white drop-shadow-lg" />
          <span className="text-white text-xs font-medium tracking-wide uppercase">
            Simuler
          </span>
          <span className="text-white/70 text-[10px]">endormissement</span>
        </>
      )}
    </button>
  );
}
