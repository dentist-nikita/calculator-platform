import { describe, expect, it } from "vitest";
import { calculateConfidenceInterval } from "./confidence-interval-calculator";

describe("calculateConfidenceInterval", () => {
  it("computes 95% confidence interval for sample mean", () => {
    // mean = 20.6, sd = 3.2, n = 50, CL = 95%
    // SE = 3.2 / sqrt(50) = 0.45254834; ME = 1.95996398 * 0.45254834 = 0.886978
    const res = calculateConfidenceInterval({
      sampleMean: "20.6",
      stdDev: "3.2",
      sampleSize: "50",
      confidenceLevel: "95",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.standardError).toBeCloseTo(0.45254834, 6);
    expect(res.result.marginOfError).toBeCloseTo(0.886978, 4);
    expect(res.result.lowerBound).toBeCloseTo(19.713022, 4);
    expect(res.result.upperBound).toBeCloseTo(21.486978, 4);
  });

  it("handles zero standard deviation boundary", () => {
    const res = calculateConfidenceInterval({
      sampleMean: "100",
      stdDev: "0",
      sampleSize: "25",
      confidenceLevel: "99",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.marginOfError).toBe(0);
    expect(res.result.lowerBound).toBe(100);
    expect(res.result.upperBound).toBe(100);
  });

  it("rejects invalid sample size or confidence level", () => {
    const badN = calculateConfidenceInterval({
      sampleMean: "20.6",
      stdDev: "3.2",
      sampleSize: "0",
      confidenceLevel: "95",
    });
    expect(badN.ok).toBe(false);
    if (!badN.ok) expect(badN.field).toBe("sampleSize");

    const badCl = calculateConfidenceInterval({
      sampleMean: "20.6",
      stdDev: "3.2",
      sampleSize: "50",
      confidenceLevel: "100",
    });
    expect(badCl.ok).toBe(false);
    if (!badCl.ok) expect(badCl.field).toBe("confidenceLevel");
  });
});
