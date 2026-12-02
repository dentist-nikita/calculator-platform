export interface TimeCardRowInput {
  day: string;
  from: string;
  to: string;
  breakTime: string;
}

export interface TimeCardInput {
  rows: TimeCardRowInput[];
  hourlyRate: string;
  overtimeThresholdHours: string;
  overtimeMultiplier: string;
}

export interface TimeCardRowResult {
  day: string;
  workedMinutes: number;
  decimalHours: number;
  breakMinutes: number;
  crossedMidnight: boolean;
  isDayOff: boolean;
}

export interface TimeCardResult {
  rows: TimeCardRowResult[];
  totalMinutes: number;
  totalHours: number;
  wholeHours: number;
  remainingMinutes: number;
  regularHours: number;
  overtimeHours: number;
  hourlyRate: number | null;
  regularPay: number | null;
  overtimePay: number | null;
  totalPay: number | null;
  overtimeThresholdHours: number;
  overtimeMultiplier: number;
}

export type TimeCardField =
  | `row-${number}-from`
  | `row-${number}-to`
  | `row-${number}-breakTime`
  | "hourlyRate"
  | "overtimeThresholdHours"
  | "overtimeMultiplier";

export type TimeCardCalculationResult =
  | { ok: true; result: TimeCardResult }
  | { ok: false; field: TimeCardField; error: string };

const MAX_INPUT_LENGTH = 32;

function parseFlexibleTime(
  raw: string,
  field: TimeCardField,
  label: string,
): { ok: true; minutes: number } | { ok: false; field: TimeCardField; error: string } {
  const trimmed = raw.trim();
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const match = /^(\d{1,2}):(\d{2})\s*(am|pm)?$/i.exec(trimmed);
  if (!match) {
    return {
      ok: false,
      field,
      error: `${label} must use H:MM AM/PM or 24-hour HH:MM format (e.g. 8:30 AM or 17:00).`,
    };
  }
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  const meridiem = match[3]?.toUpperCase();

  if (minute < 0 || minute > 59) {
    return { ok: false, field, error: `${label} minutes must be between 00 and 59.` };
  }

  if (meridiem) {
    if (hour < 1 || hour > 12) {
      return { ok: false, field, error: `${label} hour must be 1–12 when using AM/PM.` };
    }
    const h24 =
      meridiem === "AM" ? (hour === 12 ? 0 : hour) : hour === 12 ? 12 : hour + 12;
    return { ok: true, minutes: h24 * 60 + minute };
  }

  if (hour < 0 || hour > 23) {
    return { ok: false, field, error: `${label} hour must be 0–23 in 24-hour format.` };
  }
  return { ok: true, minutes: hour * 60 + minute };
}

function parseBreakDuration(
  raw: string,
  field: TimeCardField,
  label: string,
): { ok: true; minutes: number } | { ok: false; field: TimeCardField; error: string } {
  const trimmed = raw.trim();
  if (trimmed === "") {
    return { ok: true, minutes: 0 };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }

  const hmMatch = /^(\d{1,2}):(\d{2})$/.exec(trimmed);
  if (hmMatch) {
    const h = Number(hmMatch[1]);
    const m = Number(hmMatch[2]);
    if (m < 0 || m > 59) {
      return { ok: false, field, error: `${label} minutes must be between 00 and 59.` };
    }
    return { ok: true, minutes: h * 60 + m };
  }

  if (/^\d+$/.test(trimmed)) {
    const mins = Number(trimmed);
    if (!Number.isSafeInteger(mins) || mins > 1440) {
      return { ok: false, field, error: `${label} must be 1,440 minutes or less.` };
    }
    return { ok: true, minutes: mins };
  }

  return {
    ok: false,
    field,
    error: `${label} must be H:MM (e.g. 0:30) or whole minutes (e.g. 30).`,
  };
}

function parseOptionalNonNegativeDecimal(
  raw: string,
  field: TimeCardField,
  label: string,
  max: number,
): { ok: true; value: number | null } | { ok: false; field: TimeCardField; error: string } {
  const trimmed = raw.trim();
  if (trimmed === "") {
    return { ok: true, value: null };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const normalized = trimmed.replaceAll(",", "");
  if (!/^\d+(\.\d+)?$/.test(normalized)) {
    return { ok: false, field, error: `${label} must be a non-negative number.` };
  }
  const value = Number(normalized);
  if (!Number.isFinite(value) || value > max) {
    return { ok: false, field, error: `${label} must be ${max.toLocaleString("en-US")} or less.` };
  }
  return { ok: true, value };
}

export function calculateTimeCard(input: TimeCardInput): TimeCardCalculationResult {
  const rateParsed = parseOptionalNonNegativeDecimal(
    input.hourlyRate,
    "hourlyRate",
    "Hourly rate",
    10_000,
  );
  if (!rateParsed.ok) return rateParsed;

  const thresholdParsed = parseOptionalNonNegativeDecimal(
    input.overtimeThresholdHours.trim() === "" ? "40" : input.overtimeThresholdHours,
    "overtimeThresholdHours",
    "Overtime threshold",
    168,
  );
  if (!thresholdParsed.ok) return thresholdParsed;
  const overtimeThresholdHours = thresholdParsed.value ?? 40;

  const multParsed = parseOptionalNonNegativeDecimal(
    input.overtimeMultiplier.trim() === "" ? "1.5" : input.overtimeMultiplier,
    "overtimeMultiplier",
    "Overtime multiplier",
    10,
  );
  if (!multParsed.ok) return multParsed;
  const overtimeMultiplier = multParsed.value ?? 1.5;
  if (overtimeMultiplier < 1) {
    return {
      ok: false,
      field: "overtimeMultiplier",
      error: "Overtime multiplier must be at least 1.0.",
    };
  }

  const rowResults: TimeCardRowResult[] = [];
  let totalMinutes = 0;

  for (let i = 0; i < input.rows.length; i += 1) {
    const row = input.rows[i];
    const fromTrimmed = row.from.trim();
    const toTrimmed = row.to.trim();

    if (fromTrimmed === "" && toTrimmed === "") {
      rowResults.push({
        day: row.day,
        workedMinutes: 0,
        decimalHours: 0,
        breakMinutes: 0,
        crossedMidnight: false,
        isDayOff: true,
      });
      continue;
    }

    if (fromTrimmed === "") {
      return {
        ok: false,
        field: `row-${i}-from`,
        error: `Enter a start time for ${row.day} or clear the end time.`,
      };
    }
    if (toTrimmed === "") {
      return {
        ok: false,
        field: `row-${i}-to`,
        error: `Enter an end time for ${row.day} or clear the start time.`,
      };
    }

    const fromParsed = parseFlexibleTime(fromTrimmed, `row-${i}-from`, `${row.day} start time`);
    if (!fromParsed.ok) return fromParsed;

    const toParsed = parseFlexibleTime(toTrimmed, `row-${i}-to`, `${row.day} end time`);
    if (!toParsed.ok) return toParsed;

    const breakParsed = parseBreakDuration(
      row.breakTime,
      `row-${i}-breakTime`,
      `${row.day} break`,
    );
    if (!breakParsed.ok) return breakParsed;

    let grossMinutes = toParsed.minutes - fromParsed.minutes;
    let crossedMidnight = false;
    if (grossMinutes < 0) {
      grossMinutes += 1440;
      crossedMidnight = true;
    }

    if (breakParsed.minutes > grossMinutes) {
      return {
        ok: false,
        field: `row-${i}-breakTime`,
        error: `${row.day} break deduction cannot exceed shift duration.`,
      };
    }

    const workedMinutes = grossMinutes - breakParsed.minutes;
    totalMinutes += workedMinutes;
    rowResults.push({
      day: row.day,
      workedMinutes,
      decimalHours: workedMinutes / 60,
      breakMinutes: breakParsed.minutes,
      crossedMidnight,
      isDayOff: false,
    });
  }

  const totalHours = totalMinutes / 60;
  const wholeHours = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;

  const regularHours = Math.min(totalHours, overtimeThresholdHours);
  const overtimeHours = Math.max(0, totalHours - overtimeThresholdHours);

  const hourlyRate = rateParsed.value;
  const regularPay = hourlyRate !== null ? regularHours * hourlyRate : null;
  const overtimePay =
    hourlyRate !== null ? overtimeHours * hourlyRate * overtimeMultiplier : null;
  const totalPay =
    regularPay !== null && overtimePay !== null ? regularPay + overtimePay : null;

  return {
    ok: true,
    result: {
      rows: rowResults,
      totalMinutes,
      totalHours,
      wholeHours,
      remainingMinutes,
      regularHours,
      overtimeHours,
      hourlyRate,
      regularPay,
      overtimePay,
      totalPay,
      overtimeThresholdHours,
      overtimeMultiplier,
    },
  };
}
