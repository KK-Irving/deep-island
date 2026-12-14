import { useMemo } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useTranslation } from "../../i18n";
import { formatRemaining, pomodoroProgress, POMODORO_MINUTES, remainingMs } from "./pomodoroTimer";
import type { PomodoroController } from "./usePomodoro";
import "./PomodoroPanel.css";

/**
 * The expanded island's focus-timer page. State lives in the shared controller (usePomodoro)
 * so the session runs on across page switches; this panel only renders it and sends actions.
 */
export function PomodoroPanel({
  controller,
  defaultMinutes,
}: {
  controller: PomodoroController;
  /** The length pre-highlighted in the picker; normalized to one of POMODORO_MINUTES on read. */
  defaultMinutes: number;
}) {
  const t = useTranslation();
  const text = t.pomodoro;
  const { state, now, start, pause, resume, reset } = controller;

  const remaining = useMemo(
    () => (state.phase === "idle" ? defaultMinutes * 60_000 : remainingMs(state, now)),
    [state, now, defaultMinutes],
  );
  const progress = useMemo(() => pomodoroProgress(state, now), [state, now]);

  return (
    <section className="pomodoro-panel" aria-label={text.title}>
      <div
        className="pomodoro-panel__ring"
        style={{ ["--pomodoro-progress" as string]: String(progress) }}
        role="timer"
        aria-live="off"
      >
        <span className="pomodoro-panel__remaining">{formatRemaining(remaining)}</span>
      </div>

      {state.phase === "idle" ? (
        <div className="pomodoro-panel__lengths" role="group" aria-label={text.lengthLabel}>
          {POMODORO_MINUTES.map((minutes) => (
            <button
              key={minutes}
              type="button"
              className={`pomodoro-panel__length${minutes === defaultMinutes ? " pomodoro-panel__length--default" : ""}`}
              onClick={() => start(minutes)}
            >
              {text.minutes(minutes)}
            </button>
          ))}
        </div>
      ) : (
        <div className="pomodoro-panel__controls">
          {state.phase === "running" ? (
            <button type="button" className="pomodoro-panel__button" onClick={pause} aria-label={text.pause}>
              <Pause size={18} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
            </button>
          ) : (
            <button type="button" className="pomodoro-panel__button" onClick={resume} aria-label={text.resume}>
              <Play size={18} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
            </button>
          )}
          <button type="button" className="pomodoro-panel__button" onClick={reset} aria-label={text.reset}>
            <RotateCcw size={18} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
