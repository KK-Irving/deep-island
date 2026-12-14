import { useCallback, useEffect, useRef, useState } from "react";
import {
  DEFAULT_POMODORO_MINUTES, idlePomodoro, isFinished, pausePomodoro, resumePomodoro,
  startPomodoro, type PomodoroState,
} from "./pomodoroTimer";

export type PomodoroController = {
  state: PomodoroState;
  /** A clock value that advances while running, so views recompute the remaining time. */
  now: number;
  /** Whether the running session just reached zero (latched until reset or a new start). */
  finished: boolean;
  start: (minutes: number) => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
};

/**
 * The focus timer's state and the tick that drives it. Held here (lifted to the island) rather
 * than in the page, so the session keeps running while the user is on another page. The tick
 * only runs while a session is running; `onFinish` fires once when it reaches zero.
 */
export function usePomodoro(onFinish?: () => void): PomodoroController {
  const [state, setState] = useState<PomodoroState>(idlePomodoro);
  const [now, setNow] = useState(() => Date.now());
  const [finished, setFinished] = useState(false);
  const finishRef = useRef(onFinish);
  finishRef.current = onFinish;

  useEffect(() => {
    if (state.phase !== "running") return;
    const tick = () => setNow(Date.now());
    tick();
    const interval = window.setInterval(tick, 250);
    return () => window.clearInterval(interval);
  }, [state]);

  // Reaching zero latches finished once, pulls the timer back to idle and rings onFinish.
  useEffect(() => {
    if (state.phase === "running" && isFinished(state, now)) {
      setFinished(true);
      setState(idlePomodoro());
      finishRef.current?.();
    }
  }, [state, now]);

  const start = useCallback((minutes: number) => {
    setFinished(false);
    setState(startPomodoro(minutes, Date.now()));
  }, []);
  const pause = useCallback(() => setState((current) => pausePomodoro(current, Date.now())), []);
  const resume = useCallback(() => setState((current) => resumePomodoro(current, Date.now())), []);
  const reset = useCallback(() => {
    setFinished(false);
    setState(idlePomodoro());
  }, []);

  return { state, now, finished, start, pause, resume, reset };
}

export { DEFAULT_POMODORO_MINUTES };