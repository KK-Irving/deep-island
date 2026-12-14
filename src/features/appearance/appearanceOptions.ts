// The choices the island's material and motion settings are kept within, and how motion speed
// maps to a duration multiplier. Pure data and a small pure function (unit-tested).
import type { IslandAnimationSpeed, IslandMaterial } from "./types";

export const ISLAND_MATERIALS: readonly IslandMaterial[] = ["solid", "frosted", "acrylic"];
export const ISLAND_ANIMATION_SPEEDS: readonly IslandAnimationSpeed[] = ["slow", "normal", "fast"];

/**
 * The factor the island's transition and spring durations are multiplied by. Slower than normal
 * stretches them, faster shrinks them; normal leaves them as designed.
 */
export function animationSpeedScale(speed: IslandAnimationSpeed): number {
  switch (speed) {
    case "slow": return 1.5;
    case "fast": return 0.6;
    default: return 1;
  }
}

/** The backdrop blur (px) a material shows behind the island; solid has none. */
export function materialBlurPx(material: IslandMaterial): number {
  switch (material) {
    case "frosted": return 12;
    case "acrylic": return 24;
    default: return 0;
  }
}

/** The fill-dimming a material adds so blurred content stays readable; solid adds none. */
export function materialBackdropAlpha(material: IslandMaterial): number {
  switch (material) {
    case "frosted": return 0.12;
    case "acrylic": return 0.22;
    default: return 0;
  }
}