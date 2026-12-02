export type ConceptionField = "lmpDate" | "cycleLength";

export interface ConceptionInput {
  lmpDate: string;
  cycleLength: string;
}

export interface ConceptionCycleRow {
  cycleNumber: number;
  label: string;
  cycleStartIso: string;
  formattedCycleStart: string;
  fertileWindowStartIso: string;
  fertileWindowEndIso: string;
  formattedFertileWindow: string;
  peakWindowStartIso: string;
  peakWindowEndIso: string;
  formattedPeakWindow: string;
  mostLikelyConceptionIso: string;
  formattedMostLikelyConception: string;
  estimatedDueDateIso: string;
  formattedEstimatedDueDate: string;
}

export interface ConceptionResult {
  lmpDate: string;
  cycleLengthDays: number;
  lutealPhaseDays: number;
  ovulationDayInCycle: number;
  cycles: ConceptionCycleRow[];
  formulaSummary: string;
}

export type ConceptionCalculation =
  | { ok: true; result: ConceptionResult }
  | { ok: false; field: ConceptionField; error: string };

export const MIN_CONCEPTION_CYCLE_DAYS = 22;
export const MAX_CONCEPTION_CYCLE_DAYS = 44;
export const STANDARD_LUTEAL_PHASE_DAYS = 14;
export const CONCEPTION_TO_DUE_DATE_DAYS = 266;
export const CYCLE_COUNT = 6;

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

function parseCycleLength(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 32 || !/^\d+$/.test(trimmed)) {
    return null;
  }
  const value = Number(trimmed);
  if (
    !Number.isInteger(value) ||
    value < MIN_CONCEPTION_CYCLE_DAYS ||
    value > MAX_CONCEPTION_CYCLE_DAYS
  ) {
    return null;
  }
  return value;
}

/**
 * Estimates possible and most likely conception windows and corresponding
 * estimated due dates across 6 consecutive menstrual cycles.
 */
export function calculateConception(input: ConceptionInput): ConceptionCalculation {
  const lmpMs = parseIsoDateUtc(input.lmpDate);
  if (lmpMs === null) {
    return {
      ok: false,
      field: "lmpDate",
      error: "Enter a valid last period start date in YYYY-MM-DD format.",
    };
  }

  const cycleLengthDays = parseCycleLength(input.cycleLength);
  if (cycleLengthDays === null) {
    return {
      ok: false,
      field: "cycleLength",
      error: `Cycle length must be a whole number from ${MIN_CONCEPTION_CYCLE_DAYS} to ${MAX_CONCEPTION_CYCLE_DAYS} days.`,
    };
  }

  const ovulationOffsetDays = cycleLengthDays - STANDARD_LUTEAL_PHASE_DAYS;
  const cycles: ConceptionCycleRow[] = [];

  for (let i = 0; i < CYCLE_COUNT; i += 1) {
    const cycleStartMs = lmpMs + i * cycleLengthDays * MS_PER_DAY;
    const ovulationMs = cycleStartMs + ovulationOffsetDays * MS_PER_DAY;
    const fertileStartMs = ovulationMs - 5 * MS_PER_DAY;
    const fertileEndMs = ovulationMs;
    const peakStartMs = ovulationMs - 2 * MS_PER_DAY;
    const peakEndMs = ovulationMs;
    const dueDateMs = ovulationMs + CONCEPTION_TO_DUE_DATE_DAYS * MS_PER_DAY;

    cycles.push({
      cycleNumber: i + 1,
      label: i === 0 ? "Current cycle" : `Cycle ${i + 1}`,
      cycleStartIso: formatIsoUtc(cycleStartMs),
      formattedCycleStart: formatDisplayUtc(cycleStartMs),
      fertileWindowStartIso: formatIsoUtc(fertileStartMs),
      fertileWindowEndIso: formatIsoUtc(fertileEndMs),
      formattedFertileWindow: `${formatDisplayUtc(fertileStartMs)} – ${formatDisplayUtc(fertileEndMs)}`,
      peakWindowStartIso: formatIsoUtc(peakStartMs),
      peakWindowEndIso: formatIsoUtc(peakEndMs),
      formattedPeakWindow: `${formatDisplayUtc(peakStartMs)} – ${formatDisplayUtc(peakEndMs)}`,
      mostLikelyConceptionIso: formatIsoUtc(ovulationMs),
      formattedMostLikelyConception: formatDisplayUtc(ovulationMs),
      estimatedDueDateIso: formatIsoUtc(dueDateMs),
      formattedEstimatedDueDate: formatDisplayUtc(dueDateMs),
    });
  }

  return {
    ok: true,
    result: {
      lmpDate: formatIsoUtc(lmpMs),
      cycleLengthDays,
      lutealPhaseDays: STANDARD_LUTEAL_PHASE_DAYS,
      ovulationDayInCycle: ovulationOffsetDays + 1,
      cycles,
      formulaSummary: `Ovulation = Cycle Start + (${cycleLengthDays} − 14) days · Fertile Window = [Ovulation − 5, Ovulation] · EDD = Ovulation + 266 days`,
    },
  };
}
