// Pure clock formatting for the island clock page. No React, DOM, Tauri or localStorage here,
// so tests/unit can load it directly (see tests/unit/clock-format.test.mjs).

/** The clock faces the island offers; mirrors the styles Lume's island clock exposes. */
export const CLOCK_STYLES = ["simple", "progress", "digital", "date", "flip", "pixel"] as const;
export type ClockStyle = (typeof CLOCK_STYLES)[number];

export const DEFAULT_CLOCK_STYLE: ClockStyle = "simple";

/** A saved style read back: one of CLOCK_STYLES, or the default for an older or newer build. */
export function normalizeClockStyle(value: unknown): ClockStyle {
  return (CLOCK_STYLES as readonly unknown[]).includes(value) ? (value as ClockStyle) : DEFAULT_CLOCK_STYLE;
}

const pad = (value: number) => String(value).padStart(2, "0");

export type ClockParts = {
  /** 24-hour hour, zero-padded. */
  hour: string;
  minute: string;
  second: string;
  /** Fraction of the current day elapsed, 0–1, for the progress face. */
  dayProgress: number;
};

/** The time broken into the parts every face draws from. */
export function getClockParts(date: Date): ClockParts {
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  const secondsIntoDay = hours * 3600 + minutes * 60 + seconds;
  return {
    hour: pad(hours),
    minute: pad(minutes),
    second: pad(seconds),
    dayProgress: secondsIntoDay / 86400,
  };
}

/** The date line shown under the digital, date and flip faces, localized by `localeTag`. */
export function getClockDateLine(date: Date, localeTag: string): string {
  return new Intl.DateTimeFormat(localeTag, {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  }).format(date);
}