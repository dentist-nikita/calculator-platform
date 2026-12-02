import { describe, expect, it } from "vitest";
import { calculateBigNumber } from "./big-number-calculator";

describe("calculateBigNumber", () => {
  it("multiplies 20-digit integers with exact BigInt precision", () => {
    const res = calculateBigNumber({
      operandA: "12345678901234567890",
      operator: "*",
      operandB: "98765432109876543210",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.rawString).toBe("1219326311370217952237463801111263526900");
      expect(res.result.digitCount).toBe(40);
    }
  });

  it("computes addition, subtraction, integer division, and modulo", () => {
    const add = calculateBigNumber({
      operandA: "99999999999999999999",
      operator: "+",
      operandB: "1",
    });
    expect(add.ok && add.result.rawString).toBe("100000000000000000000");

    const div = calculateBigNumber({
      operandA: "100000000000000000007",
      operator: "/",
      operandB: "97",
    });
    expect(div.ok).toBe(true);
    if (div.ok) {
      expect(div.result.rawString).toBe("1030927835051546391");
      expect(div.result.remainder).toBe(BigInt(80));
    }

    const mod = calculateBigNumber({
      operandA: "100000000000000000007",
      operator: "mod",
      operandB: "97",
    });
    expect(mod.ok && mod.result.rawString).toBe("80");
  });

  it("computes bounded powers including 2^100 and 0^0 boundary", () => {
    const pow = calculateBigNumber({
      operandA: "2",
      operator: "pow",
      operandB: "100",
    });
    expect(pow.ok && pow.result.rawString).toBe("1267650600228229401496703205376");

    const zeroZero = calculateBigNumber({
      operandA: "0",
      operator: "pow",
      operandB: "0",
    });
    expect(zeroZero.ok && zeroZero.result.rawString).toBe("1");
  });

  it("rejects zero divisors, negative/over-limit exponents, and decimals", () => {
    expect(
      calculateBigNumber({ operandA: "100", operator: "/", operandB: "0" }),
    ).toMatchObject({ ok: false, field: "operandB" });
    expect(
      calculateBigNumber({ operandA: "100", operator: "mod", operandB: "0" }),
    ).toMatchObject({ ok: false, field: "operandB" });
    expect(
      calculateBigNumber({ operandA: "2", operator: "pow", operandB: "-1" }),
    ).toMatchObject({ ok: false, field: "operandB" });
    expect(
      calculateBigNumber({ operandA: "2", operator: "pow", operandB: "1001" }),
    ).toMatchObject({ ok: false, field: "operandB" });
    expect(
      calculateBigNumber({ operandA: "12.5", operator: "+", operandB: "3" }),
    ).toMatchObject({ ok: false, field: "operandA" });
  });
});
