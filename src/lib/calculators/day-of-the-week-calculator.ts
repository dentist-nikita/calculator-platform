export type DayOfWeekField = "date";

export interface DayOfWeekInput {
  date: string;
}

export interface DayOfWeekResult {
  date: string;
  formattedDate: string;
  dayOfWeek: string;
  shortDay: string;
  isWeekend: boolean;
  dayOfYear: number;
  daysRemainingInYear: number;
  daysInYear: number;
  isLeapYear: boolean;
  isoWeek: number;
  isoWeekYear: number;
  quarter: number;
  occurrenceInMonth: string;
}

export type DayOfWeekCalculationResult =
  | { ok: true; result: DayOfWeekResult }
  | { ok: false; field: DayOfWeekField; error: string };

const MS_PER_DAY = 86_400_000;
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const SHORT_DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function isGregorianLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function ordinal(n: number): string {
  if (n === 1) return "1st";
  if (n === 2) return "2nd";
  if (n === 3) return "3rd";
  return `${n}th`;
}

export function calculateDayOfWeek(input: DayOfWeekInput): DayOfWeekCalculationResult {
  const trimmed = input.date.trim();
  if (trimmed.length === 0) {
    return { ok: false, field: "date", error: "Enter a date (YYYY-MM-DD)." };
  }
  if (trimmed.length > 32) {
    return { ok: false, field: "date", error: "Date must be 32 characters or fewer." };
  }

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) {
    return { ok: false, field: "date", error: "Date must be formatted as YYYY-MM-DD." };
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (year < 1583 || year > 9999) {
    return {
      ok: false,
      field: "date",
      error: "Year must be between 1583 and 9999 (Gregorian calendar).",
    };
  }

  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() !== month - 1 ||
    dt.getUTCDate() !== day
  ) {
    return { ok: false, field: "date", error: "Enter a valid calendar date." };
  }

  const dowIndex = dt.getUTCDay();
  const dayOfWeek = DAY_NAMES[dowIndex];
  const shortDay = SHORT_DAY_NAMES[dowIndex];
  const isWeekend = dowIndex === 0 || dowIndex === 6;
  const isLeapYear = isGregorianLeapYear(year);
  const daysInYear = isLeapYear ? 366 : 365;

  const jan1 = Date.UTC(year, 0, 1);
  const dayOfYear = Math.round((dt.getTime() - jan1) / MS_PER_DAY) + 1;
  const daysRemainingInYear = daysInYear - dayOfYear;

  // ISO 8601 week number
  const target = new Date(dt.getTime());
  const dayNr = (target.getUTCDay() + 6) % 7; // Mon=0..Sun=6
  target.setUTCDate(target.getUTCDate() - dayNr + 3); // nearest Thursday
  const isoWeekYear = target.getUTCFullYear();
  const firstThursday = new Date(Date.UTC(isoWeekYear, 0, 4));
  const firstThursdayDayNr = (firstThursday.getUTCDay() + 6) % 7;
  firstThursday.setUTCDate(firstThursday.getUTCDate() - firstThursdayDayNr + 3);
  const isoWeek = 1 + Math.round((target.getTime() - firstThursday.getTime()) / (7 * MS_PER_DAY));

  const quarter = Math.floor((month - 1) / 3) + 1;
  const nthInMonth = Math.floor((day - 1) / 7) + 1;
  const occurrenceInMonth = `${ordinal(nthInMonth)} ${dayOfWeek} of ${MONTH_NAMES[month - 1]}`;
  const formattedDate = `${MONTH_NAMES[month - 1]} ${day}, ${year}`;

  return {
    ok: true,
    result: {
      date: trimmed,
      formattedDate,
      dayOfWeek,
      shortDay,
      isWeekend,
      dayOfYear,
      daysRemainingInYear,
      daysInYear,
      isLeapYear,
      isoWeek,
      isoWeekYear,
      quarter,
      occurrenceInMonth,
    },
  };
}
