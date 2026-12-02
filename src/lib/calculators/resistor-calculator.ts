export type ResistorMode = "color" | "network";
export type BandCount = "4" | "5" | "6";

export type BandColor =
  | "black"
  | "brown"
  | "red"
  | "orange"
  | "yellow"
  | "green"
  | "blue"
  | "violet"
  | "gray"
  | "white"
  | "gold"
  | "silver";

export interface ResistorColorMeta {
  color: BandColor;
  label: string;
  hex: string;
  textHex: string;
  digit?: number;
  multiplier?: number;
  tolerancePercent?: number;
  tempCoeffPpm?: number;
}

export const RESISTOR_COLORS: Record<BandColor, ResistorColorMeta> = {
  black: {
    color: "black",
    label: "Black",
    hex: "#1f2937",
    textHex: "#ffffff",
    digit: 0,
    multiplier: 1,
    tempCoeffPpm: 250,
  },
  brown: {
    color: "brown",
    label: "Brown",
    hex: "#78350f",
    textHex: "#ffffff",
    digit: 1,
    multiplier: 10,
    tolerancePercent: 1,
    tempCoeffPpm: 100,
  },
  red: {
    color: "red",
    label: "Red",
    hex: "#dc2626",
    textHex: "#ffffff",
    digit: 2,
    multiplier: 100,
    tolerancePercent: 2,
    tempCoeffPpm: 50,
  },
  orange: {
    color: "orange",
    label: "Orange",
    hex: "#ea580c",
    textHex: "#ffffff",
    digit: 3,
    multiplier: 1_000,
    tempCoeffPpm: 15,
  },
  yellow: {
    color: "yellow",
    label: "Yellow",
    hex: "#eab308",
    textHex: "#111827",
    digit: 4,
    multiplier: 10_000,
    tempCoeffPpm: 25,
  },
  green: {
    color: "green",
    label: "Green",
    hex: "#16a34a",
    textHex: "#ffffff",
    digit: 5,
    multiplier: 100_000,
    tolerancePercent: 0.5,
    tempCoeffPpm: 20,
  },
  blue: {
    color: "blue",
    label: "Blue",
    hex: "#2563eb",
    textHex: "#ffffff",
    digit: 6,
    multiplier: 1_000_000,
    tolerancePercent: 0.25,
    tempCoeffPpm: 10,
  },
  violet: {
    color: "violet",
    label: "Violet",
    hex: "#7c3aed",
    textHex: "#ffffff",
    digit: 7,
    multiplier: 10_000_000,
    tolerancePercent: 0.1,
    tempCoeffPpm: 5,
  },
  gray: {
    color: "gray",
    label: "Gray",
    hex: "#6b7280",
    textHex: "#ffffff",
    digit: 8,
    multiplier: 100_000_000,
    tolerancePercent: 0.05,
    tempCoeffPpm: 1,
  },
  white: {
    color: "white",
    label: "White",
    hex: "#f9fafb",
    textHex: "#111827",
    digit: 9,
    multiplier: 1_000_000_000,
  },
  gold: {
    color: "gold",
    label: "Gold",
    hex: "#d97706",
    textHex: "#ffffff",
    multiplier: 0.1,
    tolerancePercent: 5,
  },
  silver: {
    color: "silver",
    label: "Silver",
    hex: "#cbd5e1",
    textHex: "#111827",
    multiplier: 0.01,
    tolerancePercent: 10,
  },
};

export const SIGNIFICANT_DIGIT_COLORS: BandColor[] = [
  "black",
  "brown",
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "violet",
  "gray",
  "white",
];

export const MULTIPLIER_COLORS: BandColor[] = [
  "black",
  "brown",
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "violet",
  "gray",
  "white",
  "gold",
  "silver",
];

export const TOLERANCE_COLORS: BandColor[] = [
  "brown",
  "red",
  "green",
  "blue",
  "violet",
  "gray",
  "gold",
  "silver",
];

export const TEMP_COEFF_COLORS: BandColor[] = [
  "black",
  "brown",
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "violet",
  "gray",
];

export interface ResistorColorInput {
  bandCount: BandCount;
  band1: BandColor;
  band2: BandColor;
  band3: BandColor;
  multiplier: BandColor;
  tolerance: BandColor;
  tempCoeff: BandColor;
}

export interface ResistorColorResult {
  ohms: number;
  formattedOhms: string;
  tolerancePercent: number;
  minOhms: number;
  maxOhms: number;
  formattedRange: string;
  tempCoeffPpm: number | null;
  formulaSummary: string;
}

export type ResistorColorField = keyof ResistorColorInput;

export type ResistorColorResponse =
  | { ok: true; result: ResistorColorResult }
  | { ok: false; field: ResistorColorField; error: string };

export interface ResistorNetworkInput {
  valuesText: string;
}

export interface ResistorNetworkResult {
  resistorsOhms: number[];
  count: number;
  seriesOhms: number;
  parallelOhms: number;
  formattedSeries: string;
  formattedParallel: string;
  formulaSummary: string;
}

export type ResistorNetworkResponse =
  | { ok: true; result: ResistorNetworkResult }
  | { ok: false; field: "valuesText"; error: string };

export function formatOhms(ohms: number): string {
  if (!Number.isFinite(ohms) || ohms < 0) return "—";
  if (ohms >= 1_000_000_000) {
    return `${trimDecimals(ohms / 1_000_000_000, 4)} GΩ`;
  }
  if (ohms >= 1_000_000) {
    return `${trimDecimals(ohms / 1_000_000, 4)} MΩ`;
  }
  if (ohms >= 1_000) {
    return `${trimDecimals(ohms / 1_000, 4)} kΩ`;
  }
  if (ohms >= 1 || ohms === 0) {
    return `${trimDecimals(ohms, 4)} Ω`;
  }
  return `${trimDecimals(ohms, 4)} Ω`;
}

function trimDecimals(value: number, maxDecimals: number): string {
  const fixed = value.toFixed(maxDecimals);
  return fixed.replace(/\.?0+$/, "");
}

export function calculateResistorColorCode(
  input: ResistorColorInput
): ResistorColorResponse {
  const d1 = RESISTOR_COLORS[input.band1]?.digit;
  if (d1 === undefined) {
    return { ok: false, field: "band1", error: "Select a valid first band color (0–9)." };
  }
  const d2 = RESISTOR_COLORS[input.band2]?.digit;
  if (d2 === undefined) {
    return { ok: false, field: "band2", error: "Select a valid second band color (0–9)." };
  }

  let baseDigits = d1 * 10 + d2;
  let digitFormula = `(${d1}${d2})`;

  if (input.bandCount === "5" || input.bandCount === "6") {
    const d3 = RESISTOR_COLORS[input.band3]?.digit;
    if (d3 === undefined) {
      return { ok: false, field: "band3", error: "Select a valid third band color (0–9)." };
    }
    baseDigits = d1 * 100 + d2 * 10 + d3;
    digitFormula = `(${d1}${d2}${d3})`;
  }

  const mult = RESISTOR_COLORS[input.multiplier]?.multiplier;
  if (mult === undefined) {
    return { ok: false, field: "multiplier", error: "Select a valid multiplier band color." };
  }

  const tol = RESISTOR_COLORS[input.tolerance]?.tolerancePercent;
  if (tol === undefined) {
    return { ok: false, field: "tolerance", error: "Select a valid tolerance band color." };
  }

  let tempCoeffPpm: number | null = null;
  if (input.bandCount === "6") {
    const tcr = RESISTOR_COLORS[input.tempCoeff]?.tempCoeffPpm;
    if (tcr === undefined) {
      return {
        ok: false,
        field: "tempCoeff",
        error: "Select a valid temperature coefficient band color.",
      };
    }
    tempCoeffPpm = tcr;
  }

  const ohms = baseDigits * mult;
  const minOhms = ohms * (1 - tol / 100);
  const maxOhms = ohms * (1 + tol / 100);

  return {
    ok: true,
    result: {
      ohms,
      formattedOhms: formatOhms(ohms),
      tolerancePercent: tol,
      minOhms,
      maxOhms,
      formattedRange: `${formatOhms(minOhms)} to ${formatOhms(maxOhms)}`,
      tempCoeffPpm,
      formulaSummary: `${digitFormula} × ${formatOhms(mult)} = ${formatOhms(ohms)} ±${tol}%${
        tempCoeffPpm !== null ? ` (${tempCoeffPpm} ppm/K)` : ""
      }`,
    },
  };
}

export function calculateResistorNetwork(
  input: ResistorNetworkInput
): ResistorNetworkResponse {
  const raw = input.valuesText.trim();
  if (!raw) {
    return {
      ok: false,
      field: "valuesText",
      error: "Enter at least two resistor values in ohms (e.g., 100, 220, 330).",
    };
  }
  if (raw.length > 256) {
    return {
      ok: false,
      field: "valuesText",
      error: "Resistor list is too long (maximum 256 characters).",
    };
  }

  const tokens = raw
    .split(/[\s,;]+/)
    .map((t) => t.trim())
    .filter(Boolean);

  if (tokens.length < 2) {
    return {
      ok: false,
      field: "valuesText",
      error: "Enter at least two positive resistor values separated by commas or spaces.",
    };
  }
  if (tokens.length > 20) {
    return {
      ok: false,
      field: "valuesText",
      error: "Enter up to 20 resistor values.",
    };
  }

  const values: number[] = [];
  for (const token of tokens) {
    if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(token)) {
      return {
        ok: false,
        field: "valuesText",
        error: `Invalid resistor value "${token}". Enter positive numbers in ohms.`,
      };
    }
    const n = Number(token);
    if (!Number.isFinite(n) || n <= 0 || n > 1e12) {
      return {
        ok: false,
        field: "valuesText",
        error: `Each resistor must be greater than 0 Ω and at most 1e12 Ω (found "${token}").`,
      };
    }
    values.push(n);
  }

  const seriesOhms = values.reduce((acc, r) => acc + r, 0);
  const reciprocalSum = values.reduce((acc, r) => acc + 1 / r, 0);
  const parallelOhms = 1 / reciprocalSum;

  return {
    ok: true,
    result: {
      resistorsOhms: values,
      count: values.length,
      seriesOhms,
      parallelOhms,
      formattedSeries: formatOhms(seriesOhms),
      formattedParallel: formatOhms(parallelOhms),
      formulaSummary: `Series: ΣR = ${formatOhms(seriesOhms)} · Parallel: 1 / Σ(1/R) = ${formatOhms(
        parallelOhms
      )}`,
    },
  };
}
