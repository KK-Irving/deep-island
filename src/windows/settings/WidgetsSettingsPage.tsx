import { SettingsGroup } from "../../components/settings/SettingsGroup";
import { SettingsRow } from "../../components/settings/SettingsRow";
import { SettingsSelect } from "../../components/settings/SettingsSelect";
import { SettingsToggleRow } from "../../components/settings/SettingsToggleRow";
import { CLOCK_STYLES } from "../../features/clock/clockFormat";
import type { ClockStyle, IslandSettings } from "../../features/appearance/types";
import { useTranslation } from "../../i18n";

/** Settings → Widgets: the island's desktop-widget pages (clock, with more to come). */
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
  );
}