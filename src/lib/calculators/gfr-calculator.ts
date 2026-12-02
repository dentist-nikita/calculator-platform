export type GfrEquationMode = "creatinine" | "creatinine-cystatin";
export type CreatinineUnit = "mg_dl" | "umol_l";
export type BiologicalSex = "female" | "male";

export type GfrField = "creatinine" | "cystatinC" | "age";

export interface GfrInput {
  equationMode: GfrEquationMode;
  creatinineUnit: CreatinineUnit;
  creatinine: string;
  cystatinC: string;
  age: string;
  sex: BiologicalSex;
}

export interface KdigoStageInfo {
  stage: "G1" | "G2" | "G3a" | "G3b" | "G4" | "G5";
  label: string;
  rangeLabel: string;
  description: string;
}

export interface GfrResult {
  equationMode: GfrEquationMode;
  creatinineMgDl: number;
  creatinineUmolL: number;
  cystatinCMgL: number | null;
  ageYears: number;
  sex: BiologicalSex;
  egfr: number;
  kdigoStage: KdigoStageInfo;
  formulaSummary: string;
}

export type GfrCalculation =
  | { ok: true; result: GfrResult }
  | { ok: false; field: GfrField; error: string };

export const CREATININE_UMOL_PER_MGDL = 88.4;

export const KDIGO_GFR_STAGES: readonly KdigoStageInfo[] = [
  {
    stage: "G1",
    label: "Normal or high",
    rangeLabel: "≥ 90",
    description: "Normal or high eGFR (alone does not confirm CKD without kidney damage markers).",
  },
  {
    stage: "G2",
    label: "Mildly decreased",
    rangeLabel: "60 – 89",
    description: "Mildly decreased eGFR relative to a young adult.",
  },
  {
    stage: "G3a",
    label: "Mildly to moderately decreased",
    rangeLabel: "45 – 59",
    description: "Mild to moderate reduction in estimated glomerular filtration rate.",
  },
  {
    stage: "G3b",
    label: "Moderately to severely decreased",
    rangeLabel: "30 – 44",
    description: "Moderate to severe reduction in estimated glomerular filtration rate.",
  },
  {
    stage: "G4",
    label: "Severely decreased",
    rangeLabel: "15 – 29",
    description: "Severe reduction in kidney filtration; specialist nephrology review indicated.",
  },
  {
    stage: "G5",
    label: "Kidney failure",
    rangeLabel: "< 15",
    description: "Severely reduced filtration consistent with kidney failure range.",
  },
] as const;

const NUMBER_RE = /^[+-]?(?:\d+\.?\d*|\.\d+)$/;

function parseBoundedNumber(
  raw: string,
  min: number,
  max: number,
  label: string
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: `Enter ${label}.` };
  }
  if (trimmed.length > 32 || !NUMBER_RE.test(trimmed)) {
    return { ok: false, error: `${label} must be a valid number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, error: `${label} must be finite.` };
  }
  if (value < min || value > max) {
    return { ok: false, error: `${label} must be between ${min} and ${max}.` };
  }
  return { ok: true, value };
}

function classifyKdigoStage(egfr: number): KdigoStageInfo {
  if (egfr >= 90) return KDIGO_GFR_STAGES[0];
  if (egfr >= 60) return KDIGO_GFR_STAGES[1];
  if (egfr >= 45) return KDIGO_GFR_STAGES[2];
  if (egfr >= 30) return KDIGO_GFR_STAGES[3];
  if (egfr >= 15) return KDIGO_GFR_STAGES[4];
  return KDIGO_GFR_STAGES[5];
}

export function calculateGfr(input: GfrInput): GfrCalculation {
  const scrBounds =
    input.creatinineUnit === "mg_dl"
      ? { min: 0.1, max: 30, label: "Serum creatinine (mg/dL)" }
      : { min: 8.8, max: 2652, label: "Serum creatinine (µmol/L)" };

  const scrParsed = parseBoundedNumber(
    input.creatinine,
    scrBounds.min,
    scrBounds.max,
    scrBounds.label
  );
  if (!scrParsed.ok) {
    return { ok: false, field: "creatinine", error: scrParsed.error };
  }

  const ageParsed = parseBoundedNumber(input.age, 18, 120, "Age (years)");
  if (!ageParsed.ok) {
    return { ok: false, field: "age", error: ageParsed.error };
  }
  const ageYears = ageParsed.value;

  const creatinineMgDl =
    input.creatinineUnit === "mg_dl"
      ? scrParsed.value
      : scrParsed.value / CREATININE_UMOL_PER_MGDL;
  const creatinineUmolL = creatinineMgDl * CREATININE_UMOL_PER_MGDL;

  const kappa = input.sex === "female" ? 0.7 : 0.9;
  const scrRatio = creatinineMgDl / kappa;

  if (input.equationMode === "creatinine") {
    const alpha = input.sex === "female" ? -0.241 : -0.302;
    const sexFactor = input.sex === "female" ? 1.012 : 1.0;
    const egfr =
      142 *
      Math.pow(Math.min(scrRatio, 1), alpha) *
      Math.pow(Math.max(scrRatio, 1), -1.2) *
      Math.pow(0.9938, ageYears) *
      sexFactor;

    return {
      ok: true,
      result: {
        equationMode: "creatinine",
        creatinineMgDl,
        creatinineUmolL,
        cystatinCMgL: null,
        ageYears,
        sex: input.sex,
        egfr,
        kdigoStage: classifyKdigoStage(egfr),
        formulaSummary: `CKD-EPI 2021 Cr: 142 × min(SCr/${kappa},1)^${alpha} × max(SCr/${kappa},1)^−1.200 × 0.9938^${ageYears}${input.sex === "female" ? " × 1.012" : ""}`,
      },
    };
  }

  const cysParsed = parseBoundedNumber(
    input.cystatinC,
    0.2,
    15,
    "Serum cystatin C (mg/L)"
  );
  if (!cysParsed.ok) {
    return { ok: false, field: "cystatinC", error: cysParsed.error };
  }
  const cystatinCMgL = cysParsed.value;
  const cysRatio = cystatinCMgL / 0.8;
  const alpha = input.sex === "female" ? -0.219 : -0.144;
  const sexFactor = input.sex === "female" ? 0.963 : 1.0;

  const egfr =
    135 *
    Math.pow(Math.min(scrRatio, 1), alpha) *
    Math.pow(Math.max(scrRatio, 1), -0.544) *
    Math.pow(Math.min(cysRatio, 1), -0.323) *
    Math.pow(Math.max(cysRatio, 1), -0.778) *
    Math.pow(0.9961, ageYears) *
    sexFactor;

  return {
    ok: true,
    result: {
      equationMode: "creatinine-cystatin",
      creatinineMgDl,
      creatinineUmolL,
      cystatinCMgL,
      ageYears,
      sex: input.sex,
      egfr,
      kdigoStage: classifyKdigoStage(egfr),
      formulaSummary: `CKD-EPI 2021 Cr-CysC: 135 × min(SCr/${kappa},1)^${alpha} × max(SCr/${kappa},1)^−0.544 × min(SCys/0.8,1)^−0.323 × max(SCys/0.8,1)^−0.778 × 0.9961^${ageYears}${input.sex === "female" ? " × 0.963" : ""}`,
    },
  };
}
