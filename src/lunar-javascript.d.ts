// Minimal ambient types for the subset of lunar-javascript (MIT, 6tail) the calendar widget uses.
// The package ships no .d.ts; only the methods actually called are declared here.
declare module "lunar-javascript" {
  export class Lunar {
    getDayInChinese(): string;
    getMonthInChinese(): string;
    getYearInChinese(): string;
    /** The solar term falling on this day, or "" when none does. */
    getJieQi(): string;
    /** Lunar festivals on this day (e.g. 春节); empty when none. */
    getFestivals(): string[];
  }
  export class Solar {
    static fromYmd(year: number, month: number, day: number): Solar;
    getLunar(): Lunar;
    /** Solar (Gregorian) festivals on this day; empty when none. */
    getFestivals(): string[];
  }
}