export type InflationMode = "cpi" | "forward";

/**
 * Official U.S. Bureau of Labor Statistics (BLS) CPI-U Annual Average Index (CUUR0000SA0, 1982-84 = 100),
 * 1913 through 2025.
 */
export const US_CPI_ANNUAL_AVERAGE: Record<number, number> = {
  1913: 9.9, 1914: 10.0, 1915: 10.1, 1916: 10.9, 1917: 12.8, 1918: 15.1, 1919: 17.3,
  1920: 20.0, 1921: 17.9, 1922: 16.8, 1923: 17.1, 1924: 17.1, 1925: 17.5, 1926: 17.7,
  1927: 17.4, 1928: 17.1, 1929: 17.1, 1930: 16.7, 1931: 15.2, 1932: 13.7, 1933: 13.0,
  1934: 13.4, 1935: 13.7, 1936: 13.9, 1937: 14.4, 1938: 14.1, 1939: 13.9, 1940: 14.0,
  1941: 14.7, 1942: 16.3, 1943: 17.3, 1944: 17.6, 1945: 18.0, 1946: 19.5, 1947: 22.3,
  1948: 24.1, 1949: 23.8, 1950: 24.1, 1951: 26.0, 1952: 26.5, 1953: 26.7, 1954: 26.9,
  1955: 26.8, 1956: 27.2, 1957: 28.1, 1958: 28.9, 1959: 29.1, 1960: 29.6, 1961: 29.9,
  1962: 30.2, 1963: 30.6, 1964: 31.0, 1965: 31.5, 1966: 32.4, 1967: 33.4, 1968: 34.8,
  1969: 36.7, 1970: 38.8, 1971: 40.5, 1972: 41.8, 1973: 44.4, 1974: 49.3, 1975: 53.8,
  1976: 56.9, 1977: 60.6, 1978: 65.2, 1979: 72.6, 1980: 82.4, 1981: 90.9, 1982: 96.5,
  1983: 99.6, 1984: 103.9, 1985: 107.6, 1986: 109.6, 1987: 113.6, 1988: 118.3, 1989: 124.0,
  1990: 130.7, 1991: 136.2, 1992: 140.3, 1993: 144.5, 1994: 148.2, 1995: 152.4, 1996: 156.9,
  1997: 160.5, 1998: 163.0, 1999: 166.6, 2000: 172.2, 2001: 177.1, 2002: 179.9, 2003: 184.0,
  2004: 188.9, 2005: 195.3, 2006: 201.6, 2007: 207.342, 2008: 215.303, 2009: 214.537,
  2010: 218.056, 2011: 224.939, 2012: 229.594, 2013: 232.957, 2014: 236.736, 2015: 237.017,
  2016: 240.007, 2017: 245.12, 2018: 251.107, 2019: 255.657, 2020: 258.811, 2021: 270.97,
  2022: 292.655, 2023: 304.702, 2024: 313.689, 2025: 321.943,
};

export const CPI_MIN_YEAR = 1913;
export const CPI_MAX_YEAR = 2025;
export const CPI_SOURCE_LABEL =
  "U.S. Bureau of Labor Statistics (BLS) CPI-U Annual Average (CUUR0000SA0, 1982–84 = 100), 1913–2025";

export type InflationInput = {
  mode: InflationMode;
  amount: string;
  startYear: number;
  endYear: number;
  annualRate: string;
  years: string;
};

export type InflationField = keyof InflationInput;

export type InflationScheduleRow = {
  year: number;
  cpiOrRateLabel: string;
  equivalentCost: number;
  purchasingPower: number;
  annualChangePercent: number | null;
};

export type InflationResult = {
  mode: InflationMode;
  amount: number;
  adjustedAmount: number;
  purchasingPower: number;
  cumulativeChangePercent: number;
  annualizedRatePercent: number;
  spanYears: number;
  startCpi?: number;
  endCpi?: number;
  startYear?: number;
  endYear?: number;
  schedule: InflationScheduleRow[];
};

export type InflationCalculation =
  | { ok: true; result: InflationResult }
  | { ok: false; field: InflationField; error: string };

const MAX_AMOUNT = 100_000_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;

function parseBoundedNumber(
  raw: string,
  field: InflationField,
  label: string,
  options: { allowZero: boolean; max: number; integer?: boolean }
): number | InflationCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a valid non-negative number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
  }
  if (options.integer && !Number.isInteger(value)) {
    return { ok: false, field, error: `${label} must be a whole number.` };
  }
  if (!options.allowZero && value <= 0) {
    return { ok: false, field, error: `${label} must be greater than 0.` };
  }
  if (value > options.max) {
    return {
      ok: false,
      field,
      error: `${label} must be ${options.max.toLocaleString("en-US")} or less.`,
    };
  }
  return value;
}

export function calculateInflation(input: InflationInput): InflationCalculation {
  const amount = parseBoundedNumber(input.amount, "amount", "Starting Amount", {
    allowZero: true,
    max: MAX_AMOUNT,
  });
  if (typeof amount !== "number") return amount;

  if (input.mode === "cpi") {
    const startCpi = US_CPI_ANNUAL_AVERAGE[input.startYear];
    const endCpi = US_CPI_ANNUAL_AVERAGE[input.endYear];
    if (!startCpi) {
      return {
        ok: false,
        field: "startYear",
        error: `Start year must be between ${CPI_MIN_YEAR} and ${CPI_MAX_YEAR}.`,
      };
    }
    if (!endCpi) {
      return {
        ok: false,
        field: "endYear",
        error: `End year must be between ${CPI_MIN_YEAR} and ${CPI_MAX_YEAR}.`,
      };
    }

    const ratio = endCpi / startCpi;
    const adjustedAmount = amount * ratio;
    const purchasingPower = amount / ratio;
    const cumulativeChangePercent = (ratio - 1) * 100;
    const spanYears = Math.abs(input.endYear - input.startYear);
    const annualizedRatePercent =
      spanYears === 0
        ? 0
        : (Math.pow(
            input.endYear >= input.startYear ? ratio : startCpi / endCpi,
            1 / spanYears
          ) -
            1) *
          100;

    const schedule: InflationScheduleRow[] = [];
    const step = input.endYear >= input.startYear ? 1 : -1;
    const minY = Math.min(input.startYear, input.endYear);
    const maxY = Math.max(input.startYear, input.endYear);
    // Show up to 25 rows (or every year if <= 25 years)
    const stride = maxY - minY > 25 ? Math.ceil((maxY - minY) / 20) : 1;

    for (let y = input.startYear; step > 0 ? y <= input.endYear : y >= input.endYear; y += step * stride) {
      const cpi = US_CPI_ANNUAL_AVERAGE[y];
      const prevCpi = US_CPI_ANNUAL_AVERAGE[y - 1];
      schedule.push({
        year: y,
        cpiOrRateLabel: cpi.toFixed(3),
        equivalentCost: amount * (cpi / startCpi),
        purchasingPower: amount * (startCpi / cpi),
        annualChangePercent: prevCpi ? ((cpi - prevCpi) / prevCpi) * 100 : null,
      });
    }
    if (schedule[schedule.length - 1]?.year !== input.endYear) {
      const prevCpi = US_CPI_ANNUAL_AVERAGE[input.endYear - 1];
      schedule.push({
        year: input.endYear,
        cpiOrRateLabel: endCpi.toFixed(3),
        equivalentCost: adjustedAmount,
        purchasingPower,
        annualChangePercent: prevCpi ? ((endCpi - prevCpi) / prevCpi) * 100 : null,
      });
    }

    return {
      ok: true,
      result: {
        mode: "cpi",
        amount,
        adjustedAmount,
        purchasingPower,
        cumulativeChangePercent,
        annualizedRatePercent,
        spanYears,
        startCpi,
        endCpi,
        startYear: input.startYear,
        endYear: input.endYear,
        schedule,
      },
    };
  }

  // Forward flat-rate projection mode
  const annualRate = parseBoundedNumber(input.annualRate, "annualRate", "Annual Inflation Rate", {
    allowZero: true,
    max: 50,
  });
  if (typeof annualRate !== "number") return annualRate;

  const years = parseBoundedNumber(input.years, "years", "Years", {
    allowZero: false,
    max: 100,
    integer: true,
  });
  if (typeof years !== "number") return years;

  const r = annualRate / 100;
  const factor = Math.pow(1 + r, years);
  const adjustedAmount = amount * factor;
  const purchasingPower = amount / factor;
  const cumulativeChangePercent = (factor - 1) * 100;

  const schedule: InflationScheduleRow[] = [];
  for (let y = 1; y <= years; y++) {
    const f = Math.pow(1 + r, y);
    schedule.push({
      year: y,
      cpiOrRateLabel: `${annualRate.toFixed(2)}%`,
      equivalentCost: amount * f,
      purchasingPower: amount / f,
      annualChangePercent: annualRate,
    });
  }

  return {
    ok: true,
    result: {
      mode: "forward",
      amount,
      adjustedAmount,
      purchasingPower,
      cumulativeChangePercent,
      annualizedRatePercent: annualRate,
      spanYears: years,
      schedule,
    },
  };
}

export function formatUsd(value: number): string {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
