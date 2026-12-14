// The calendar widget's one network boundary: Open-Meteo (free, no key, CORS). External JSON is
// read as unknown and validated here before it leaves this module. No Tauri IPC is involved.
import { weatherConditionFromCode, type WeatherCondition } from "./weatherCodes.ts";

export type GeocodedPlace = {
  name: string;
  latitude: number;
  longitude: number;
  /** A region/country suffix to tell apart places of the same name; may be "". */
  detail: string;
};

export type CurrentWeather = {
  temperatureC: number;
  condition: WeatherCondition;
  code: number;
};

const num = (value: unknown): number | null => (typeof value === "number" && Number.isFinite(value) ? value : null);
const str = (value: unknown): string => (typeof value === "string" ? value : "");

/** Look up places by name (Open-Meteo geocoding). Returns [] when nothing matches. */
export async function geocodePlace(query: string, signal?: AbortSignal): Promise<GeocodedPlace[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];
  const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
  url.searchParams.set("name", trimmed);
  url.searchParams.set("count", "5");
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`geocoding failed: ${response.status}`);
  const body: unknown = await response.json();
  const results = body && typeof body === "object" && Array.isArray((body as { results?: unknown }).results)
    ? (body as { results: unknown[] }).results
    : [];
  const places: GeocodedPlace[] = [];
  for (const entry of results) {
    if (!entry || typeof entry !== "object") continue;
    const record = entry as Record<string, unknown>;
    const latitude = num(record.latitude);
    const longitude = num(record.longitude);
    const name = str(record.name);
    if (latitude === null || longitude === null || !name) continue;
    const detail = [str(record.admin1), str(record.country)].filter(Boolean).join(", ");
    places.push({ name, latitude, longitude, detail });
  }
  return places;
}

/** The current temperature and condition at a point (Open-Meteo forecast). */
export async function fetchCurrentWeather(latitude: number, longitude: number, signal?: AbortSignal): Promise<CurrentWeather> {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", String(latitude));
  url.searchParams.set("longitude", String(longitude));
  url.searchParams.set("current", "temperature_2m,weather_code");
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`weather failed: ${response.status}`);
  const body: unknown = await response.json();
  const current = body && typeof body === "object" ? (body as { current?: unknown }).current : null;
  const record = (current && typeof current === "object" ? current : {}) as Record<string, unknown>;
  const temperature = num(record.temperature_2m);
  const code = num(record.weather_code);
  if (temperature === null || code === null) throw new Error("weather response was incomplete");
  return { temperatureC: temperature, condition: weatherConditionFromCode(code), code };
}