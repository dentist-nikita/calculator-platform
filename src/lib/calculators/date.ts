export type DateMode = "between" | "add-subtract";
export type DateOperation = "add" | "subtract";

export type DateBetweenInput = {
  mode: "between";
  startDate: string;
  endDate: string;
  includeEndDay: boolean;
};

export type DateAddSubtractInput = {
  mode: "add-subtract";
  baseDate: string;
  operation: DateOperation;
  years: string;
  months: string;
  weeks: string;
  days: string;
};

export type DateInput = DateBetweenInput | DateAddSubtractInput;

export type DateField =
  | "startDate"
  | "endDate"
  | "baseDate"
  | "years"
  | "months"
  | "weeks"
  | "days";

export type DateBetweenResult = {
  mode: "between";
  startDate: string;
  endDate: string;
  includeEndDay: boolean;
  isReversed: boolean;
  totalDays: number;
  weeks: number;
  remainingDays: number;
  calendarYears: number;
  calendarMonths: number;
  calendarDays: number;
  businessDays: number;
  weekendDays: number;
};

export type DateAddSubtractResult = {
  mode: "add-subtract";
  baseDate: string;
  operation: DateOperation;
  resultDate: string;
  dayOfWeek: string;
  formattedResultDate: string;
  totalDaysDelta: number;
};

export type DateCalculation =
  | { ok: true; result: DateBetweenResult | DateAddSubtractResult }
  | { ok: false; field: DateField; error: string };

type CalendarDate = {
  year: number;
  month: number;
  day: number;
};

const MS_PER_DAY = 86_400_000;
const MIN_INPUT_YEAR = 1800;
const MAX_INPUT_YEAR = 2200;
const MIN_RESULT_YEAR = 1000;
const MAX_RESULT_YEAR = 9999;
const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const INT_PATTERN = /^\d+$/;

const WEEKDAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function daysInMonth(year: number, month: number): number {
  const days = [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return days[month - 1];
}

function toUtcMs(d: CalendarDate): number {
  return Date.UTC(d.year, d.month - 1, d.day);
}

function fromUtcMs(ms: number): CalendarDate {
  const dt = new Date(ms);
  return {
    year: dt.getUTCFullYear(),
    month: dt.getUTCMonth() + 1,
    day: dt.getUTCDate(),
  };
}

function formatIsoDate(d: CalendarDate): string {
  const y = String(d.year).padStart(4, "0");
  const m = String(d.month).padStart(2, "0");
  const day = String(d.day).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function parseCalendarDate(
  raw: string,
  field: DateField,
  label: string
): CalendarDate | DateCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  const match = DATE_PATTERN.exec(trimmed);
  if (!match) {
    return { ok: false, field, error: `Enter a valid ${label.toLowerCase()} in YYYY-MM-DD format.` };
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < MIN_INPUT_YEAR || year > MAX_INPUT_YEAR) {
    return {
      ok: false,
      field,
      error: `${label} year must be between ${MIN_INPUT_YEAR} and ${MAX_INPUT_YEAR}.`,
    };
  }
  if (month < 1 || month > 12) {
    return { ok: false, field, error: `Enter a valid ${label.toLowerCase()} in YYYY-MM-DD format.` };
  }
  if (day < 1 || day > daysInMonth(year, month)) {
    return { ok: false, field, error: `${label} is not a valid calendar date.` };
  }
  return { year, month, day };
}

function parseNonNegativeInt(
  raw: string,
  field: DateField,
  label: string,
  max: number
): number | DateCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) return 0;
  if (!INT_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `Enter a whole non-negative number for ${label.toLowerCase()}.` };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value > max) {
    return {
      ok: false,
      field,
      error: `${label} must be between 0 and ${new Intl.NumberFormat("en-US").format(max)}.`,
    };
  }
  return value;
}

function addMonthsClamped(base: CalendarDate, monthsToAdd: number): CalendarDate {
  const zeroBasedMonth = base.year * 12 + (base.month - 1) + monthsToAdd;
  const year = Math.floor(zeroBasedMonth / 12);
  const month = ((zeroBasedMonth % 12) + 12) % 12 + 1;
  const day = Math.min(base.day, daysInMonth(year, month));
  return { year, month, day };
}

function countBusinessDays(startUtcMs: number, totalDays: number): number {
  if (totalDays <= 0) return 0;
  const fullWeeks = Math.floor(totalDays / 7);
  const extraDays = totalDays % 7;
  const startDow = new Date(startUtcMs).getUTCDay();
  let businessDays = fullWeeks * 5;
  for (let i = 0; i < extraDays; i++) {
    const dow = (startDow + i) % 7;
    if (dow >= 1 && dow <= 5) {
      businessDays += 1;
    }
  }
  return businessDays;
}

export function calculateDate(input: DateInput): DateCalculation {
  if (input.mode === "between") {
    const start = parseCalendarDate(input.startDate, "startDate", "Start date");
    if ("ok" in start) return start;

    const end = parseCalendarDate(input.endDate, "endDate", "End date");
    if ("ok" in end) return end;

    const startMs = toUtcMs(start);
    const endMs = toUtcMs(end);
    const isReversed = endMs < startMs;

    const earlier = isReversed ? end : start;
    const later = isReversed ? start : end;
    const earlierMs = toUtcMs(earlier);
    const laterMs = toUtcMs(later);

    const rawDays = Math.round((laterMs - earlierMs) / MS_PER_DAY);
    const totalDays = rawDays + (input.includeEndDay ? 1 : 0);
    const weeks = Math.floor(totalDays / 7);
    const remainingDays = totalDays % 7;

    let totalMonths = (later.year - earlier.year) * 12 + (later.month - earlier.month);
    let anniversary = addMonthsClamped(earlier, totalMonths);
    if (toUtcMs(anniversary) > laterMs) {
      totalMonths -= 1;
      anniversary = addMonthsClamped(earlier, totalMonths);
    }
    const calendarYears = Math.floor(totalMonths / 12);
    const calendarMonths = totalMonths % 12;
    const calendarDays = Math.round((laterMs - toUtcMs(anniversary)) / MS_PER_DAY);

    const businessDays = countBusinessDays(earlierMs, totalDays);
    const weekendDays = totalDays - businessDays;

    return {
      ok: true,
      result: {
        mode: "between",
        startDate: formatIsoDate(start),
        endDate: formatIsoDate(end),
        includeEndDay: input.includeEndDay,
        isReversed,
        totalDays,
        weeks,
        remainingDays,
        calendarYears,
        calendarMonths,
        calendarDays,
        businessDays,
        weekendDays,
      },
    };
  }

  const base = parseCalendarDate(input.baseDate, "baseDate", "Start date");
  if ("ok" in base) return base;

  const years = parseNonNegativeInt(input.years, "years", "Years", 1000);
  if (typeof years !== "number") return years;

  const months = parseNonNegativeInt(input.months, "months", "Months", 12000);
  if (typeof months !== "number") return months;

  const weeks = parseNonNegativeInt(input.weeks, "weeks", "Weeks", 52000);
  if (typeof weeks !== "number") return weeks;

  const days = parseNonNegativeInt(input.days, "days", "Days", 365000);
  if (typeof days !== "number") return days;

  const sign = input.operation === "add" ? 1 : -1;
  const afterMonths = addMonthsClamped(base, sign * (years * 12 + months));
  const finalMs = toUtcMs(afterMonths) + sign * (weeks * 7 + days) * MS_PER_DAY;
  const finalDate = fromUtcMs(finalMs);

  if (finalDate.year < MIN_RESULT_YEAR || finalDate.year > MAX_RESULT_YEAR) {
    return {
      ok: false,
      field: "years",
      error: `Resulting date must fall between ${MIN_RESULT_YEAR} and ${MAX_RESULT_YEAR}.`,
    };
  }

  const dayOfWeek = WEEKDAY_NAMES[new Date(finalMs).getUTCDay()];
  const formattedResultDate = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(finalMs));

  const totalDaysDelta = Math.round((finalMs - toUtcMs(base)) / MS_PER_DAY);

  return {
    ok: true,
    result: {
      mode: "add-subtract",
      baseDate: formatIsoDate(base),
      operation: input.operation,
      resultDate: formatIsoDate(finalDate),
      dayOfWeek,
      formattedResultDate,
      totalDaysDelta,
    },
  };
}
