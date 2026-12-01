export type AgeInput = {
  birthDate: string;
  asOfDate: string;
};

export type AgeField = keyof AgeInput;

export type AgeResult = {
  birthDate: string;
  asOfDate: string;
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  totalWeeks: number;
  remainingWeekDays: number;
  totalDays: number;
  totalHours: number;
  totalMinutes: number;
  nextBirthdayDate: string;
  daysUntilNextBirthday: number;
  isBirthdayToday: boolean;
  feb29Adjusted: boolean;
};

export type AgeCalculation =
  | { ok: true; result: AgeResult }
  | { ok: false; field: AgeField; error: string };

type CalendarDate = {
  year: number;
  month: number;
  day: number;
};

const MS_PER_DAY = 86_400_000;
const MIN_YEAR = 1800;
const MAX_YEAR = 2200;
const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInMonth(year: number, month: number): number {
  const days = [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return days[month - 1];
}

function toUtcMs(d: CalendarDate): number {
  return Date.UTC(d.year, d.month - 1, d.day);
}

function formatIsoDate(d: CalendarDate): string {
  const y = String(d.year).padStart(4, "0");
  const m = String(d.month).padStart(2, "0");
  const day = String(d.day).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function parseCalendarDate(
  raw: string,
  field: AgeField,
  label: string
): CalendarDate | AgeCalculation {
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
  if (year < MIN_YEAR || year > MAX_YEAR) {
    return { ok: false, field, error: `${label} year must be between ${MIN_YEAR} and ${MAX_YEAR}.` };
  }
  if (month < 1 || month > 12) {
    return { ok: false, field, error: `Enter a valid ${label.toLowerCase()} in YYYY-MM-DD format.` };
  }
  const maxDay = daysInMonth(year, month);
  if (day < 1 || day > maxDay) {
    return { ok: false, field, error: `${label} is not a valid calendar date.` };
  }
  return { year, month, day };
}

function addMonthsClamped(base: CalendarDate, monthsToAdd: number): CalendarDate {
  const zeroBasedMonth = base.year * 12 + (base.month - 1) + monthsToAdd;
  const year = Math.floor(zeroBasedMonth / 12);
  const month = ((zeroBasedMonth % 12) + 12) % 12 + 1;
  const day = Math.min(base.day, daysInMonth(year, month));
  return { year, month, day };
}

export function calculateAge(input: AgeInput): AgeCalculation {
  const birth = parseCalendarDate(input.birthDate, "birthDate", "Date of birth");
  if ("ok" in birth) return birth;

  const asOf = parseCalendarDate(input.asOfDate, "asOfDate", "Age-at date");
  if ("ok" in asOf) return asOf;

  const birthMs = toUtcMs(birth);
  const asOfMs = toUtcMs(asOf);

  if (asOfMs < birthMs) {
    return {
      ok: false,
      field: "asOfDate",
      error: "Age-at date must be on or after the date of birth.",
    };
  }

  // Exact calendar age using clamped month-end anniversary semantics
  let totalMonths = (asOf.year - birth.year) * 12 + (asOf.month - birth.month);
  let anniversary = addMonthsClamped(birth, totalMonths);
  if (toUtcMs(anniversary) > asOfMs) {
    totalMonths -= 1;
    anniversary = addMonthsClamped(birth, totalMonths);
  }

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const days = Math.round((asOfMs - toUtcMs(anniversary)) / MS_PER_DAY);

  const totalDays = Math.round((asOfMs - birthMs) / MS_PER_DAY);
  const totalWeeks = Math.floor(totalDays / 7);
  const remainingWeekDays = totalDays % 7;
  const totalHours = totalDays * 24;
  const totalMinutes = totalHours * 60;

  const isBirthdayToday = months === 0 && days === 0;

  let nextBirthday: CalendarDate;
  if (isBirthdayToday) {
    nextBirthday = asOf;
  } else {
    const candidateThisYear: CalendarDate = {
      year: asOf.year,
      month: birth.month,
      day: Math.min(birth.day, daysInMonth(asOf.year, birth.month)),
    };
    if (toUtcMs(candidateThisYear) > asOfMs) {
      nextBirthday = candidateThisYear;
    } else {
      const nextYear = asOf.year + 1;
      nextBirthday = {
        year: nextYear,
        month: birth.month,
        day: Math.min(birth.day, daysInMonth(nextYear, birth.month)),
      };
    }
  }

  const daysUntilNextBirthday = isBirthdayToday
    ? 0
    : Math.round((toUtcMs(nextBirthday) - asOfMs) / MS_PER_DAY);

  const feb29Adjusted =
    birth.month === 2 && birth.day === 29 && nextBirthday.month === 2 && nextBirthday.day === 28;

  return {
    ok: true,
    result: {
      birthDate: formatIsoDate(birth),
      asOfDate: formatIsoDate(asOf),
      years,
      months,
      days,
      totalMonths,
      totalWeeks,
      remainingWeekDays,
      totalDays,
      totalHours,
      totalMinutes,
      nextBirthdayDate: formatIsoDate(nextBirthday),
      daysUntilNextBirthday,
      isBirthdayToday,
      feb29Adjusted,
    },
  };
}

export function formatReadableDate(isoDate: string): string {
  const match = DATE_PATTERN.exec(isoDate);
  if (!match) return isoDate;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const dt = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(dt);
}
