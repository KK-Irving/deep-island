//! System load readings (CPU, memory, battery) via Win32. The only `unsafe` is here; callers
//! get plain numbers. CPU use is a delta between successive GetSystemTimes samples, so the first
//! read returns 0 until there are two points to compare.

use std::sync::{Mutex, PoisonError};

use windows::Win32::{
    Foundation::FILETIME,
    System::{
        Power::{GetSystemPowerStatus, SYSTEM_POWER_STATUS},
        SystemInformation::{GlobalMemoryStatusEx, MEMORYSTATUSEX},
        Threading::GetSystemTimes,
    },
};

/// A point-in-time reading of the whole system's load.
#[derive(Clone, Copy, Default)]
pub(crate) struct SystemLoad {
    /// Whole-system CPU use, 0–100, over the interval since the previous read (0 on the first).
    pub(crate) cpu_percent: f64,
    /// Physical memory in use, 0–100.
    pub(crate) memory_percent: f64,
    pub(crate) memory_used_bytes: u64,
    pub(crate) memory_total_bytes: u64,
    /// Battery charge 0–100, or None on a desktop with no battery.
    pub(crate) battery_percent: Option<u8>,
    /// Whether AC power is connected; None when unknown.
    pub(crate) on_ac_power: Option<bool>,
}

#[derive(Clone, Copy)]
struct CpuSample {
    idle: u64,
    busy: u64,
}

/// CPU use between two samples, 0–100; 0 when no time elapsed. Pure, so it is unit-tested.
fn cpu_delta_percent(previous: CpuSample, current: CpuSample) -> f64 {
    let idle_delta = current.idle.saturating_sub(previous.idle) as f64;
    let busy_delta = current.busy.saturating_sub(previous.busy) as f64;
    let total = idle_delta + busy_delta;
    if total <= 0.0 {
        0.0
    } else {
        (busy_delta / total * 100.0).clamp(0.0, 100.0)
    }
}

static PREVIOUS_CPU: Mutex<Option<CpuSample>> = Mutex::new(None);

fn filetime_to_u64(time: FILETIME) -> u64 {
    ((time.dwHighDateTime as u64) << 32) | time.dwLowDateTime as u64
}

/// The current CPU sample, or None when the kernel call fails.
fn read_cpu_sample() -> Option<CpuSample> {
    let mut idle = FILETIME::default();
    let mut kernel = FILETIME::default();
    let mut user = FILETIME::default();
    // SAFETY: the three FILETIME outputs are valid, writable locals held for the call.
    let ok = unsafe { GetSystemTimes(Some(&mut idle), Some(&mut kernel), Some(&mut user)) }.is_ok();
    if !ok {
        return None;
    }
    let idle_ticks = filetime_to_u64(idle);
    // Kernel time includes idle time; busy is everything minus idle.
    let total = filetime_to_u64(kernel).saturating_add(filetime_to_u64(user));
    let busy = total.saturating_sub(idle_ticks);
    Some(CpuSample { idle: idle_ticks, busy })
}

/// CPU use since the previous call, 0–100; 0 on the first call or when two samples match.
fn cpu_percent() -> f64 {
    let Some(current) = read_cpu_sample() else {
        return 0.0;
    };
    let mut guard = PREVIOUS_CPU.lock().unwrap_or_else(PoisonError::into_inner);
    let percent = match *guard {
        Some(previous) => cpu_delta_percent(previous, current),
        None => 0.0,
    };
    *guard = Some(current);
    percent
}

fn memory_status() -> Option<(f64, u64, u64)> {
    let mut status = MEMORYSTATUSEX {
        dwLength: size_of::<MEMORYSTATUSEX>() as u32,
        ..Default::default()
    };
    // SAFETY: dwLength is set and status is a writable local held for the call.
    unsafe { GlobalMemoryStatusEx(&mut status) }.ok()?;
    let total = status.ullTotalPhys;
    let available = status.ullAvailPhys;
    let used = total.saturating_sub(available);
    let percent = if total == 0 { 0.0 } else { used as f64 / total as f64 * 100.0 };
    Some((percent, used, total))
}

fn battery_status() -> (Option<u8>, Option<bool>) {
    let mut status = SYSTEM_POWER_STATUS::default();
    // SAFETY: status is a writable local held for the call.
    if unsafe { GetSystemPowerStatus(&mut status) }.is_err() {
        return (None, None);
    }
    // BatteryLifePercent is 0–100, or 255 (unknown). No battery sets the "no system battery" flag.
    let no_battery = status.BatteryFlag & 128 != 0;
    let percent = if no_battery || status.BatteryLifePercent > 100 {
        None
    } else {
        Some(status.BatteryLifePercent)
    };
    // ACLineStatus: 0 offline, 1 online, 255 unknown.
    let on_ac = match status.ACLineStatus {
        0 => Some(false),
        1 => Some(true),
        _ => None,
    };
    (percent, on_ac)
}

/// Read the current system load. Safe for callers; all `unsafe` is contained here.
pub(crate) fn read_system_load() -> SystemLoad {
    let (memory_percent, memory_used_bytes, memory_total_bytes) =
        memory_status().unwrap_or((0.0, 0, 0));
    let (battery_percent, on_ac_power) = battery_status();
    SystemLoad {
        cpu_percent: cpu_percent(),
        memory_percent,
        memory_used_bytes,
        memory_total_bytes,
        battery_percent,
        on_ac_power,
    }
}

#[cfg(test)]
mod tests {
    use super::{cpu_delta_percent, CpuSample};

    #[test]
    fn fully_busy_interval_reads_one_hundred() {
        let previous = CpuSample { idle: 100, busy: 100 };
        let current = CpuSample { idle: 100, busy: 200 };
        assert_eq!(cpu_delta_percent(previous, current), 100.0);
    }

    #[test]
    fn fully_idle_interval_reads_zero() {
        let previous = CpuSample { idle: 100, busy: 100 };
        let current = CpuSample { idle: 200, busy: 100 };
        assert_eq!(cpu_delta_percent(previous, current), 0.0);
    }

    #[test]
    fn half_busy_interval_reads_fifty() {
        let previous = CpuSample { idle: 0, busy: 0 };
        let current = CpuSample { idle: 50, busy: 50 };
        assert_eq!(cpu_delta_percent(previous, current), 50.0);
    }

    #[test]
    fn no_elapsed_time_reads_zero_rather_than_dividing_by_zero() {
        let sample = CpuSample { idle: 500, busy: 500 };
        assert_eq!(cpu_delta_percent(sample, sample), 0.0);
    }

    #[test]
    fn counters_going_backwards_do_not_panic_or_exceed_the_range() {
        let previous = CpuSample { idle: 1000, busy: 1000 };
        let current = CpuSample { idle: 0, busy: 0 };
        let percent = cpu_delta_percent(previous, current);
        assert!((0.0..=100.0).contains(&percent));
    }
}
