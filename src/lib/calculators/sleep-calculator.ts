export type SleepMode = "wake-at" | "sleep-at";
export type Meridiem = "AM" | "PM";

export interface SleepInput {
  mode: SleepMode;
  hour: string;
  minute: string;
  meridiem: Meridiem;
  latencyMinutes: string;
}

export type SleepField = "hour" | "minute" | "latencyMinutes";

export interface SleepCycleOption {
  cycles: number;
  sleepHours: number;
  timeFormatted: string;
  recommended: boolean;
}

export interface SleepResult {
  targetTimeFormatted: string;
  latencyMinutes: number;
  options: SleepCycleOption[];
  primaryOption: SleepCycleOption;
  formulaSummary: string;
}

export type SleepResponse =
  | { ok: true; result: SleepResult }
  | { ok: false; field: SleepField; error: string };

const CYCLE_MINUTES = 90;

function parseIntRange(
  raw: string,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 32 || !/^\d+$/.test(trimmed)) {
    return { ok: false, error: `Enter a whole number for ${label}.` };
  }
  const n = Number(trimmed);
  if (!Number.isInteger(n) || n < min || n > max) {
    return { ok: false, error: `${label} must be between ${min} and ${max}.` };
  }
  return { ok: true, value: n };
}

export function formatMinutesAsClock(totalMinutes: number): string {
  const wrapped = ((totalMinutes % 1440) + 1440) % 1440;
  const h24 = Math.floor(wrapped / 60);
  const m = wrapped % 60;
  const meridiem: Meridiem = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${meridiem}`;
}

export function calculateSleepCycles(input: SleepInput): SleepResponse {
  const hourParsed = parseIntRange(input.hour, "Hour", 1, 12);
  if (!hourParsed.ok) return { ok: false, field: "hour", error: hourParsed.error };

  const minParsed = parseIntRange(input.minute, "Minute", 0, 59);
  if (!minParsed.ok) return { ok: false, field: "minute", error: minParsed.error };

  const latencyParsed = parseIntRange(input.latencyMinutes, "Time to fall asleep", 0, 60);
  if (!latencyParsed.ok) {
    return { ok: false, field: "latencyMinutes", error: latencyParsed.error };
  }

  let h24 = hourParsed.value % 12;
  if (input.meridiem === "PM") h24 += 12;
  const targetMinutes = h24 * 60 + minParsed.value;
  const targetTimeFormatted = formatMinutesAsClock(targetMinutes);

  const cycleCounts = input.mode === "wake-at" ? [6, 5, 4, 3] : [3, 4, 5, 6];
  const options: SleepCycleOption[] = cycleCounts.map((cycles) => {
    const totalSleepMin = cycles * CYCLE_MINUTES;
    const offsetMin = totalSleepMin + latencyParsed.value;
    const resultMin =
      input.mode === "wake-at" ? targetMinutes - offsetMin : targetMinutes + offsetMin;

    return {
      cycles,
      sleepHours: totalSleepMin / 60,
      timeFormatted: formatMinutesAsClock(resultMin),
      recommended: cycles === 5 || cycles === 6,
    };
  });

  const primaryOption = options.find((o) => o.cycles === 5) ?? options[0];

  return {
    ok: true,
    result: {
      targetTimeFormatted,
      latencyMinutes: latencyParsed.value,
      options,
      primaryOption,
      formulaSummary:
        input.mode === "wake-at"
          ? `${targetTimeFormatted} − (Cycles × 90 min + ${latencyParsed.value} min latency)`
          : `${targetTimeFormatted} + (Cycles × 90 min + ${latencyParsed.value} min latency)`,
    },
  };
}
