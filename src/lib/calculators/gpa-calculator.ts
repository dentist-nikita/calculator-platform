export const MAX_GPA_COURSES = 20;

export const LETTER_GRADE_POINTS = {
  "A+": 4.0,
  A: 4.0,
  "A-": 3.7,
  "B+": 3.3,
  B: 3.0,
  "B-": 2.7,
  "C+": 2.3,
  C: 2.0,
  "C-": 1.7,
  "D+": 1.3,
  D: 1.0,
  "D-": 0.7,
  F: 0.0,
} as const;

export type GradedLetter = keyof typeof LETTER_GRADE_POINTS;
export type LetterGradeOption = GradedLetter | "P" | "NP";

export const LETTER_GRADE_OPTIONS: readonly {
  value: LetterGradeOption;
  label: string;
  points: number | null;
}[] = [
  { value: "A+", label: "A+ (4.0)", points: 4.0 },
  { value: "A", label: "A (4.0)", points: 4.0 },
  { value: "A-", label: "A- (3.7)", points: 3.7 },
  { value: "B+", label: "B+ (3.3)", points: 3.3 },
  { value: "B", label: "B (3.0)", points: 3.0 },
  { value: "B-", label: "B- (2.7)", points: 2.7 },
  { value: "C+", label: "C+ (2.3)", points: 2.3 },
  { value: "C", label: "C (2.0)", points: 2.0 },
  { value: "C-", label: "C- (1.7)", points: 1.7 },
  { value: "D+", label: "D+ (1.3)", points: 1.3 },
  { value: "D", label: "D (1.0)", points: 1.0 },
  { value: "D-", label: "D- (0.7)", points: 0.7 },
  { value: "F", label: "F (0.0)", points: 0.0 },
  { value: "P", label: "P (Pass, excluded)", points: null },
  { value: "NP", label: "NP (No Pass, excluded)", points: null },
];

export interface GpaCourseInput {
  id: string;
  name: string;
  credits: string;
  grade: LetterGradeOption;
}

export interface GpaInput {
  courses: GpaCourseInput[];
  priorGpa: string;
  priorCredits: string;
}

export type GpaField =
  | `course-${number}-credits`
  | `course-${number}-grade`
  | "priorGpa"
  | "priorCredits"
  | "courses";

export interface GpaCourseBreakdown {
  id: string;
  name: string;
  credits: number;
  grade: LetterGradeOption;
  gradePoints: number | null;
  qualityPoints: number | null;
}

export interface GpaResult {
  termGpa: number | null;
  termGradedCredits: number;
  termTotalCredits: number;
  termQualityPoints: number;
  cumulativeGpa: number;
  cumulativeCredits: number;
  cumulativeQualityPoints: number;
  hasPrior: boolean;
  priorGpa: number;
  priorCredits: number;
  breakdown: GpaCourseBreakdown[];
}

export type GpaOutcome =
  | { ok: true; result: GpaResult }
  | { ok: false; field: GpaField; error: string };

const NUMBER_PATTERN = /^[+-]?(?:\d+\.?\d*|\.\d+)$/;

function parseBoundedNumber(
  raw: string,
  label: string,
  min: number,
  max: number,
  exclusiveMin = false,
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { ok: false, error: `Enter ${label}.` };
  }
  if (trimmed.length > 32) {
    return { ok: false, error: `${label} must be 32 characters or fewer.` };
  }
  if (!NUMBER_PATTERN.test(trimmed)) {
    return { ok: false, error: `${label} must be a valid number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, error: `${label} must be finite.` };
  }
  if (exclusiveMin ? value <= min : value < min) {
    return {
      ok: false,
      error: exclusiveMin
        ? `${label} must be greater than ${min}.`
        : `${label} must be at least ${min}.`,
    };
  }
  if (value > max) {
    return { ok: false, error: `${label} must be ${max} or less.` };
  }
  return { ok: true, value };
}

export function isGradedLetter(grade: string): grade is GradedLetter {
  return Object.prototype.hasOwnProperty.call(LETTER_GRADE_POINTS, grade);
}

/**
 * Computes term and optional cumulative GPA on the standard US 4.0 scale.
 */
export function calculateGpa(input: GpaInput): GpaOutcome {
  if (input.courses.length === 0) {
    return { ok: false, field: "courses", error: "Add at least one course." };
  }
  if (input.courses.length > MAX_GPA_COURSES) {
    return {
      ok: false,
      field: "courses",
      error: `Enter at most ${MAX_GPA_COURSES} courses.`,
    };
  }

  let termGradedCredits = 0;
  let termTotalCredits = 0;
  let termQualityPoints = 0;
  const breakdown: GpaCourseBreakdown[] = [];

  for (let i = 0; i < input.courses.length; i += 1) {
    const course = input.courses[i];
    const rowLabel = course.name.trim().slice(0, 32) || `Course ${i + 1}`;
    const parsedCredits = parseBoundedNumber(
      course.credits,
      `${rowLabel} credits`,
      0,
      30,
      true,
    );
    if (!parsedCredits.ok) {
      return {
        ok: false,
        field: `course-${i}-credits`,
        error: parsedCredits.error,
      };
    }

    const credits = parsedCredits.value;
    termTotalCredits += credits;

    if (isGradedLetter(course.grade)) {
      const gradePoints = LETTER_GRADE_POINTS[course.grade];
      const qualityPoints = credits * gradePoints;
      termGradedCredits += credits;
      termQualityPoints += qualityPoints;
      breakdown.push({
        id: course.id,
        name: rowLabel,
        credits,
        grade: course.grade,
        gradePoints,
        qualityPoints,
      });
    } else if (course.grade === "P" || course.grade === "NP") {
      breakdown.push({
        id: course.id,
        name: rowLabel,
        credits,
        grade: course.grade,
        gradePoints: null,
        qualityPoints: null,
      });
    } else {
      return {
        ok: false,
        field: `course-${i}-grade`,
        error: `Select a valid letter grade for ${rowLabel}.`,
      };
    }
  }

  const priorGpaTrimmed = input.priorGpa.trim();
  const priorCreditsTrimmed = input.priorCredits.trim();
  const hasAnyPriorInput = priorGpaTrimmed.length > 0 || priorCreditsTrimmed.length > 0;

  let hasPrior = false;
  let priorGpa = 0;
  let priorCredits = 0;

  if (hasAnyPriorInput) {
    if (priorGpaTrimmed.length === 0) {
      return {
        ok: false,
        field: "priorGpa",
        error: "Enter Prior Cumulative GPA when Prior Completed Credits is provided.",
      };
    }
    if (priorCreditsTrimmed.length === 0) {
      return {
        ok: false,
        field: "priorCredits",
        error: "Enter Prior Completed Credits when Prior Cumulative GPA is provided.",
      };
    }

    const parsedPriorGpa = parseBoundedNumber(priorGpaTrimmed, "Prior GPA", 0, 4.0);
    if (!parsedPriorGpa.ok) {
      return { ok: false, field: "priorGpa", error: parsedPriorGpa.error };
    }
    const parsedPriorCredits = parseBoundedNumber(
      priorCreditsTrimmed,
      "Prior credits",
      0,
      400,
    );
    if (!parsedPriorCredits.ok) {
      return { ok: false, field: "priorCredits", error: parsedPriorCredits.error };
    }

    priorGpa = parsedPriorGpa.value;
    priorCredits = parsedPriorCredits.value;
    hasPrior = priorCredits > 0;
  }

  const cumulativeCredits = termGradedCredits + priorCredits;
  if (cumulativeCredits <= 0) {
    return {
      ok: false,
      field: "courses",
      error: "Include at least one graded course (A+ through F) or prior completed credits.",
    };
  }

  const termGpa = termGradedCredits > 0 ? termQualityPoints / termGradedCredits : null;
  const cumulativeQualityPoints = priorGpa * priorCredits + termQualityPoints;
  const cumulativeGpa = cumulativeQualityPoints / cumulativeCredits;

  return {
    ok: true,
    result: {
      termGpa,
      termGradedCredits,
      termTotalCredits,
      termQualityPoints,
      cumulativeGpa,
      cumulativeCredits,
      cumulativeQualityPoints,
      hasPrior,
      priorGpa,
      priorCredits,
      breakdown,
    },
  };
}

export function formatGpa(value: number): string {
  return value.toFixed(2);
}
