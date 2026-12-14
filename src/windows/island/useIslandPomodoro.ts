import { usePomodoro, type PomodoroController } from "../../features/pomodoro/usePomodoro";

/**
 * Lifts the focus timer to the island so a running session survives page switches. Kept as its
 * own wiring hook (not inside IslandApp) per src/AGENTS.md. No onFinish yet; the panel shows the
 * timer reach zero and return to idle.
 */
export function useIslandPomodoro(): PomodoroController {
  return usePomodoro();
}