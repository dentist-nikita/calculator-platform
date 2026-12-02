import { parseBoundedNumber } from "./stats-helpers";

export type PermCombMode = "withoutRepetition" | "withRepetition";
export type PermCombField = "mode" | "n" | "r";

export interface PermCombInput {
  mode: PermCombMode;
  n: string;
  r: string;
}

export interface PermCombResult {
  mode: PermCombMode;
  n: number;
  r: number;
  permutationsExact: string;
  permutationsDisplay: string;
  combinationsExact: string;
  combinationsDisplay: string;
  permutationsDigits: number;
  combinationsDigits: number;
}

export type PermCombEvaluation =
  | { ok: true; result: PermCombResult }
  | { ok: false; field: PermCombField; error: string };

const MAX_N = 1000;

function formatBigIntExact(value: bigint): string {
  const s = value.toString();
  if (s.length <= 18) {
    return value.toLocaleString("en-US");
  }
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function formatBigIntCompact(value: bigint): string {
  const s = value.toString();
  if (s.length <= 21) {
    return formatBigIntExact(value);
  }
  const exp = s.length - 1;
  const mantissa = `${s[0]}.${s.slice(1, 7)}`;
  return `~${mantissa} × 10^${exp}`;
}

function bigIntPermutations(n: number, r: number): bigint {
  let result = BigInt(1);
  for (let i = n - r + 1; i <= n; i++) {
    result *= BigInt(i);
  }
  return result;
}

function bigIntCombinations(n: number, r: number): bigint {
  const k = Math.min(r, n - r);
  if (k === 0) return BigInt(1);
  let num = BigInt(1);
  let den = BigInt(1);
  for (let i = 1; i <= k; i++) {
    num *= BigInt(n - k + i);
    den *= BigInt(i);
  }
  return num / den;
}

function bigIntPow(base: number, exp: number): bigint {
  let result = BigInt(1);
  const b = BigInt(base);
  for (let i = 0; i < exp; i++) {
    result *= b;
  }
  return result;
}

export function calculatePermutationAndCombination(input: PermCombInput): PermCombEvaluation {
  const nParsed = parseBoundedNumber(input.n, "total items (n)", {
    min: 0,
    max: MAX_N,
    integer: true,
  });
  if (!nParsed.ok) return { ok: false, field: "n", error: nParsed.error };

  const rParsed = parseBoundedNumber(input.r, "items chosen (r)", {
    min: 0,
    max: MAX_N,
    integer: true,
  });
  if (!rParsed.ok) return { ok: false, field: "r", error: rParsed.error };

  const n = nParsed.value;
  const r = rParsed.value;

  if (input.mode === "withoutRepetition") {
    if (r > n) {
      return {
        ok: false,
        field: "r",
        error: "Without repetition, subset size (r) cannot exceed total items (n).",
      };
    }

    const p = bigIntPermutations(n, r);
    const c = bigIntCombinations(n, r);

    return {
      ok: true,
      result: {
        mode: "withoutRepetition",
        n,
        r,
        permutationsExact: formatBigIntExact(p),
        permutationsDisplay: formatBigIntCompact(p),
        combinationsExact: formatBigIntExact(c),
        combinationsDisplay: formatBigIntCompact(c),
        permutationsDigits: p.toString().length,
        combinationsDigits: c.toString().length,
      },
    };
  }

  // With repetition:
  // Permutations with repetition: n^r
  // Combinations with repetition (multiset): C(n + r - 1, r) for n >= 1, or 1 if r === 0
  if (n === 0 && r > 0) {
    return {
      ok: false,
      field: "n",
      error: "Cannot choose r > 0 items from an empty set (n = 0).",
    };
  }

  const pRep = bigIntPow(n, r);
  const cRep = r === 0 ? BigInt(1) : bigIntCombinations(n + r - 1, r);

  return {
    ok: true,
    result: {
      mode: "withRepetition",
      n,
      r,
      permutationsExact: formatBigIntExact(pRep),
      permutationsDisplay: formatBigIntCompact(pRep),
      combinationsExact: formatBigIntExact(cRep),
      combinationsDisplay: formatBigIntCompact(cRep),
      permutationsDigits: pRep.toString().length,
      combinationsDigits: cRep.toString().length,
    },
  };
}
