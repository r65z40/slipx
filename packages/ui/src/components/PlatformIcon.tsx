import React from "react";
import { Youtube, Tv, Play, Star, Globe } from "lucide-react";
import type { Platform } from "@slipx/types";

const icons: Record<Platform, React.ElementType> = {
  youtube: Youtube,
  netflix: Tv,
  prime: Play,
  disney: Star,
  other: Globe,
};

const colors: Record<Platform, string> = {
  youtube: "text-red-500",
  netflix: "text-red-600",
  prime: "text-cyan-400",
  disney: "text-blue-500",
  other: "text-zinc-400",
};

interface PlatformIconProps {
  platform: Platform;
  size?: number;
  className?: string;
}

export function PlatformIcon({
  platform,
  size = 20,
  className = "",
}: PlatformIconProps) {
  const Icon = icons[platform] || Globe;
  return <Icon size={size} className={`${colors[platform]} ${className}`} />;
}
