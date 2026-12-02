import { describe, expect, it } from "vitest";
import { calculateStandardDeviation } from "./standard-deviation-calculator";

describe("calculateStandardDeviation", () => {
  it("computes sample and population statistics for the classic 8-value dataset", () => {
    const res = calculateStandardDeviation({
      dataset: "10, 12, 23, 23, 16, 23, 21, 16",
      mode: "sample",
      confidenceLevel: "95",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.count).toBe(8);
    expect(res.result.sum).toBe(144);
    expect(res.result.mean).toBe(18);
    expect(res.result.min).toBe(10);
    expect(res.result.max).toBe(23);
    expect(res.result.range).toBe(13);
    expect(res.result.populationVariance).toBeCloseTo(24, 10);
    expect(res.result.populationStdDev).toBeCloseTo(Math.sqrt(24), 10);
    expect(res.result.sampleVariance).toBeCloseTo(192 / 7, 10);
    expect(res.result.sampleStdDev).toBeCloseTo(Math.sqrt(192 / 7), 10);
    expect(res.result.primaryStdDev).toBeCloseTo(Math.sqrt(192 / 7), 10);
    expect(res.result.standardError).toBeCloseTo(Math.sqrt(192 / 7) / Math.sqrt(8), 10);
    expect(res.result.marginOfError).toBeCloseTo(
      1.959963984540054 * (Math.sqrt(192 / 7) / Math.sqrt(8)),
      8
    );
  });

  it("handles whitespace/newline delimiters and large-offset numerical stability", () => {
    const res = calculateStandardDeviation({
      dataset: "1000001  1000002\n1000003",
      mode: "population",
      confidenceLevel: "90",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.count).toBe(3);
    expect(res.result.mean).toBeCloseTo(1000002, 10);
    expect(res.result.populationVariance).toBeCloseTo(2 / 3, 10);
    expect(res.result.sampleVariance).toBeCloseTo(1, 10);
  });

  it("handles single value in population mode and identical values", () => {
    const single = calculateStandardDeviation({
      dataset: "42",
      mode: "population",
      confidenceLevel: "95",
    });
    expect(single.ok).toBe(true);
    if (single.ok) {
      expect(single.result.primaryStdDev).toBe(0);
      expect(single.result.sampleStdDev).toBeNull();
      expect(single.result.marginOfError).toBe(0);
    }

    const identical = calculateStandardDeviation({
      dataset: "5, 5, 5, 5",
      mode: "sample",
      confidenceLevel: "99",
    });
    expect(identical.ok).toBe(true);
    if (identical.ok) {
      expect(identical.result.primaryStdDev).toBe(0);
      expect(identical.result.mean).toBe(5);
    }
  });

  it("rejects empty dataset, invalid tokens, and single value in sample mode", () => {
    const empty = calculateStandardDeviation({
      dataset: "   ",
      mode: "sample",
      confidenceLevel: "95",
    });
    expect(empty.ok).toBe(false);
    if (!empty.ok) expect(empty.field).toBe("dataset");

    const invalidToken = calculateStandardDeviation({
      dataset: "10, abc, 20",
      mode: "sample",
      confidenceLevel: "95",
    });
    expect(invalidToken).toEqual({
      ok: false,
      field: "dataset",
      error:
        'Invalid number "abc". Enter finite numbers separated by commas, spaces, or line breaks.',
    });

    const tooFewForSample = calculateStandardDeviation({
      dataset: "42",
      mode: "sample",
      confidenceLevel: "95",
    });
    expect(tooFewForSample.ok).toBe(false);
    if (!tooFewForSample.ok) {
      expect(tooFewForSample.field).toBe("dataset");
      expect(tooFewForSample.error).toContain("at least 2 numbers");
    }
  });
});
