import { test } from "node:test";
import assert from "node:assert/strict";

import { getMonthGrid, getWeekdayOrder, shiftMonth } from "../../src/features/calendar/calendarGrid.ts";

test("a month grid is 42 cells over six weeks", () => {
  const grid = getMonthGrid(2026, 12, 1);
  assert.equal(grid.length, 42);
});

test("the grid starts on the chosen weekday and brackets the month with neighbour days", () => {
  // December 2026: the 1st is a Tuesday. Monday-start grid leads with Nov 30 (Monday).
  const grid = getMonthGrid(2026, 12, 1);
  assert.equal(grid[0].date, "2026-11-30");
  assert.equal(grid[0].inMonth, false);
  assert.equal(grid[0].weekday, 1);
  const firstOfMonth = grid.find((cell) => cell.date === "2026-12-01");
  assert.ok(firstOfMonth && firstOfMonth.inMonth && firstOfMonth.day === 1);
  // Last in-month day is the 31st; later cells spill into January and are not in-month.
  const lastInMonth = [...grid].reverse().find((cell) => cell.inMonth);
  assert.equal(lastInMonth?.date, "2026-12-31");
});

test("a Sunday-start grid leads with Sunday", () => {
  assert.deepEqual(getWeekdayOrder(0), [0, 1, 2, 3, 4, 5, 6]);
  assert.deepEqual(getWeekdayOrder(1), [1, 2, 3, 4, 5, 6, 0]);
  const grid = getMonthGrid(2026, 12, 0);
  assert.equal(grid[0].weekday, 0);
});

test("shiftMonth carries across year boundaries both ways", () => {
  assert.deepEqual(shiftMonth(2026, 12, 1), { year: 2027, month: 1 });
  assert.deepEqual(shiftMonth(2026, 1, -1), { year: 2025, month: 12 });
  assert.deepEqual(shiftMonth(2026, 6, 12), { year: 2027, month: 6 });
  assert.deepEqual(shiftMonth(2026, 3, -14), { year: 2025, month: 1 });
});