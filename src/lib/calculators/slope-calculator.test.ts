import { describe, expect, it } from "vitest";
import { calculateSlope } from "./slope-calculator";

describe("calculateSlope", () => {
  it("calculates slope, angle, distance, midpoint, and equation for two points", () => {
    const res = calculateSlope({ x1: "1", y1: "2", x2: "4", y2: "8" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.isVertical).toBe(false);
    expect(res.result.slope).toBeCloseTo(2, 10);
    expect(res.result.angleDeg).toBeCloseTo(63.4349488, 5);
    expect(res.result.distance).toBeCloseTo(Math.hypot(3, 6), 10);
    expect(res.result.midpoint).toEqual({ x: 2.5, y: 5 });
    expect(res.result.yIntercept).toBeCloseTo(0, 10);
    expect(res.result.equation).toBe("y = 2x");
  });

  it("handles vertical lines with undefined slope", () => {
    const res = calculateSlope({ x1: "3", y1: "1", x2: "3", y2: "5" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.isVertical).toBe(true);
    expect(res.result.slope).toBeNull();
    expect(res.result.angleDeg).toBe(90);
    expect(res.result.distance).toBe(4);
    expect(res.result.midpoint).toEqual({ x: 3, y: 3 });
    expect(res.result.equation).toBe("x = 3");
  });

  it("handles horizontal lines with zero slope", () => {
    const res = calculateSlope({ x1: "1", y1: "4", x2: "5", y2: "4" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.isVertical).toBe(false);
    expect(res.result.slope).toBe(0);
    expect(res.result.angleDeg).toBe(0);
    expect(res.result.equation).toBe("y = 4");
  });

  it("handles negative slope and negative intercept", () => {
    const res = calculateSlope({ x1: "0", y1: "-2", x2: "2", y2: "-6" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.slope).toBeCloseTo(-2, 10);
    expect(res.result.equation).toBe("y = -2x - 2");
  });

  it("rejects identical points and invalid inputs", () => {
    expect(calculateSlope({ x1: "2", y1: "2", x2: "2", y2: "2" }).ok).toBe(false);
    expect(calculateSlope({ x1: "", y1: "2", x2: "3", y2: "4" }).ok).toBe(false);
    expect(calculateSlope({ x1: "abc", y1: "2", x2: "3", y2: "4" }).ok).toBe(false);
  });
});
