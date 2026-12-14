import { invoke } from "@tauri-apps/api/core";

/** A system-load snapshot. Mirrors SystemLoadDto in src-tauri/src/system/performance.rs. */
export type SystemLoad = {
  cpuPercent: number;
  memoryPercent: number;
  memoryUsedBytes: number;
  memoryTotalBytes: number;
  /** 0–100, or null on a machine with no battery. */
  batteryPercent: number | null;
  /** Whether AC power is connected; null when unknown. */
  onAcPower: boolean | null;
};

const GET_SYSTEM_LOAD = "get_system_load";

/** Read the current CPU, memory and battery load (src-tauri/src/system/performance.rs). */
export function getSystemLoad(): Promise<SystemLoad> {
  return invoke<SystemLoad>(GET_SYSTEM_LOAD);
}