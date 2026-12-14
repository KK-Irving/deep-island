// Pure mapping of Open-Meteo WMO weather codes to a small set of conditions the island shows.
// No React, DOM or network here (see tests/unit/weather-codes.test.mjs).

/** The condition buckets the island draws an icon and label for. */
export type WeatherCondition =
  | "clear" | "partly-cloudy" | "cloudy" | "fog"
  | "drizzle" | "rain" | "snow" | "thunderstorm";

/** The WMO code groups Open-Meteo returns (https://open-meteo.com/en/docs). */
export function weatherConditionFromCode(code: number): WeatherCondition {
  if (code === 0) return "clear";
  if (code === 1 || code === 2) return "partly-cloudy";
  if (code === 3) return "cloudy";
  if (code === 45 || code === 48) return "fog";
  if (code >= 51 && code <= 57) return "drizzle";
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return "rain";
  if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) return "snow";
  if (code >= 95 && code <= 99) return "thunderstorm";
  // Unknown or unmapped codes read as cloudy rather than throwing.
  return "cloudy";
}