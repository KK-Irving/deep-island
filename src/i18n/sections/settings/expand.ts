export type SettingsExpandText = {
  title: string;
  trigger: string;
  click: string;
  hover: string;
  /** (A) Seconds after the cursor leaves the open island before it collapses. */
  autoCollapse: string;
  autoCollapseHint: string;
  /** (B) Seconds the collapsed island idles before it tucks into a line. */
  tuckDelay: string;
  tuckDelayHint: string;
  /** Unit after the number fields. */
  secondsUnit: string;
  /** Slide a tucked island out when a song starts or the track changes. */
  revealOnPlayback: string;
  revealOnPlaybackHint: string;
};

export const zhCN: SettingsExpandText = {
  title: "岛屿",
  trigger: "展开方式",
  click: "点击",
  hover: "鼠标悬停",
  autoCollapse: "展开后自动收起",
  autoCollapseHint: "鼠标离开展开的岛屿多少秒后收回成小岛；填 0 不自动收起。",
  tuckDelay: "收起后贴边成细线",
  tuckDelayHint: "收起的小岛闲置多少秒后缩到屏幕顶部，只剩一条线。",
  secondsUnit: "秒",
  revealOnPlayback: "播放时弹出",
  revealOnPlaybackHint: "开始播放或切歌时，把贴边收起的小岛滑出来一下。",
};

export const en: SettingsExpandText = {
  title: "Island",
  trigger: "Open the island by",
  click: "Click",
  hover: "Hover",
  autoCollapse: "Collapse the open island",
  autoCollapseHint: "Seconds after the cursor leaves the open island before it collapses; 0 keeps it open.",
  tuckDelay: "Tuck the collapsed island",
  tuckDelayHint: "Seconds the collapsed island sits idle before it slides up into a thin line.",
  secondsUnit: "s",
  revealOnPlayback: "Pop out on playback",
  revealOnPlaybackHint: "Slide a tucked island out when a song starts or the track changes.",
};
