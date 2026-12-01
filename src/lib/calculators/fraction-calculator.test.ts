import { describe, expect, it } from "vitest";
import { calculateFraction, fractionToDecimal, gcdBigInt } from "./fraction-calculator";

describe("calculateFraction", () => {
  it("adds, subtracts, multiplies, and divides proper and improper fractions", () => {
    const add = calculateFraction({
      mode: "fraction",
      numerator1: "2",
      denominator1: "7",
      operator: "+",
      numerator2: "3",
      denominator2: "8",
    });
    expect(add).toMatchObject({
      ok: true,
      result: {
        simplified: { numerator: "37", denominator: "56", text: "37/56" },
        mixed: { text: "37/56" },
        gcd: "1",
      },
    });

    const sub = calculateFraction({
      mode: "fraction",
      numerator1: "5",
      denominator1: "6",
      operator: "-",
      numerator2: "1",
      denominator2: "3",
    });
    expect(sub).toMatchObject({
      ok: true,
      result: {
        simplified: { text: "1/2" },
        decimal: "0.5",
        isExactDecimal: true,
        gcd: "9",
      },
    });

    const mul = calculateFraction({
      mode: "fraction",
      numerator1: "4",
      denominator1: "9",
      operator: "*",
      numerator2: "3",
      denominator2: "2",
    });
    expect(mul).toMatchObject({
      ok: true,
      result: {
        simplified: { text: "2/3" },
        gcd: "6",
        isExactDecimal: false,
      },
    });

    const div = calculateFraction({
      mode: "fraction",
      numerator1: "3",
      denominator1: "4",
      operator: "/",
      numerator2: "9",
      denominator2: "8",
    });
    expect(div).toMatchObject({
      ok: true,
      result: {
        simplified: { text: "2/3" },
      },
    });
  });

  it("handles negative mixed numbers accurately", () => {
    const output = calculateFraction({
      mode: "mixed",
      whole1: "-2",
      numerator1: "3",
      denominator1: "4",
      operator: "+",
      whole2: "3",
      numerator2: "5",
      denominator2: "7",
    });
    expect(output).toMatchObject({
      ok: true,
      result: {
        simplified: { numerator: "27", denominator: "28", text: "27/28" },
        mixed: { text: "27/28" },
      },
    });
  });

  it("simplifies improper and whole-number fractions using exact GCD", () => {
    const output = calculateFraction({
      mode: "simplify",
      whole1: "2",
      numerator1: "21",
      denominator1: "98",
    });
    expect(output).toMatchObject({
      ok: true,
      result: {
        simplified: { numerator: "31", denominator: "14", text: "31/14" },
        mixed: { whole: "2", numerator: "3", denominator: "14", text: "2 3/14" },
        gcd: "7",
      },
    });
  });

  it("handles zero numerator and whole-number reductions", () => {
    const zeroResult = calculateFraction({
      mode: "fraction",
      numerator1: "1",
      denominator1: "4",
      operator: "-",
      numerator2: "1",
      denominator2: "4",
    });
    expect(zeroResult).toMatchObject({
      ok: true,
      result: {
        simplified: { text: "0" },
        mixed: { text: "0" },
        decimal: "0",
        isExactDecimal: true,
      },
    });

    const wholeResult = calculateFraction({
      mode: "fraction",
      numerator1: "3",
      denominator1: "2",
      operator: "+",
      numerator2: "1",
      denominator2: "2",
    });
    expect(wholeResult).toMatchObject({
      ok: true,
      result: {
        simplified: { text: "2" },
        mixed: { text: "2" },
        decimal: "2",
        isExactDecimal: true,
      },
    });
  });

  it("rejects zero denominators, division by zero, and malformed inputs", () => {
    expect(
      calculateFraction({
        mode: "fraction",
        numerator1: "1",
        denominator1: "0",
        operator: "+",
        numerator2: "1",
        denominator2: "2",
      }),
    ).toMatchObject({ ok: false, field: "denominator1" });

    expect(
      calculateFraction({
        mode: "fraction",
        numerator1: "1",
        denominator1: "2",
        operator: "/",
        numerator2: "0",
        denominator2: "5",
      }),
    ).toMatchObject({ ok: false, field: "numerator2" });

    expect(
      calculateFraction({
        mode: "fraction",
        numerator1: "1.5",
        denominator1: "2",
        operator: "+",
        numerator2: "1",
        denominator2: "2",
      }),
    ).toMatchObject({ ok: false, field: "numerator1" });

    expect(
      calculateFraction({
        mode: "mixed",
        whole1: "-2",
        numerator1: "-3",
        denominator1: "4",
        operator: "+",
        whole2: "1",
        numerator2: "1",
        denominator2: "2",
      }),
    ).toMatchObject({ ok: false, field: "numerator1" });
  });
});

describe("gcdBigInt and fractionToDecimal", () => {
  it("computes exact GCD and rounded/exact decimals", () => {
    expect(gcdBigInt(BigInt(217), BigInt(98))).toBe(BigInt(7));
    expect(fractionToDecimal(BigInt(3), BigInt(8))).toEqual({ text: "0.375", isExact: true });
    expect(fractionToDecimal(BigInt(2), BigInt(3))).toEqual({ text: "≈ 0.6666666667", isExact: false });
  });
});
