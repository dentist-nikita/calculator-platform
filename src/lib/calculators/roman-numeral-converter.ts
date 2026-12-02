export type RomanMode = "toRoman" | "toInteger" | "date";
export type RomanField = "integer" | "roman" | "month" | "day" | "year";

export interface RomanInput {
  mode: RomanMode;
  integer: string;
  roman: string;
  month: string;
  day: string;
  year: string;
}

export interface RomanPart {
  roman: string;
  value: number;
}

export interface RomanResult {
  mode: RomanMode;
  primaryText: string;
  integerValue?: number;
  romanValue?: string;
  parts: RomanPart[];
}

export type RomanEvaluation =
  | { ok: true; result: RomanResult }
  | { ok: false; field: RomanField; error: string };

const MAX_INPUT_LENGTH = 32;

const ROMAN_TABLE: [number, string][] = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

const ROMAN_CHAR_VALUE: Record<string, number> = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
};

export function integerToRoman(num: number): { roman: string; parts: RomanPart[] } {
  let rem = num;
  let roman = "";
  const parts: RomanPart[] = [];
  for (const [val, sym] of ROMAN_TABLE) {
    while (rem >= val) {
      roman += sym;
      parts.push({ roman: sym, value: val });
      rem -= val;
    }
  }
  return { roman, parts };
}

export function romanToInteger(raw: string): number | null {
  const s = raw.trim().toUpperCase();
  if (!s || s.length > MAX_INPUT_LENGTH || !/^[IVXLCDM]+$/.test(s)) {
    return null;
  }
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const curr = ROMAN_CHAR_VALUE[s[i]];
    const next = i + 1 < s.length ? ROMAN_CHAR_VALUE[s[i + 1]] : 0;
    if (curr < next) {
      total -= curr;
    } else {
      total += curr;
    }
  }
  if (total < 1 || total > 3999) return null;
  // Canonical check: rejects non-standard forms like IIII, VV, IC, IIV
  if (integerToRoman(total).roman !== s) return null;
  return total;
}

function parseIntBounded(
  raw: string,
  field: RomanField,
  label: string,
  min: number,
  max: number,
): { ok: true; value: number } | { ok: false; field: RomanField; error: string } {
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
  if (!/^\d+$/.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a whole number.` };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < min || value > max) {
    return {
      ok: false,
      field,
      error: `${label} must be an integer between ${min} and ${max}.`,
    };
  }
  return { ok: true, value };
}

export function calculateRomanNumeral(input: RomanInput): RomanEvaluation {
  if (input.mode === "toRoman") {
    const n = parseIntBounded(input.integer, "integer", "Integer", 1, 3999);
    if (!n.ok) return n;
    const { roman, parts } = integerToRoman(n.value);
    return {
      ok: true,
      result: {
        mode: "toRoman",
        primaryText: roman,
        integerValue: n.value,
        romanValue: roman,
        parts,
      },
    };
  }

  if (input.mode === "toInteger") {
    const trimmed = input.roman.trim().toUpperCase();
    if (!trimmed) {
      return { ok: false, field: "roman", error: "Enter a Roman numeral (I to MMMCMXCIX)." };
    }
    const parsed = romanToInteger(trimmed);
    if (parsed === null) {
      return {
        ok: false,
        field: "roman",
        error: "Enter a canonical Roman numeral between I (1) and MMMCMXCIX (3999).",
      };
    }
    const { parts } = integerToRoman(parsed);
    return {
      ok: true,
      result: {
        mode: "toInteger",
        primaryText: parsed.toLocaleString("en-US"),
        integerValue: parsed,
        romanValue: trimmed,
        parts,
      },
    };
  }

  const m = parseIntBounded(input.month, "month", "Month", 1, 12);
  if (!m.ok) return m;
  const d = parseIntBounded(input.day, "day", "Day", 1, 31);
  if (!d.ok) return d;
  const y = parseIntBounded(input.year, "year", "Year", 1, 3999);
  if (!y.ok) return y;

  const rm = integerToRoman(m.value).roman;
  const rd = integerToRoman(d.value).roman;
  const ry = integerToRoman(y.value).roman;

  return {
    ok: true,
    result: {
      mode: "date",
      primaryText: `${rm} · ${rd} · ${ry}`,
      parts: [
        { roman: rm, value: m.value },
        { roman: rd, value: d.value },
        { roman: ry, value: y.value },
      ],
    },
  };
}
