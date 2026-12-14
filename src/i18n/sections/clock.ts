export type ClockText = {
  /** The clock page's name and its dot tip. */
  title: string;
  /** Short name on the header dot tip. */
  pageName: string;
  /** Settings: enabling the clock widget. */
  enable: string;
  /** Settings group title for the clock. */
  settingsTitle: string;
  /** Settings: the clock face picker label. */
  styleLabel: string;
  styles: {
    simple: string;
    progress: string;
    digital: string;
    date: string;
    flip: string;
    pixel: string;
  };
};

export const zhCN: ClockText = {
  title: "时钟",
  pageName: "时钟",
  enable: "启用时钟",
  settingsTitle: "时钟",
  styleLabel: "时钟样式",
  styles: {
    simple: "简约",
    progress: "进度",
    digital: "数字",
    date: "日期",
    flip: "翻页",
    pixel: "像素",
  },
};

export const en: ClockText = {
  title: "Clock",
  pageName: "Clock",
  enable: "Enable the clock",
  settingsTitle: "Clock",
  styleLabel: "Clock face",
  styles: {
    simple: "Simple",
    progress: "Progress",
    digital: "Digital",
    date: "Date",
    flip: "Flip",
    pixel: "Pixel",
  },
};