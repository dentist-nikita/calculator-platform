import { describe, expect, it } from "vitest";
import { calculateStatistics } from "./statistics-calculator";

describe("calculateStatistics", () => {
  it("computes full descriptive statistics for ordinary dataset", () => {
    // 10, 2, 38, 23, 38, 23, 21, 23 -> sorted: 2, 10, 21, 23, 23, 23, 38, 38
    // sum = 178, mean = 22.25, median = 23, mode = 23, range = 36
    const res = calculateStatistics({ dataset: "10, 2, 38, 23, 38, 23, 21, 23" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.count).toBe(8);
    expect(res.result.sum).toBe(178);
    expect(res.result.mean).toBeCloseTo(22.25, 8);
    expect(res.result.median).toBe(23);
    expect(res.result.modes).toEqual([23]);
    expect(res.result.modeFrequency).toBe(3);
    expect(res.result.range).toBe(36);
    expect(res.result.geometricMean).toBeCloseTo(17.119852, 4);
    expect(res.result.sampleStdDev).toBeCloseTo(12.302729, 4);
    expect(res.result.populationStdDev).toBeCloseTo(11.508149, 4);
    expect(res.result.q1).toBe(15.5);
    expect(res.result.q3).toBe(30.5);
    expect(res.result.iqr).toBe(15);
  });

  it("handles single-element dataset and non-positive values (null geometric mean & sample SD)", () => {
    const single = calculateStatistics({ dataset: "0" });
    expect(single.ok).toBe(true);
    if (!single.ok) return;
    expect(single.result.count).toBe(1);
    expect(single.result.mean).toBe(0);
    expect(single.result.sampleStdDev).toBeNull();
    expect(single.result.geometricMean).toBeNull();
    expect(single.result.populationStdDev).toBe(0);
    expect(single.result.hasMode).toBe(false);
  });

  it("rejects empty or non-numeric dataset", () => {
    expect(calculateStatistics({ dataset: "   " }).ok).toBe(false);
    expect(calculateStatistics({ dataset: "1, abc, 3" }).ok).toBe(false);
  });
});
