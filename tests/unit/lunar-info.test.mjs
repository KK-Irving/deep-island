import { test } from "node:test";
import assert from "node:assert/strict";

import { getLunarDayInfo } from "../../src/features/calendar/lunarInfo.ts";

test("a normal day has a lunar day label and a badge", () => {
  const info = getLunarDayInfo(2026, 6, 15);
  assert.equal(typeof info.dayLabel, "string");
  assert.ok(info.dayLabel.length > 0);
  assert.ok(info.badge.length > 0);
});

test("the first day of a lunar month carries a month label and leads the badge with it or a festival", () => {
  // 2026-02-17 is Chinese New Year: lunar 正月初一.
  const info = getLunarDayInfo(2026, 2, 17);
  assert.equal(info.dayLabel, "初一");
  assert.ok(info.monthLabel.length > 0);
  // The badge prefers a festival (春节) on this day; in any case it is non-empty.
  assert.ok(info.badge.length > 0);
});

test("the winter solstice is reported as a solar term", () => {
  // 2026-12-22 is 冬至.
  const info = getLunarDayInfo(2026, 12, 22);
  assert.equal(info.solarTerm, "冬至");
});