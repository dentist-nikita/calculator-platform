import { describe, expect, it } from "vitest";
import { calculateZScore } from "./z-score-calculator";

describe("calculateZScore", () => {
  it("computes z-score and tail probabilities from raw score", () => {
    // x = 5, mean = 3, sd = 2 => z = 1
    const res = calculateZScore({
      mode: "rawToZ",
      rawScore: "5",
      mean: "3",
      stdDev: "2",
      z1: "-1",
      z2: "1",
    });
    expect(res.ok).toBe(true);
    if (!res.ok || res.result.mode !== "rawToZ") return;
    expect(res.result.zScore).toBeCloseTo(1, 10);
    expect(res.result.pLeft).toBeCloseTo(0.84134475, 6);
    expect(res.result.pRight).toBeCloseTo(0.15865525, 6);
    expect(res.result.pTwoTailed).toBeCloseTo(0.3173105, 6);
    expect(res.result.pWithinSymmetric).toBeCloseTo(0.68268949, 6);
  });

  it("handles z = 0 boundary", () => {
    const res = calculateZScore({
      mode: "rawToZ",
      rawScore: "10",
      mean: "10",
      stdDev: "5",
      z1: "0",
      z2: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok || res.result.mode !== "rawToZ") return;
    expect(res.result.zScore).toBe(0);
    expect(res.result.pLeft).toBeCloseTo(0.5, 8);
    expect(res.result.pTwoTailed).toBeCloseTo(1, 8);
  });

  it("computes probability between two z-scores", () => {
    const res = calculateZScore({
      mode: "twoZ",
      rawScore: "5",
      mean: "3",
      stdDev: "2",
      z1: "-1.959964",
      z2: "1.959964",
    });
    expect(res.ok).toBe(true);
    if (!res.ok || res.result.mode !== "twoZ") return;
    expect(res.result.pBetween).toBeCloseTo(0.95, 5);
  });

  it("rejects zero or negative standard deviation", () => {
    const res = calculateZScore({
      mode: "rawToZ",
      rawScore: "5",
      mean: "3",
      stdDev: "0",
      z1: "-1",
      z2: "1",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.field).toBe("stdDev");
  });
});
