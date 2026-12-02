export type TimeCalculatorMode = "arithmetic" | "fromTime";
export type TimeOperation = "add" | "subtract";
export type ClockPeriod = "AM" | "PM" | "24h";

export type TimeCalculatorField =
  | "days1"
  | "hours1"
  | "minutes1"
  | "seconds1"
  | "days2"
  | "hours2"
  | "minutes2"
  | "seconds2"
  | "startHour"
  | "startMinute"
  | "startSecond"
  | "deltaDays"
  | "deltaHours"
  | "deltaMinutes"
  | "deltaSeconds";

export interface TimeCalculatorInput {
  mode: TimeCalculatorMode;
  operation: TimeOperation;
  // Arithmetic mode fields
  days1: string;
  hours1: string;
  minutes1: string;
  seconds1: string;
  days2: string;
  hours2: string;
  minutes2: string;
  seconds2: string;
  // From-clock-time mode fields
  startHour: string;
  startMinute: string;
  startSecond: string;
  startPeriod: ClockPeriod;
  deltaDays: string;
  deltaHours: string;
  deltaMinutes: string;
  deltaSeconds: string;
}

export interface TimeBreakdown {
  isNegative: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
  totalMinutes: number;
  totalHours: number;
  totalDays: number;
}

export interface ClockResult {
  time12h: string;
  time24h: string;
  dayOffset: number;
  dayOffsetLabel: string;
}

export interface TimeCalculatorResult {
  mode: TimeCalculatorMode;
  operation: TimeOperation;
  breakdown: TimeBreakdown;
  clockResult: ClockResult | null;
}

export type TimeCalculatorCalculationResult =
  | { ok: true; result: TimeCalculatorResult }
  | { ok: false; field: TimeCalculatorField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_COMPONENT_VALUE = 10_000_000;

function parseNonNegativeInt(
  raw: string,
  field: TimeCalculatorField,
  label: string,
  max: number = MAX_COMPONENT_VALUE,
): { ok: true; value: number } | { ok: false; field: TimeCalculatorField; error: string } {
  const trimmed = raw.trim();
  if (trimmed === "") {
    return { ok: true, value: 0 };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  if (!/^\d+$/.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a non-negative whole number.` };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value > max) {
    return { ok: false, field, error: `${label} must be ${max.toLocaleString("en-US")} or less.` };
  }
  return { ok: true, value };
}

function parseClockComponent(
  raw: string,
  field: TimeCalculatorField,
  label: string,
  min: number,
  max: number,
): { ok: true; value: number } | { ok: false; field: TimeCalculatorField; error: string } {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  if (!/^\d+$/.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a whole number.` };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < min || value > max) {
    return { ok: false, field, error: `${label} must be between ${min} and ${max}.` };
  }
  return { ok: true, value };
}

export function secondsToBreakdown(signedSeconds: number): TimeBreakdown {
  const isNegative = signedSeconds < 0;
  const abs = Math.abs(signedSeconds);
  const days = Math.floor(abs / 86400);
  const remAfterDays = abs % 86400;
  const hours = Math.floor(remAfterDays / 3600);
  const remAfterHours = remAfterDays % 3600;
  const minutes = Math.floor(remAfterHours / 60);
  const seconds = remAfterHours % 60;

  return {
    isNegative,
    days,
    hours,
    minutes,
    seconds,
    totalSeconds: signedSeconds,
    totalMinutes: signedSeconds / 60,
    totalHours: signedSeconds / 3600,
    totalDays: signedSeconds / 86400,
  };
}

function formatClockTimes(totalSecondsSinceMidnight: number): { time12h: string; time24h: string } {
  const h24 = Math.floor(totalSecondsSinceMidnight / 3600);
  const m = Math.floor((totalSecondsSinceMidnight % 3600) / 60);
  const s = totalSecondsSinceMidnight % 60;

  const pad = (n: number) => String(n).padStart(2, "0");
  const time24h = `${pad(h24)}:${pad(m)}:${pad(s)}`;

  const period = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const time12h = `${h12}:${pad(m)}:${pad(s)} ${period}`;

  return { time12h, time24h };
}

function formatDayOffsetLabel(dayOffset: number): string {
  if (dayOffset === 0) return "Same day";
  if (dayOffset === 1) return "Next day (+1 day)";
  if (dayOffset === -1) return "Previous day (-1 day)";
  if (dayOffset > 1) return `+${dayOffset.toLocaleString("en-US")} days later`;
  return `${dayOffset.toLocaleString("en-US")} days earlier`;
}

export function calculateTime(input: TimeCalculatorInput): TimeCalculatorCalculationResult {
  if (input.mode === "arithmetic") {
    const d1 = parseNonNegativeInt(input.days1, "days1", "First days");
    if (!d1.ok) return d1;
    const h1 = parseNonNegativeInt(input.hours1, "hours1", "First hours");
    if (!h1.ok) return h1;
    const m1 = parseNonNegativeInt(input.minutes1, "minutes1", "First minutes");
    if (!m1.ok) return m1;
    const s1 = parseNonNegativeInt(input.seconds1, "seconds1", "First seconds");
    if (!s1.ok) return s1;

    const d2 = parseNonNegativeInt(input.days2, "days2", "Second days");
    if (!d2.ok) return d2;
    const h2 = parseNonNegativeInt(input.hours2, "hours2", "Second hours");
    if (!h2.ok) return h2;
    const m2 = parseNonNegativeInt(input.minutes2, "minutes2", "Second minutes");
    if (!m2.ok) return m2;
    const s2 = parseNonNegativeInt(input.seconds2, "seconds2", "Second seconds");
    if (!s2.ok) return s2;

    const total1 = d1.value * 86400 + h1.value * 3600 + m1.value * 60 + s1.value;
    const total2 = d2.value * 86400 + h2.value * 3600 + m2.value * 60 + s2.value;
    const resultSeconds = input.operation === "add" ? total1 + total2 : total1 - total2;

    return {
      ok: true,
      result: {
        mode: "arithmetic",
        operation: input.operation,
        breakdown: secondsToBreakdown(resultSeconds),
        clockResult: null,
      },
    };
  }

  // fromTime mode
  const minHour = input.startPeriod === "24h" ? 0 : 1;
  const maxHour = input.startPeriod === "24h" ? 23 : 12;
  const sh = parseClockComponent(input.startHour, "startHour", "Start hour", minHour, maxHour);
  if (!sh.ok) return sh;
  const sm = parseClockComponent(input.startMinute, "startMinute", "Start minute", 0, 59);
  if (!sm.ok) return sm;
  const ss = parseClockComponent(
    input.startSecond.trim() === "" ? "0" : input.startSecond,
    "startSecond",
    "Start second",
    0,
    59,
  );
  if (!ss.ok) return ss;

  const dd = parseNonNegativeInt(input.deltaDays, "deltaDays", "Days to add/subtract");
  if (!dd.ok) return dd;
  const dh = parseNonNegativeInt(input.deltaHours, "deltaHours", "Hours to add/subtract");
  if (!dh.ok) return dh;
  const dm = parseNonNegativeInt(input.deltaMinutes, "deltaMinutes", "Minutes to add/subtract");
  if (!dm.ok) return dm;
  const ds = parseNonNegativeInt(input.deltaSeconds, "deltaSeconds", "Seconds to add/subtract");
  if (!ds.ok) return ds;

  let hour24 = sh.value;
  if (input.startPeriod === "AM") {
    hour24 = sh.value === 12 ? 0 : sh.value;
  } else if (input.startPeriod === "PM") {
    hour24 = sh.value === 12 ? 12 : sh.value + 12;
  }

  const startSeconds = hour24 * 3600 + sm.value * 60 + ss.value;
  const deltaSeconds = dd.value * 86400 + dh.value * 3600 + dm.value * 60 + ds.value;
  const rawSeconds =
    input.operation === "add" ? startSeconds + deltaSeconds : startSeconds - deltaSeconds;

  const dayOffset = Math.floor(rawSeconds / 86400);
  const timeOfDaySeconds = ((rawSeconds % 86400) + 86400) % 86400;
  const { time12h, time24h } = formatClockTimes(timeOfDaySeconds);

  return {
    ok: true,
    result: {
      mode: "fromTime",
      operation: input.operation,
      breakdown: secondsToBreakdown(deltaSeconds),
      clockResult: {
        time12h,
        time24h,
        dayOffset,
        dayOffsetLabel: formatDayOffsetLabel(dayOffset),
      },
    },
  };
}
