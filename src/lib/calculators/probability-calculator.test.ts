import { describe, expect, it } from "vitest";
import { calculateProbability } from "./probability-calculator";

describe("calculateProbability", () => {
  it("computes two independent events probabilities", () => {
    const res = calculateProbability({
      mode: "twoEvents",
      pA: "0.5",
      pB: "0.4",
      mean: "0",
      stdDev: "1",
      lowerBound: "-1",
      upperBound: "1",
    });
    expect(res.ok).toBe(true);
    if (!res.ok || res.result.mode !== "twoEvents") return;
    expect(res.result.pBoth).toBeCloseTo(0.2, 8);
    expect(res.result.pEither).toBeCloseTo(0.7, 8);
    expect(res.result.pXor).toBeCloseTo(0.5, 8);
    expect(res.result.pNeither).toBeCloseTo(0.3, 8);
    expect(res.result.pANotB).toBeCloseTo(0.3, 8);
    expect(res.result.pBNotA).toBeCloseTo(0.2, 8);
  });

  it("handles boundary probabilities 0 and 1", () => {
    const res = calculateProbability({
      mode: "twoEvents",
      pA: "0",
      pB: "1",
      mean: "0",
      stdDev: "1",
      lowerBound: "-1",
      upperBound: "1",
    });
    expect(res.ok).toBe(true);
    if (!res.ok || res.result.mode !== "twoEvents") return;
    expect(res.result.pBoth).toBe(0);
    expect(res.result.pEither).toBe(1);
    expect(res.result.pNeither).toBe(0);
  });

  it("computes standard normal probability within ±1 SD (~0.682689)", () => {
    const res = calculateProbability({
      mode: "normal",
      pA: "0.5",
      pB: "0.4",
      mean: "0",
      stdDev: "1",
      lowerBound: "-1",
      upperBound: "1",
    });
    expect(res.ok).toBe(true);
    if (!res.ok || res.result.mode !== "normal") return;
    expect(res.result.pBetween).toBeCloseTo(0.68268949, 6);
    expect(res.result.pBelowLower).toBeCloseTo(0.15865525, 6);
    expect(res.result.pAboveUpper).toBeCloseTo(0.15865525, 6);
  });

  it("rejects out-of-range probability or invalid normal bounds", () => {
    const badP = calculateProbability({
      mode: "twoEvents",
      pA: "1.2",
      pB: "0.4",
      mean: "0",
      stdDev: "1",
      lowerBound: "-1",
      upperBound: "1",
    });
    expect(badP.ok).toBe(false);
    if (!badP.ok) expect(badP.field).toBe("pA");

    const badBounds = calculateProbability({
      mode: "normal",
      pA: "0.5",
      pB: "0.4",
      mean: "0",
      stdDev: "1",
      lowerBound: "2",
      upperBound: "1",
    });
    expect(badBounds.ok).toBe(false);
    if (!badBounds.ok) expect(badBounds.field).toBe("upperBound");
  });
});
