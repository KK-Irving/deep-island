// Reading saved settings, part 3 (normalizeSettings in settings.ts): behaviour and modules.
import { normalizeLyricsSettings } from "../media/lyrics/lyricsSettings.ts";
import { DEFAULT_SETTINGS } from "./settingsDefaults.ts";
import { normalizeOrder } from "../../utils/order.ts";
import { AUTO_COLLAPSE_SECONDS, TUCK_DELAY_SECONDS, COLLAPSED_ITEMS, COLLAPSED_SLOTS, PAGE_DOTS, SHELF_CLEANUP_DAYS, oneOf } from "./settingsLimits.ts";
import type { IslandSettings, LegacyIslandSettings } from "./types";
import { CLOCK_STYLES } from "../clock/clockFormat.ts";
import { normalizeCountdownTarget } from "../countdown/countdownMath.ts";
import { POMODORO_MINUTES } from "../pomodoro/pomodoroTimer.ts";

/** Todos, tucking and opening, module switches, the file shelf and lyrics. */
export function normalizeBehaviorSettings(settings: LegacyIslandSettings | null | undefined) {
  const autoTuck = settings?.autoTuck === true;
  return {
    positionLocked: settings?.positionLocked === true,
    carryOverIncompleteTodos:
      typeof settings?.carryOverIncompleteTodos === "boolean"
        ? settings.carryOverIncompleteTodos
        : DEFAULT_SETTINGS.carryOverIncompleteTodos,
    todoTimerEnabled: typeof settings?.todoTimerEnabled === "boolean"
      ? settings.todoTimerEnabled : DEFAULT_SETTINGS.todoTimerEnabled,
    // Unversioned false was written by the removed setting, rather than chosen by users.
    todoReorderVersion: 1,
    enableTodoReorder: settings?.todoReorderVersion === 1
      && typeof settings.enableTodoReorder === "boolean" ? settings.enableTodoReorder : true,
    autoTuck,
    // Saved before this was a setting: an open panel closed only when the island tucked after
    // idling, so it keeps closing after that delay, or never with tucking off.
    autoCollapseSeconds: wholeSeconds(settings?.autoCollapseSeconds, AUTO_COLLAPSE_SECONDS, autoTuck ? AUTO_COLLAPSE_SECONDS.default : 0),
    tuckDelaySeconds: wholeSeconds(settings?.tuckDelaySeconds, TUCK_DELAY_SECONDS, TUCK_DELAY_SECONDS.default),
    // Game mode: on unless turned off. Tucking while full screen stays at its default (off).
    gameDoNotDisturb: settings?.gameDoNotDisturb !== false,
    // Reveal on playback defaults off: only an explicit true turns it on.
    revealOnPlayback: settings?.revealOnPlayback === true,
    expandTrigger: settings?.expandTrigger === "hover" ? "hover" : "click",
    // Module switches: anything but an explicit false keeps the module on.
    todoEnabled: settings?.todoEnabled !== false,
    musicEnabled: settings?.musicEnabled !== false,
    agentStatusEnabled: settings?.agentStatusEnabled !== false,
    agentTitleEnabled: settings?.agentTitleEnabled !== false,
    shelfEnabled: settings?.shelfEnabled !== false,
    translationEnabled: settings?.translationEnabled !== false,
    // New widget pages default off: only an explicit true turns the clock on.
    clockEnabled: settings?.clockEnabled === true,
    clockStyle: oneOf(CLOCK_STYLES, settings?.clockStyle, DEFAULT_SETTINGS.clockStyle),
    countdownEnabled: settings?.countdownEnabled === true,
    ...countdownFields(settings),
    focusEnabled: settings?.focusEnabled === true,
    focusDefaultMinutes: oneOf(POMODORO_MINUTES, settings?.focusDefaultMinutes, DEFAULT_SETTINGS.focusDefaultMinutes),
    calendarEnabled: settings?.calendarEnabled === true,
    ...weatherLocationFields(settings),
    performanceEnabled: settings?.performanceEnabled === true,
    shelfAutoCleanupDays: oneOf(SHELF_CLEANUP_DAYS, settings?.shelfAutoCleanupDays, DEFAULT_SETTINGS.shelfAutoCleanupDays),
    ...normalizeLyricsSettings(settings),
    mailEnabled: settings?.mailEnabled !== false,
    collapsedPriority: normalizeOrder(settings?.collapsedPriority, COLLAPSED_ITEMS),
    collapsedShowCover: settings?.collapsedShowCover === true,
    collapsedLayout: normalizeOrder(settings?.collapsedLayout, COLLAPSED_SLOTS),
    pageOrder: normalizeOrder(settings?.pageOrder, PAGE_DOTS),
  } satisfies Partial<IslandSettings>;
}

/** A typed-in number of seconds, rounded and kept within its range; anything else falls back. */
function wholeSeconds(value: unknown, range: { min: number; max: number }, fallback: number) {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.min(range.max, Math.max(range.min, Math.round(value)));
}

/** The countdown's saved target day, title and reminder, each repaired to a usable value. */
function countdownFields(settings: LegacyIslandSettings | null | undefined) {
  const target = normalizeCountdownTarget({ date: settings?.countdownDate, title: settings?.countdownTitle });
  return {
    countdownDate: target.date,
    countdownTitle: target.title,
    countdownReminder: settings?.countdownReminder === true,
  } satisfies Partial<IslandSettings>;
}

/** The saved weather location: a name with in-range coordinates, or cleared when either is unusable. */
function weatherLocationFields(settings: LegacyIslandSettings | null | undefined) {
  const name = typeof settings?.weatherLocationName === "string" ? settings.weatherLocationName.slice(0, 80) : "";
  const latitude = Number(settings?.weatherLatitude);
  const longitude = Number(settings?.weatherLongitude);
  const valid = name !== "" && Number.isFinite(latitude) && Number.isFinite(longitude)
    && latitude >= -90 && latitude <= 90 && longitude >= -180 && longitude <= 180;
  if (!valid) return { weatherLocationName: "", weatherLatitude: 0, weatherLongitude: 0 } satisfies Partial<IslandSettings>;
  return { weatherLocationName: name, weatherLatitude: latitude, weatherLongitude: longitude } satisfies Partial<IslandSettings>;
}
