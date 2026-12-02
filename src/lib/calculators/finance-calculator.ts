export type TvmSolveFor = "fv" | "pv" | "pmt" | "iy" | "n";
export type PaymentTiming = "end" | "beginning";

export type FinanceCalculatorInput = {
  solveFor: TvmSolveFor;
  n: string;
  iy: string;
  pv: string;
  pmt: string;
  fv: string;
  py: string;
  cy: string;
  timing: PaymentTiming;
};

export type FinanceField = keyof FinanceCalculatorInput;

export type FinanceScheduleRow = {
  period: number;
  beginningBalance: number;
  payment: number;
  interest: number;
  endingBalance: number;
};

export type FinanceCalculatorResult = {
  solveFor: TvmSolveFor;
  solvedValue: number;
  n: number;
  iy: number;
  pv: number;
  pmt: number;
  fv: number;
  py: number;
  cy: number;
  timing: PaymentTiming;
  periodicRatePercent: number;
  totalPayments: number;
  totalInterest: number;
  schedule: FinanceScheduleRow[];
};

export type FinanceCalculation =
  | { ok: true; result: FinanceCalculatorResult }
  | { ok: false; field: FinanceField; error: string };

const SIGNED_DECIMAL_PATTERN = /^-?(?:\d+(?:\.\d*)?|\.\d+)$/;
const POSITIVE_INT_PATTERN = /^\d+$/;

function parseSignedNumber(
  raw: string,
  field: FinanceField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: FinanceField; error: string } {
  const trimmed = raw.trim();
  if (trimmed === "") {
    return { ok: false, field, error: `Enter ${label}.` };
  }
  if (!SIGNED_DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a valid number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value < min || value > max) {
    return {
      ok: false,
      field,
      error: `${label} must be between ${min.toLocaleString("en-US")} and ${max.toLocaleString("en-US")}.`,
    };
  }
  return { ok: true, value };
}

function parsePositiveInt(
  raw: string,
  field: FinanceField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: FinanceField; error: string } {
  const trimmed = raw.trim();
  if (trimmed === "") {
    return { ok: false, field, error: `Enter ${label}.` };
  }
  if (!POSITIVE_INT_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a whole number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value < min || value > max) {
    return {
      ok: false,
      field,
      error: `${label} must be between ${min} and ${max}.`,
    };
  }
  return { ok: true, value };
}

/**
 * Converts nominal annual rate I/Y (%) with compounding C/Y and payments P/Y
 * into the effective interest rate per payment period (decimal).
 */
export function nominalToPeriodicRate(iyPercent: number, py: number, cy: number): number {
  const r = iyPercent / 100;
  if (r === 0) return 0;
  if (py === cy) return r / py;
  return Math.pow(1 + r / cy, cy / py) - 1;
}

/**
 * Converts effective periodic rate i (decimal) back to nominal annual rate I/Y (%).
 */
export function periodicRateToNominal(i: number, py: number, cy: number): number {
  if (i === 0) return 0;
  if (py === cy) return i * py * 100;
  return cy * (Math.pow(1 + i, py / cy) - 1) * 100;
}

function tvmEquation(
  i: number,
  n: number,
  pv: number,
  pmt: number,
  fv: number,
  k: number
): number {
  if (Math.abs(i) < 1e-12) {
    return pv + pmt * n + fv;
  }
  const factor = Math.pow(1 + i, n);
  return pv * factor + pmt * (1 + i * k) * ((factor - 1) / i) + fv;
}

function solvePeriodicRate(
  n: number,
  pv: number,
  pmt: number,
  fv: number,
  k: number
): number | null {
  // Check if i = 0 is already a root
  if (Math.abs(tvmEquation(0, n, pv, pmt, fv, k)) < 1e-9) {
    return 0;
  }

  // Bracket search in (-0.99, 10]
  const samples = [
    -0.95, -0.75, -0.5, -0.25, -0.1, -0.05, -0.01, -0.001, 0,
    0.0005, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.25, 0.5, 1, 2, 5, 10,
  ];

  // Prefer positive rate bracket first if one exists
  let low: number | null = null;
  let high: number | null = null;

  for (let idx = 0; idx < samples.length - 1; idx++) {
    const a = samples[idx];
    const b = samples[idx + 1];
    if (a < 0 && b <= 0) continue; // first pass: non-negative rates
    const fa = tvmEquation(a, n, pv, pmt, fv, k);
    const fb = tvmEquation(b, n, pv, pmt, fv, k);
    if (Number.isFinite(fa) && Number.isFinite(fb) && fa * fb <= 0) {
      low = a;
      high = b;
      break;
    }
  }

  // Second pass: allow negative rates if no positive rate root found
  if (low === null) {
    for (let idx = 0; idx < samples.length - 1; idx++) {
      const a = samples[idx];
      const b = samples[idx + 1];
      if (b > 0) continue;
      const fa = tvmEquation(a, n, pv, pmt, fv, k);
      const fb = tvmEquation(b, n, pv, pmt, fv, k);
      if (Number.isFinite(fa) && Number.isFinite(fb) && fa * fb <= 0) {
        low = a;
        high = b;
        break;
      }
    }
  }

  if (low === null || high === null) {
    return null;
  }

  let fLow = tvmEquation(low, n, pv, pmt, fv, k);
  let mid = (low + high) / 2;

  for (let iter = 0; iter < 120; iter++) {
    mid = (low + high) / 2;
    const fMid = tvmEquation(mid, n, pv, pmt, fv, k);
    if (!Number.isFinite(fMid)) return null;
    if (Math.abs(fMid) < 1e-11 || Math.abs(high - low) < 1e-12) {
      return mid;
    }
    if (fLow * fMid <= 0) {
      high = mid;
    } else {
      low = mid;
      fLow = fMid;
    }
  }

  return mid;
}

function buildSchedule(
  n: number,
  i: number,
  pv: number,
  pmt: number,
  k: number
): FinanceScheduleRow[] {
  const totalPeriods = Math.min(Math.floor(n), 600);
  if (totalPeriods <= 0) return [];

  const rows: FinanceScheduleRow[] = [];
  let balance = pv;

  for (let p = 1; p <= totalPeriods; p++) {
    const beginningBalance = balance;
    let interest: number;
    if (k === 1) {
      // Beginning of period payment
      interest = (beginningBalance + pmt) * i;
      balance = beginningBalance + pmt + interest;
    } else {
      // End of period payment
      interest = beginningBalance * i;
      balance = beginningBalance + interest + pmt;
    }
    rows.push({
      period: p,
      beginningBalance,
      payment: pmt,
      interest,
      endingBalance: balance,
    });
  }

  return rows;
}

export function calculateFinanceTvm(input: FinanceCalculatorInput): FinanceCalculation {
  const pyRes = parsePositiveInt(input.py, "py", "P/Y (payments per year)", 1, 365);
  if (!pyRes.ok) return pyRes;
  const cyRes = parsePositiveInt(input.cy, "cy", "C/Y (compounding per year)", 1, 365);
  if (!cyRes.ok) return cyRes;

  const py = pyRes.value;
  const cy = cyRes.value;
  const k = input.timing === "beginning" ? 1 : 0;

  let n = 0;
  let iy = 0;
  let pv = 0;
  let pmt = 0;
  let fv = 0;

  if (input.solveFor !== "n") {
    const nRes = parseSignedNumber(input.n, "n", "N (# of periods)", 0.0001, 10_000);
    if (!nRes.ok) return nRes;
    n = nRes.value;
  }

  if (input.solveFor !== "iy") {
    const iyRes = parseSignedNumber(input.iy, "iy", "I/Y (interest per year)", -99, 1_000);
    if (!iyRes.ok) return iyRes;
    iy = iyRes.value;
  }

  if (input.solveFor !== "pv") {
    const pvRes = parseSignedNumber(input.pv, "pv", "PV (present value)", -1_000_000_000, 1_000_000_000);
    if (!pvRes.ok) return pvRes;
    pv = pvRes.value;
  }

  if (input.solveFor !== "pmt") {
    const pmtRes = parseSignedNumber(input.pmt, "pmt", "PMT (periodic payment)", -1_000_000_000, 1_000_000_000);
    if (!pmtRes.ok) return pmtRes;
    pmt = pmtRes.value;
  }

  if (input.solveFor !== "fv") {
    const fvRes = parseSignedNumber(input.fv, "fv", "FV (future value)", -1_000_000_000, 1_000_000_000);
    if (!fvRes.ok) return fvRes;
    fv = fvRes.value;
  }

  let i = input.solveFor !== "iy" ? nominalToPeriodicRate(iy, py, cy) : 0;
  if (i <= -1) {
    return { ok: false, field: "iy", error: "Interest rate results in an invalid periodic rate <= -100%." };
  }

  let solvedValue = 0;

  switch (input.solveFor) {
    case "fv": {
      if (Math.abs(i) < 1e-12) {
        fv = -(pv + pmt * n);
      } else {
        const factor = Math.pow(1 + i, n);
        fv = -(pv * factor + pmt * (1 + i * k) * ((factor - 1) / i));
      }
      solvedValue = fv;
      break;
    }

    case "pv": {
      if (Math.abs(i) < 1e-12) {
        pv = -(fv + pmt * n);
      } else {
        const factor = Math.pow(1 + i, n);
        pv = -(fv + pmt * (1 + i * k) * ((factor - 1) / i)) / factor;
      }
      solvedValue = pv;
      break;
    }

    case "pmt": {
      if (Math.abs(i) < 1e-12) {
        pmt = -(pv + fv) / n;
      } else {
        const factor = Math.pow(1 + i, n);
        const denom = (1 + i * k) * ((factor - 1) / i);
        if (Math.abs(denom) < 1e-15) {
          return { ok: false, field: "n", error: "Cannot solve PMT when annuity factor is zero." };
        }
        pmt = -(pv * factor + fv) / denom;
      }
      solvedValue = pmt;
      break;
    }

    case "n": {
      if (Math.abs(i) < 1e-12) {
        if (Math.abs(pmt) < 1e-12) {
          return {
            ok: false,
            field: "pmt",
            error: "Cannot solve N when both I/Y and PMT are 0.",
          };
        }
        n = -(pv + fv) / pmt;
      } else {
        const a = (pmt * (1 + i * k)) / i;
        const denom = pv + a;
        const numer = a - fv;
        if (Math.abs(denom) < 1e-12 || numer / denom <= 0) {
          return {
            ok: false,
            field: "fv",
            error: "No real number of periods N exists for these PV, PMT, FV, and I/Y values.",
          };
        }
        n = Math.log(numer / denom) / Math.log(1 + i);
      }
      if (!Number.isFinite(n) || n <= 0) {
        return {
          ok: false,
          field: "pmt",
          error: "Calculated N is not positive. Check the cash-flow signs of PV, PMT, and FV.",
        };
      }
      solvedValue = n;
      break;
    }

    case "iy": {
      const solvedI = solvePeriodicRate(n, pv, pmt, fv, k);
      if (solvedI === null || !Number.isFinite(solvedI) || solvedI <= -1) {
        return {
          ok: false,
          field: "fv",
          error: "No valid interest rate exists for these cash flows (ensure inflows and outflows have opposite signs).",
        };
      }
      i = solvedI;
      iy = periodicRateToNominal(i, py, cy);
      if (!Number.isFinite(iy)) {
        return { ok: false, field: "fv", error: "Interest rate overflowed for the given cash flows." };
      }
      solvedValue = iy;
      break;
    }
  }

  if (!Number.isFinite(solvedValue)) {
    return { ok: false, field: "n", error: "Calculation overflowed. Try smaller period or value inputs." };
  }

  const totalPayments = pmt * n;
  const totalInterest = -(pv + totalPayments + fv);
  const schedule = buildSchedule(n, i, pv, pmt, k);

  return {
    ok: true,
    result: {
      solveFor: input.solveFor,
      solvedValue,
      n,
      iy,
      pv,
      pmt,
      fv,
      py,
      cy,
      timing: input.timing,
      periodicRatePercent: i * 100,
      totalPayments,
      totalInterest,
      schedule,
    },
  };
}

export function formatCurrency(value: number): string {
  const normalized = Math.abs(value) < 0.005 ? 0 : value;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(normalized);
}

export function formatNumber(value: number, maxDecimals = 4): string {
  const normalized = Math.abs(value) < 1e-9 ? 0 : value;
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  }).format(normalized);
}
