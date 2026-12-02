export type FactorField = "number";

export interface FactorInput {
  number: string;
}

export interface PrimeFactorTerm {
  prime: number;
  exponent: number;
}

export interface FactorResult {
  n: number;
  factors: number[];
  factorPairs: [number, number][];
  primeFactors: PrimeFactorTerm[];
  isPrime: boolean;
  factorCount: number;
}

export type FactorCalculation =
  | { ok: true; result: FactorResult }
  | { ok: false; field: FactorField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_FACTOR_VALUE = 10_000_000;
const INTEGER_PATTERN = /^[+-]?\d+$/;

function computePrimeFactors(n: number): PrimeFactorTerm[] {
  if (n <= 1) return [];
  const terms: PrimeFactorTerm[] = [];
  let remaining = n;

  if (remaining % 2 === 0) {
    let exp = 0;
    while (remaining % 2 === 0) {
      remaining /= 2;
      exp += 1;
    }
    terms.push({ prime: 2, exponent: exp });
  }

  let divisor = 3;
  while (divisor * divisor <= remaining) {
    if (remaining % divisor === 0) {
      let exp = 0;
      while (remaining % divisor === 0) {
        remaining /= divisor;
        exp += 1;
      }
      terms.push({ prime: divisor, exponent: exp });
    }
    divisor += 2;
  }

  if (remaining > 1) {
    terms.push({ prime: remaining, exponent: 1 });
  }

  return terms;
}

export function calculateFactors(input: FactorInput): FactorCalculation {
  const trimmed = input.number.trim();
  if (trimmed.length === 0) {
    return { ok: false, field: "number", error: "Enter a positive integer between 1 and 10,000,000." };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, field: "number", error: "Input must be 32 characters or fewer." };
  }
  const normalized = trimmed.replace(/,/g, "");
  if (!INTEGER_PATTERN.test(normalized)) {
    return { ok: false, field: "number", error: "Enter a valid whole integer." };
  }
  const n = Number(normalized);
  if (!Number.isSafeInteger(n) || n < 1 || n > MAX_FACTOR_VALUE) {
    return {
      ok: false,
      field: "number",
      error: "Enter a positive integer between 1 and 10,000,000.",
    };
  }

  const small: number[] = [];
  const large: number[] = [];
  const factorPairs: [number, number][] = [];
  const limit = Math.floor(Math.sqrt(n));

  for (let d = 1; d <= limit; d += 1) {
    if (n % d === 0) {
      const partner = n / d;
      small.push(d);
      factorPairs.push([d, partner]);
      if (partner !== d) {
        large.push(partner);
      }
    }
  }

  large.reverse();
  const factors = [...small, ...large];
  const primeFactors = computePrimeFactors(n);
  const isPrime = n > 1 && primeFactors.length === 1 && primeFactors[0].exponent === 1;

  return {
    ok: true,
    result: {
      n,
      factors,
      factorPairs,
      primeFactors,
      isPrime,
      factorCount: factors.length,
    },
  };
}
