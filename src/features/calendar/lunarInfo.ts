// A thin wrapper over lunar-javascript (MIT, 6tail) for the calendar's almanac line. Kept apart
// from calendarGrid.ts so the grid stays dependency-free; this module is what touches the library.
import { Solar } from "lunar-javascript";

export type LunarDayInfo = {
  /** The lunar day label, e.g. 初一 / 十五. */
  dayLabel: string;
  /** The lunar month label when this is its first day, e.g. 正月; otherwise "". */
  monthLabel: string;
  /** The solar term on this day (节气), e.g. 冬至; "" when none. */
  solarTerm: string;
  /** A festival on this day (solar first, then lunar), e.g. 春节 / 国庆节; "" when none. */
  festival: string;
  /**
   * What the cell shows under the day number, by priority: a festival, else a solar term, else the
   * lunar month on its first day, else the lunar day.
   */
  badge: string;
};

/** The lunar and almanac facts for a Gregorian day (month is 1–12). */
export function getLunarDayInfo(year: number, month: number, day: number): LunarDayInfo {
  const solar = Solar.fromYmd(year, month, day);
  const lunar = solar.getLunar();
  const dayLabel = lunar.getDayInChinese();
  // 初一 names the lunar month instead of the day.
  const monthLabel = dayLabel === "初一" ? `${lunar.getMonthInChinese()}月` : "";
  const solarTerm = lunar.getJieQi();
  const festival = [...solar.getFestivals(), ...lunar.getFestivals()][0] ?? "";
  const badge = festival || solarTerm || monthLabel || dayLabel;
  return { dayLabel, monthLabel, solarTerm, festival, badge };
}