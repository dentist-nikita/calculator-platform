export type TimeDurationMode = "time" | "datetime";
export type DurationClockPeriod = "AM" | "PM" | "24h";

export type TimeDurationField =
  | "startDate"
  | "startHour"
  | "startMinute"
  | "startSecond"
  | "endDate"
  | "endHour"
  | "endMinute"
  | "endSecond";

export interface TimeDurationInput {
  mode: TimeDurationMode;
  startDate: string;
  startHour: string;
  startMinute: string;
  startSecond: string;
  startPeriod: DurationClockPeriod;
  endDate: string;
  endHour: string;
  endMinute: string;
  endSecond: string;
  endPeriod: DurationClockPeriod;
}

export interface TimeDurationResult {
  mode: TimeDurationMode;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
  crossedMidnight: boolean;
}

export type TimeDurationCalculationResult =
  | { ok: true; result: TimeDurationResult }
  | { ok: false; field: TimeDurationField; error: string };

const MAX_INPUT_LENGTH = 32;

function parseClockPart(
  raw: string,
  field: TimeDurationField,
  label: string,
  min: number,
  max: number,
  allowEmptyZero: boolean = false,
): { ok: true; value: number } | { ok: false; field: TimeDurationField; error: string } {
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (allowEmptyZero) return { ok: true, value: 0 };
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

function toSecondsSinceMidnight(hour: number, minute: number, second: number, period: DurationClockPeriod): number {
  let h24 = hour;
  if (period === "AM") {
    h24 = hour === 12 ? 0 : hour;
  } else if (period === "PM") {
    h24 = hour === 12 ? 12 : hour + 12;
  }
  return h24 * 3600 + minute * 60 + second;
}

function parseIsoDateUtcSec(
  raw: string,
  field: TimeDurationField,
  label: string,
): { ok: true; utcSeconds: number } | { ok: false; field: TimeDurationField; error: string } {
  const trimmed = raw.trim();
  if (trimmed === "") {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) {
    return { ok: false, field, error: `${label} must be a valid YYYY-MM-DD date.` };
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1800 || year > 2200) {
    return { ok: false, field, error: `${label} year must be between 1800 and 2200.` };
  }
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() !== month - 1 ||
    dt.getUTCDate() !== day
  ) {
    return { ok: false, field, error: `${label} is not a valid calendar date.` };
  }
  return { ok: true, utcSeconds: Math.floor(dt.getTime() / 1000) };
}

export function calculateTimeDuration(input: TimeDurationInput): TimeDurationCalculationResult {
  const sMinH = input.startPeriod === "24h" ? 0 : 1;
  const sMaxH = input.startPeriod === "24h" ? 23 : 12;
  const sh = parseClockPart(input.startHour, "startHour", "Start hour", sMinH, sMaxH);
  if (!sh.ok) return sh;
  const sm = parseClockPart(input.startMinute, "startMinute", "Start minute", 0, 59, true);
  if (!sm.ok) return sm;
  const ss = parseClockPart(input.startSecond, "startSecond", "Start second", 0, 59, true);
  if (!ss.ok) return ss;

  const eMinH = input.endPeriod === "24h" ? 0 : 1;
  const eMaxH = input.endPeriod === "24h" ? 23 : 12;
  const eh = parseClockPart(input.endHour, "endHour", "End hour", eMinH, eMaxH);
  if (!eh.ok) return eh;
  const em = parseClockPart(input.endMinute, "endMinute", "End minute", 0, 59, true);
  if (!em.ok) return em;
  const es = parseClockPart(input.endSecond, "endSecond", "End second", 0, 59, true);
  if (!es.ok) return es;

  const startTodSec = toSecondsSinceMidnight(sh.value, sm.value, ss.value, input.startPeriod);
  const endTodSec = toSecondsSinceMidnight(eh.value, em.value, es.value, input.endPeriod);

  let totalSeconds = 0;
  let crossedMidnight = false;

  if (input.mode === "time") {
    if (endTodSec < startTodSec) {
      totalSeconds = endTodSec + 86400 - startTodSec;
      crossedMidnight = true;
    } else {
      totalSeconds = endTodSec - startTodSec;
    }
  } else {
    const sd = parseIsoDateUtcSec(input.startDate, "startDate", "Start date");
    if (!sd.ok) return sd;
    const ed = parseIsoDateUtcSec(input.endDate, "endDate", "End date");
    if (!ed.ok) return ed;

    const startTotal = sd.utcSeconds + startTodSec;
    const endTotal = ed.utcSeconds + endTodSec;
    if (endTotal < startTotal) {
      return {
        ok: false,
        field: "endDate",
        error: "End date and time must be on or after start date and time.",
      };
    }
    totalSeconds = endTotal - startTotal;
  }

  const days = Math.floor(totalSeconds / 86400);
  const remAfterDays = totalSeconds % 86400;
  const hours = Math.floor(remAfterDays / 3600);
  const remAfterHours = remAfterDays % 3600;
  const minutes = Math.floor(remAfterHours / 60);
  const seconds = remAfterHours % 60;

  return {
    ok: true,
    result: {
      mode: input.mode,
      days,
      hours,
      minutes,
      seconds,
      totalHours: totalSeconds / 3600,
      totalMinutes: totalSeconds / 60,
      totalSeconds,
      crossedMidnight,
    },
  };
}
