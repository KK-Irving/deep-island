import { test } from "node:test";
import assert from "node:assert/strict";

import { CLOCK_STYLES, DEFAULT_CLOCK_STYLE, getClockDateLine, getClockParts, normalizeClockStyle } from "../../src/features/clock/clockFormat.ts";

test("clock parts zero-pad and report the fraction of the day elapsed", () => {
  const parts = getClockParts(new Date(2026, 0, 2, 6, 5, 9));
  assert.equal(parts.hour, "06");
  assert.equal(parts.minute, "05");
  assert.equal(parts.second, "09");
  // 06:05:09 into the day: (6*3600 + 5*60 + 9) / 86400.
  assert.ok(Math.abs(parts.dayProgress - (6 * 3600 + 5 * 60 + 9) / 86400) < 1e-9);
});

test("midnight is progress 0 and the last second approaches 1", () => {
  assert.equal(getClockParts(new Date(2026, 0, 2, 0, 0, 0)).dayProgress, 0);
  const almost = getClockParts(new Date(2026, 0, 2, 23, 59, 59)).dayProgress;
  assert.ok(almost > 0.99 && almost < 1);
});

test("an unknown or missing clock style falls back to the default", () => {
  assert.equal(normalizeClockStyle("digital"), "digital");
  assert.equal(normalizeClockStyle("nope"), DEFAULT_CLOCK_STYLE);
  assert.equal(normalizeClockStyle(undefined), DEFAULT_CLOCK_STYLE);
  assert.equal(normalizeClockStyle(42), DEFAULT_CLOCK_STYLE);
  assert.ok(CLOCK_STYLES.includes(DEFAULT_CLOCK_STYLE));
});

test("the date line is produced for a valid locale tag", () => {
  const line = getClockDateLine(new Date(2026, 0, 2, 6, 5, 9), "en");
  assert.equal(typeof line, "string");
  assert.ok(line.length > 0);
});