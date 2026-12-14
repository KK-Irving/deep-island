// Pure countdown math for the island countdown page. No React, DOM, Tauri or localStorage,
// so tests/unit can load it directly (see tests/unit/countdown-math.test.mjs).

/** A target day as YYYY-MM-DD; the local calendar day is what the user counts to. */
export type CountdownTarget = {
  /** Target day, YYYY-MM-DD. Empty when the user has not set one yet. */
  date: string;
  /** What the countdown is for, shown above the number. Empty is allowed. */
  title: string;
};

export const MAX_COUNTDOWN_TITLE = 80;

const DAY_MS = 86_400_000;

/** Midnight of a YYYY-MM-DD in local time, or null when the string is not a real day. */
function parseLocalDay(date: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const parsed = new Date(year, month - 1, day);
  // Reject rolled-over dates like 2026-02-30, which the Date constructor would accept.
  if (parsed.getFullYear() !== year || parsed.getMonth() !== month - 1 || parsed.getDate() !== day) {
    return null;
  }
  return parsed;
}

/** Local midnight of `now`, so the count is in whole calendar days regardless of the time of day. */
function startOfLocalDay(now: Date): Date {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export type CountdownState = {
  /** No valid target set yet. */
  kind: "unset";
} | {
  kind: "future" | "today" | "past";
  /** Whole days between today and the target; 0 on the day itself, positive before, negative after. */
  days: number;
};

/** How many whole calendar days remain until `target.date`, relative to `now`. */
export function getCountdownState(target: CountdownTarget, now: Date): CountdownState {
  const day = parseLocalDay(target.date);
  if (!day) return { kind: "unset" };
  const diffDays = Math.round((day.getTime() - startOfLocalDay(now).getTime()) / DAY_MS);
  if (diffDays > 0) return { kind: "future", days: diffDays };
  if (diffDays < 0) return { kind: "past", days: diffDays };
  return { kind: "today", days: 0 };
}

/** A target read back from storage, with an unusable date or over-long title repaired. */
export function normalizeCountdownTarget(value: unknown): CountdownTarget {
  const record = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
  const date = typeof record.date === "string" && parseLocalDay(record.date) ? record.date : "";
  const rawTitle = typeof record.title === "string" ? record.title : "";
  return { date, title: rawTitle.slice(0, MAX_COUNTDOWN_TITLE) };
}