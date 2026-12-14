import { test } from "node:test";
import assert from "node:assert/strict";

import {
  formatRemaining, idlePomodoro, isFinished, pausePomodoro, pomodoroProgress,
  remainingMs, resumePomodoro, startPomodoro,
} from "../../src/features/pomodoro/pomodoroTimer.ts";

test("a started timer counts down from its full duration", () => {
  const state = startPomodoro(25, 1_000);
  assert.equal(remainingMs(state, 1_000), 25 * 60_000);
  assert.equal(remainingMs(state, 1_000 + 60_000), 24 * 60_000);
  assert.equal(pomodoroProgress(state, 1_000 + 60_000), (60_000) / (25 * 60_000));
});

test("pausing banks elapsed time and resuming keeps it", () => {
  const started = startPomodoro(25, 0);
  const paused = pausePomodoro(started, 5 * 60_000);
  assert.equal(paused.phase, "paused");
  // Time does not move while paused.
  assert.equal(remainingMs(paused, 10 * 60_000), 20 * 60_000);
  // Resuming 1,000,000 ms later still has 20 minutes left, counting from the resume.
  const resumed = resumePomodoro(paused, 1_000_000);
  assert.equal(resumed.phase, "running");
  assert.equal(remainingMs(resumed, 1_000_000), 20 * 60_000);
  assert.equal(remainingMs(resumed, 1_000_000 + 60_000), 19 * 60_000);
});

test("the timer clamps at zero and reports finished", () => {
  const state = startPomodoro(1, 0);
  assert.equal(remainingMs(state, 60_000), 0);
  assert.equal(remainingMs(state, 90_000), 0);
  assert.equal(isFinished(state, 60_000), true);
  assert.equal(isFinished(state, 59_000), false);
  assert.equal(isFinished(idlePomodoro(), 0), false);
});

test("pause and resume only act on the matching phase", () => {
  const idle = idlePomodoro();
  assert.equal(pausePomodoro(idle, 10).phase, "idle");
  assert.equal(resumePomodoro(idle, 10).phase, "idle");
  const running = startPomodoro(25, 0);
  assert.equal(resumePomodoro(running, 10), running);
});

test("remaining time formats mm:ss, rounding the last second up", () => {
  assert.equal(formatRemaining(25 * 60_000), "25:00");
  assert.equal(formatRemaining(61_000), "01:01");
  assert.equal(formatRemaining(1), "00:01");
  assert.equal(formatRemaining(0), "00:00");
  assert.equal(formatRemaining(999), "00:01");
});