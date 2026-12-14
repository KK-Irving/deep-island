export type CountdownText = {
  /** The countdown page's name and its dot tip. */
  title: string;
  /** No target day set yet. */
  empty: string;
  /** The day itself. */
  today: string;
  /** N days until the target (N > 0). */
  daysLeft: (days: number) => string;
  /** N days since the target passed (N > 0). */
  daysSince: (days: number) => string;
  /** The target line: a date and its weekday. */
  targetDate: (date: string, weekday: string) => string;
  /** Settings: enabling the countdown widget. */
  enable: string;
  /** Settings group title. */
  settingsTitle: string;
  /** Settings: the target-date field label. */
  dateLabel: string;
  /** Settings: the title field label. */
  titleLabel: string;
  /** Settings: placeholder for the title field. */
  titlePlaceholder: string;
  /** Settings: the due-reminder toggle. */
  reminder: string;
  reminderDescription: string;
};

export const zhCN: CountdownText = {
  title: "倒数日",
  empty: "在设置里选一个目标日期",
  today: "就是今天",
  daysLeft: (days) => (days === 1 ? "天后" : "天后"),
  daysSince: (days) => (days === 1 ? "天前" : "天前"),
  targetDate: (date, weekday) => `${date} ${weekday}`,
  enable: "启用倒数日",
  settingsTitle: "倒数日",
  dateLabel: "目标日期",
  titleLabel: "标题",
  titlePlaceholder: "例如：项目上线",
  reminder: "到期当天提醒",
  reminderDescription: "目标日期当天，在岛上弹出一次提醒。",
};

export const en: CountdownText = {
  title: "Countdown",
  empty: "Pick a target date in settings",
  today: "Today",
  daysLeft: (days) => (days === 1 ? "day left" : "days left"),
  daysSince: (days) => (days === 1 ? "day ago" : "days ago"),
  targetDate: (date, weekday) => `${date} · ${weekday}`,
  enable: "Enable the countdown",
  settingsTitle: "Countdown",
  dateLabel: "Target date",
  titleLabel: "Title",
  titlePlaceholder: "e.g. Launch day",
  reminder: "Remind me on the day",
  reminderDescription: "Pop up once on the island on the target date.",
};