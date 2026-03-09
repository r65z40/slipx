import type { PlatformProvider } from "./types";
import { youtubeProvider } from "./youtube";
import { netflixProvider } from "./netflix";
import { primeProvider } from "./prime";
import { disneyProvider } from "./disney";
import { genericProvider } from "./generic";

const providers: PlatformProvider[] = [
  youtubeProvider,
  netflixProvider,
  primeProvider,
  disneyProvider,
  genericProvider,
];

export function detectPlatform(): PlatformProvider | null {
  for (const provider of providers) {
    if (provider.detect()) return provider;
  }
  return null;
}

export type { PlatformProvider };
