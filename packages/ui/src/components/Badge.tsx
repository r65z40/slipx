import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "info";
  className?: string;
}

const badgeVariants = {
  default: "bg-zinc-800 text-zinc-300",
  success: "bg-emerald-900/50 text-emerald-300 border border-emerald-800/50",
  warning: "bg-amber-900/50 text-amber-300 border border-amber-800/50",
  danger: "bg-red-900/50 text-red-300 border border-red-800/50",
  info: "bg-blue-900/50 text-blue-300 border border-blue-800/50",
};

export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
        ${badgeVariants[variant]} ${className}
      `}
    >
      {children}
    </span>
  );
}
