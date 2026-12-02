export type RoundingPlace =
  | "millionths"
  | "hundred-thousandths"
  | "ten-thousandths"
  | "thousandths"
  | "hundredths"
  | "tenths"
  | "ones"
  | "tens"
  | "hundreds"
  | "thousands"
  | "ten-thousands"
  | "hundred-thousands"
  | "millions";

export type RoundingMode =
  | "half-up"
  | "half-even"
  | "half-away"
  | "half-down"
  | "ceil"
  | "floor";

export type RoundingField = "number" | "place" | "mode";

export interface RoundingInput {
  number: string;
  place: RoundingPlace;
  mode: RoundingMode;
}

export interface RoundingResult {
  inputNormalized: string;
  rounded: string;
  formatted: string;
  place: RoundingPlace;
  placeExponent: number;
  mode: RoundingMode;
  changed: boolean;
}

export type RoundingCalculation =
  | { ok: true; result: RoundingResult }
  | { ok: false; field: RoundingField; error: string };

export const PLACE_EXPONENTS: Record<RoundingPlace, number> = {
  millionths: -6,
  "hundred-thousandths": -5,
  "ten-thousandths": -4,
  thousandths: -3,
  hundredths: -2,
  tenths: -1,
  ones: 0,
  tens: 1,
  hundreds: 2,
  thousands: 3,
  "ten-thousands": 4,
  "hundred-thousands": 5,
  millions: 6,
};

const VALID_MODES: ReadonlySet<RoundingMode> = new Set([
  "half-up",
  "half-even",
  "half-away",
  "half-down",
  "ceil",
  "floor",
]);

const MAX_INPUT_LENGTH = 32;
const DECIMAL_PATTERN = /^([+-])?(?:(\d+)(?:\.(\d*))?|\.(\d+))$/;

function formatWithCommas(decimalStr: string): string {
  const negative = decimalStr.startsWith("-");
  const unsigned = negative ? decimalStr.slice(1) : decimalStr;
  const [intPart, fracPart] = unsigned.split(".");
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const combined = fracPart !== undefined ? `${grouped}.${fracPart}` : grouped;
  return negative ? `-${combined}` : combined;
}

export function calculateRounding(input: RoundingInput): RoundingCalculation {
  if (!(input.place in PLACE_EXPONENTS)) {
    return { ok: false, field: "place", error: "Choose a valid rounding place value." };
  }
  if (!VALID_MODES.has(input.mode)) {
    return { ok: false, field: "mode", error: "Choose a valid rounding mode." };
  }

  const trimmed = input.number.trim();
  if (trimmed.length === 0) {
    return { ok: false, field: "number", error: "Enter a decimal number to round." };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, field: "number", error: "Input must be 32 characters or fewer." };
  }

  const normalized = trimmed.replace(/,/g, "");
  const match = DECIMAL_PATTERN.exec(normalized);
  if (!match) {
    return {
      ok: false,
      field: "number",
      error: "Enter a valid decimal number (for example, 3.145 or -1250.75).",
    };
  }

  const sign: 1 | -1 = match[1] === "-" ? -1 : 1;
  const rawInt = (match[2] ?? "0").replace(/^0+(?=\d)/, "");
  const rawFrac = match[3] ?? match[4] ?? "";

  const placeExponent = PLACE_EXPONENTS[input.place];
  const decimalPlaces = Math.max(0, -placeExponent);

  // Build exact digit sequence where the rounding boundary sits after `splitIndex` digits.
  // Number = sign * (intDigits . fracDigits)
  // Shift decimal point by -placeExponent:
  // If placeExponent <= 0, we keep `decimalPlaces` fractional digits.
  // If placeExponent > 0, we pad/split inside `rawInt` at `rawInt.length - placeExponent`.
  let intUnitDigits: string;
  let remDigits: string;

  if (placeExponent <= 0) {
    const paddedFrac = rawFrac.padEnd(decimalPlaces, "0");
    intUnitDigits = rawInt + paddedFrac.slice(0, decimalPlaces);
    remDigits = paddedFrac.slice(decimalPlaces);
  } else {
    const shift = placeExponent;
    if (rawInt.length <= shift) {
      intUnitDigits = "0";
      remDigits = rawInt.padStart(shift, "0") + rawFrac;
    } else {
      const split = rawInt.length - shift;
      intUnitDigits = rawInt.slice(0, split);
      remDigits = rawInt.slice(split) + rawFrac;
    }
  }

  const trimmedRem = remDigits.replace(/0+$/, "");
  let q = BigInt(intUnitDigits || "0");
  const hasRemainder = trimmedRem.length > 0;

  if (hasRemainder) {
    const scale = BigInt("1" + "0".repeat(trimmedRem.length));
    const rem = BigInt(trimmedRem);
    const twiceRem = rem * BigInt(2);

    let increment = false;
    if (input.mode === "ceil") {
      increment = sign === 1;
    } else if (input.mode === "floor") {
      increment = sign === -1;
    } else if (twiceRem > scale) {
      increment = true;
    } else if (twiceRem === scale) {
      if (input.mode === "half-away") {
        increment = true;
      } else if (input.mode === "half-up") {
        increment = sign === 1;
      } else if (input.mode === "half-down") {
        increment = sign === -1;
      } else if (input.mode === "half-even") {
        increment = q % BigInt(2) === BigInt(1);
      }
    }

    if (increment) {
      q += BigInt(1);
    }
  }

  let rounded: string;
  if (q === BigInt(0)) {
    rounded = decimalPlaces > 0 ? `0.${"0".repeat(decimalPlaces)}` : "0";
  } else {
    const qStr = q.toString();
    const prefix = sign === -1 ? "-" : "";
    if (placeExponent > 0) {
      rounded = `${prefix}${qStr}${"0".repeat(placeExponent)}`;
    } else if (decimalPlaces === 0) {
      rounded = `${prefix}${qStr}`;
    } else if (qStr.length <= decimalPlaces) {
      rounded = `${prefix}0.${qStr.padStart(decimalPlaces, "0")}`;
    } else {
      const split = qStr.length - decimalPlaces;
      rounded = `${prefix}${qStr.slice(0, split)}.${qStr.slice(split)}`;
    }
  }

  const inputClean =
    (sign === -1 && (rawInt !== "0" || /[1-9]/.test(rawFrac)) ? "-" : "") +
    rawInt +
    (rawFrac.length > 0 ? `.${rawFrac}` : "");

  return {
    ok: true,
    result: {
      inputNormalized: inputClean,
      rounded,
      formatted: formatWithCommas(rounded),
      place: input.place,
      placeExponent,
      mode: input.mode,
      changed: rounded !== inputClean,
    },
  };
}
