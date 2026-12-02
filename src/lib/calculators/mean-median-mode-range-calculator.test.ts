import { describe, expect, it } from "vitest";
import { calculateMeanMedianModeRange } from "./mean-median-mode-range-calculator";

describe("calculateMeanMedianModeRange", () => {
  it("computes mean, median, mode, and range for dataset", () => {
    const res = calculateMeanMedianModeRange({ dataset: "10, 2, 38, 23, 38, 23, 21, 23" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.count).toBe(8);
    expect(res.result.mean).toBeCloseTo(22.25, 8);
    expect(res.result.median).toBe(23);
    expect(res.result.modes).toEqual([23]);
    expect(res.result.range).toBe(36);
  });

  it("handles even-count median and no-mode dataset", () => {
    const res = calculateMeanMedianModeRange({ dataset: "4, 8, 15, 16" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.median).toBe(11.5);
    expect(res.result.hasMode).toBe(false);
    expect(res.result.range).toBe(12);
  });

  it("rejects empty dataset", () => {
    const res = calculateMeanMedianModeRange({ dataset: "" });
    expect(res.ok).toBe(false);
  });
});
