export const MAX_GRADE_ITEMS = 20;

export type GradeMode = "weighted" | "final-needed";

export interface GradeItemInput {
  id: string;
  name: string;
  score: string;
  weight: string;
}

export interface WeightedGradeInput {
  mode: "weighted";
  items: GradeItemInput[];
}

export interface FinalNeededInput {
  mode: "final-needed";
  currentGrade: string;
  targetGrade: string;
  finalWeight: string;
}

export type GradeInput = WeightedGradeInput | FinalNeededInput;

export type GradeField =
  | `item-${number}-score`
  | `item-${number}-weight`
  | "items"
  | "currentGrade"
  | "targetGrade"
  | "finalWeight";

export interface GradeItemBreakdown {
  id: string;
  name: string;
  score: number;
  weight: number;
  weightedContribution: number;
}

export interface WeightedGradeResult {
  mode: "weighted";
  weightedAverage: number;
  letterGrade: string;
  totalWeight: number;
  remainingWeight: number;
  earnedWeightedPoints: number;
  breakdown: GradeItemBreakdown[];
}

export interface FinalNeededResult {
  mode: "final-needed";
  requiredFinalScore: number;
  requiredLetterGrade: string;
  currentGrade: number;
  targetGrade: number;
  finalWeight: number;
  currentWeight: number;
  feasibility: "already-secured" | "achievable" | "extra-credit-needed";
}

export type GradeResult = WeightedGradeResult | FinalNeededResult;

export type GradeOutcome =
  | { ok: true; result: GradeResult }
  | { ok: false; field: GradeField; error: string };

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

/**
 * Maps a percentage score to a standard US letter grade.
 */
export function percentageToLetterGrade(percent: number): string {
  if (percent >= 97) return "A+";
  if (percent >= 93) return "A";
  if (percent >= 90) return "A-";
  if (percent >= 87) return "B+";
  if (percent >= 83) return "B";
  if (percent >= 80) return "B-";
  if (percent >= 77) return "C+";
  if (percent >= 73) return "C";
  if (percent >= 70) return "C-";
  if (percent >= 67) return "D+";
  if (percent >= 63) return "D";
  if (percent >= 60) return "D-";
  return "F";
}

/**
 * Computes either a weighted course average or the final exam score needed to hit a target grade.
 */
export function calculateGrade(input: GradeInput): GradeOutcome {
  if (input.mode === "weighted") {
    if (input.items.length === 0) {
      return { ok: false, field: "items", error: "Add at least one assignment or exam." };
    }
    if (input.items.length > MAX_GRADE_ITEMS) {
      return {
        ok: false,
        field: "items",
        error: `Enter at most ${MAX_GRADE_ITEMS} grade items.`,
      };
    }

    let totalWeight = 0;
    let earnedWeightedPoints = 0;
    const breakdown: GradeItemBreakdown[] = [];

    for (let i = 0; i < input.items.length; i += 1) {
      const item = input.items[i];
      const rowLabel = item.name.trim().slice(0, 32) || `Item ${i + 1}`;

      const parsedScore = parseBoundedNumber(item.score, `${rowLabel} score`, 0, 200);
      if (!parsedScore.ok) {
        return { ok: false, field: `item-${i}-score`, error: parsedScore.error };
      }

      const parsedWeight = parseBoundedNumber(
        item.weight,
        `${rowLabel} weight`,
        0,
        100,
        true,
      );
      if (!parsedWeight.ok) {
        return { ok: false, field: `item-${i}-weight`, error: parsedWeight.error };
      }

      const score = parsedScore.value;
      const weight = parsedWeight.value;
      const weightedContribution = (score * weight) / 100;

      totalWeight += weight;
      earnedWeightedPoints += weightedContribution;

      breakdown.push({
        id: item.id,
        name: rowLabel,
        score,
        weight,
        weightedContribution,
      });
    }

    const weightedAverage = (earnedWeightedPoints / totalWeight) * 100;
    const remainingWeight = Math.max(0, 100 - totalWeight);

    return {
      ok: true,
      result: {
        mode: "weighted",
        weightedAverage,
        letterGrade: percentageToLetterGrade(weightedAverage),
        totalWeight,
        remainingWeight,
        earnedWeightedPoints,
        breakdown,
      },
    };
  }

  const parsedCurrent = parseBoundedNumber(input.currentGrade, "Current grade", 0, 200);
  if (!parsedCurrent.ok) {
    return { ok: false, field: "currentGrade", error: parsedCurrent.error };
  }

  const parsedTarget = parseBoundedNumber(input.targetGrade, "Target grade", 0, 200);
  if (!parsedTarget.ok) {
    return { ok: false, field: "targetGrade", error: parsedTarget.error };
  }

  const parsedWeight = parseBoundedNumber(
    input.finalWeight,
    "Final exam weight",
    0,
    100,
    true,
  );
  if (!parsedWeight.ok) {
    return { ok: false, field: "finalWeight", error: parsedWeight.error };
  }

  const currentGrade = parsedCurrent.value;
  const targetGrade = parsedTarget.value;
  const finalWeight = parsedWeight.value;
  const currentWeight = 100 - finalWeight;
  const w = finalWeight / 100;

  const requiredFinalScore = (targetGrade - currentGrade * (1 - w)) / w;
  const feasibility: FinalNeededResult["feasibility"] =
    requiredFinalScore <= 0
      ? "already-secured"
      : requiredFinalScore > 100
        ? "extra-credit-needed"
        : "achievable";

  return {
    ok: true,
    result: {
      mode: "final-needed",
      requiredFinalScore,
      requiredLetterGrade: percentageToLetterGrade(requiredFinalScore),
      currentGrade,
      targetGrade,
      finalWeight,
      currentWeight,
      feasibility,
    },
  };
}
