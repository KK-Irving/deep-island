export type PerformanceText = {
  /** The performance page's name and its dot tip. */
  title: string;
  loading: string;
  error: string;
  cpu: string;
  memory: string;
  /** The used / total line under memory. */
  memoryDetail: (used: string, total: string) => string;
  battery: string;
  charging: string;
  /** Settings: enabling the performance widget. */
  enable: string;
  settingsTitle: string;
};

export const zhCN: PerformanceText = {
  title: "性能",
  loading: "正在读取…",
  error: "读取失败",
  cpu: "CPU",
  memory: "内存",
  memoryDetail: (used, total) => `${used} / ${total}`,
  battery: "电量",
  charging: "充电中",
  enable: "启用性能监控",
  settingsTitle: "性能",
};

export const en: PerformanceText = {
  title: "Performance",
  loading: "Reading…",
  error: "Could not read",
  cpu: "CPU",
  memory: "Memory",
  memoryDetail: (used, total) => `${used} / ${total}`,
  battery: "Battery",
  charging: "Charging",
  enable: "Enable performance monitoring",
  settingsTitle: "Performance",
};