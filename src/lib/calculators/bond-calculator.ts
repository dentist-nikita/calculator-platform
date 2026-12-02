export type BondMode = "solve" | "dirty";
export type BondSolveFor = "price" | "yield" | "years";
export type BondCouponUnit = "%" | "$";
export type BondFrequency = "annually" | "semiannually" | "quarterly" | "monthly";
export type BondDayCount = "30/360" | "actual/actual";

export type BondInput = {
  mode: BondMode;
  solveFor: BondSolveFor;
  bondPrice: string;
  faceValue: string;
  yieldToMaturity: string;
  yearsToMaturity: string;
  couponValue: string;
  couponUnit: BondCouponUnit;
  couponFrequency: BondFrequency;
  settlementDate: string;
  maturityDate: string;
  dayCount: BondDayCount;
};

export type BondField =
  | "bondPrice"
  | "faceValue"
  | "yieldToMaturity"
  | "yearsToMaturity"
  | "couponValue"
  | "settlementDate"
  | "maturityDate";

export type BondResult = {
  mode: BondMode;
  solveFor: BondSolveFor;
  primaryLabel: string;
  primaryValueFormatted: string;
  price: number;
  dirtyPrice: number;
  accruedInterest: number;
  faceValue: number;
  annualCouponDollar: number;
  couponRatePercent: number;
  yieldToMaturityPercent: number;
  yearsToMaturity: number;
  currentYieldPercent: number;
  totalCoupons: number;
  totalPayoutAtMaturity: number;
  priceStatus: "Par" | "Premium" | "Discount";
  remainingCoupons?: number;
  nextCouponDate?: string;
};

export type BondCalculation =
  | { ok: true; result: BondResult }
  | { ok: false; field: BondField; error: string };

const NON_NEG_DECIMAL = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const FREQ_PER_YEAR: Record<BondFrequency, number> = {
  annually: 1,
  semiannually: 2,
  quarterly: 4,
  monthly: 12,
};

function parseDecimal(
  raw: string,
  field: BondField,
  label: string,
  min: number,
  max: number,
  allowZero = true
): { ok: true; value: number } | { ok: false; field: BondField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (allowZero && min === 0) return { ok: true, value: 0 };
    return { ok: false, field, error: `Enter a value for ${label.toLowerCase()}.` };
  }
  if (!NON_NEG_DECIMAL.test(trimmed)) {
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

type Ymd = { y: number; m: number; d: number; ms: number };

function parseDateYmd(
  raw: string,
  field: BondField,
  label: string
): { ok: true; date: Ymd } | { ok: false; field: BondField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!DATE_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a valid YYYY-MM-DD date.` };
  }
  const [y, m, d] = trimmed.split("-").map(Number);
  const ms = Date.UTC(y, m - 1, d);
  const check = new Date(ms);
  if (
    check.getUTCFullYear() !== y ||
    check.getUTCMonth() !== m - 1 ||
    check.getUTCDate() !== d
  ) {
    return { ok: false, field, error: `${label} is not a valid calendar date.` };
  }
  return { ok: true, date: { y, m, d, ms } };
}

function subtractMonths(ymd: Ymd, months: number): Ymd {
  const totalMonths = ymd.y * 12 + (ymd.m - 1) - months;
  const targetY = Math.floor(totalMonths / 12);
  const targetM = (totalMonths % 12) + 1;
  const maxDay = new Date(Date.UTC(targetY, targetM, 0)).getUTCDate();
  const targetD = Math.min(ymd.d, maxDay);
  return {
    y: targetY,
    m: targetM,
    d: targetD,
    ms: Date.UTC(targetY, targetM - 1, targetD),
  };
}

function formatYmd(ymd: Ymd): string {
  const mm = String(ymd.m).padStart(2, "0");
  const dd = String(ymd.d).padStart(2, "0");
  return `${ymd.y}-${mm}-${dd}`;
}

function days30360(a: Ymd, b: Ymd): number {
  const d1 = Math.min(a.d, 30);
  const d2 = d1 === 30 && b.d === 31 ? 30 : b.d;
  return 360 * (b.y - a.y) + 30 * (b.m - a.m) + (d2 - d1);
}

function daysBetween(a: Ymd, b: Ymd, convention: BondDayCount): number {
  if (convention === "30/360") return days30360(a, b);
  return (b.ms - a.ms) / 86_400_000;
}

function bondPriceFromParams(
  face: number,
  periodicCoupon: number,
  annualYtmDecimal: number,
  years: number,
  freq: number
): number {
  const periods = years * freq;
  const y = annualYtmDecimal / freq;
  if (Math.abs(y) < 1e-12) {
    return periodicCoupon * periods + face;
  }
  const pvFactor = Math.pow(1 + y, -periods);
  return periodicCoupon * ((1 - pvFactor) / y) + face * pvFactor;
}

function solveYield(
  targetPrice: number,
  face: number,
  periodicCoupon: number,
  years: number,
  freq: number
): number | null {
  let lo = -0.95;
  let hi = 2.0;
  let fLo = bondPriceFromParams(face, periodicCoupon, lo, years, freq) - targetPrice;
  const fHi = bondPriceFromParams(face, periodicCoupon, hi, years, freq) - targetPrice;
  if (fLo * fHi > 0) return null;

  for (let i = 0; i < 100; i++) {
    const mid = (lo + hi) / 2;
    const fMid = bondPriceFromParams(face, periodicCoupon, mid, years, freq) - targetPrice;
    if (Math.abs(fMid) < 1e-9 || hi - lo < 1e-10) return mid;
    if (fLo * fMid <= 0) {
      hi = mid;
    } else {
      lo = mid;
      fLo = fMid;
    }
  }
  return (lo + hi) / 2;
}

function solveYears(
  targetPrice: number,
  face: number,
  periodicCoupon: number,
  annualYtmDecimal: number,
  freq: number
): number | null {
  let lo = 0.01;
  let hi = 100;
  let fLo = bondPriceFromParams(face, periodicCoupon, annualYtmDecimal, lo, freq) - targetPrice;
  const fHi = bondPriceFromParams(face, periodicCoupon, annualYtmDecimal, hi, freq) - targetPrice;
  if (Math.abs(fLo) < 1e-6) return lo;
  if (fLo * fHi > 0) return null;

  for (let i = 0; i < 100; i++) {
    const mid = (lo + hi) / 2;
    const fMid = bondPriceFromParams(face, periodicCoupon, annualYtmDecimal, mid, freq) - targetPrice;
    if (Math.abs(fMid) < 1e-9 || hi - lo < 1e-9) return mid;
    if (fLo * fMid <= 0) {
      hi = mid;
    } else {
      lo = mid;
      fLo = fMid;
    }
  }
  return (lo + hi) / 2;
}

export function calculateBond(input: BondInput): BondCalculation {
  const faceParsed = parseDecimal(input.faceValue, "faceValue", "Face value", 0, 100_000_000, false);
  if (!faceParsed.ok) return faceParsed;
  const faceValue = faceParsed.value;

  const couponParsed = parseDecimal(
    input.couponValue,
    "couponValue",
    "Annual coupon",
    0,
    input.couponUnit === "%" ? 50 : 50_000_000,
    true
  );
  if (!couponParsed.ok) return couponParsed;

  const annualCouponDollar =
    input.couponUnit === "%" ? (faceValue * couponParsed.value) / 100 : couponParsed.value;
  const couponRatePercent =
    input.couponUnit === "%" ? couponParsed.value : (annualCouponDollar / faceValue) * 100;

  const freq = FREQ_PER_YEAR[input.couponFrequency];
  const periodicCoupon = annualCouponDollar / freq;

  if (input.mode === "solve") {
    let price = 0;
    let ytmPercent = 0;
    let years = 0;

    if (input.solveFor === "price") {
      const yParsed = parseDecimal(input.yieldToMaturity, "yieldToMaturity", "Yield to maturity", 0, 100, true);
      if (!yParsed.ok) return yParsed;
      ytmPercent = yParsed.value;

      const tParsed = parseDecimal(input.yearsToMaturity, "yearsToMaturity", "Time to maturity", 0, 100, false);
      if (!tParsed.ok) return tParsed;
      years = tParsed.value;

      price = bondPriceFromParams(faceValue, periodicCoupon, ytmPercent / 100, years, freq);
    } else if (input.solveFor === "yield") {
      const pParsed = parseDecimal(input.bondPrice, "bondPrice", "Bond price", 0, 1_000_000_000, false);
      if (!pParsed.ok) return pParsed;
      price = pParsed.value;

      const tParsed = parseDecimal(input.yearsToMaturity, "yearsToMaturity", "Time to maturity", 0, 100, false);
      if (!tParsed.ok) return tParsed;
      years = tParsed.value;

      const solved = solveYield(price, faceValue, periodicCoupon, years, freq);
      if (solved === null || !Number.isFinite(solved)) {
        return {
          ok: false,
          field: "bondPrice",
          error: "Unable to solve yield to maturity for this bond price.",
        };
      }
      ytmPercent = solved * 100;
    } else {
      const pParsed = parseDecimal(input.bondPrice, "bondPrice", "Bond price", 0, 1_000_000_000, false);
      if (!pParsed.ok) return pParsed;
      price = pParsed.value;

      const yParsed = parseDecimal(input.yieldToMaturity, "yieldToMaturity", "Yield to maturity", 0, 100, true);
      if (!yParsed.ok) return yParsed;
      ytmPercent = yParsed.value;

      const solved = solveYears(price, faceValue, periodicCoupon, ytmPercent / 100, freq);
      if (solved === null || !Number.isFinite(solved)) {
        return {
          ok: false,
          field: "bondPrice",
          error: "No maturity between 0.01 and 100 years matches this price and yield.",
        };
      }
      years = solved;
    }

    const currentYieldPercent = (annualCouponDollar / price) * 100;
    const totalCoupons = annualCouponDollar * years;
    const totalPayoutAtMaturity = faceValue + totalCoupons;
    const priceStatus =
      Math.abs(price - faceValue) < 0.005
        ? "Par"
        : price > faceValue
          ? "Premium"
          : "Discount";

    const primaryLabel =
      input.solveFor === "price"
        ? "BOND PRICE"
        : input.solveFor === "yield"
          ? "YIELD TO MATURITY (YTM)"
          : "TIME TO MATURITY";
    const primaryValueFormatted =
      input.solveFor === "price"
        ? formatCurrency(price)
        : input.solveFor === "yield"
          ? `${ytmPercent.toFixed(3)}%`
          : `${years.toFixed(2)} yr`;

    return {
      ok: true,
      result: {
        mode: "solve",
        solveFor: input.solveFor,
        primaryLabel,
        primaryValueFormatted,
        price,
        dirtyPrice: price,
        accruedInterest: 0,
        faceValue,
        annualCouponDollar,
        couponRatePercent,
        yieldToMaturityPercent: ytmPercent,
        yearsToMaturity: years,
        currentYieldPercent,
        totalCoupons,
        totalPayoutAtMaturity,
        priceStatus,
      },
    };
  }

  // Dirty & Clean Price between coupon dates
  const yParsed = parseDecimal(input.yieldToMaturity, "yieldToMaturity", "Yield to maturity", 0, 100, true);
  if (!yParsed.ok) return yParsed;
  const ytmPercent = yParsed.value;
  const y = ytmPercent / 100 / freq;

  const settleParsed = parseDateYmd(input.settlementDate, "settlementDate", "Settlement date");
  if (!settleParsed.ok) return settleParsed;
  const settle = settleParsed.date;

  const matParsed = parseDateYmd(input.maturityDate, "maturityDate", "Maturity date");
  if (!matParsed.ok) return matParsed;
  const maturity = matParsed.date;

  if (maturity.ms <= settle.ms) {
    return { ok: false, field: "maturityDate", error: "Maturity date must be after settlement date." };
  }

  const monthsStep = 12 / freq;
  let nextCoupon = maturity;
  let prevCoupon = subtractMonths(maturity, monthsStep);
  let remainingCoupons = 1;

  while (prevCoupon.ms > settle.ms && remainingCoupons < 1200) {
    nextCoupon = prevCoupon;
    prevCoupon = subtractMonths(nextCoupon, monthsStep);
    remainingCoupons++;
  }

  const periodDays = Math.max(1, daysBetween(prevCoupon, nextCoupon, input.dayCount));
  const daysToNext = Math.max(0, daysBetween(settle, nextCoupon, input.dayCount));
  const w = Math.min(1, Math.max(0, daysToNext / periodDays));

  const accruedInterest = periodicCoupon * (1 - w);

  let dirtyPrice = 0;
  for (let k = 1; k <= remainingCoupons; k++) {
    dirtyPrice += periodicCoupon / Math.pow(1 + y, k - 1 + w);
  }
  dirtyPrice += faceValue / Math.pow(1 + y, remainingCoupons - 1 + w);

  const cleanPrice = dirtyPrice - accruedInterest;
  const years = (maturity.ms - settle.ms) / (365 * 86_400_000);
  const totalCoupons = periodicCoupon * remainingCoupons;
  const priceStatus =
    Math.abs(cleanPrice - faceValue) < 0.005
      ? "Par"
      : cleanPrice > faceValue
        ? "Premium"
        : "Discount";

  return {
    ok: true,
    result: {
      mode: "dirty",
      solveFor: "price",
      primaryLabel: "CLEAN PRICE (QUOTED)",
      primaryValueFormatted: formatCurrency(cleanPrice),
      price: cleanPrice,
      dirtyPrice,
      accruedInterest,
      faceValue,
      annualCouponDollar,
      couponRatePercent,
      yieldToMaturityPercent: ytmPercent,
      yearsToMaturity: years,
      currentYieldPercent: (annualCouponDollar / cleanPrice) * 100,
      totalCoupons,
      totalPayoutAtMaturity: faceValue + totalCoupons,
      priceStatus,
      remainingCoupons,
      nextCouponDate: formatYmd(nextCoupon),
    },
  };
}

export function formatCurrency(value: number): string {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
