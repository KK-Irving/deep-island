import { Battery, BatteryCharging, Cpu, MemoryStick } from "lucide-react";
import { useTranslation } from "../../i18n";
import { formatBytes } from "./formatBytes";
import { usePerformance } from "./usePerformance";
import "./PerformancePanel.css";

function Meter({ percent }: { percent: number }) {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <div className="performance-meter" aria-hidden="true">
      <div className="performance-meter__fill" style={{ width: `${clamped}%` }} />
    </div>
  );
}

/** The expanded island's performance page: CPU, memory and battery, polled while open. */
export function PerformancePanel({ active }: { active: boolean }) {
  const t = useTranslation();
  const text = t.performance;
  const state = usePerformance(active);

  if (state.status !== "ready") {
    return (
      <section className="performance-panel performance-panel--muted" aria-label={text.title}>
        <p>{state.status === "error" ? text.error : text.loading}</p>
      </section>
    );
  }

  const { load } = state;
  const rows = [
    {
      key: "cpu",
      icon: <Cpu size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />,
      label: text.cpu,
      value: `${Math.round(load.cpuPercent)}%`,
      percent: load.cpuPercent,
    },
    {
      key: "memory",
      icon: <MemoryStick size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />,
      label: text.memory,
      value: `${Math.round(load.memoryPercent)}%`,
      detail: text.memoryDetail(formatBytes(load.memoryUsedBytes), formatBytes(load.memoryTotalBytes)),
      percent: load.memoryPercent,
    },
  ];

  return (
    <section className="performance-panel" aria-label={text.title}>
      {rows.map((row) => (
        <div key={row.key} className="performance-row">
          <div className="performance-row__head">
            <span className="performance-row__label">{row.icon}{row.label}</span>
            <span className="performance-row__value">{row.value}</span>
          </div>
          <Meter percent={row.percent} />
          {row.detail && <span className="performance-row__detail">{row.detail}</span>}
        </div>
      ))}
      {load.batteryPercent !== null && (
        <div className="performance-row">
          <div className="performance-row__head">
            <span className="performance-row__label">
              {load.onAcPower ? (
                <BatteryCharging size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
              ) : (
                <Battery size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
              )}
              {text.battery}
            </span>
            <span className="performance-row__value">
              {load.batteryPercent}%{load.onAcPower ? ` · ${text.charging}` : ""}
            </span>
          </div>
          <Meter percent={load.batteryPercent} />
        </div>
      )}
    </section>
  );
}