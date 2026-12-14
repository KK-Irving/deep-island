import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "../../i18n";
import { getLunarDayInfo } from "./lunarInfo";
import { getMonthGrid, getWeekdayOrder, shiftMonth } from "./calendarGrid";
import { useWeather } from "./useWeather";
import { getLocalDateString } from "../../utils/date";
import "./CalendarPanel.css";

type WeatherLocation = { name: string; latitude: number; longitude: number } | null;

/** The expanded island's calendar page: a month grid with lunar/almanac labels and today's weather. */
export function CalendarPanel({ location, active }: { location: WeatherLocation; active: boolean }) {
  const t = useTranslation();
  const text = t.calendarWidget;
  const today = useMemo(() => getLocalDateString(), []);
  const todayParts = useMemo(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() + 1 };
  }, []);
  const [view, setView] = useState(todayParts);
  const weather = useWeather(location, active);

  const cells = useMemo(() => getMonthGrid(view.year, view.month, 1), [view]);
  const weekdayOrder = useMemo(() => getWeekdayOrder(1), []);
  const weekdayLabels = text.weekdays;

  return (
    <section className="calendar-panel" aria-label={text.title}>
      <header className="calendar-panel__head">
        <button type="button" className="calendar-panel__nav" aria-label={text.previousMonth}
          onClick={() => setView((current) => shiftMonth(current.year, current.month, -1))}>
          <ChevronLeft size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
        </button>
        <div className="calendar-panel__title">
          <span className="calendar-panel__month">{text.monthHeading(view.year, view.month)}</span>
          {weather.status === "ready" && (
            <span className="calendar-panel__weather">
              {text.weatherLine(location?.name ?? "", Math.round(weather.weather.temperatureC), text.conditions[weather.weather.condition])}
            </span>
          )}
          {weather.status === "error" && <span className="calendar-panel__weather calendar-panel__weather--error">{text.weatherError}</span>}
        </div>
        <button type="button" className="calendar-panel__nav" aria-label={text.nextMonth}
          onClick={() => setView((current) => shiftMonth(current.year, current.month, 1))}>
          <ChevronRight size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
        </button>
      </header>

      <div className="calendar-panel__grid" role="grid">
        {weekdayOrder.map((weekday) => (
          <span key={`h-${weekday}`} className="calendar-panel__weekday" role="columnheader">{weekdayLabels[weekday]}</span>
        ))}
        {cells.map((cell) => {
          const lunar = getLunarDayInfo(...dateParts(cell.date));
          const isToday = cell.date === today;
          const className = [
            "calendar-panel__cell",
            cell.inMonth ? "" : "calendar-panel__cell--muted",
            isToday ? "calendar-panel__cell--today" : "",
            lunar.festival ? "calendar-panel__cell--festival" : "",
          ].filter(Boolean).join(" ");
          return (
            <span key={cell.date} className={className} role="gridcell" aria-current={isToday ? "date" : undefined}>
              <span className="calendar-panel__day">{cell.day}</span>
              <span className="calendar-panel__badge">{lunar.badge}</span>
            </span>
          );
        })}
      </div>
    </section>
  );
}

/** Split a YYYY-MM-DD into the numbers getLunarDayInfo wants. */
function dateParts(date: string): [number, number, number] {
  const [year, month, day] = date.split("-").map(Number);
  return [year ?? 1970, month ?? 1, day ?? 1];
}