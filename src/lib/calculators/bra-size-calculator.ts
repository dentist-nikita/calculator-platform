export type BraUnit = "in" | "cm";

export interface BraSizeInput {
  unit: BraUnit;
  underbust: string;
  bust: string;
}

export type BraSizeField = "underbust" | "bust";

export interface BraSizeResult {
  underbustIn: number;
  bustIn: number;
  underbustCm: number;
  bustCm: number;
  usSize: string;
  ukSize: string;
  euSize: string;
  usBand: number;
  usCup: string;
  ukCup: string;
  euBand: number;
  euCup: string;
  sisterUp: string;
  sisterDown: string;
  formulaSummary: string;
}

export type BraSizeResponse =
  | { ok: true; result: BraSizeResult }
  | { ok: false; field: BraSizeField; error: string };

const US_CUPS = ["AA", "A", "B", "C", "D", "DD", "DDD/F", "G", "H", "I", "J", "K"];
const UK_CUPS = ["AA", "A", "B", "C", "D", "DD", "E", "F", "FF", "G", "GG", "H"];
const EU_CUPS = ["AA", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K"];

function parseMeasurement(
  raw: string,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 32) {
    return { ok: false, error: `Enter a valid number for ${label}.` };
  }
  if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(trimmed)) {
    return { ok: false, error: `Enter a valid number for ${label}.` };
  }
  const n = Number(trimmed);
  if (!Number.isFinite(n) || n < min || n > max) {
    return { ok: false, error: `${label} must be between ${min} and ${max}.` };
  }
  return { ok: true, value: n };
}

export function calculateBraSize(input: BraSizeInput): BraSizeResponse {
  const minUb = input.unit === "in" ? 22 : 55;
  const maxUb = input.unit === "in" ? 56 : 142;
  const minBust = input.unit === "in" ? 24 : 61;
  const maxBust = input.unit === "in" ? 68 : 173;

  const ubParsed = parseMeasurement(input.underbust, "Underbust (band)", minUb, maxUb);
  if (!ubParsed.ok) {
    return { ok: false, field: "underbust", error: ubParsed.error };
  }

  const bustParsed = parseMeasurement(input.bust, "Bust", minBust, maxBust);
  if (!bustParsed.ok) {
    return { ok: false, field: "bust", error: bustParsed.error };
  }

  if (bustParsed.value < ubParsed.value) {
    return {
      ok: false,
      field: "bust",
      error: "Bust measurement must be greater than or equal to underbust measurement.",
    };
  }

  const underbustIn = input.unit === "cm" ? ubParsed.value / 2.54 : ubParsed.value;
  const bustIn = input.unit === "cm" ? bustParsed.value / 2.54 : bustParsed.value;
  const underbustCm = input.unit === "cm" ? ubParsed.value : ubParsed.value * 2.54;
  const bustCm = input.unit === "cm" ? bustParsed.value : bustParsed.value * 2.54;

  // Traditional US/UK band: round underbust to nearest integer, add 4 if even or 5 if odd
  const roundedUb = Math.round(underbustIn);
  const rawBand = roundedUb % 2 === 0 ? roundedUb + 4 : roundedUb + 5;
  const usBand = Math.min(58, Math.max(28, rawBand));

  // Cup index from bust - band (0 -> AA, 1 -> A, 2 -> B, ...)
  const diffIn = Math.round(bustIn - usBand);
  const cupIndex = Math.max(0, Math.min(US_CUPS.length - 1, diffIn));

  const usCup = US_CUPS[cupIndex];
  const ukCup = UK_CUPS[cupIndex];

  // EU (EN 13402): band in cm rounded to nearest 5
  const euBand = Math.min(130, Math.max(60, Math.round(underbustCm / 5) * 5));
  const euCup = EU_CUPS[cupIndex];

  const sisterDownBand = Math.max(28, usBand - 2);
  const sisterUpBand = usBand + 2;
  const sisterDownCup = US_CUPS[Math.min(US_CUPS.length - 1, cupIndex + 1)];
  const sisterUpCup = US_CUPS[Math.max(0, cupIndex - 1)];

  return {
    ok: true,
    result: {
      underbustIn,
      bustIn,
      underbustCm,
      bustCm,
      usSize: `${usBand}${usCup}`,
      ukSize: `${usBand}${ukCup}`,
      euSize: `${euBand}${euCup}`,
      usBand,
      usCup,
      ukCup,
      euBand,
      euCup,
      sisterUp: `${sisterUpBand}${sisterUpCup}`,
      sisterDown: `${sisterDownBand}${sisterDownCup}`,
      formulaSummary: `Band = ${roundedUb}" + ${roundedUb % 2 === 0 ? 4 : 5}" = ${usBand} · Cup diff = ${Math.round(
        bustIn
      )}" − ${usBand}" = ${diffIn}" (${usCup})`,
    },
  };
}
