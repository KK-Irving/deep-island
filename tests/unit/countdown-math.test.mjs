import { test } from "node:test";
import assert from "node:assert/strict";

import { getCountdownState, MAX_COUNTDOWN_TITLE, normalizeCountdownTarget } from "../../src/features/countdown/countdownMath.ts";

const at = (y, m, d, hh = 12) => new Date(y, m - 1, d, hh);

test("a future target counts whole calendar days, ignoring the time of day", () => {
  const state = getCountdownState({ date: "2026-12-25", title: "" }, at(2026, 12, 20, 23));
  assert.equal(state.kind, "future");
  assert.equal(state.days, 5);
});

test("the target day itself is 'today'", () => {
  const state = getCountdownState({ date: "2026-12-20", title: "" }, at(2026, 12, 20, 1));
  assert.equal(state.kind, "today");
  assert.equal(state.days, 0);
});

test("a passed target reports negative days", () => {
  const state = getCountdownState({ date: "2026-12-10", title: "" }, at(2026, 12, 20));
  assert.equal(state.kind, "past");
  assert.equal(state.days, -10);
});

test("a day count crosses a month boundary correctly", () => {
  const state = getCountdownState({ date: "2027-01-01", title: "" }, at(2026, 12, 20));
  assert.equal(state.days, 12);
});

test("an empty or invalid target is unset", () => {
  assert.equal(getCountdownState({ date: "", title: "" }, at(2026, 12, 20)).kind, "unset");
  assert.equal(getCountdownState({ date: "2026-02-30", title: "" }, at(2026, 12, 20)).kind, "unset");
  assert.equal(getCountdownState({ date: "not-a-date", title: "" }, at(2026, 12, 20)).kind, "unset");
});

test("normalize drops an unreal date, keeps a real one, and clips the title", () => {
  assert.deepEqual(normalizeCountdownTarget({ date: "2026-02-30", title: "x" }), { date: "", title: "x" });
  assert.deepEqual(normalizeCountdownTarget({ date: "2026-12-25", title: "launch" }), { date: "2026-12-25", title: "launch" });
  const long = "a".repeat(MAX_COUNTDOWN_TITLE + 20);
  assert.equal(normalizeCountdownTarget({ date: "", title: long }).title.length, MAX_COUNTDOWN_TITLE);
  assert.deepEqual(normalizeCountdownTarget(null), { date: "", title: "" });
  assert.deepEqual(normalizeCountdownTarget("nope"), { date: "", title: "" });
});