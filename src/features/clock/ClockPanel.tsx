import { useMemo } from "react";
import { useTranslation } from "../../i18n";
import { getClockDateLine, getClockParts, type ClockStyle } from "./clockFormat";
import { useClockTick } from "./useClockTick";
import "./ClockPanel.css";

/** One digit cell for the flip and pixel faces, so each place can animate on change. */
function Cell({ value }: { value: string }) {
  return <span className="clock-cell" data-value={value}>{value}</span>;
}

/**
 * The expanded island's clock page. `active` drives the tick: it is only true while the
 * clock page is the open one, so the timer is idle otherwise.
 */
export function ClockPanel({ style, active }: { style: ClockStyle; active: boolean }) {
  const t = useTranslation();
  const now = useClockTick(active);
  const parts = useMemo(() => getClockParts(now), [now]);
  const dateLine = useMemo(() => getClockDateLine(now, t.localeTag), [now, t.localeTag]);
  const showDate = style === "digital" || style === "date" || style === "flip";

  return (
    <section className={`clock-panel clock-panel--${style}`} aria-label={t.clock.title}>
      {style === "progress" && (
        <div
          className="clock-panel__progress"
          style={{ ["--clock-day-progress" as string]: String(parts.dayProgress) }}
          aria-hidden="true"
        />
      )}
      <div className="clock-panel__time" role="timer" aria-live="off">
        {style === "flip" || style === "pixel" ? (
          <>
            <Cell value={parts.hour} />
            <span className="clock-panel__colon">:</span>
            <Cell value={parts.minute} />
            {style === "pixel" && <span className="clock-panel__colon">:</span>}
            {style === "pixel" && <Cell value={parts.second} />}
          </>
        ) : (
          <span className="clock-panel__text">
            {parts.hour}:{parts.minute}
            {(style === "digital" || style === "simple") && (
              <span className="clock-panel__seconds">:{parts.second}</span>
            )}
          </span>
        )}
      </div>
      {showDate && <div className="clock-panel__date">{dateLine}</div>}
    </section>
  );
}