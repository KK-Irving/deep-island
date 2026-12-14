//! The `get_system_load` command: a snapshot of CPU, memory and battery for the island's
//! performance widget. Readings come from `win32::system_metrics` (where the `unsafe` lives).
//!
//! GPU use is deliberately not reported: Windows exposes it only through performance counters or
//! vendor APIs that are costly and flaky to sample, so the widget shows CPU, memory and battery.

use serde::Serialize;

use crate::win32::system_metrics::read_system_load;

/// A load snapshot for the front end. Mirrors SystemLoadDto in src/features/performance/api.ts.
#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub(crate) struct SystemLoadDto {
    cpu_percent: f64,
    memory_percent: f64,
    memory_used_bytes: u64,
    memory_total_bytes: u64,
    /// 0–100, or null on a machine with no battery.
    battery_percent: Option<u8>,
    /// Whether AC power is connected; null when unknown.
    on_ac_power: Option<bool>,
}

/// A current reading of system load. CPU use is measured since the previous call, so polling on a
/// steady interval gives a stable figure; the first call after launch reports 0 for CPU.
#[tauri::command]
pub(crate) async fn get_system_load() -> Result<SystemLoadDto, String> {
    let load = read_system_load();
    Ok(SystemLoadDto {
        cpu_percent: round1(load.cpu_percent),
        memory_percent: round1(load.memory_percent),
        memory_used_bytes: load.memory_used_bytes,
        memory_total_bytes: load.memory_total_bytes,
        battery_percent: load.battery_percent,
        on_ac_power: load.on_ac_power,
    })
}

/// One decimal place is enough for a percentage the island shows as a whole number or one digit.
fn round1(value: f64) -> f64 {
    (value * 10.0).round() / 10.0
}