export type PomodoroText = {
  /** The focus-timer page's name and its dot tip. */
  title: string;
  /** N-minute session button, and the picker's label. */
  minutes: (minutes: number) => string;
  lengthLabel: string;
  pause: string;
  resume: string;
  reset: string;
  /** Settings: enabling the focus-timer widget. */
  enable: string;
  settingsTitle: string;
  /** Settings: the default session length picker label. */
  defaultLengthLabel: string;
};

export const zhCN: PomodoroText = {
  title: "番茄钟",
  minutes: (minutes) => `${minutes} 分钟`,
  lengthLabel: "选择专注时长",
  pause: "暂停",
  resume: "继续",
  reset: "重置",
  enable: "启用番茄钟",
  settingsTitle: "番茄钟",
  defaultLengthLabel: "默认时长",
};

export const en: PomodoroText = {
  title: "Focus timer",
  minutes: (minutes) => `${minutes} min`,
  lengthLabel: "Choose a focus length",
  pause: "Pause",
  resume: "Resume",
  reset: "Reset",
  enable: "Enable the focus timer",
  settingsTitle: "Focus timer",
  defaultLengthLabel: "Default length",
};