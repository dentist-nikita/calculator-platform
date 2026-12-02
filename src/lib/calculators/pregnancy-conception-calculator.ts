export type PregnancyConceptionMethod = "due-date" | "lmp" | "ultrasound";

export type PregnancyConceptionField =
  | "dueDate"
  | "lmpDate"
  | "cycleLength"
  | "ultrasoundDate"
  | "ultrasoundWeeks"
  | "ultrasoundDays";

export interface PregnancyConceptionInput {
  method: PregnancyConceptionMethod;
  dueDate: string;
  lmpDate: string;
  cycleLength: string;
  ultrasoundDate: string;
  ultrasoundWeeks: string;
  ultrasoundDays: string;
}

export interface PregnancyConceptionResult {
  method: PregnancyConceptionMethod;
  estimatedConceptionIso: string;
  formattedConceptionDate: string;
  conceptionWindowStartIso: string;
  conceptionWindowEndIso: string;
  formattedConceptionWindow: string;
  intercourseWindowStartIso: string;
  intercourseWindowEndIso: string;
  formattedIntercourseWindow: string;
  estimatedDueDateIso: string;
  formattedDueDate: string;
  equivalentLmpIso: string;
  formattedEquivalentLmp: string;
  cycleLengthDays: number;
  formulaSummary: string;
}

export type PregnancyConceptionCalculation =
  | { ok: true; result: PregnancyConceptionResult }
  | { ok: false; field: PregnancyConceptionField; error: string };

export const STANDARD_GESTATION_FROM_LMP_DAYS = 280;
export const STANDARD_GESTATION_FROM_CONCEPTION_DAYS = 266;
export const STANDARD_LUTEAL_PHASE_DAYS = 14;
export const MIN_CYCLE_DAYS = 22;
export const MAX_CYCLE_DAYS = 44;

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
 * Estimates pregnancy conception date and fertile/intercourse window from
 * an estimated due date, last menstrual period (LMP), or ultrasound dating.
 */
export function calculatePregnancyConception(
  input: PregnancyConceptionInput,
): PregnancyConceptionCalculation {
  let conceptionMs: number;
  let dueDateMs: number;
  let equivalentLmpMs: number;
  let cycleLengthDays = 28;
  let formulaSummary: string;

  if (input.method === "due-date") {
    const eddMs = parseIsoDateUtc(input.dueDate);
    if (eddMs === null) {
      return {
        ok: false,
        field: "dueDate",
        error: "Enter a valid due date in YYYY-MM-DD format.",
      };
    }
    dueDateMs = eddMs;
    conceptionMs = eddMs - STANDARD_GESTATION_FROM_CONCEPTION_DAYS * MS_PER_DAY;
    equivalentLmpMs = eddMs - STANDARD_GESTATION_FROM_LMP_DAYS * MS_PER_DAY;
    formulaSummary = "Conception = Due Date − 266 days (38 weeks)";
  } else if (input.method === "lmp") {
    const lmpMs = parseIsoDateUtc(input.lmpDate);
    if (lmpMs === null) {
      return {
        ok: false,
        field: "lmpDate",
        error: "Enter a valid last period start date in YYYY-MM-DD format.",
      };
    }
    const parsedCycle = parseBoundedInt(input.cycleLength, MIN_CYCLE_DAYS, MAX_CYCLE_DAYS);
    if (parsedCycle === null) {
      return {
        ok: false,
        field: "cycleLength",
        error: `Cycle length must be a whole number from ${MIN_CYCLE_DAYS} to ${MAX_CYCLE_DAYS} days.`,
      };
    }
    cycleLengthDays = parsedCycle;
    const ovulationOffsetDays = cycleLengthDays - STANDARD_LUTEAL_PHASE_DAYS;
    conceptionMs = lmpMs + ovulationOffsetDays * MS_PER_DAY;
    dueDateMs = conceptionMs + STANDARD_GESTATION_FROM_CONCEPTION_DAYS * MS_PER_DAY;
    equivalentLmpMs = dueDateMs - STANDARD_GESTATION_FROM_LMP_DAYS * MS_PER_DAY;
    formulaSummary = `Conception = LMP + (${cycleLengthDays} − 14) days`;
  } else {
    const usMs = parseIsoDateUtc(input.ultrasoundDate);
    if (usMs === null) {
      return {
        ok: false,
        field: "ultrasoundDate",
        error: "Enter a valid ultrasound date in YYYY-MM-DD format.",
      };
    }
    const weeks = parseBoundedInt(input.ultrasoundWeeks, 0, 42);
    if (weeks === null) {
      return {
        ok: false,
        field: "ultrasoundWeeks",
        error: "Gestational weeks at ultrasound must be a whole number from 0 to 42.",
      };
    }
    const days = parseBoundedInt(input.ultrasoundDays, 0, 6);
    if (days === null) {
      return {
        ok: false,
        field: "ultrasoundDays",
        error: "Gestational days at ultrasound must be a whole number from 0 to 6.",
      };
    }
    const gestationalDays = weeks * 7 + days;
    if (gestationalDays < 14 || gestationalDays > 294) {
      return {
        ok: false,
        field: "ultrasoundWeeks",
        error: "Gestational age at ultrasound must be between 2 weeks 0 days and 42 weeks 0 days.",
      };
    }
    equivalentLmpMs = usMs - gestationalDays * MS_PER_DAY;
    conceptionMs = equivalentLmpMs + STANDARD_LUTEAL_PHASE_DAYS * MS_PER_DAY;
    dueDateMs = equivalentLmpMs + STANDARD_GESTATION_FROM_LMP_DAYS * MS_PER_DAY;
    formulaSummary = `Conception = Ultrasound − (${weeks}w ${days}d − 14d)`;
  }

  const conceptionWindowStartMs = conceptionMs - 2 * MS_PER_DAY;
  const conceptionWindowEndMs = conceptionMs + 2 * MS_PER_DAY;
  const intercourseWindowStartMs = conceptionMs - 5 * MS_PER_DAY;
  const intercourseWindowEndMs = conceptionMs + 1 * MS_PER_DAY;

  return {
    ok: true,
    result: {
      method: input.method,
      estimatedConceptionIso: formatIsoUtc(conceptionMs),
      formattedConceptionDate: formatDisplayUtc(conceptionMs),
      conceptionWindowStartIso: formatIsoUtc(conceptionWindowStartMs),
      conceptionWindowEndIso: formatIsoUtc(conceptionWindowEndMs),
      formattedConceptionWindow: `${formatDisplayUtc(conceptionWindowStartMs)} – ${formatDisplayUtc(conceptionWindowEndMs)}`,
      intercourseWindowStartIso: formatIsoUtc(intercourseWindowStartMs),
      intercourseWindowEndIso: formatIsoUtc(intercourseWindowEndMs),
      formattedIntercourseWindow: `${formatDisplayUtc(intercourseWindowStartMs)} – ${formatDisplayUtc(intercourseWindowEndMs)}`,
      estimatedDueDateIso: formatIsoUtc(dueDateMs),
      formattedDueDate: formatDisplayUtc(dueDateMs),
      equivalentLmpIso: formatIsoUtc(equivalentLmpMs),
      formattedEquivalentLmp: formatDisplayUtc(equivalentLmpMs),
      cycleLengthDays,
      formulaSummary,
    },
  };
}
