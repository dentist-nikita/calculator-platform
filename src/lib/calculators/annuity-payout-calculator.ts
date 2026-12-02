export type AnnuityPayoutMode = "fixed-years" | "fixed-payout";

export type PayoutFrequency =
  | "annually"
  | "semiannually"
  | "quarterly"
  | "monthly"
  | "semimonthly"
  | "biweekly";

export const PAYOUT_FREQUENCY_PERIODS: Record<PayoutFrequency, { periodsPerYear: number; label: string }> = {
  annually: { periodsPerYear: 1, label: "Annually" },
  semiannually: { periodsPerYear: 2, label: "Semiannually" },
  quarterly: { periodsPerYear: 4, label: "Quarterly" },
  monthly: { periodsPerYear: 12, label: "Monthly" },
  semimonthly: { periodsPerYear: 24, label: "Semimonthly" },
  biweekly: { periodsPerYear: 26, label: "Biweekly" },
};

export type AnnuityPayoutInput = {
  mode: AnnuityPayoutMode;
  startingPrincipal: string;
  interestRate: string;
  yearsToPayout: string;
  payoutAmount: string;
  payoutFrequency: PayoutFrequency;
};

export type AnnuityPayoutField = keyof AnnuityPayoutInput;

export type AnnuityPayoutScheduleRow = {
  year: number;
  startingBalance: number;
  annualPayout: number;
  interestEarned: number;
  endingBalance: number;
};

export type AnnuityPayoutResult = {
  mode: AnnuityPayoutMode;
  startingPrincipal: number;
  interestRate: number;
  payoutFrequency: PayoutFrequency;
  periodsPerYear: number;
  payoutPerPeriod: number;
  annualPayout: number;
  yearsToPayout: number | null; // null if lasts indefinitely
  totalPeriods: number | null;
  lastsIndefinitely: boolean;
  totalPayout: number | null;
  totalInterestEarned: number | null;
  schedule: AnnuityPayoutScheduleRow[];
};

export type AnnuityPayoutCalculation =
  | { ok: true; result: AnnuityPayoutResult }
  | { ok: false; field: AnnuityPayoutField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;

function parseDecimal(
  raw: string,
  field: AnnuityPayoutField,
  label: string,
  min: number,
  max: number,
  allowZero = true
): { ok: true; value: number } | { ok: false; field: AnnuityPayoutField; error: string } {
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

export function calculateAnnuityPayout(input: AnnuityPayoutInput): AnnuityPayoutCalculation {
  const principalParsed = parseDecimal(input.startingPrincipal, "startingPrincipal", "Starting principal", 1, 100_000_000, false);
  if (!principalParsed.ok) return principalParsed;
  const principal = principalParsed.value;

  const rateParsed = parseDecimal(input.interestRate, "interestRate", "Interest / return rate", 0, 50, true);
  if (!rateParsed.ok) return rateParsed;
  const interestRate = rateParsed.value;
  const rAnnual = interestRate / 100;

  const freqMeta = PAYOUT_FREQUENCY_PERIODS[input.payoutFrequency];
  const m = freqMeta.periodsPerYear;
  const i = rAnnual / m;

  if (input.mode === "fixed-years") {
    const yearsParsed = parseDecimal(input.yearsToPayout, "yearsToPayout", "Years to payout", 0.1, 100, true);
    if (!yearsParsed.ok) return yearsParsed;
    const years = yearsParsed.value;
    const totalPeriods = Math.max(1, Math.round(years * m));

    const payoutPerPeriod =
      i === 0
        ? principal / totalPeriods
        : (principal * i) / (1 - Math.pow(1 + i, -totalPeriods));

    const totalPayout = payoutPerPeriod * totalPeriods;
    const totalInterestEarned = totalPayout - principal;

    const schedule: AnnuityPayoutScheduleRow[] = [];
    let balance = principal;
    const totalYearsCeil = Math.ceil(totalPeriods / m);
    let periodsRemaining = totalPeriods;

    for (let y = 1; y <= totalYearsCeil && periodsRemaining > 0; y++) {
      const startingBalance = balance;
      let annualPayout = 0;
      let yearInterest = 0;
      const periodsThisYear = Math.min(m, periodsRemaining);

      for (let p = 0; p < periodsThisYear; p++) {
        const interest = balance * i;
        yearInterest += interest;
        const withdrawal = Math.min(balance + interest, payoutPerPeriod);
        annualPayout += withdrawal;
        balance = Math.max(0, balance + interest - withdrawal);
      }

      periodsRemaining -= periodsThisYear;
      schedule.push({
        year: y,
        startingBalance,
        annualPayout,
        interestEarned: yearInterest,
        endingBalance: balance,
      });
    }

    return {
      ok: true,
      result: {
        mode: "fixed-years",
        startingPrincipal: principal,
        interestRate,
        payoutFrequency: input.payoutFrequency,
        periodsPerYear: m,
        payoutPerPeriod,
        annualPayout: payoutPerPeriod * m,
        yearsToPayout: totalPeriods / m,
        totalPeriods,
        lastsIndefinitely: false,
        totalPayout,
        totalInterestEarned,
        schedule,
      },
    };
  }

  // Mode: fixed-payout (solve for duration)
  const payoutParsed = parseDecimal(input.payoutAmount, "payoutAmount", "Payout amount", 1, 10_000_000, false);
  if (!payoutParsed.ok) return payoutParsed;
  const payoutPerPeriod = payoutParsed.value;

  // Check perpetuity: if payout <= periodic interest, principal never depletes
  if (i > 0 && payoutPerPeriod <= principal * i) {
    const schedule: AnnuityPayoutScheduleRow[] = [];
    let balance = principal;
    for (let y = 1; y <= 30; y++) {
      const startingBalance = balance;
      let annualPayout = 0;
      let yearInterest = 0;
      for (let p = 0; p < m; p++) {
        const interest = balance * i;
        yearInterest += interest;
        annualPayout += payoutPerPeriod;
        balance = balance + interest - payoutPerPeriod;
      }
      schedule.push({
        year: y,
        startingBalance,
        annualPayout,
        interestEarned: yearInterest,
        endingBalance: balance,
      });
    }

    return {
      ok: true,
      result: {
        mode: "fixed-payout",
        startingPrincipal: principal,
        interestRate,
        payoutFrequency: input.payoutFrequency,
        periodsPerYear: m,
        payoutPerPeriod,
        annualPayout: payoutPerPeriod * m,
        yearsToPayout: null,
        totalPeriods: null,
        lastsIndefinitely: true,
        totalPayout: null,
        totalInterestEarned: null,
        schedule,
      },
    };
  }

  const exactPeriods =
    i === 0
      ? principal / payoutPerPeriod
      : -Math.log(1 - (principal * i) / payoutPerPeriod) / Math.log(1 + i);

  const yearsToPayout = exactPeriods / m;
  const totalPayout = payoutPerPeriod * exactPeriods;
  const totalInterestEarned = totalPayout - principal;

  const schedule: AnnuityPayoutScheduleRow[] = [];
  let balance = principal;
  const maxYears = Math.min(100, Math.ceil(yearsToPayout));

  for (let y = 1; y <= maxYears && balance > 0.005; y++) {
    const startingBalance = balance;
    let annualPayout = 0;
    let yearInterest = 0;
    for (let p = 0; p < m && balance > 0.005; p++) {
      const interest = balance * i;
      yearInterest += interest;
      const withdrawal = Math.min(balance + interest, payoutPerPeriod);
      annualPayout += withdrawal;
      balance = Math.max(0, balance + interest - withdrawal);
    }
    schedule.push({
      year: y,
      startingBalance,
      annualPayout,
      interestEarned: yearInterest,
      endingBalance: balance,
    });
  }

  return {
    ok: true,
    result: {
      mode: "fixed-payout",
      startingPrincipal: principal,
      interestRate,
      payoutFrequency: input.payoutFrequency,
      periodsPerYear: m,
      payoutPerPeriod,
      annualPayout: payoutPerPeriod * m,
      yearsToPayout,
      totalPeriods: exactPeriods,
      lastsIndefinitely: false,
      totalPayout,
      totalInterestEarned,
      schedule,
    },
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}
