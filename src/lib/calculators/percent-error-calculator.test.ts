import { describe, expect, it } from "vitest";
import { calculatePercentError } from "./percent-error-calculator";

describe("percent-error-calculator", () => {
  it("computes standard percent error for observed=10, true=11", () => {
    const res = calculatePercentError({ observedValue: "10", trueValue: "11" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.absoluteError).toBe(1);
    expect(res.result.signedError).toBe(-1);
    expect(res.result.percentError).toBeCloseTo(9.09090909, 6);
    expect(res.result.signedPercentError).toBeCloseTo(-9.09090909, 6);
  });

  it("returns 0% when observed equals true value", () => {
    const res = calculatePercentError({ observedValue: "42.5", trueValue: "42.5" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.absoluteError).toBe(0);
    expect(res.result.percentError).toBe(0);
  });

  it("handles negative true values using |trueValue| in denominator", () => {
    const res = calculatePercentError({ observedValue: "-8", trueValue: "-10" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.absoluteError).toBe(2);
    expect(res.result.percentError).toBeCloseTo(20, 8);
    expect(res.result.signedPercentError).toBeCloseTo(20, 8);
  });

  it("rejects zero trueValue and non-numeric inputs", () => {
    const zeroTrue = calculatePercentError({ observedValue: "5", trueValue: "0" });
    expect(zeroTrue).toEqual({
      ok: false,
      field: "trueValue",
      error: expect.stringContaining("cannot be 0"),
    });

    const badObs = calculatePercentError({ observedValue: "abc", trueValue: "10" });
    expect(badObs.ok).toBe(false);
    if (!badObs.ok) expect(badObs.field).toBe("observedValue");
  });
});
