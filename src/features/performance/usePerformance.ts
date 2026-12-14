import { useEffect, useRef, useState } from "react";
import { getSystemLoad, type SystemLoad } from "./api";

export type PerformanceState =
  | { status: "loading" }
  | { status: "ready"; load: SystemLoad }
  | { status: "error" };

/**
 * Polls system load on an interval while `active`. CPU use is a delta the Rust side measures
 * between calls, so a steady interval gives a stable figure. An in-flight read is dropped on
 * unmount; the poll stops when the page is not open.
 */
export function usePerformance(active: boolean, intervalMs = 2000): PerformanceState {
  const [state, setState] = useState<PerformanceState>({ status: "loading" });
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  useEffect(() => {
    if (!active) return;
    let stopped = false;
    const poll = () => {
      getSystemLoad()
        .then((load) => { if (!stopped && mounted.current) setState({ status: "ready", load }); })
        .catch((error: unknown) => {
          if (stopped || !mounted.current) return;
          console.error("system load read failed", error);
          setState((current) => (current.status === "ready" ? current : { status: "error" }));
        });
    };
    poll();
    const interval = window.setInterval(poll, intervalMs);
    return () => {
      stopped = true;
      window.clearInterval(interval);
    };
  }, [active, intervalMs]);

  return state;
}