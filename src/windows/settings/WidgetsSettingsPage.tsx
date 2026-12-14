import { SettingsGroup } from "../../components/settings/SettingsGroup";
import { SettingsInput } from "../../components/settings/SettingsInput";
import { SettingsRow } from "../../components/settings/SettingsRow";
import { SettingsSelect } from "../../components/settings/SettingsSelect";
import { SettingsToggleRow } from "../../components/settings/SettingsToggleRow";
import { CLOCK_STYLES } from "../../features/clock/clockFormat";
import { MAX_COUNTDOWN_TITLE } from "../../features/countdown/countdownMath";
import { POMODORO_MINUTES } from "../../features/pomodoro/pomodoroTimer";
import { WeatherLocationField } from "../../features/calendar/WeatherLocationField";
import type { ClockStyle, IslandSettings } from "../../features/appearance/types";
import { useTranslation } from "../../i18n";

/** Settings → Widgets: the island's desktop-widget pages (clock and countdown so far). */
export function WidgetsSettingsPage({
  settings,
  onSettingsChange,
}: {
  settings: IslandSettings;
  onSettingsChange: (settings: IslandSettings) => void;
}) {
  const t = useTranslation();
  const clockStyleOptions = CLOCK_STYLES.map((style) => ({ value: style, label: t.clock.styles[style] }));
  const focusLengthOptions = POMODORO_MINUTES.map((minutes) => ({ value: String(minutes), label: t.pomodoro.minutes(minutes) }));

  return (
    <>
      <SettingsGroup title={t.clock.settingsTitle}>
        <SettingsToggleRow
          title={t.clock.enable}
          checked={settings.clockEnabled}
          onChange={(clockEnabled) => onSettingsChange({ ...settings, clockEnabled })}
        />
        {settings.clockEnabled && (
          <SettingsRow
            title={t.clock.styleLabel}
            control={
              <SettingsSelect<ClockStyle>
                value={settings.clockStyle}
                options={clockStyleOptions}
                ariaLabel={t.clock.styleLabel}
                onChange={(clockStyle) => onSettingsChange({ ...settings, clockStyle })}
              />
            }
          />
        )}
      </SettingsGroup>

      <SettingsGroup title={t.countdown.settingsTitle}>
        <SettingsToggleRow
          title={t.countdown.enable}
          checked={settings.countdownEnabled}
          onChange={(countdownEnabled) => onSettingsChange({ ...settings, countdownEnabled })}
        />
        {settings.countdownEnabled && (
          <>
            <SettingsRow title={t.countdown.dateLabel}>
              <SettingsInput
                type="date"
                value={settings.countdownDate}
                aria-label={t.countdown.dateLabel}
                onChange={(event) => onSettingsChange({ ...settings, countdownDate: event.currentTarget.value })}
              />
            </SettingsRow>
            <SettingsRow title={t.countdown.titleLabel}>
              <SettingsInput
                value={settings.countdownTitle}
                maxLength={MAX_COUNTDOWN_TITLE}
                placeholder={t.countdown.titlePlaceholder}
                aria-label={t.countdown.titleLabel}
                onChange={(event) => onSettingsChange({ ...settings, countdownTitle: event.currentTarget.value })}
              />
            </SettingsRow>
            <SettingsToggleRow
              title={t.countdown.reminder}
              description={t.countdown.reminderDescription}
              checked={settings.countdownReminder}
              onChange={(countdownReminder) => onSettingsChange({ ...settings, countdownReminder })}
            />
          </>
        )}
      </SettingsGroup>

      <SettingsGroup title={t.pomodoro.settingsTitle}>
        <SettingsToggleRow
          title={t.pomodoro.enable}
          checked={settings.focusEnabled}
          onChange={(focusEnabled) => onSettingsChange({ ...settings, focusEnabled })}
        />
        {settings.focusEnabled && (
          <SettingsRow
            title={t.pomodoro.defaultLengthLabel}
            control={
              <SettingsSelect<string>
                value={String(settings.focusDefaultMinutes)}
                options={focusLengthOptions}
                ariaLabel={t.pomodoro.defaultLengthLabel}
                onChange={(value) => onSettingsChange({ ...settings, focusDefaultMinutes: Number(value) })}
              />
            }
          />
        )}
      </SettingsGroup>

      <SettingsGroup title={t.calendarWidget.settingsTitle}>
        <SettingsToggleRow
          title={t.calendarWidget.enable}
          checked={settings.calendarEnabled}
          onChange={(calendarEnabled) => onSettingsChange({ ...settings, calendarEnabled })}
        />
        {settings.calendarEnabled && (
          <SettingsRow title={t.calendarWidget.locationLabel}>
            <WeatherLocationField
              location={settings.weatherLocationName
                ? { name: settings.weatherLocationName, latitude: settings.weatherLatitude, longitude: settings.weatherLongitude }
                : null}
              onChange={(location) => onSettingsChange({
                ...settings,
                weatherLocationName: location?.name ?? "",
                weatherLatitude: location?.latitude ?? 0,
                weatherLongitude: location?.longitude ?? 0,
              })}
            />
          </SettingsRow>
        )}
      </SettingsGroup>

      <SettingsGroup title={t.performance.settingsTitle}>
        <SettingsToggleRow
          title={t.performance.enable}
          checked={settings.performanceEnabled}
          onChange={(performanceEnabled) => onSettingsChange({ ...settings, performanceEnabled })}
        />
      </SettingsGroup>
    </>
  );
}
