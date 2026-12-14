import { useEffect, useState } from "react";

/**
 * The current time, re-read on an interval. Kept in its own hook so only the clock face
 * re-renders on each tick, not the whole island (src/AGENTS.md performance note).
 *
 * `active` false stops the timer: the clock page is not open, so nothing needs the tick.
 * The interval aligns to the next second so the face turns over close to the real second.
 */
export function useClockTick(active: boolean): Date {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    if (!active) return;
    setNow(new Date());
    let timeout = 0;
    let interval = 0;
    const tick = () => setNow(new Date());
    const start = () => {
      interval = window.setInterval(tick, 1000);
    };
    // Align the first tick to the next whole second.
    timeout = window.setTimeout(() => {
      tick();
      start();
    }, 1000 - (Date.now() % 1000));
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, [active]);

  return now;
}