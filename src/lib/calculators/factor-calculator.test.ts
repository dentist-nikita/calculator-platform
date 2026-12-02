import { describe, expect, it } from "vitest";
import { calculateFactors } from "./factor-calculator";

describe("calculateFactors", () => {
  it("computes all factors, factor pairs, and prime factorization for 120", () => {
    const res = calculateFactors({ number: "120" });
    expect(res).toEqual({
      ok: true,
      result: {
        n: 120,
        factors: [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40, 60, 120],
        factorPairs: [
          [1, 120],
          [2, 60],
          [3, 40],
          [4, 30],
          [5, 24],
          [6, 20],
          [8, 15],
          [10, 12],
        ],
        primeFactors: [
          { prime: 2, exponent: 3 },
          { prime: 3, exponent: 1 },
          { prime: 5, exponent: 1 },
        ],
        isPrime: false,
        factorCount: 16,
      },
    });
  });

  it("handles perfect squares without duplicating the square root in factors", () => {
    const res = calculateFactors({ number: "36" });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.factors).toEqual([1, 2, 3, 4, 6, 9, 12, 18, 36]);
      expect(res.result.factorPairs).toContainEqual([6, 6]);
      expect(res.result.isPrime).toBe(false);
    }
  });

  it("identifies prime numbers and handles boundary n = 1", () => {
    const prime = calculateFactors({ number: "97" });
    expect(prime.ok).toBe(true);
    if (prime.ok) {
      expect(prime.result.factors).toEqual([1, 97]);
      expect(prime.result.isPrime).toBe(true);
    }

    const one = calculateFactors({ number: "1" });
    expect(one).toEqual({
      ok: true,
      result: {
        n: 1,
        factors: [1],
        factorPairs: [[1, 1]],
        primeFactors: [],
        isPrime: false,
        factorCount: 1,
      },
    });
  });

  it("rejects zero, negative integers, decimals, and values above 10,000,000", () => {
    expect(calculateFactors({ number: "0" })).toMatchObject({ ok: false, field: "number" });
    expect(calculateFactors({ number: "-12" })).toMatchObject({ ok: false, field: "number" });
    expect(calculateFactors({ number: "12.5" })).toMatchObject({ ok: false, field: "number" });
    expect(calculateFactors({ number: "10000001" })).toMatchObject({ ok: false, field: "number" });
    expect(calculateFactors({ number: "" })).toMatchObject({ ok: false, field: "number" });
  });
});
