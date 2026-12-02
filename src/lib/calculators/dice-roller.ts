export type StandardDie = 4 | 6 | 8 | 10 | 12 | 20 | 100;
export type DiceSidesMode = "standard" | "custom";
export type DiceField = "diceCount" | "customSides" | "modifier";

export interface DiceRollInput {
  diceCount: string;
  sidesMode: DiceSidesMode;
  standardSides: StandardDie;
  customSides: string;
  modifier: string;
}

export interface DiceRollResult {
  diceCount: number;
  sides: number;
  modifier: number;
  rolls: number[];
  rawSum: number;
  total: number;
  minPossible: number;
  maxPossible: number;
  expectedAverage: number;
  notation: string;
}

export type DiceRollCalculation =
  | { ok: true; result: DiceRollResult }
  | { ok: false; field: DiceField; error: string };

const INT_RE = /^[+-]?\d+$/;

function parseBoundedInt(
  raw: string,
  min: number,
  max: number,
  label: string
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: `Enter ${label}.` };
  }
  if (trimmed.length > 32 || !INT_RE.test(trimmed)) {
    return { ok: false, error: `${label} must be a whole integer.` };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value)) {
    return { ok: false, error: `${label} must be a finite integer.` };
  }
  if (value < min || value > max) {
    return { ok: false, error: `${label} must be between ${min} and ${max}.` };
  }
  return { ok: true, value };
}

/**
 * Unbiased integer in [1, sides] using Web Crypto rejection sampling.
 */
export function cryptoRandomDie(sides: number): number {
  const cryptoObj = globalThis.crypto;
  if (!cryptoObj || typeof cryptoObj.getRandomValues !== "function") {
    throw new Error("Web Crypto API is required for fair dice rolling.");
  }
  const maxUint32 = 0x100000000;
  const limit = Math.floor(maxUint32 / sides) * sides;
  const buf = new Uint32Array(1);
  while (true) {
    cryptoObj.getRandomValues(buf);
    if (buf[0] < limit) {
      return (buf[0] % sides) + 1;
    }
  }
}

export function rollDice(
  input: DiceRollInput,
  rng: (sides: number) => number = cryptoRandomDie
): DiceRollCalculation {
  const countParsed = parseBoundedInt(input.diceCount, 1, 100, "number of dice");
  if (!countParsed.ok) {
    return { ok: false, field: "diceCount", error: countParsed.error };
  }

  let sides: number = input.standardSides;
  if (input.sidesMode === "custom") {
    const sidesParsed = parseBoundedInt(input.customSides, 2, 1000, "sides per die");
    if (!sidesParsed.ok) {
      return { ok: false, field: "customSides", error: sidesParsed.error };
    }
    sides = sidesParsed.value;
  }

  const modRaw = input.modifier.trim() === "" ? "0" : input.modifier;
  const modParsed = parseBoundedInt(modRaw, -1000, 1000, "modifier");
  if (!modParsed.ok) {
    return { ok: false, field: "modifier", error: modParsed.error };
  }

  const rolls: number[] = [];
  let rawSum = 0;
  for (let i = 0; i < countParsed.value; i++) {
    const r = rng(sides);
    rolls.push(r);
    rawSum += r;
  }

  const mod = modParsed.value;
  const total = rawSum + mod;
  const minPossible = countParsed.value * 1 + mod;
  const maxPossible = countParsed.value * sides + mod;
  const expectedAverage = countParsed.value * ((sides + 1) / 2) + mod;
  const modStr = mod === 0 ? "" : mod > 0 ? ` + ${mod}` : ` − ${Math.abs(mod)}`;

  return {
    ok: true,
    result: {
      diceCount: countParsed.value,
      sides,
      modifier: mod,
      rolls,
      rawSum,
      total,
      minPossible,
      maxPossible,
      expectedAverage,
      notation: `${countParsed.value}d${sides}${modStr}`,
    },
  };
}
