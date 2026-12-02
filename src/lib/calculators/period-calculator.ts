export type PeriodField = "lastPeriodDate" | "periodLength" | "cycleLength";

export interface PeriodInput {
  lastPeriodDate: string;
  periodLength: string;
  cycleLength: string;
}

export interface PeriodCycleProjection {
  cycleNumber: number;
  label: string;
  periodStartIso: string;
  periodEndIso: string;
  formattedPeriodRange: string;
  ovulationIso: string;
  formattedOvulation: string;
  fertileWindowStartIso: string;
  fertileWindowEndIso: string;
  formattedFertileWindow: string;
}

export interface PeriodResult {
  lastPeriodDate: string;
  periodLengthDays: number;
  cycleLengthDays: number;
  nextPeriod: PeriodCycleProjection;
  upcomingCycles: PeriodCycleProjection[];
  formulaSummary: string;
}

export type PeriodCalculation =
  | { ok: true; result: PeriodResult }
  | { ok: false; field: PeriodField; error: string };

export const MIN_PERIOD_DURATION_DAYS = 1;
export const MAX_PERIOD_DURATION_DAYS = 10;
export const MIN_PERIOD_CYCLE_DAYS = 21;
export const MAX_PERIOD_CYCLE_DAYS = 45;
export const STANDARD_LUTEAL_PHASE_DAYS = 14;
export const UPCOMING_PERIOD_COUNT = 6;

const MS_PER_DAY = 86_400_000;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

function parseIsoDateUtc(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 32 || !ISO_DATE_RE.test(trimmed)) {
    return null;
  }
  const [yStr, mStr, dStr] = trimmed.split("-");
  const year = Number(yStr);
  const month = Number(mStr);
  const day = Number(dStr);
  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day) ||
    year < 1900 ||
    year > 2100 ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > 31
  ) {
    return null;
  }
  const utc = Date.UTC(year, month - 1, day);
  const verify = new Date(utc);
  if (
    verify.getUTCFullYear() !== year ||
    verify.getUTCMonth() !== month - 1 ||
    verify.getUTCDate() !== day
  ) {
    return null;
  }
  return utc;
}

function formatIsoUtc(utcMs: number): string {
  const d = new Date(utcMs);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatDisplayUtc(utcMs: number): string {
  const d = new Date(utcMs);
  return `${MONTH_NAMES[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

function parseBoundedInt(raw: string, min: number, max: number): number | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 32 || !/^\d+$/.test(trimmed)) {
    return null;
  }
  const value = Number(trimmed);
  if (!Number.isInteger(value) || value < min || value > max) {
    return null;
  }
  return value;
}

/**
 * Projects the next 6 menstrual periods and associated ovulation/fertile windows
 * from the first day of the last period, bleeding duration, and average cycle length.
 */
export function calculatePeriod(input: PeriodInput): PeriodCalculation {
  const lmpMs = parseIsoDateUtc(input.lastPeriodDate);
  if (lmpMs === null) {
    return {
      ok: false,
      field: "lastPeriodDate",
      error: "Enter a valid last period start date in YYYY-MM-DD format.",
    };
  }

  const periodLengthDays = parseBoundedInt(
    input.periodLength,
    MIN_PERIOD_DURATION_DAYS,
    MAX_PERIOD_DURATION_DAYS,
  );
  if (periodLengthDays === null) {
    return {
      ok: false,
      field: "periodLength",
      error: `Period duration must be a whole number from ${MIN_PERIOD_DURATION_DAYS} to ${MAX_PERIOD_DURATION_DAYS} days.`,
    };
  }

  const cycleLengthDays = parseBoundedInt(
    input.cycleLength,
    MIN_PERIOD_CYCLE_DAYS,
    MAX_PERIOD_CYCLE_DAYS,
  );
  if (cycleLengthDays === null) {
    return {
      ok: false,
      field: "cycleLength",
      error: `Cycle length must be a whole number from ${MIN_PERIOD_CYCLE_DAYS} to ${MAX_PERIOD_CYCLE_DAYS} days.`,
    };
  }

  const ovulationOffsetDays = cycleLengthDays - STANDARD_LUTEAL_PHASE_DAYS;
  const upcomingCycles: PeriodCycleProjection[] = [];

  for (let i = 1; i <= UPCOMING_PERIOD_COUNT; i += 1) {
    const periodStartMs = lmpMs + i * cycleLengthDays * MS_PER_DAY;
    const periodEndMs = periodStartMs + (periodLengthDays - 1) * MS_PER_DAY;
    const ovulationMs = periodStartMs + ovulationOffsetDays * MS_PER_DAY;
    const fertileStartMs = ovulationMs - 5 * MS_PER_DAY;
    const fertileEndMs = ovulationMs;

    upcomingCycles.push({
      cycleNumber: i,
      label: i === 1 ? "Next period" : `Cycle ${i}`,
      periodStartIso: formatIsoUtc(periodStartMs),
      periodEndIso: formatIsoUtc(periodEndMs),
      formattedPeriodRange:
        periodLengthDays === 1
          ? formatDisplayUtc(periodStartMs)
          : `${formatDisplayUtc(periodStartMs)} – ${formatDisplayUtc(periodEndMs)}`,
      ovulationIso: formatIsoUtc(ovulationMs),
      formattedOvulation: formatDisplayUtc(ovulationMs),
      fertileWindowStartIso: formatIsoUtc(fertileStartMs),
      fertileWindowEndIso: formatIsoUtc(fertileEndMs),
      formattedFertileWindow: `${formatDisplayUtc(fertileStartMs)} – ${formatDisplayUtc(fertileEndMs)}`,
    });
  }

  return {
    ok: true,
    result: {
      lastPeriodDate: formatIsoUtc(lmpMs),
      periodLengthDays,
      cycleLengthDays,
      nextPeriod: upcomingCycles[0],
      upcomingCycles,
      formulaSummary: `Next Period Start = Last Period + ${cycleLengthDays} days · Period End = Start + (${periodLengthDays} − 1) days`,
    },
  };
}
