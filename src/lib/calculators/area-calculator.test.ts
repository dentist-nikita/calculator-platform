import { describe, expect, it } from "vitest";
import { calculateArea } from "./area-calculator";

const BASE_INPUT = {
  shape: "rectangle" as const,
  unit: "meters" as const,
  angleUnit: "degrees" as const,
  length: "10",
  width: "5",
  base: "8",
  base2: "12",
  height: "4",
  radius: "6",
  angle: "90",
  semiMajor: "5",
  semiMinor: "3",
};

describe("calculateArea", () => {
  it("computes rectangle area and unit conversions", () => {
    const res = calculateArea({ ...BASE_INPUT, shape: "rectangle" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.areaInSelectedUnit).toBe(50);
    expect(res.result.areaSqMeters).toBe(50);
    expect(res.result.areaSqFeet).toBeCloseTo(50 / (0.3048 * 0.3048), 4);
  });

  it("computes triangle, trapezoid, and parallelogram areas", () => {
    const tri = calculateArea({ ...BASE_INPUT, shape: "triangle" });
    expect(tri.ok && tri.result.areaInSelectedUnit).toBe(16);

    const trap = calculateArea({ ...BASE_INPUT, shape: "trapezoid" });
    expect(trap.ok && trap.result.areaInSelectedUnit).toBe(40);

    const para = calculateArea({ ...BASE_INPUT, shape: "parallelogram" });
    expect(para.ok && para.result.areaInSelectedUnit).toBe(32);
  });

  it("computes circle, sector, and ellipse areas", () => {
    const circle = calculateArea({ ...BASE_INPUT, shape: "circle" });
    expect(circle.ok).toBe(true);
    if (circle.ok) expect(circle.result.areaInSelectedUnit).toBeCloseTo(36 * Math.PI, 8);

    const sector = calculateArea({ ...BASE_INPUT, shape: "sector" });
    expect(sector.ok).toBe(true);
    if (sector.ok) {
      expect(sector.result.areaInSelectedUnit).toBeCloseTo(9 * Math.PI, 8);
      expect(sector.result.extraValue).toBeCloseTo(3 * Math.PI, 8);
    }

    const ellipse = calculateArea({ ...BASE_INPUT, shape: "ellipse" });
    expect(ellipse.ok).toBe(true);
    if (ellipse.ok) expect(ellipse.result.areaInSelectedUnit).toBeCloseTo(15 * Math.PI, 8);
  });

  it("rejects zero, negative, and >360° sector angle", () => {
    expect(calculateArea({ ...BASE_INPUT, shape: "rectangle", width: "0" }).ok).toBe(false);
    expect(calculateArea({ ...BASE_INPUT, shape: "circle", radius: "-2" }).ok).toBe(false);
    expect(calculateArea({ ...BASE_INPUT, shape: "sector", angle: "361" }).ok).toBe(false);
  });
});
