export type ShoeCategory = "men" | "women" | "youth";
export type ShoeSystem = "us" | "uk" | "eu" | "cm";

export interface ShoeSizeRow {
  us: number;
  uk: number;
  eu: number;
  cm: number;
}

export const MEN_SHOE_TABLE: ShoeSizeRow[] = [
  { us: 6, uk: 5.5, eu: 39, cm: 24.0 },
  { us: 6.5, uk: 6, eu: 39.5, cm: 24.5 },
  { us: 7, uk: 6, eu: 40, cm: 25.0 },
  { us: 7.5, uk: 6.5, eu: 40.5, cm: 25.5 },
  { us: 8, uk: 7, eu: 41, cm: 26.0 },
  { us: 8.5, uk: 7.5, eu: 42, cm: 26.5 },
  { us: 9, uk: 8, eu: 42.5, cm: 27.0 },
  { us: 9.5, uk: 8.5, eu: 43, cm: 27.5 },
  { us: 10, uk: 9, eu: 44, cm: 28.0 },
  { us: 10.5, uk: 9.5, eu: 44.5, cm: 28.5 },
  { us: 11, uk: 10, eu: 45, cm: 29.0 },
  { us: 11.5, uk: 10.5, eu: 45.5, cm: 29.5 },
  { us: 12, uk: 11, eu: 46, cm: 30.0 },
  { us: 13, uk: 12, eu: 47.5, cm: 31.0 },
  { us: 14, uk: 13, eu: 48.5, cm: 32.0 },
];

export const WOMEN_SHOE_TABLE: ShoeSizeRow[] = [
  { us: 5, uk: 3, eu: 35.5, cm: 22.0 },
  { us: 5.5, uk: 3.5, eu: 36, cm: 22.5 },
  { us: 6, uk: 4, eu: 36.5, cm: 23.0 },
  { us: 6.5, uk: 4.5, eu: 37.5, cm: 23.5 },
  { us: 7, uk: 5, eu: 38, cm: 24.0 },
  { us: 7.5, uk: 5.5, eu: 38.5, cm: 24.5 },
  { us: 8, uk: 6, eu: 39, cm: 25.0 },
  { us: 8.5, uk: 6.5, eu: 40, cm: 25.5 },
  { us: 9, uk: 7, eu: 40.5, cm: 26.0 },
  { us: 9.5, uk: 7.5, eu: 41, cm: 26.5 },
  { us: 10, uk: 8, eu: 42, cm: 27.0 },
  { us: 10.5, uk: 8.5, eu: 42.5, cm: 27.5 },
  { us: 11, uk: 9, eu: 43, cm: 28.0 },
  { us: 12, uk: 10, eu: 44.5, cm: 29.0 },
];

export const YOUTH_SHOE_TABLE: ShoeSizeRow[] = [
  { us: 1, uk: 13.5, eu: 32, cm: 20.0 },
  { us: 1.5, uk: 1, eu: 33, cm: 20.5 },
  { us: 2, uk: 1.5, eu: 33.5, cm: 21.0 },
  { us: 2.5, uk: 2, eu: 34, cm: 21.5 },
  { us: 3, uk: 2.5, eu: 35, cm: 22.0 },
  { us: 3.5, uk: 3, eu: 35.5, cm: 22.5 },
  { us: 4, uk: 3.5, eu: 36, cm: 23.0 },
  { us: 4.5, uk: 4, eu: 36.5, cm: 23.5 },
  { us: 5, uk: 4.5, eu: 37.5, cm: 23.8 },
  { us: 5.5, uk: 5, eu: 38, cm: 24.1 },
  { us: 6, uk: 5.5, eu: 38.5, cm: 24.5 },
  { us: 6.5, uk: 6, eu: 39, cm: 24.8 },
  { us: 7, uk: 6, eu: 40, cm: 25.0 },
];

export interface ShoeSizeInput {
  category: ShoeCategory;
  fromSystem: ShoeSystem;
  size: string;
}

export interface ShoeSizeResult {
  matched: ShoeSizeRow;
  isExact: boolean;
  inches: number;
  category: ShoeCategory;
  formulaSummary: string;
}

export type ShoeSizeResponse =
  | { ok: true; result: ShoeSizeResult }
  | { ok: false; field: "size"; error: string };

export function getShoeTable(category: ShoeCategory): ShoeSizeRow[] {
  if (category === "women") return WOMEN_SHOE_TABLE;
  if (category === "youth") return YOUTH_SHOE_TABLE;
  return MEN_SHOE_TABLE;
}

export function convertShoeSize(input: ShoeSizeInput): ShoeSizeResponse {
  const trimmed = input.size.trim();
  if (!trimmed || trimmed.length > 32 || !/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(trimmed)) {
    return {
      ok: false,
      field: "size",
      error: "Enter a valid numeric shoe size or foot length in cm.",
    };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value <= 0 || value > 60) {
    return {
      ok: false,
      field: "size",
      error: "Size must be a positive number up to 60.",
    };
  }

  const table = getShoeTable(input.category);
  const minVal = Math.min(...table.map((r) => r[input.fromSystem]));
  const maxVal = Math.max(...table.map((r) => r[input.fromSystem]));

  if (value < minVal - 0.5 || value > maxVal + 0.5) {
    return {
      ok: false,
      field: "size",
      error: `Enter a ${input.fromSystem.toUpperCase()} size between ${minVal} and ${maxVal} for ${input.category}.`,
    };
  }

  let bestRow = table[0];
  let bestDiff = Math.abs(table[0][input.fromSystem] - value);
  for (const row of table) {
    const diff = Math.abs(row[input.fromSystem] - value);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestRow = row;
    }
  }

  return {
    ok: true,
    result: {
      matched: bestRow,
      isExact: bestDiff < 0.05,
      inches: bestRow.cm / 2.54,
      category: input.category,
      formulaSummary: `ISO/TS 19407 reference lookup (${input.category}): ${bestRow.cm.toFixed(
        1
      )} cm Mondopoint`,
    },
  };
}
