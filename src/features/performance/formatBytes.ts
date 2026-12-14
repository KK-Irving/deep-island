// Pure byte formatting for the performance widget. No React/DOM (see tests/unit/format-bytes.test.mjs).

const UNITS = ["B", "KB", "MB", "GB", "TB"] as const;

/** A byte count as a short human string, e.g. 1.5 GB. Negative or non-finite reads as "0 B". */
export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  const exponent = Math.min(UNITS.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
  const value = bytes / 1024 ** exponent;
  // Whole numbers for bytes and KB; one decimal from MB up.
  const digits = exponent <= 1 ? 0 : 1;
  return `${value.toFixed(digits)} ${UNITS[exponent]}`;
}