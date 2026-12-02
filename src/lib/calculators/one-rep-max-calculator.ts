export type WeightUnit = "lbs" | "kg";
export type OneRepMaxFormulaId = "epley" | "brzycki" | "lombardi";

export type OneRepMaxField = "weight" | "reps";

export interface OneRepMaxInput {
  unit: WeightUnit;
  formula: OneRepMaxFormulaId;
  weight: string;
  reps: string;
}

export interface FormulaOneRepMax {
  id: OneRepMaxFormulaId;
  name: string;
  year: number;
  oneRepMax: number;
}

export interface TrainingPercentageRow {
  percentage: number;
  weight: number;
  estimatedReps: string;
}

export interface OneRepMaxResult {
  unit: WeightUnit;
  selectedFormula: OneRepMaxFormulaId;
  weight: number;
  reps: number;
  primaryOneRepMax: number;
  formulas: FormulaOneRepMax[];
  highRepWarning: boolean;
  percentages: TrainingPercentageRow[];
}

export type OneRepMaxCalculation =
  | { ok: true; result: OneRepMaxResult }
  | { ok: false; field: OneRepMaxField; error: string };

const TRAINING_PERCENTAGES: ReadonlyArray<{ percentage: number; estimatedReps: string }> = [
  { percentage: 100, estimatedReps: "1 rep" },
  { percentage: 95, estimatedReps: "2 reps" },
  { percentage: 90, estimatedReps: "3–4 reps" },
  { percentage: 85, estimatedReps: "5–6 reps" },
  { percentage: 80, estimatedReps: "7–8 reps" },
  { percentage: 75, estimatedReps: "9–10 reps" },
  { percentage: 70, estimatedReps: "11–12 reps" },
  { percentage: 65, estimatedReps: "13–15 reps" },
  { percentage: 60, estimatedReps: "16–20 reps" },
  { percentage: 55, estimatedReps: "20+ reps" },
  { percentage: 50, estimatedReps: "25+ reps" },
];

function parseBoundedNumber(
  raw: string,
  field: OneRepMaxField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: OneRepMaxField; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field, error: `Enter a value for ${label}.` };
  }
  if (trimmed.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const normalized = trimmed.replaceAll(",", "");
  if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(normalized)) {
    return { ok: false, field, error: `Enter a valid number for ${label}.` };
  }
  const value = Number(normalized);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
  }
  if (value < min || value > max) {
    return { ok: false, field, error: `${label} must be between ${min} and ${max}.` };
  }
  return { ok: true, value };
}

/**
 * Estimates One-Repetition Maximum (1RM) using Epley (1985), Brzycki (1993), and Lombardi (1989).
 * When reps === 1, all formulas return the lifted weight directly.
 */
export function calculateOneRepMax(input: OneRepMaxInput): OneRepMaxCalculation {
  const maxWeight = input.unit === "lbs" ? 2000 : 1000;
  const wRes = parseBoundedNumber(
    input.weight,
    "weight",
    `Weight lifted (${input.unit})`,
    1,
    maxWeight
  );
  if (!wRes.ok) return wRes;

  const rRes = parseBoundedNumber(input.reps, "reps", "Repetitions", 1, 30);
  if (!rRes.ok) return rRes;

  const reps = Math.floor(rRes.value);
  if (reps !== rRes.value) {
    return { ok: false, field: "reps", error: "Repetitions must be a whole number from 1 to 30." };
  }

  const weight = wRes.value;

  const epley = reps === 1 ? weight : weight * (1 + reps / 30);
  const brzycki = reps === 1 ? weight : weight * (36 / (37 - reps));
  const lombardi = reps === 1 ? weight : weight * Math.pow(reps, 0.1);

  const formulas: FormulaOneRepMax[] = [
    { id: "epley", name: "Epley", year: 1985, oneRepMax: epley },
    { id: "brzycki", name: "Brzycki", year: 1993, oneRepMax: brzycki },
    { id: "lombardi", name: "Lombardi", year: 1989, oneRepMax: lombardi },
  ];

  const primary = formulas.find((f) => f.id === input.formula) ?? formulas[0];
  const percentages: TrainingPercentageRow[] = TRAINING_PERCENTAGES.map((row) => ({
    percentage: row.percentage,
    weight: primary.oneRepMax * (row.percentage / 100),
    estimatedReps: row.estimatedReps,
  }));

  return {
    ok: true,
    result: {
      unit: input.unit,
      selectedFormula: input.formula,
      weight,
      reps,
      primaryOneRepMax: primary.oneRepMax,
      formulas,
      highRepWarning: reps > 10,
      percentages,
    },
  };
}
