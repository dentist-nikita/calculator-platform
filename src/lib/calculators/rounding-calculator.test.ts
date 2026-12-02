import { describe, expect, it } from "vitest";
import { calculateRounding } from "./rounding-calculator";

describe("calculateRounding", () => {
  it("rounds 1.005 to hundredths without floating-point drift", () => {
    const res = calculateRounding({
      number: "1.005",
      place: "hundredths",
      mode: "half-up",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.rounded).toBe("1.01");
      expect(res.result.formatted).toBe("1.01");
    }
  });

  it("applies half-even (banker's rounding) to ties", () => {
    const even = calculateRounding({ number: "2.5", place: "ones", mode: "half-even" });
    const odd = calculateRounding({ number: "3.5", place: "ones", mode: "half-even" });
    expect(even.ok && even.result.rounded).toBe("2");
    expect(odd.ok && odd.result.rounded).toBe("4");
  });

  it("distinguishes half-up vs half-away on negative ties", () => {
    const halfUp = calculateRounding({ number: "-2.5", place: "ones", mode: "half-up" });
    const halfAway = calculateRounding({ number: "-2.5", place: "ones", mode: "half-away" });
    expect(halfUp.ok && halfUp.result.rounded).toBe("-2");
    expect(halfAway.ok && halfAway.result.rounded).toBe("-3");
  });

  it("rounds to thousands and handles zero/negative-zero boundaries", () => {
    const thousands = calculateRounding({
      number: "12650",
      place: "thousands",
      mode: "half-up",
    });
    expect(thousands.ok).toBe(true);
    if (thousands.ok) {
      expect(thousands.result.rounded).toBe("13000");
      expect(thousands.result.formatted).toBe("13,000");
    }

    const negZero = calculateRounding({
      number: "-0.001",
      place: "hundredths",
      mode: "half-up",
    });
    expect(negZero.ok && negZero.result.rounded).toBe("0.00");
  });

  it("rejects empty and invalid numeric inputs", () => {
    expect(calculateRounding({ number: "", place: "hundredths", mode: "half-up" })).toMatchObject({
      ok: false,
      field: "number",
    });
    expect(calculateRounding({ number: "abc", place: "hundredths", mode: "half-up" })).toMatchObject({
      ok: false,
      field: "number",
    });
  });
});
