import { Activity, CalendarDays, Clipboard, Clock, FolderInput, Hourglass, Languages, ListChecks, Music2, Timer, type LucideIcon } from "lucide-react";
import type { PageDot } from "./types";

export const PAGE_ICONS: Record<PageDot, LucideIcon> = {
  todo: ListChecks,
  music: Music2,
  clipboard: Clipboard,
  shelf: FolderInput,
  translation: Languages,
  clock: Clock,
  countdown: Hourglass,
  focus: Timer,
  calendar: CalendarDays,
  performance: Activity,
};
