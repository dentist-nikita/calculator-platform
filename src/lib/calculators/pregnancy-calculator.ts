export type PregnancyCalcMethod =
  | "due-date"
  | "lmp"
  | "ultrasound"
  | "conception"
  | "ivf";

export type IvfEmbryoAge = "3" | "5";

export type PregnancyField =
  | "dueDate"
  | "lmpDate"
  | "cycleLength"
  | "ultrasoundDate"
  | "ultrasoundWeeks"
  | "ultrasoundDays"
  | "conceptionDate"
  | "ivfTransferDate"
  | "referenceDate";

export interface PregnancyInput {
  method: PregnancyCalcMethod;
  dueDate: string;
  lmpDate: string;
  cycleLength: string;
  ultrasoundDate: string;
  ultrasoundWeeks: string;
  ultrasoundDays: string;
  conceptionDate: string;
  ivfTransferDate: string;
  ivfEmbryoAge: IvfEmbryoAge;
  referenceDate: string;
}

export interface PregnancyMilestone {
  label: string;
  gestationalAge: string;
  dateIso: string;
  formattedDate: string;
  notes: string;
}

export interface PregnancyResult {
  method: PregnancyCalcMethod;
  estimatedDueDate: string;
  formattedDueDate: string;
  lmpEquivalentStart: string;
  estimatedConceptionDate: string;
  formattedConceptionDate: string;
  referenceDate: string;
  gestationalDays: number;
  gestationalWeeks: number;
  gestationalRemainderDays: number;
  isBeforePregnancyStart: boolean;
  isPastDueDate: boolean;
  daysUntilDue: number;
  progressPercent: number;
  trimester: 1 | 2 | 3;
  trimesterLabel: string;
  milestones: PregnancyMilestone[];
  formulaSummary: string;
}

export type PregnancyCalculation =
  | { ok: true; result: PregnancyResult }
  | { ok: false; field: PregnancyField; error: string };

export const STANDARD_GESTATION_DAYS = 280;
export const STANDARD_CONCEPTION_GESTATION_DAYS = 266;
export const STANDARD_CYCLE_DAYS = 28;
export const MIN_CYCLE_DAYS = 21;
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

export function formatDisplayDateUtc(utcMs: number): string {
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

export function getTodayIsoLocal(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function calculatePregnancy(input: PregnancyInput): PregnancyCalculation {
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
    case "due-date": {
      const dueMs = parseIsoDateUtc(input.dueDate);
      if (dueMs === null) {
        return {
          ok: false,
          field: "dueDate",
          error: "Enter a valid estimated due date (YYYY-MM-DD).",
        };
      }
      eddMs = dueMs;
      lmpStartMs = addDaysUtc(dueMs, -STANDARD_GESTATION_DAYS);
      formulaSummary = `Gestational Day 0 = Due Date (${formatDisplayDateUtc(eddMs)}) − 280 days`;
      break;
    }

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
      const cycleAdjustment = cycleParsed.value - STANDARD_CYCLE_DAYS;
      lmpStartMs = addDaysUtc(lmpMs, cycleAdjustment);
      eddMs = addDaysUtc(lmpStartMs, STANDARD_GESTATION_DAYS);
      formulaSummary = `EDD = LMP (${formatDisplayDateUtc(lmpMs)}) + 280 days + (${cycleParsed.value} − 28) cycle adjustment`;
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
      eddMs = addDaysUtc(conceptionMs, STANDARD_CONCEPTION_GESTATION_DAYS);
      lmpStartMs = addDaysUtc(eddMs, -STANDARD_GESTATION_DAYS);
      formulaSummary = `EDD = Conception Date (${formatDisplayDateUtc(conceptionMs)}) + 266 days`;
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
      formulaSummary = `EDD = Ultrasound (${formatDisplayDateUtc(usMs)}) + (280 − ${totalUsDays}) days`;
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
      const daysToEdd = STANDARD_CONCEPTION_GESTATION_DAYS - embryoAge;
      eddMs = addDaysUtc(transferMs, daysToEdd);
      lmpStartMs = addDaysUtc(eddMs, -STANDARD_GESTATION_DAYS);
      formulaSummary = `EDD = Transfer Date (${formatDisplayDateUtc(transferMs)}) + (266 − ${embryoAge}) days`;
      break;
    }
  }

  const rawGestationalDays = Math.round((refMs - lmpStartMs) / MS_PER_DAY);
  const isBeforePregnancyStart = rawGestationalDays < 0;
  const isPastDueDate = rawGestationalDays > STANDARD_GESTATION_DAYS;
  const clampedDays = Math.max(0, rawGestationalDays);
  const gestationalWeeks = Math.floor(clampedDays / 7);
  const gestationalRemainderDays = clampedDays % 7;
  const daysUntilDue = Math.round((eddMs - refMs) / MS_PER_DAY);
  const progressPercent = Math.min(
    100,
    Math.max(0, (clampedDays / STANDARD_GESTATION_DAYS) * 100)
  );

  let trimester: 1 | 2 | 3 = 1;
  let trimesterLabel = "First Trimester (Weeks 1–13)";
  if (gestationalWeeks >= 28) {
    trimester = 3;
    trimesterLabel = "Third Trimester (Weeks 28–40+)";
  } else if (gestationalWeeks >= 14) {
    trimester = 2;
    trimesterLabel = "Second Trimester (Weeks 14–27)";
  }

  const conceptionMs = addDaysUtc(eddMs, -STANDARD_CONCEPTION_GESTATION_DAYS);

  const milestoneSpecs: Array<{
    label: string;
    gestationalAge: string;
    offsetDays: number;
    notes: string;
  }> = [
    {
      label: "Estimated Conception",
      gestationalAge: "2w 0d",
      offsetDays: 14,
      notes: "Approximate ovulation & fertilization window",
    },
    {
      label: "First Prenatal Visit Window",
      gestationalAge: "8w 0d",
      offsetDays: 56,
      notes: "Typical initial obstetric intake & dating scan",
    },
    {
      label: "Second Trimester Begins",
      gestationalAge: "14w 0d",
      offsetDays: 98,
      notes: "Transition from first to second trimester",
    },
    {
      label: "Anatomy Ultrasound Window",
      gestationalAge: "20w 0d",
      offsetDays: 140,
      notes: "Standard mid-pregnancy fetal anatomy scan (18–22w)",
    },
    {
      label: "Third Trimester Begins",
      gestationalAge: "28w 0d",
      offsetDays: 196,
      notes: "Transition to third trimester monitoring",
    },
    {
      label: "Early Term",
      gestationalAge: "37w 0d",
      offsetDays: 259,
      notes: "ACOG early-term threshold (37w 0d – 38w 6d)",
    },
    {
      label: "Full Term",
      gestationalAge: "39w 0d",
      offsetDays: 273,
      notes: "ACOG full-term threshold (39w 0d – 40w 6d)",
    },
    {
      label: "Estimated Due Date (EDD)",
      gestationalAge: "40w 0d",
      offsetDays: 280,
      notes: "40 weeks gestational age reference point",
    },
  ];

  const milestones: PregnancyMilestone[] = milestoneSpecs.map((item) => {
    const ms = addDaysUtc(lmpStartMs, item.offsetDays);
    return {
      label: item.label,
      gestationalAge: item.gestationalAge,
      dateIso: formatIsoUtc(ms),
      formattedDate: formatDisplayDateUtc(ms),
      notes: item.notes,
    };
  });

  return {
    ok: true,
    result: {
      method: input.method,
      estimatedDueDate: formatIsoUtc(eddMs),
      formattedDueDate: formatDisplayDateUtc(eddMs),
      lmpEquivalentStart: formatIsoUtc(lmpStartMs),
      estimatedConceptionDate: formatIsoUtc(conceptionMs),
      formattedConceptionDate: formatDisplayDateUtc(conceptionMs),
      referenceDate: formatIsoUtc(refMs),
      gestationalDays: rawGestationalDays,
      gestationalWeeks,
      gestationalRemainderDays,
      isBeforePregnancyStart,
      isPastDueDate,
      daysUntilDue,
      progressPercent,
      trimester,
      trimesterLabel,
      milestones,
      formulaSummary,
    },
  };
}
