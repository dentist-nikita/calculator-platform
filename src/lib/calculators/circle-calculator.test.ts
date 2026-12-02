import { describe, expect, it } from "vitest";
import { calculateCircle } from "./circle-calculator";

describe("calculateCircle", () => {
  it("computes diameter, circumference, and area from radius", () => {
    const res = calculateCircle({ knownParam: "radius", value: "5" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.radius).toBeCloseTo(5, 10);
    expect(res.result.diameter).toBeCloseTo(10, 10);
    expect(res.result.circumference).toBeCloseTo(10 * Math.PI, 8);
    expect(res.result.area).toBeCloseTo(25 * Math.PI, 8);
  });

  it("computes all properties from diameter", () => {
    const res = calculateCircle({ knownParam: "diameter", value: "12" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.radius).toBeCloseTo(6, 10);
    expect(res.result.circumference).toBeCloseTo(12 * Math.PI, 8);
    expect(res.result.area).toBeCloseTo(36 * Math.PI, 8);
  });

  it("computes all properties from circumference", () => {
    const res = calculateCircle({ knownParam: "circumference", value: "31.41592653589793" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.radius).toBeCloseTo(5, 8);
    expect(res.result.diameter).toBeCloseTo(10, 8);
    expect(res.result.area).toBeCloseTo(25 * Math.PI, 6);
  });

  it("computes all properties from area (100)", () => {
    const res = calculateCircle({ knownParam: "area", value: "100" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    const expectedR = Math.sqrt(100 / Math.PI);
    expect(res.result.radius).toBeCloseTo(expectedR, 8);
    expect(res.result.diameter).toBeCloseTo(2 * expectedR, 8);
    expect(res.result.circumference).toBeCloseTo(2 * Math.PI * expectedR, 8);
  });

  it("rejects zero, negative, empty, and non-numeric values", () => {
    expect(calculateCircle({ knownParam: "radius", value: "0" }).ok).toBe(false);
    expect(calculateCircle({ knownParam: "radius", value: "-3" }).ok).toBe(false);
    expect(calculateCircle({ knownParam: "radius", value: "" }).ok).toBe(false);
    expect(calculateCircle({ knownParam: "radius", value: "abc" }).ok).toBe(false);
    expect(calculateCircle({ knownParam: "radius", value: "1".repeat(33) }).ok).toBe(false);
  });
});
