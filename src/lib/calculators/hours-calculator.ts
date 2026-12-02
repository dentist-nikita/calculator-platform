export type HoursCalculatorMode = "time" | "datetime";
export type HoursClockPeriod = "AM" | "PM" | "24h";

export type HoursCalculatorField =
  | "startTime"
  | "endTime"
  | "breakMinutes"
  | "startDate"
  | "endDate";

export interface HoursCalculatorInput {
  mode: HoursCalculatorMode;
  startDate: string;
  startTime: string;
  startPeriod: HoursClockPeriod;
  endDate: string;
  endTime: string;
  endPeriod: HoursClockPeriod;
  breakMinutes: string;
}

export interface HoursCalculatorResult {
  mode: HoursCalculatorMode;
  days: number;
  hours: number;
  minutes: number;
  totalMinutes: number;
  decimalHours: number;
  breakMinutesDeducted: number;
  crossedMidnight: boolean;
}

export type HoursCalculatorCalculationResult =
  | { ok: true; result: HoursCalculatorResult }
  | { ok: false; field: HoursCalculatorField; error: string };

const MAX_INPUT_LENGTH = 32;

export function parseTimeOfDayMinutes(
  raw: string,
  period: HoursClockPeriod,
  field: HoursCalculatorField,
  label: string,
): { ok: true; minutes: number } | { ok: false; field: HoursCalculatorField; error: string } {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { ok: false, field, error: `Enter ${label.toLowerCase()} (e.g. 8:30).` };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }

  const match = /^(\d{1,2}):(\d{2})$/.exec(trimmed);
  if (!match) {
    return {
      ok: false,
      field,
      error: `${label} must be formatted as H:MM or HH:MM (e.g. 8:30).`,
    };
  }

  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (minute < 0 || minute > 59) {
    return { ok: false, field, error: `${label} minutes must be between 00 and 59.` };
  }

  if (period === "24h") {
    if (hour < 0 || hour > 23) {
      return { ok: false, field, error: `${label} hour must be between 0 and 23 in 24-hour mode.` };
    }
    return { ok: true, minutes: hour * 60 + minute };
  }

  if (hour < 1 || hour > 12) {
    return { ok: false, field, error: `${label} hour must be between 1 and 12 in AM/PM mode.` };
  }
  const hour24 =
    period === "AM" ? (hour === 12 ? 0 : hour) : hour === 12 ? 12 : hour + 12;
  return { ok: true, minutes: hour24 * 60 + minute };
}

function parseIsoDateUtcMs(
  raw: string,
  field: HoursCalculatorField,
  label: string,
): { ok: true; utcMs: number } | { ok: false; field: HoursCalculatorField; error: string } {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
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
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return { ok: false, field, error: `${label} is not a valid calendar date.` };
  }
  return { ok: true, utcMs: date.getTime() };
}

function parseBreakMinutes(
  raw: string,
): { ok: true; value: number } | { ok: false; field: HoursCalculatorField; error: string } {
  const trimmed = raw.trim();
  if (trimmed === "") {
    return { ok: true, value: 0 };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, field: "breakMinutes", error: "Break minutes must be 32 characters or fewer." };
  }
  if (!/^\d+$/.test(trimmed)) {
    return {
      ok: false,
      field: "breakMinutes",
      error: "Break deduction must be a non-negative whole number of minutes.",
    };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value > 10_000) {
    return {
      ok: false,
      field: "breakMinutes",
      error: "Break deduction must be 10,000 minutes or less.",
    };
  }
  return { ok: true, value };
}

export function calculateHours(input: HoursCalculatorInput): HoursCalculatorCalculationResult {
  const startParsed = parseTimeOfDayMinutes(
    input.startTime,
    input.startPeriod,
    "startTime",
    "Start time",
  );
  if (!startParsed.ok) return startParsed;

  const endParsed = parseTimeOfDayMinutes(
    input.endTime,
    input.endPeriod,
    "endTime",
    "End time",
  );
  if (!endParsed.ok) return endParsed;

  const breakParsed = parseBreakMinutes(input.breakMinutes);
  if (!breakParsed.ok) return breakParsed;

  let grossMinutes = 0;
  let crossedMidnight = false;

  if (input.mode === "time") {
    if (endParsed.minutes < startParsed.minutes) {
      grossMinutes = endParsed.minutes + 1440 - startParsed.minutes;
      crossedMidnight = true;
    } else {
      grossMinutes = endParsed.minutes - startParsed.minutes;
    }
  } else {
    const startDateParsed = parseIsoDateUtcMs(input.startDate, "startDate", "Start date");
    if (!startDateParsed.ok) return startDateParsed;
    const endDateParsed = parseIsoDateUtcMs(input.endDate, "endDate", "End date");
    if (!endDateParsed.ok) return endDateParsed;

    const startTotalMs = startDateParsed.utcMs + startParsed.minutes * 60_000;
    const endTotalMs = endDateParsed.utcMs + endParsed.minutes * 60_000;
    if (endTotalMs < startTotalMs) {
      return {
        ok: false,
        field: "endDate",
        error: "End date and time must be on or after start date and time.",
      };
    }
    grossMinutes = Math.round((endTotalMs - startTotalMs) / 60_000);
  }

  if (breakParsed.value > grossMinutes) {
    return {
      ok: false,
      field: "breakMinutes",
      error: "Break deduction cannot exceed the total elapsed duration.",
    };
  }

  const netMinutes = grossMinutes - breakParsed.value;
  const days = Math.floor(netMinutes / 1440);
  const remAfterDays = netMinutes % 1440;
  const hours = Math.floor(remAfterDays / 60);
  const minutes = remAfterDays % 60;

  return {
    ok: true,
    result: {
      mode: input.mode,
      days,
      hours,
      minutes,
      totalMinutes: netMinutes,
      decimalHours: netMinutes / 60,
      breakMinutesDeducted: breakParsed.value,
      crossedMidnight,
    },
  };
}
