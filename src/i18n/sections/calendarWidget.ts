import type { WeatherCondition } from "../../features/calendar/weatherCodes";

export type CalendarWidgetText = {
  /** The calendar page's name and its dot tip. */
  title: string;
  /** Heading like 2026年12月 / December 2026. */
  monthHeading: (year: number, month: number) => string;
  previousMonth: string;
  nextMonth: string;
  /** Seven weekday letters, indexed 0 (Sun) – 6 (Sat). */
  weekdays: [string, string, string, string, string, string, string];
  /** The weather line: place, rounded °C, condition. */
  weatherLine: (place: string, temperatureC: number, condition: string) => string;
  weatherError: string;
  conditions: Record<WeatherCondition, string>;
  /** Settings: enabling the calendar widget. */
  enable: string;
  settingsTitle: string;
  /** Settings: the weather-location search field. */
  locationLabel: string;
  locationPlaceholder: string;
  /** Settings: current saved location line. */
  currentLocation: (place: string) => string;
  noLocation: string;
  searching: string;
  noResults: string;
  clearLocation: string;
};

const monthNamesEn = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export const zhCN: CalendarWidgetText = {
  title: "日历",
  monthHeading: (year, month) => `${year}年${month}月`,
  previousMonth: "上个月",
  nextMonth: "下个月",
  weekdays: ["日", "一", "二", "三", "四", "五", "六"],
  weatherLine: (place, temperatureC, condition) => `${place} ${temperatureC}° ${condition}`,
  weatherError: "天气获取失败",
  conditions: {
    clear: "晴", "partly-cloudy": "多云", cloudy: "阴", fog: "雾",
    drizzle: "小雨", rain: "雨", snow: "雪", thunderstorm: "雷阵雨",
  },
  enable: "启用日历",
  settingsTitle: "日历与天气",
  locationLabel: "天气地区",
  locationPlaceholder: "搜索城市名",
  currentLocation: (place) => `当前：${place}`,
  noLocation: "未设置地区，日历不显示天气",
  searching: "搜索中…",
  noResults: "没有找到匹配的城市",
  clearLocation: "清除地区",
};

export const en: CalendarWidgetText = {
  title: "Calendar",
  monthHeading: (year, month) => `${monthNamesEn[month - 1]} ${year}`,
  previousMonth: "Previous month",
  nextMonth: "Next month",
  weekdays: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
  weatherLine: (place, temperatureC, condition) => `${place} ${temperatureC}° ${condition}`,
  weatherError: "Weather unavailable",
  conditions: {
    clear: "Clear", "partly-cloudy": "Partly cloudy", cloudy: "Cloudy", fog: "Fog",
    drizzle: "Drizzle", rain: "Rain", snow: "Snow", thunderstorm: "Thunderstorm",
  },
  enable: "Enable the calendar",
  settingsTitle: "Calendar & weather",
  locationLabel: "Weather location",
  locationPlaceholder: "Search a city",
  currentLocation: (place) => `Current: ${place}`,
  noLocation: "No location set; the calendar shows no weather",
  searching: "Searching…",
  noResults: "No matching city found",
  clearLocation: "Clear location",
};