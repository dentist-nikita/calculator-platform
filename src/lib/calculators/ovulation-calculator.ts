export type OvulationField = "lmpDate" | "cycleLength";

export interface OvulationInput {
  lmpDate: string;
  cycleLength: string;
}

export interface OvulationCycleProjection {
  cycleNumber: number;
  label: string;
  cycleStartIso: string;
  formattedCycleStart: string;
  fertileWindowStartIso: string;
  fertileWindowEndIso: string;
  formattedFertileWindow: string;
  ovulationDateIso: string;
  formattedOvulationDate: string;
  nextPeriodIso: string;
  formattedNextPeriod: string;
  estimatedDueDateIso: string;
  formattedEstimatedDueDate: string;
}

export interface OvulationResult {
  lmpDate: string;
  cycleLengthDays: number;
  lutealPhaseDays: number;
  ovulationDayInCycle: number;
  currentCycle: OvulationCycleProjection;
  nextThreeCycles: OvulationCycleProjection[];
  formulaSummary: string;
}

export type OvulationCalculation =
  | { ok: true; result: OvulationResult }
  | { ok: false; field: OvulationField; error: string };

export const MIN_OVULATION_CYCLE_DAYS = 21;
export const MAX_OVULATION_CYCLE_DAYS = 35;
export const STANDARD_LUTEAL_PHASE_DAYS = 14;
export const FERTILE_DAYS_BEFORE_OVULATION = 5;
export const CONCEPTION_TO_EDD_DAYS = 266;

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
  const utcMs = Date.UTC(year, month - 1, day);
  const check = new Date(utcMs);
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }
  return utcMs;
}

function addDaysUtc(utcMs: number, days: number): number {
  return utcMs + days * MS_PER_DAY;
}

function formatIsoUtc(utcMs: number): string {
  const d = new Date(utcMs);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatDisplayDateUtc(utcMs: number): string {
  const d = new Date(utcMs);
  return `${MONTH_NAMES[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

export function calculateOvulation(input: OvulationInput): OvulationCalculation {
  const lmpMs = parseIsoDateUtc(input.lmpDate);
  if (lmpMs === null) {
    return {
      ok: false,
      field: "lmpDate",
      error: "Enter a valid last menstrual period date (YYYY-MM-DD).",
    };
  }

  const trimmedCycle = input.cycleLength.trim();
  if (!trimmedCycle) {
    return {
      ok: false,
      field: "cycleLength",
      error: "Enter your average menstrual cycle length (21–35 days).",
    };
  }
  if (trimmedCycle.length > 32 || !/^\d+$/.test(trimmedCycle)) {
    return {
      ok: false,
      field: "cycleLength",
      error: "Cycle length must be a whole number of days.",
    };
  }
  const cycleLengthDays = Number(trimmedCycle);
  if (
    !Number.isSafeInteger(cycleLengthDays) ||
    cycleLengthDays < MIN_OVULATION_CYCLE_DAYS ||
    cycleLengthDays > MAX_OVULATION_CYCLE_DAYS
  ) {
    return {
      ok: false,
      field: "cycleLength",
      error: `Cycle length must be between ${MIN_OVULATION_CYCLE_DAYS} and ${MAX_OVULATION_CYCLE_DAYS} days.`,
    };
  }

  const ovulationOffset = cycleLengthDays - STANDARD_LUTEAL_PHASE_DAYS;
  const ovulationDayInCycle = ovulationOffset + 1;

  const buildCycle = (index: number): OvulationCycleProjection => {
    const startMs = addDaysUtc(lmpMs, index * cycleLengthDays);
    const ovulationMs = addDaysUtc(startMs, ovulationOffset);
    const fertileStartMs = addDaysUtc(ovulationMs, -FERTILE_DAYS_BEFORE_OVULATION);
    const nextPeriodMs = addDaysUtc(startMs, cycleLengthDays);
    const eddMs = addDaysUtc(ovulationMs, CONCEPTION_TO_EDD_DAYS);

    return {
      cycleNumber: index + 1,
      label: index === 0 ? "Current Cycle" : `Next Cycle ${index}`,
      cycleStartIso: formatIsoUtc(startMs),
      formattedCycleStart: formatDisplayDateUtc(startMs),
      fertileWindowStartIso: formatIsoUtc(fertileStartMs),
      fertileWindowEndIso: formatIsoUtc(ovulationMs),
      formattedFertileWindow: `${formatDisplayDateUtc(fertileStartMs)} – ${formatDisplayDateUtc(ovulationMs)}`,
      ovulationDateIso: formatIsoUtc(ovulationMs),
      formattedOvulationDate: formatDisplayDateUtc(ovulationMs),
      nextPeriodIso: formatIsoUtc(nextPeriodMs),
      formattedNextPeriod: formatDisplayDateUtc(nextPeriodMs),
      estimatedDueDateIso: formatIsoUtc(eddMs),
      formattedEstimatedDueDate: formatDisplayDateUtc(eddMs),
    };
  };

  const currentCycle = buildCycle(0);
  const nextThreeCycles = [buildCycle(1), buildCycle(2), buildCycle(3)];

  return {
    ok: true,
    result: {
      lmpDate: formatIsoUtc(lmpMs),
      cycleLengthDays,
      lutealPhaseDays: STANDARD_LUTEAL_PHASE_DAYS,
      ovulationDayInCycle,
      currentCycle,
      nextThreeCycles,
      formulaSummary: `Ovulation = Cycle Start + (${cycleLengthDays} − 14) days · 6-Day Fertile Window = [Ovulation − 5d, Ovulation]`,
    },
  };
}
