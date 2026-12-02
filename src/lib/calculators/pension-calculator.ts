export type PensionMode = "lump-sum" | "joint-survivor" | "work-longer";

export type PensionInput = {
  mode: PensionMode;
  // Shared
  investmentReturn: string;
  colaRate: string;
  lifeExpectancy: string;
  // Mode 1: lump-sum
  retirementAge: string;
  lumpSumAmount: string;
  monthlyPension: string;
  // Mode 2: joint-survivor
  spouseAgeAtRetirement: string;
  spouseLifeExpectancy: string;
  singleLifePension: string;
  jointSurvivorPension: string;
  survivorBenefitPercent: string;
  // Mode 3: work-longer
  earlyRetirementAge: string;
  earlyMonthlyPension: string;
  laterRetirementAge: string;
  laterMonthlyPension: string;
};

export type PensionField = keyof PensionInput;

export type LumpSumResult = {
  mode: "lump-sum";
  recommendedOption: "Monthly Pension" | "Lump Sum" | "Equivalent";
  pensionPresentValue: number;
  lumpSumAmount: number;
  pvDifference: number;
  totalNominalPension: number;
  breakEvenAge: number | null;
  lumpSumLastsToAge: number | null;
  equivalentMonthlyFromLumpSum: number;
};

export type JointSurvivorResult = {
  mode: "joint-survivor";
  recommendedOption: "Single-Life" | "Joint-and-Survivor" | "Equivalent";
  singleLifePV: number;
  jointSurvivorPV: number;
  pvDifference: number;
  singleLifeNominal: number;
  jointSurvivorNominal: number;
  totalHouseholdYears: number;
};

export type WorkLongerResult = {
  mode: "work-longer";
  recommendedOption: "Work Longer" | "Retire Early" | "Equivalent";
  earlyPV: number;
  laterPV: number;
  pvDifference: number;
  earlyNominal: number;
  laterNominal: number;
  breakEvenAgePV: number | null;
  breakEvenAgeNominal: number | null;
};

export type PensionResult = LumpSumResult | JointSurvivorResult | WorkLongerResult;

export type PensionCalculation =
  | { ok: true; result: PensionResult }
  | { ok: false; field: PensionField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INTEGER_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: PensionField,
  label: string,
  min: number,
  max: number,
  allowZero = true
): { ok: true; value: number } | { ok: false; field: PensionField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (allowZero && min === 0) return { ok: true, value: 0 };
    return { ok: false, field, error: `Enter a value for ${label.toLowerCase()}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a non-negative number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
  }
  if (allowZero ? value < min : value <= min) {
    return {
      ok: false,
      field,
      error: allowZero
        ? `${label} must be at least ${min}.`
        : `${label} must be greater than ${min}.`,
    };
  }
  if (value > max) {
    return { ok: false, field, error: `${label} must be ${max.toLocaleString("en-US")} or less.` };
  }
  return { ok: true, value };
}

function parseInteger(
  raw: string,
  field: PensionField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: PensionField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (!INTEGER_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a whole number.` };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < min || value > max) {
    return { ok: false, field, error: `${label} must be between ${min} and ${max}.` };
  }
  return { ok: true, value };
}

export function calculatePension(input: PensionInput): PensionCalculation {
  const retParsed = parseDecimal(input.investmentReturn, "investmentReturn", "Investment return", 0, 25, true);
  if (!retParsed.ok) return retParsed;
  const rAnnual = retParsed.value / 100;
  const rMonthly = rAnnual / 12;

  const colaParsed = parseDecimal(input.colaRate, "colaRate", "Cost-of-living adjustment (COLA)", 0, 15, true);
  if (!colaParsed.ok) return colaParsed;
  const colaAnnual = colaParsed.value / 100;

  const lifeParsed = parseInteger(input.lifeExpectancy, "lifeExpectancy", "Your life expectancy", 50, 115);
  if (!lifeParsed.ok) return lifeParsed;
  const lifeExpectancy = lifeParsed.value;

  if (input.mode === "lump-sum") {
    const ageParsed = parseInteger(input.retirementAge, "retirementAge", "Retirement age", 40, 90);
    if (!ageParsed.ok) return ageParsed;
    const retirementAge = ageParsed.value;

    if (lifeExpectancy <= retirementAge) {
      return {
        ok: false,
        field: "lifeExpectancy",
        error: "Life expectancy must be greater than retirement age.",
      };
    }

    const lumpParsed = parseDecimal(input.lumpSumAmount, "lumpSumAmount", "Lump sum payout", 1, 100_000_000, false);
    if (!lumpParsed.ok) return lumpParsed;
    const lumpSum = lumpParsed.value;

    const penParsed = parseDecimal(input.monthlyPension, "monthlyPension", "Monthly pension income", 1, 1_000_000, false);
    if (!penParsed.ok) return penParsed;
    const monthlyPension = penParsed.value;

    const horizonMonths = (lifeExpectancy - retirementAge) * 12;
    let pensionPV = 0;
    let totalNominalPension = 0;

    for (let m = 0; m < horizonMonths; m++) {
      const yearIdx = Math.floor(m / 12);
      const payment = monthlyPension * Math.pow(1 + colaAnnual, yearIdx);
      totalNominalPension += payment;
      pensionPV += payment / Math.pow(1 + rMonthly, m + 1);
    }

    // Simulate lump sum withdrawal up to age 115
    const maxSimMonths = (115 - retirementAge) * 12;
    let balance = lumpSum;
    let breakEvenAge: number | null = null;
    for (let m = 0; m < maxSimMonths; m++) {
      const yearIdx = Math.floor(m / 12);
      const payment = monthlyPension * Math.pow(1 + colaAnnual, yearIdx);
      const prev = balance;
      balance = balance * (1 + rMonthly) - payment;
      if (balance <= 0) {
        const fraction = prev > 0 ? prev / (prev - balance) : 0;
        breakEvenAge = retirementAge + (m + fraction) / 12;
        break;
      }
    }

    // Equivalent level monthly payment from lump sum over horizonMonths
    const equivalentMonthlyFromLumpSum =
      rMonthly === 0
        ? lumpSum / horizonMonths
        : (lumpSum * rMonthly) / (1 - Math.pow(1 + rMonthly, -horizonMonths));

    const pvDifference = pensionPV - lumpSum;
    const recommendedOption =
      Math.abs(pvDifference) < 1
        ? "Equivalent"
        : pvDifference > 0
          ? "Monthly Pension"
          : "Lump Sum";

    return {
      ok: true,
      result: {
        mode: "lump-sum",
        recommendedOption,
        pensionPresentValue: pensionPV,
        lumpSumAmount: lumpSum,
        pvDifference,
        totalNominalPension,
        breakEvenAge,
        lumpSumLastsToAge: breakEvenAge,
        equivalentMonthlyFromLumpSum,
      },
    };
  }

  if (input.mode === "joint-survivor") {
    const ageParsed = parseInteger(input.retirementAge, "retirementAge", "Your retirement age", 40, 90);
    if (!ageParsed.ok) return ageParsed;
    const retirementAge = ageParsed.value;

    if (lifeExpectancy <= retirementAge) {
      return {
        ok: false,
        field: "lifeExpectancy",
        error: "Your life expectancy must be greater than your retirement age.",
      };
    }

    const spAgeParsed = parseInteger(
      input.spouseAgeAtRetirement,
      "spouseAgeAtRetirement",
      "Spouse's age at retirement",
      25,
      95
    );
    if (!spAgeParsed.ok) return spAgeParsed;
    const spouseAge = spAgeParsed.value;

    const spLifeParsed = parseInteger(
      input.spouseLifeExpectancy,
      "spouseLifeExpectancy",
      "Spouse's life expectancy",
      40,
      115
    );
    if (!spLifeParsed.ok) return spLifeParsed;
    const spouseLife = spLifeParsed.value;

    if (spouseLife <= spouseAge) {
      return {
        ok: false,
        field: "spouseLifeExpectancy",
        error: "Spouse's life expectancy must be greater than spouse's age at retirement.",
      };
    }

    const singleParsed = parseDecimal(
      input.singleLifePension,
      "singleLifePension",
      "Single-life monthly pension",
      0,
      1_000_000,
      true
    );
    if (!singleParsed.ok) return singleParsed;
    const singleMonthly = singleParsed.value;

    const jointParsed = parseDecimal(
      input.jointSurvivorPension,
      "jointSurvivorPension",
      "Joint-and-survivor monthly pension",
      0,
      1_000_000,
      true
    );
    if (!jointParsed.ok) return jointParsed;
    const jointMonthly = jointParsed.value;

    const survPctParsed = parseDecimal(
      input.survivorBenefitPercent,
      "survivorBenefitPercent",
      "Survivor benefit percentage",
      0,
      100,
      true
    );
    if (!survPctParsed.ok) return survPctParsed;
    const survivorRatio = survPctParsed.value / 100;

    const yourMonths = (lifeExpectancy - retirementAge) * 12;
    const spouseMonths = (spouseLife - spouseAge) * 12;
    const totalMonths = Math.max(yourMonths, spouseMonths);

    let singleLifePV = 0;
    let singleLifeNominal = 0;
    let jointSurvivorPV = 0;
    let jointSurvivorNominal = 0;

    for (let m = 0; m < totalMonths; m++) {
      const yearIdx = Math.floor(m / 12);
      const colaFactor = Math.pow(1 + colaAnnual, yearIdx);
      const disc = Math.pow(1 + rMonthly, m + 1);
      const youAlive = m < yourMonths;
      const spouseAlive = m < spouseMonths;

      if (youAlive) {
        const pSingle = singleMonthly * colaFactor;
        singleLifeNominal += pSingle;
        singleLifePV += pSingle / disc;
      }

      if (youAlive) {
        const pJoint = jointMonthly * colaFactor;
        jointSurvivorNominal += pJoint;
        jointSurvivorPV += pJoint / disc;
      } else if (spouseAlive) {
        const pSurv = jointMonthly * survivorRatio * colaFactor;
        jointSurvivorNominal += pSurv;
        jointSurvivorPV += pSurv / disc;
      }
    }

    const pvDifference = jointSurvivorPV - singleLifePV;
    const recommendedOption =
      Math.abs(pvDifference) < 1
        ? "Equivalent"
        : pvDifference > 0
          ? "Joint-and-Survivor"
          : "Single-Life";

    return {
      ok: true,
      result: {
        mode: "joint-survivor",
        recommendedOption,
        singleLifePV,
        jointSurvivorPV,
        pvDifference,
        singleLifeNominal,
        jointSurvivorNominal,
        totalHouseholdYears: totalMonths / 12,
      },
    };
  }

  // Mode 3: work-longer
  const earlyAgeParsed = parseInteger(
    input.earlyRetirementAge,
    "earlyRetirementAge",
    "Early retirement age",
    40,
    85
  );
  if (!earlyAgeParsed.ok) return earlyAgeParsed;
  const earlyAge = earlyAgeParsed.value;

  const laterAgeParsed = parseInteger(
    input.laterRetirementAge,
    "laterRetirementAge",
    "Later retirement age",
    41,
    90
  );
  if (!laterAgeParsed.ok) return laterAgeParsed;
  const laterAge = laterAgeParsed.value;

  if (laterAge <= earlyAge) {
    return {
      ok: false,
      field: "laterRetirementAge",
      error: "Later retirement age must be greater than early retirement age.",
    };
  }
  if (lifeExpectancy <= laterAge) {
    return {
      ok: false,
      field: "lifeExpectancy",
      error: "Life expectancy must be greater than later retirement age.",
    };
  }

  const earlyPenParsed = parseDecimal(
    input.earlyMonthlyPension,
    "earlyMonthlyPension",
    "Early monthly pension",
    0,
    1_000_000,
    true
  );
  if (!earlyPenParsed.ok) return earlyPenParsed;
  const earlyMonthly = earlyPenParsed.value;

  const laterPenParsed = parseDecimal(
    input.laterMonthlyPension,
    "laterMonthlyPension",
    "Later monthly pension",
    0,
    1_000_000,
    true
  );
  if (!laterPenParsed.ok) return laterPenParsed;
  const laterMonthly = laterPenParsed.value;

  const totalMonths = (lifeExpectancy - earlyAge) * 12;
  const delayMonths = (laterAge - earlyAge) * 12;

  let earlyPV = 0;
  let earlyNominal = 0;
  let laterPV = 0;
  let laterNominal = 0;
  let breakEvenAgePV: number | null = null;
  let breakEvenAgeNominal: number | null = null;

  for (let m = 0; m < totalMonths; m++) {
    const disc = Math.pow(1 + rMonthly, m + 1);
    const earlyYearIdx = Math.floor(m / 12);
    const pEarly = earlyMonthly * Math.pow(1 + colaAnnual, earlyYearIdx);
    earlyNominal += pEarly;
    earlyPV += pEarly / disc;

    if (m >= delayMonths) {
      const laterYearIdx = Math.floor((m - delayMonths) / 12);
      const pLater = laterMonthly * Math.pow(1 + colaAnnual, laterYearIdx);
      laterNominal += pLater;
      laterPV += pLater / disc;
    }

    if (m >= delayMonths) {
      if (breakEvenAgePV === null && laterPV >= earlyPV) {
        breakEvenAgePV = earlyAge + (m + 1) / 12;
      }
      if (breakEvenAgeNominal === null && laterNominal >= earlyNominal) {
        breakEvenAgeNominal = earlyAge + (m + 1) / 12;
      }
    }
  }

  const pvDifference = laterPV - earlyPV;
  const recommendedOption =
    Math.abs(pvDifference) < 1
      ? "Equivalent"
      : pvDifference > 0
        ? "Work Longer"
        : "Retire Early";

  return {
    ok: true,
    result: {
      mode: "work-longer",
      recommendedOption,
      earlyPV,
      laterPV,
      pvDifference,
      earlyNominal,
      laterNominal,
      breakEvenAgePV,
      breakEvenAgeNominal,
    },
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}
