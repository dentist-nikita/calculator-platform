export type DueDateMethod = "lmp" | "conception" | "ultrasound" | "ivf";
export type DueDateIvfAge = "3" | "5";

export type DueDateField =
  | "lmpDate"
  | "cycleLength"
  | "conceptionDate"
  | "ultrasoundDate"
  | "ultrasoundWeeks"
  | "ultrasoundDays"
  | "ivfTransferDate"
  | "referenceDate";

export interface DueDateInput {
  method: DueDateMethod;
  lmpDate: string;
  cycleLength: string;
  conceptionDate: string;
  ultrasoundDate: string;
  ultrasoundWeeks: string;
  ultrasoundDays: string;
  ivfTransferDate: string;
  ivfEmbryoAge: DueDateIvfAge;
  referenceDate: string;
}

export interface DueDateResult {
  method: DueDateMethod;
  estimatedDueDate: string;
  formattedDueDate: string;
  estimatedConceptionDate: string;
  formattedConceptionDate: string;
  earlyTermDate: string;
  formattedEarlyTermDate: string;
  fullTermDate: string;
  formattedFullTermDate: string;
  gestationalDays: number;
  gestationalWeeks: number;
  gestationalRemainderDays: number;
  isBeforePregnancyStart: boolean;
  daysUntilDue: number;
  trimester: 1 | 2 | 3;
  trimesterLabel: string;
  formulaSummary: string;
}

export type DueDateCalculation =
  | { ok: true; result: DueDateResult }
  | { ok: false; field: DueDateField; error: string };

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

export const STANDARD_GESTATION_DAYS = 280;
export const STANDARD_CONCEPTION_DAYS = 266;
export const STANDARD_CYCLE_DAYS = 28;
export const MIN_CYCLE_DAYS = 21;
export const MAX_CYCLE_DAYS = 44;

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

export function formatDueDateDisplay(utcMs: number): string {
  const d = new Date(utcMs);
  return `${MONTH_NAMES[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

function parseBoundedInt(
  raw: string,
  min: number,
  max: number,
  label: string
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: `Enter ${label}.` };
  }
  if (trimmed.length > 32 || !/^-?\d+$/.test(trimmed)) {
    return { ok: false, error: `${label} must be a whole number.` };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < min || value > max) {
    return { ok: false, error: `${label} must be between ${min} and ${max}.` };
  }
  return { ok: true, value };
}

export function calculateDueDate(input: DueDateInput): DueDateCalculation {
  const refMs = parseIsoDateUtc(input.referenceDate);
  if (refMs === null) {
    return {
      ok: false,
      field: "referenceDate",
      error: "Enter a valid reference date (YYYY-MM-DD).",
    };
  }

  let lmpStartMs: number;
  let eddMs: number;
  let formulaSummary: string;

  switch (input.method) {
    case "lmp": {
      const lmpMs = parseIsoDateUtc(input.lmpDate);
      if (lmpMs === null) {
        return {
          ok: false,
          field: "lmpDate",
          error: "Enter a valid last menstrual period date (YYYY-MM-DD).",
        };
      }
      const cycleParsed = parseBoundedInt(
        input.cycleLength,
        MIN_CYCLE_DAYS,
        MAX_CYCLE_DAYS,
        "Average cycle length"
      );
      if (!cycleParsed.ok) {
        return { ok: false, field: "cycleLength", error: cycleParsed.error };
      }
      const cycleAdj = cycleParsed.value - STANDARD_CYCLE_DAYS;
      lmpStartMs = addDaysUtc(lmpMs, cycleAdj);
      eddMs = addDaysUtc(lmpStartMs, STANDARD_GESTATION_DAYS);
      formulaSummary = `EDD = LMP (${formatDueDateDisplay(lmpMs)}) + 280 days + (${cycleParsed.value} − 28) cycle adjustment`;
      break;
    }

    case "conception": {
      const conceptionMs = parseIsoDateUtc(input.conceptionDate);
      if (conceptionMs === null) {
        return {
          ok: false,
          field: "conceptionDate",
          error: "Enter a valid conception date (YYYY-MM-DD).",
        };
      }
      eddMs = addDaysUtc(conceptionMs, STANDARD_CONCEPTION_DAYS);
      lmpStartMs = addDaysUtc(eddMs, -STANDARD_GESTATION_DAYS);
      formulaSummary = `EDD = Conception Date (${formatDueDateDisplay(conceptionMs)}) + 266 days`;
      break;
    }

    case "ultrasound": {
      const usMs = parseIsoDateUtc(input.ultrasoundDate);
      if (usMs === null) {
        return {
          ok: false,
          field: "ultrasoundDate",
          error: "Enter a valid ultrasound date (YYYY-MM-DD).",
        };
      }
      const weeksParsed = parseBoundedInt(input.ultrasoundWeeks, 0, 42, "Ultrasound weeks");
      if (!weeksParsed.ok) {
        return { ok: false, field: "ultrasoundWeeks", error: weeksParsed.error };
      }
      const daysParsed = parseBoundedInt(input.ultrasoundDays, 0, 6, "Ultrasound days");
      if (!daysParsed.ok) {
        return { ok: false, field: "ultrasoundDays", error: daysParsed.error };
      }
      const totalUsDays = weeksParsed.value * 7 + daysParsed.value;
      if (totalUsDays < 1 || totalUsDays > 294) {
        return {
          ok: false,
          field: "ultrasoundWeeks",
          error: "Ultrasound gestational age must be between 0 weeks 1 day and 42 weeks 0 days.",
        };
      }
      lmpStartMs = addDaysUtc(usMs, -totalUsDays);
      eddMs = addDaysUtc(lmpStartMs, STANDARD_GESTATION_DAYS);
      formulaSummary = `EDD = Ultrasound (${formatDueDateDisplay(usMs)}) + (280 − ${totalUsDays}) days`;
      break;
    }

    case "ivf": {
      const transferMs = parseIsoDateUtc(input.ivfTransferDate);
      if (transferMs === null) {
        return {
          ok: false,
          field: "ivfTransferDate",
          error: "Enter a valid IVF transfer date (YYYY-MM-DD).",
        };
      }
      const embryoAge = input.ivfEmbryoAge === "5" ? 5 : 3;
      eddMs = addDaysUtc(transferMs, STANDARD_CONCEPTION_DAYS - embryoAge);
      lmpStartMs = addDaysUtc(eddMs, -STANDARD_GESTATION_DAYS);
      formulaSummary = `EDD = Transfer Date (${formatDueDateDisplay(transferMs)}) + (266 − ${embryoAge}) days`;
      break;
    }
  }

  const rawGestationalDays = Math.round((refMs - lmpStartMs) / MS_PER_DAY);
  const isBeforePregnancyStart = rawGestationalDays < 0;
  const clampedDays = Math.max(0, rawGestationalDays);
  const gestationalWeeks = Math.floor(clampedDays / 7);
  const gestationalRemainderDays = clampedDays % 7;
  const daysUntilDue = Math.round((eddMs - refMs) / MS_PER_DAY);

  let trimester: 1 | 2 | 3 = 1;
  let trimesterLabel = "First Trimester (Weeks 1–13)";
  if (gestationalWeeks >= 28) {
    trimester = 3;
    trimesterLabel = "Third Trimester (Weeks 28–40+)";
  } else if (gestationalWeeks >= 14) {
    trimester = 2;
    trimesterLabel = "Second Trimester (Weeks 14–27)";
  }

  const conceptionMs = addDaysUtc(eddMs, -STANDARD_CONCEPTION_DAYS);
  const earlyTermMs = addDaysUtc(lmpStartMs, 259);
  const fullTermMs = addDaysUtc(lmpStartMs, 273);

  return {
    ok: true,
    result: {
      method: input.method,
      estimatedDueDate: formatIsoUtc(eddMs),
      formattedDueDate: formatDueDateDisplay(eddMs),
      estimatedConceptionDate: formatIsoUtc(conceptionMs),
      formattedConceptionDate: formatDueDateDisplay(conceptionMs),
      earlyTermDate: formatIsoUtc(earlyTermMs),
      formattedEarlyTermDate: formatDueDateDisplay(earlyTermMs),
      fullTermDate: formatIsoUtc(fullTermMs),
      formattedFullTermDate: formatDueDateDisplay(fullTermMs),
      gestationalDays: rawGestationalDays,
      gestationalWeeks,
      gestationalRemainderDays,
      isBeforePregnancyStart,
      daysUntilDue,
      trimester,
      trimesterLabel,
      formulaSummary,
    },
  };
}
