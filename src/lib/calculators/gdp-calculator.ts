export type GdpMode = "expenditure" | "income";

export type GdpField =
  | "personalConsumption"
  | "grossInvestment"
  | "governmentSpending"
  | "exports"
  | "imports"
  | "employeeCompensation"
  | "proprietorsIncome"
  | "rentalIncome"
  | "corporateProfits"
  | "interestIncome"
  | "indirectBusinessTaxes"
  | "depreciation"
  | "netForeignIncome";

export interface GdpInput {
  mode: GdpMode;
  personalConsumption: string;
  grossInvestment: string;
  governmentSpending: string;
  exports: string;
  imports: string;
  employeeCompensation: string;
  proprietorsIncome: string;
  rentalIncome: string;
  corporateProfits: string;
  interestIncome: string;
  indirectBusinessTaxes: string;
  depreciation: string;
  netForeignIncome: string;
}

export interface GdpExpenditureResult {
  mode: "expenditure";
  gdp: number;
  netExports: number;
  consumptionSharePct: number;
  investmentSharePct: number;
  governmentSharePct: number;
  netExportsSharePct: number;
}

export interface GdpIncomeResult {
  mode: "income";
  gdp: number;
  nationalIncome: number;
  gnp: number;
  indirectBusinessTaxes: number;
  depreciation: number;
  netForeignIncome: number;
}

export type GdpResult = GdpExpenditureResult | GdpIncomeResult;

export type GdpEvaluation =
  | { ok: true; result: GdpResult }
  | { ok: false; field: GdpField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_VALUE = 1e15;

function parseGdpNumber(
  raw: string,
  field: GdpField,
  label: string,
  allowNegative = false,
): { ok: true; value: number } | { ok: false; field: GdpField; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field, error: `Enter ${label}.` };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return {
      ok: false,
      field,
      error: `${label} must be at most ${MAX_INPUT_LENGTH} characters.`,
    };
  }
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a valid number.` };
  }
  const value = Number(trimmed);
  const min = allowNegative ? -MAX_VALUE : 0;
  if (!Number.isFinite(value) || value < min || value > MAX_VALUE) {
    return {
      ok: false,
      field,
      error: allowNegative
        ? `${label} must be between -1e15 and 1e15.`
        : `${label} must be between 0 and 1e15.`,
    };
  }
  return { ok: true, value };
}

export function calculateGdp(input: GdpInput): GdpEvaluation {
  if (input.mode === "expenditure") {
    const c = parseGdpNumber(input.personalConsumption, "personalConsumption", "Personal consumption (C)");
    if (!c.ok) return c;
    const i = parseGdpNumber(input.grossInvestment, "grossInvestment", "Gross investment (I)");
    if (!i.ok) return i;
    const g = parseGdpNumber(input.governmentSpending, "governmentSpending", "Government spending (G)");
    if (!g.ok) return g;
    const x = parseGdpNumber(input.exports, "exports", "Exports (X)");
    if (!x.ok) return x;
    const m = parseGdpNumber(input.imports, "imports", "Imports (M)");
    if (!m.ok) return m;

    const netExports = x.value - m.value;
    const gdp = c.value + i.value + g.value + netExports;
    const safeDenom = gdp !== 0 ? gdp : 1;

    return {
      ok: true,
      result: {
        mode: "expenditure",
        gdp,
        netExports,
        consumptionSharePct: gdp !== 0 ? (c.value / safeDenom) * 100 : 0,
        investmentSharePct: gdp !== 0 ? (i.value / safeDenom) * 100 : 0,
        governmentSharePct: gdp !== 0 ? (g.value / safeDenom) * 100 : 0,
        netExportsSharePct: gdp !== 0 ? (netExports / safeDenom) * 100 : 0,
      },
    };
  }

  const emp = parseGdpNumber(input.employeeCompensation, "employeeCompensation", "Employee compensation");
  if (!emp.ok) return emp;
  const prop = parseGdpNumber(input.proprietorsIncome, "proprietorsIncome", "Proprietors' income");
  if (!prop.ok) return prop;
  const rent = parseGdpNumber(input.rentalIncome, "rentalIncome", "Rental income");
  if (!rent.ok) return rent;
  const corp = parseGdpNumber(input.corporateProfits, "corporateProfits", "Corporate profits");
  if (!corp.ok) return corp;
  const intr = parseGdpNumber(input.interestIncome, "interestIncome", "Interest income");
  if (!intr.ok) return intr;
  const tax = parseGdpNumber(input.indirectBusinessTaxes, "indirectBusinessTaxes", "Indirect business taxes");
  if (!tax.ok) return tax;
  const dep = parseGdpNumber(input.depreciation, "depreciation", "Depreciation");
  if (!dep.ok) return dep;
  const nfi = parseGdpNumber(input.netForeignIncome, "netForeignIncome", "Net income of foreigners", true);
  if (!nfi.ok) return nfi;

  const nationalIncome = emp.value + prop.value + rent.value + corp.value + intr.value;
  const gdp = nationalIncome + tax.value + dep.value + nfi.value;
  const gnp = gdp - nfi.value;

  return {
    ok: true,
    result: {
      mode: "income",
      gdp,
      nationalIncome,
      gnp,
      indirectBusinessTaxes: tax.value,
      depreciation: dep.value,
      netForeignIncome: nfi.value,
    },
  };
}
