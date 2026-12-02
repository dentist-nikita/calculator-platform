import { describe, expect, it } from "vitest";
import { calculateSurfaceArea } from "./surface-area-calculator";

const BASE = {
  shape: "sphere" as const,
  unit: "meters" as const,
  radius: "3",
  edge: "4",
  length: "4",
  width: "3",
  height: "4",
};

describe("calculateSurfaceArea", () => {
  it("computes surface area for sphere, cone, cube, cylinder, and rectangular prism", () => {
    const sphere = calculateSurfaceArea({ ...BASE, shape: "sphere" });
    expect(sphere.ok).toBe(true);
    if (sphere.ok) expect(sphere.result.totalInSelectedUnit).toBeCloseTo(36 * Math.PI, 8);

    const cone = calculateSurfaceArea({ ...BASE, shape: "cone", radius: "3", height: "4" });
    expect(cone.ok).toBe(true);
    if (cone.ok) {
      expect(cone.result.baseInSelectedUnit).toBeCloseTo(9 * Math.PI, 8);
      expect(cone.result.lateralInSelectedUnit).toBeCloseTo(15 * Math.PI, 8);
      expect(cone.result.totalInSelectedUnit).toBeCloseTo(24 * Math.PI, 8);
    }

    const cube = calculateSurfaceArea({ ...BASE, shape: "cube", edge: "4" });
    expect(cube.ok && cube.result.totalInSelectedUnit).toBe(96);

    const cyl = calculateSurfaceArea({ ...BASE, shape: "cylinder", radius: "2", height: "5" });
    expect(cyl.ok).toBe(true);
    if (cyl.ok) expect(cyl.result.totalInSelectedUnit).toBeCloseTo(28 * Math.PI, 8);

    const prism = calculateSurfaceArea({
      ...BASE,
      shape: "rectangular-prism",
      length: "4",
      width: "3",
      height: "2",
    });
    expect(prism.ok && prism.result.totalInSelectedUnit).toBe(52);
  });

  it("rejects zero, negative, and invalid inputs", () => {
    expect(calculateSurfaceArea({ ...BASE, shape: "sphere", radius: "0" }).ok).toBe(false);
    expect(calculateSurfaceArea({ ...BASE, shape: "cube", edge: "-1" }).ok).toBe(false);
    expect(calculateSurfaceArea({ ...BASE, shape: "cone", height: "abc" }).ok).toBe(false);
  });
});
