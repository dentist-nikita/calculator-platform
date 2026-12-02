import { describe, expect, it } from "vitest";
import { calculateExponent } from "./exponent-calculator";

describe("exponent-calculator", () => {
  it("computes positive, negative, and zero exponents in power mode", () => {
    const p1 = calculateExponent({ mode: "power", base: "2", exponent: "5", resultValue: "" });
    expect(p1.ok).toBe(true);
    if (p1.ok) expect(p1.result.primaryValue).toBe(32);

    const p2 = calculateExponent({ mode: "power", base: "2", exponent: "-3", resultValue: "" });
    expect(p2.ok).toBe(true);
    if (p2.ok) expect(p2.result.primaryValue).toBeCloseTo(0.125, 10);

    const p3 = calculateExponent({ mode: "power", base: "0", exponent: "0", resultValue: "" });
    expect(p3.ok).toBe(true);
    if (p3.ok) {
      expect(p3.result.primaryValue).toBe(1);
      expect(p3.result.isZeroToZero).toBe(true);
    }
  });

  it("solves for base including odd roots of negative numbers", () => {
    const r1 = calculateExponent({ mode: "find-base", base: "", exponent: "3", resultValue: "-27" });
    expect(r1.ok).toBe(true);
    if (r1.ok) expect(r1.result.primaryValue).toBeCloseTo(-3, 8);

    const r2 = calculateExponent({ mode: "find-base", base: "", exponent: "2", resultValue: "-16" });
    expect(r2.ok).toBe(false);
    if (!r2.ok) expect(r2.field).toBe("resultValue");
  });

  it("solves for exponent using logarithms", () => {
    const r1 = calculateExponent({ mode: "find-exponent", base: "2", exponent: "", resultValue: "1024" });
    expect(r1.ok).toBe(true);
    if (r1.ok) expect(r1.result.primaryValue).toBeCloseTo(10, 8);
  });

  it("rejects invalid domain combinations", () => {
    const zeroNeg = calculateExponent({ mode: "power", base: "0", exponent: "-2", resultValue: "" });
    expect(zeroNeg.ok).toBe(false);

    const negFrac = calculateExponent({ mode: "power", base: "-4", exponent: "0.5", resultValue: "" });
    expect(negFrac.ok).toBe(false);

    const baseOne = calculateExponent({ mode: "find-exponent", base: "1", exponent: "", resultValue: "5" });
    expect(baseOne.ok).toBe(false);
    if (!baseOne.ok) expect(baseOne.field).toBe("base");
  });
});
