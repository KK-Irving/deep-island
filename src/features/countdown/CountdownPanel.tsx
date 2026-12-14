import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "../../i18n";
import { getDisplayDateParts } from "../../utils/date";
import { getCountdownState, type CountdownTarget } from "./countdownMath";
import "./CountdownPanel.css";

/**
 * The expanded island's countdown page: the days until a target day, with its title and date.
 * `active` gates the clock that rolls the count over at midnight, so it is idle off-page.
 */
export function CountdownPanel({ target, active }: { target: CountdownTarget; active: boolean }) {
  const t = useTranslation();
  const text = t.countdown;
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    if (!active) return;
    setNow(new Date());
    // Re-read each minute: cheap, and the count turns over within a minute of midnight.
    const interval = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(interval);
  }, [active]);

  const state = useMemo(() => getCountdownState(target, now), [target, now]);
  const dateParts = useMemo(
    () => (target.date ? getDisplayDateParts(target.date, t) : null),
    [target.date, t],
  );

  if (state.kind === "unset") {
    return (
      <section className="countdown-panel countdown-panel--unset" aria-label={text.title}>
        <p className="countdown-panel__empty">{text.empty}</p>
      </section>
    );
  }

  const count = Math.abs(state.days);
  const headline =
    state.kind === "today" ? text.today
      : state.kind === "future" ? text.daysLeft(count)
      : text.daysSince(count);

  return (
    <section className={`countdown-panel countdown-panel--${state.kind}`} aria-label={text.title}>
      {target.title && <h2 className="countdown-panel__title">{target.title}</h2>}
      <div className="countdown-panel__headline">
        {state.kind === "today" ? (
          <span className="countdown-panel__today">{text.today}</span>
        ) : (
          <>
            <span className="countdown-panel__count">{count}</span>
            <span className="countdown-panel__unit">{headline}</span>
          </>
        )}
      </div>
      {dateParts && (
        <div className="countdown-panel__date">
          {text.targetDate(`${dateParts.year}-${dateParts.month}-${dateParts.day}`, dateParts.weekday)}
        </div>
      )}
    </section>
  );
}