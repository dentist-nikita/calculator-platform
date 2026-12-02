export type UsHolidayId =
  | "newYears"
  | "mlk"
  | "presidents"
  | "memorial"
  | "juneteenth"
  | "independence"
  | "labor"
  | "columbus"
  | "veterans"
  | "thanksgiving"
  | "christmas";

export interface UsHolidayDefinition {
  id: UsHolidayId;
  label: string;
}

export const US_FEDERAL_HOLIDAYS: UsHolidayDefinition[] = [
  { id: "newYears", label: "New Year's Day (Jan 1)" },
  { id: "mlk", label: "Martin Luther King Jr. Day" },
  { id: "presidents", label: "Presidents' Day" },
  { id: "memorial", label: "Memorial Day" },
  { id: "juneteenth", label: "Juneteenth (Jun 19)" },
  { id: "independence", label: "Independence Day (Jul 4)" },
  { id: "labor", label: "Labor Day" },
  { id: "columbus", label: "Columbus Day" },
  { id: "veterans", label: "Veterans Day (Nov 11)" },
  { id: "thanksgiving", label: "Thanksgiving Day" },
  { id: "christmas", label: "Christmas Day (Dec 25)" },
];

export type DayCounterField = "startDate" | "endDate";

export interface DayCounterInput {
  startDate: string;
  endDate: string;
  includeEndDay: boolean;
  excludeHolidays: boolean;
  selectedHolidays: UsHolidayId[];
}

export interface DayCounterResult {
  startDate: string;
  endDate: string;
  startDayOfWeek: string;
  endDayOfWeek: string;
  totalDays: number;
  weeks: number;
  remainingDays: number;
  weekdays: number;
  weekendDays: number;
  holidaysMatched: number;
  businessDays: number;
  includeEndDay: boolean;
  excludeHolidays: boolean;
}

export type DayCounterCalculationResult =
  | { ok: true; result: DayCounterResult }
  | { ok: false; field: DayCounterField; error: string };

const MS_PER_DAY = 86_400_000;
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function parseUtcDate(
  raw: string,
  field: DayCounterField,
  label: string,
): { ok: true; date: Date; iso: string } | { ok: false; field: DayCounterField; error: string } {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (trimmed.length > 32) {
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
  return { ok: true, date, iso: trimmed };
}

function observedFixedHolidayUtcMs(year: number, monthIndex0: number, day: number): number {
  const dt = new Date(Date.UTC(year, monthIndex0, day));
  const dow = dt.getUTCDay();
  if (dow === 6) return dt.getTime() - MS_PER_DAY; // Saturday -> Friday
  if (dow === 0) return dt.getTime() + MS_PER_DAY; // Sunday -> Monday
  return dt.getTime();
}

function nthWeekdayOfMonthUtcMs(
  year: number,
  monthIndex0: number,
  targetDow: number,
  nth: number,
): number {
  const first = new Date(Date.UTC(year, monthIndex0, 1));
  const firstDow = first.getUTCDay();
  const offset = (targetDow - firstDow + 7) % 7;
  const day = 1 + offset + (nth - 1) * 7;
  return Date.UTC(year, monthIndex0, day);
}

function lastWeekdayOfMonthUtcMs(year: number, monthIndex0: number, targetDow: number): number {
  const last = new Date(Date.UTC(year, monthIndex0 + 1, 0));
  const lastDow = last.getUTCDay();
  const offset = (lastDow - targetDow + 7) % 7;
  return last.getTime() - offset * MS_PER_DAY;
}

function getHolidayUtcMsForYear(year: number, id: UsHolidayId): number {
  switch (id) {
    case "newYears":
      return observedFixedHolidayUtcMs(year, 0, 1);
    case "mlk":
      return nthWeekdayOfMonthUtcMs(year, 0, 1, 3); // 3rd Mon Jan
    case "presidents":
      return nthWeekdayOfMonthUtcMs(year, 1, 1, 3); // 3rd Mon Feb
    case "memorial":
      return lastWeekdayOfMonthUtcMs(year, 4, 1); // Last Mon May
    case "juneteenth":
      return observedFixedHolidayUtcMs(year, 5, 19);
    case "independence":
      return observedFixedHolidayUtcMs(year, 6, 4);
    case "labor":
      return nthWeekdayOfMonthUtcMs(year, 8, 1, 1); // 1st Mon Sep
    case "columbus":
      return nthWeekdayOfMonthUtcMs(year, 9, 1, 2); // 2nd Mon Oct
    case "veterans":
      return observedFixedHolidayUtcMs(year, 10, 11);
    case "thanksgiving":
      return nthWeekdayOfMonthUtcMs(year, 10, 4, 4); // 4th Thu Nov
    case "christmas":
      return observedFixedHolidayUtcMs(year, 11, 25);
  }
}

export function calculateDayCount(input: DayCounterInput): DayCounterCalculationResult {
  const startParsed = parseUtcDate(input.startDate, "startDate", "Start date");
  if (!startParsed.ok) return startParsed;
  const endParsed = parseUtcDate(input.endDate, "endDate", "End date");
  if (!endParsed.ok) return endParsed;

  const startMs = startParsed.date.getTime();
  const endMs = endParsed.date.getTime();
  if (endMs < startMs) {
    return {
      ok: false,
      field: "endDate",
      error: "End date must be on or after the start date.",
    };
  }

  const rawDiffDays = Math.round((endMs - startMs) / MS_PER_DAY);
  const totalDays = input.includeEndDay ? rawDiffDays + 1 : rawDiffDays;

  // Count weekdays and weekend days over [startMs, effectiveEndMs]
  // Note: When includeEndDay is false, we count days in [startMs, endMs - 1 day]
  let weekdays = 0;
  let weekendDays = 0;
  if (totalDays > 0) {
    const fullWeeks = Math.floor(totalDays / 7);
    weekdays = fullWeeks * 5;
    weekendDays = fullWeeks * 2;
    const rem = totalDays % 7;
    const startDow = startParsed.date.getUTCDay();
    for (let i = 0; i < rem; i += 1) {
      const dow = (startDow + i) % 7;
      if (dow === 0 || dow === 6) {
        weekendDays += 1;
      } else {
        weekdays += 1;
      }
    }
  }

  let holidaysMatched = 0;
  if (input.excludeHolidays && totalDays > 0 && input.selectedHolidays.length > 0) {
    const rangeStartMs = startMs;
    const rangeEndInclusiveMs = input.includeEndDay ? endMs : endMs - MS_PER_DAY;
    const startYear = startParsed.date.getUTCFullYear() - 1;
    const endYear = endParsed.date.getUTCFullYear() + 1;
    const seenDates = new Set<number>();

    for (let y = startYear; y <= endYear; y += 1) {
      for (const holidayId of input.selectedHolidays) {
        const hMs = getHolidayUtcMsForYear(y, holidayId);
        if (hMs >= rangeStartMs && hMs <= rangeEndInclusiveMs && !seenDates.has(hMs)) {
          const dow = new Date(hMs).getUTCDay();
          if (dow !== 0 && dow !== 6) {
            seenDates.add(hMs);
            holidaysMatched += 1;
          }
        }
      }
    }
  }

  const businessDays = Math.max(0, weekdays - holidaysMatched);

  return {
    ok: true,
    result: {
      startDate: startParsed.iso,
      endDate: endParsed.iso,
      startDayOfWeek: DAY_NAMES[startParsed.date.getUTCDay()],
      endDayOfWeek: DAY_NAMES[endParsed.date.getUTCDay()],
      totalDays,
      weeks: Math.floor(totalDays / 7),
      remainingDays: totalDays % 7,
      weekdays,
      weekendDays,
      holidaysMatched,
      businessDays,
      includeEndDay: input.includeEndDay,
      excludeHolidays: input.excludeHolidays,
    },
  };
}
