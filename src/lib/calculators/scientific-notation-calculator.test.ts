import { describe, expect, it } from "vitest";
import { calculateScientificNotation } from "./scientific-notation-calculator";

describe("calculateScientificNotation", () => {
  it("converts decimal integers to scientific, E-notation, and engineering forms", () => {
    const res = calculateScientificNotation({ mode: "convert", value: "1568938" });
    expect(res).toEqual({
      ok: true,
      result: {
        mantissa: 1.568938,
        exponent: 6,
        scientific: "1.568938 × 10^6",
        eNotation: "1.568938e+6",
        engineering: "1.568938 × 10^6",
        decimal: "1,568,938",
      },
    });
  });

  it("parses E-notation and scientific notation with negative exponents", () => {
    const eRes = calculateScientificNotation({ mode: "convert", value: "-5E-9" });
    expect(eRes.ok).toBe(true);
    if (eRes.ok) {
      expect(eRes.result.scientific).toBe("-5 × 10^-9");
      expect(eRes.result.engineering).toBe("-5 × 10^-9");
      expect(eRes.result.eNotation).toBe("-5e-9");
    }

    const sciRes = calculateScientificNotation({ mode: "convert", value: "4.2 × 10^4" });
    expect(sciRes.ok).toBe(true);
    if (sciRes.ok) {
      expect(sciRes.result.scientific).toBe("4.2 × 10^4");
      expect(sciRes.result.engineering).toBe("42 × 10^3");
      expect(sciRes.result.decimal).toBe("42,000");
    }
  });

  it("performs arithmetic in scientific notation including large exponents", () => {
    const mul = calculateScientificNotation({
      mode: "arithmetic",
      xMantissa: "1.23",
      xExponent: "7",
      operator: "*",
      yMantissa: "3.45",
      yExponent: "2",
    });
    expect(mul.ok).toBe(true);
    if (mul.ok) {
      expect(mul.result.scientific).toBe("4.2435 × 10^9");
    }

    const add = calculateScientificNotation({
      mode: "arithmetic",
      xMantissa: "1.2",
      xExponent: "5",
      operator: "+",
      yMantissa: "3.4",
      yExponent: "4",
    });
    expect(add.ok && add.result.scientific).toBe("1.54 × 10^5");
  });

  it("handles zero boundary and rejects division by zero or invalid inputs", () => {
    const zero = calculateScientificNotation({ mode: "convert", value: "0" });
    expect(zero.ok && zero.result.scientific).toBe("0 × 10^0");

    expect(
      calculateScientificNotation({
        mode: "arithmetic",
        xMantissa: "1.23",
        xExponent: "7",
        operator: "/",
        yMantissa: "0",
        yExponent: "2",
      }),
    ).toMatchObject({ ok: false, field: "yMantissa" });

    expect(calculateScientificNotation({ mode: "convert", value: "not-a-number" })).toMatchObject({
      ok: false,
      field: "value",
    });
  });
});
