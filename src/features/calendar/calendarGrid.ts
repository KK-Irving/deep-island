// Pure month-grid math for the calendar widget. No React, DOM, Tauri or localStorage, so
// tests/unit can load it directly (see tests/unit/calendar-grid.test.mjs).

export type CalendarCell = {
  /** The day's date as YYYY-MM-DD (local calendar). */
  date: string;
  /** Day of the month, 1–31. */
  day: number;
  /** False for the leading and trailing days that belong to the neighbouring months. */
  inMonth: boolean;
  /** 0 (Sunday) – 6 (Saturday). */
  weekday: number;
};

const pad = (value: number) => String(value).padStart(2, "0");
const ymd = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/**
 * The six-week grid (42 cells) covering `year`-`month` (month is 1–12), starting on Sunday, with
 * the neighbouring months' days filling the edges. Six weeks keeps the grid's height steady from
 * month to month. `weekStart` 1 begins the week on Monday.
 */
export function getMonthGrid(year: number, month: number, weekStart: 0 | 1 = 1): CalendarCell[] {
  const first = new Date(year, month - 1, 1);
  const offset = (first.getDay() - weekStart + 7) % 7;
  const start = new Date(year, month - 1, 1 - offset);
  const cells: CalendarCell[] = [];
  for (let index = 0; index < 42; index += 1) {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index);
    cells.push({
      date: ymd(date),
      day: date.getDate(),
      inMonth: date.getMonth() === month - 1,
      weekday: date.getDay(),
    });
  }
  return cells;
}

/** The weekday headers in display order for `weekStart`, as 0–6 indices. */
export function getWeekdayOrder(weekStart: 0 | 1 = 1): number[] {
  return Array.from({ length: 7 }, (_unused, index) => (index + weekStart) % 7);
}

/** Step a year-month by `delta` months, carrying across year boundaries. */
export function shiftMonth(year: number, month: number, delta: number): { year: number; month: number } {
  const zeroBased = (month - 1) + delta;
  const nextYear = year + Math.floor(zeroBased / 12);
  const nextMonth = ((zeroBased % 12) + 12) % 12 + 1;
  return { year: nextYear, month: nextMonth };
}