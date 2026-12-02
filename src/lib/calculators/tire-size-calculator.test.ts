import { describe, expect, it } from "vitest";
import { calculateTireSize } from "./tire-size-calculator";

describe("calculateTireSize", () => {
  it("compares 265/70R17 and 285/70R17 accurately", () => {
    const res = calculateTireSize({
      tire1Width: "265",
      tire1Aspect: "70",
      tire1Rim: "17",
      tire2Width: "285",
      tire2Aspect: "70",
      tire2Rim: "17",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.tire1.diameterIn).toBeCloseTo(31.606, 2);
      expect(res.result.tire2.diameterIn).toBeCloseTo(32.709, 2);
      expect(res.result.diameterDiffPercent).toBeCloseTo(3.49, 1);
      expect(res.result.withinThreePercentRule).toBe(false);
      expect(res.result.speedAt60Mph).toBeCloseTo(62.09, 1);
    }
  });

  it("returns 0% difference for identical tire sizes", () => {
    const res = calculateTireSize({
      tire1Width: "225",
      tire1Aspect: "45",
      tire1Rim: "17",
      tire2Width: "225",
      tire2Aspect: "45",
      tire2Rim: "17",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.diameterDiffPercent).toBe(0);
      expect(res.result.withinThreePercentRule).toBe(true);
      expect(res.result.speedAt60Mph).toBe(60);
    }
  });

  it("rejects out-of-range tire width", () => {
    const res = calculateTireSize({
      tire1Width: "50",
      tire1Aspect: "70",
      tire1Rim: "17",
      tire2Width: "285",
      tire2Aspect: "70",
      tire2Rim: "17",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("tire1Width");
    }
  });
});
