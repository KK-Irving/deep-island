import { useEffect, useRef, useState } from "react";
import { fetchCurrentWeather, type CurrentWeather } from "./api.ts";

export type WeatherState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ready"; weather: CurrentWeather }
  | { status: "error" };

/**
 * The current weather for a saved location, refreshed on an interval while `active`. No location
 * (empty or non-finite coordinates) stays idle. The fetch is aborted on cleanup and on a change
 * of location, so a stale response never lands.
 */
export function useWeather(
  location: { latitude: number; longitude: number } | null,
  active: boolean,
  refreshMs = 900_000,
): WeatherState {
  const [state, setState] = useState<WeatherState>({ status: "idle" });
  const latitude = location?.latitude ?? null;
  const longitude = location?.longitude ?? null;
  const hasLocation = latitude !== null && longitude !== null && Number.isFinite(latitude) && Number.isFinite(longitude);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  useEffect(() => {
    if (!active || !hasLocation || latitude === null || longitude === null) {
      setState({ status: "idle" });
      return;
    }
    const controller = new AbortController();
    let interval = 0;
    const load = () => {
      setState((current) => (current.status === "ready" ? current : { status: "loading" }));
      fetchCurrentWeather(latitude, longitude, controller.signal)
        .then((weather) => { if (mounted.current) setState({ status: "ready", weather }); })
        .catch((error: unknown) => {
          if (controller.signal.aborted || !mounted.current) return;
          console.error("weather fetch failed", error);
          setState({ status: "error" });
        });
    };
    load();
    interval = window.setInterval(load, refreshMs);
    return () => {
      controller.abort();
      window.clearInterval(interval);
    };
  }, [active, hasLocation, latitude, longitude, refreshMs]);

  return state;
}