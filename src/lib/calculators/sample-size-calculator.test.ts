import { describe, expect, it } from "vitest";
import { calculateSampleSize } from "./sample-size-calculator";

describe("calculateSampleSize", () => {
  it("computes standard unlimited population sample size (95% CL, 5% ME, 50% p)", () => {
    const res = calculateSampleSize({
      mode: "sampleSize",
      confidenceLevel: "95",
      marginOfError: "5",
      proportion: "50",
      populationSize: "",
      sampleSize: "100",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // z = 1.959964 -> n0 = 384.1459 -> ceil = 385
    expect(res.result.requiredSampleSize).toBe(385);
    expect(res.result.unroundedSampleSize).toBeCloseTo(384.1459, 3);
  });

  it("applies finite population correction when N is provided", () => {
    const res = calculateSampleSize({
      mode: "sampleSize",
      confidenceLevel: "95",
      marginOfError: "5",
      proportion: "50",
      populationSize: "1000",
      sampleSize: "100",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 384.1459 / (1 + 383.1459/1000) = 277.73 -> ceil = 278
    expect(res.result.requiredSampleSize).toBe(278);
  });

  it("computes margin of error from sample size", () => {
    const res = calculateSampleSize({
      mode: "marginOfError",
      confidenceLevel: "95",
      marginOfError: "5",
      proportion: "50",
      populationSize: "",
      sampleSize: "100",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 1.959964 * sqrt(0.25 / 100) * 100 = 9.7998%
    expect(res.result.marginOfErrorPct).toBeCloseTo(9.8, 2);
  });

  it("rejects invalid confidence level, margin of error, or n > N", () => {
    const badCl = calculateSampleSize({
      mode: "sampleSize",
      confidenceLevel: "100",
      marginOfError: "5",
      proportion: "50",
      populationSize: "",
      sampleSize: "100",
    });
    expect(badCl.ok).toBe(false);
    if (!badCl.ok) expect(badCl.field).toBe("confidenceLevel");

    const badPop = calculateSampleSize({
      mode: "marginOfError",
      confidenceLevel: "95",
      marginOfError: "5",
      proportion: "50",
      populationSize: "50",
      sampleSize: "100",
    });
    expect(badPop.ok).toBe(false);
    if (!badPop.ok) expect(badPop.field).toBe("sampleSize");
  });
});
