// Pure focus-timer logic for the island pomodoro page. No React, DOM, Tauri or localStorage,
// so tests/unit can load it directly (see tests/unit/pomodoro-timer.test.mjs).

/** The focus session length, in minutes, the island offers; mirrors Lume's 25-minute focus. */
export const POMODORO_MINUTES = [15, 25, 30, 45, 50] as const;
export type PomodoroMinutes = (typeof POMODORO_MINUTES)[number];
export const DEFAULT_POMODORO_MINUTES: PomodoroMinutes = 25;

/**
 * The timer as stored: either idle, or running from `startedAt` with `elapsedBefore` ms already
 * counted (so a pause keeps time), or paused with that much counted. Kept as plain data so the
 * remaining time is a pure function of it and the clock, surviving re-renders and page switches.
 */
export type PomodoroState =
  | { phase: "idle" }
  | { phase: "running"; durationMs: number; startedAt: number; elapsedBefore: number }
  | { phase: "paused"; durationMs: number; elapsedBefore: number };

export function idlePomodoro(): PomodoroState {
  return { phase: "idle" };
}

/** Start a fresh session of `minutes`, counting from `now`. */
export function startPomodoro(minutes: number, now: number): PomodoroState {
  return { phase: "running", durationMs: minutes * 60_000, startedAt: now, elapsedBefore: 0 };
}

/** Milliseconds counted so far, whether running or paused. */
function elapsed(state: PomodoroState, now: number): number {
  if (state.phase === "running") return state.elapsedBefore + Math.max(0, now - state.startedAt);
  if (state.phase === "paused") return state.elapsedBefore;
  return 0;
}

/** Milliseconds left, clamped at 0; the full duration while idle is 0 (nothing running). */
export function remainingMs(state: PomodoroState, now: number): number {
  if (state.phase === "idle") return 0;
  return Math.max(0, state.durationMs - elapsed(state, now));
}

/** Whether a running session has reached 0. */
export function isFinished(state: PomodoroState, now: number): boolean {
  return state.phase !== "idle" && remainingMs(state, now) === 0;
}

/** Pause a running timer, banking the time counted so far; other phases are unchanged. */
export function pausePomodoro(state: PomodoroState, now: number): PomodoroState {
  if (state.phase !== "running") return state;
  return { phase: "paused", durationMs: state.durationMs, elapsedBefore: elapsed(state, now) };
}

/** Resume a paused timer from `now`, keeping the banked time; other phases are unchanged. */
export function resumePomodoro(state: PomodoroState, now: number): PomodoroState {
  if (state.phase !== "paused") return state;
  return { phase: "running", durationMs: state.durationMs, startedAt: now, elapsedBefore: state.elapsedBefore };
}

/** mm:ss for a millisecond remainder, rounded up so the last second shows 00:01 not 00:00. */
export function formatRemaining(ms: number): string {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

/** Fraction of the session elapsed, 0–1, for the ring. Idle is 0. */
export function pomodoroProgress(state: PomodoroState, now: number): number {
  if (state.phase === "idle") return 0;
  return Math.min(1, elapsed(state, now) / state.durationMs);
}