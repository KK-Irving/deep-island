import { SettingsGroup } from "../../components/settings/SettingsGroup";
import { SettingsInput } from "../../components/settings/SettingsInput";
import { SettingsRow } from "../../components/settings/SettingsRow";
import { SettingsSelect } from "../../components/settings/SettingsSelect";
import { SettingsToggleRow } from "../../components/settings/SettingsToggleRow";
import { CLOCK_STYLES } from "../../features/clock/clockFormat";
import { MAX_COUNTDOWN_TITLE } from "../../features/countdown/countdownMath";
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
    </>
  );
}