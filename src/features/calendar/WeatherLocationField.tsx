import { useEffect, useState } from "react";
import { SettingsInput } from "../../components/settings/SettingsInput";
import { SettingsLinkButton } from "../../components/settings/SettingsLinkButton";
import { useTranslation } from "../../i18n";
import { geocodePlace, type GeocodedPlace } from "./api";
import "./WeatherLocationField.css";

export type WeatherLocation = { name: string; latitude: number; longitude: number };

type SearchState =
  | { status: "idle" | "searching" | "empty" }
  | { status: "results"; places: GeocodedPlace[] };

/**
 * Searches Open-Meteo geocoding for a city and saves the pick as the weather location. The query
 * is debounced; an in-flight search is aborted when the query changes or the field unmounts.
 */
export function WeatherLocationField({
  location,
  onChange,
}: {
  location: WeatherLocation | null;
  onChange: (location: WeatherLocation | null) => void;
}) {
  const t = useTranslation();
  const text = t.calendarWidget;
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState<SearchState>({ status: "idle" });

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setSearch({ status: "idle" });
      return;
    }
    const controller = new AbortController();
    setSearch({ status: "searching" });
    const timer = window.setTimeout(() => {
      geocodePlace(trimmed, controller.signal)
        .then((places) => setSearch(places.length ? { status: "results", places } : { status: "empty" }))
        .catch((error: unknown) => {
          if (controller.signal.aborted) return;
          console.error("geocoding failed", error);
          setSearch({ status: "empty" });
        });
    }, 400);
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [query]);

  const pick = (place: GeocodedPlace) => {
    onChange({ name: place.name, latitude: place.latitude, longitude: place.longitude });
    setQuery("");
    setSearch({ status: "idle" });
  };

  return (
    <div className="weather-location">
      <SettingsInput
        value={query}
        placeholder={text.locationPlaceholder}
        aria-label={text.locationLabel}
        onChange={(event) => setQuery(event.currentTarget.value)}
      />
      {search.status === "searching" && <p className="weather-location__hint">{text.searching}</p>}
      {search.status === "empty" && <p className="weather-location__hint">{text.noResults}</p>}
      {search.status === "results" && (
        <ul className="weather-location__results">
          {search.places.map((place) => (
            <li key={`${place.name}-${place.latitude}-${place.longitude}`}>
              <button type="button" className="weather-location__result" onClick={() => pick(place)}>
                <span className="weather-location__name">{place.name}</span>
                {place.detail && <span className="weather-location__detail">{place.detail}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="weather-location__current">
        {location ? text.currentLocation(location.name) : text.noLocation}
        {location && (
          <SettingsLinkButton onClick={() => onChange(null)}>{text.clearLocation}</SettingsLinkButton>
        )}
      </p>
    </div>
  );
}