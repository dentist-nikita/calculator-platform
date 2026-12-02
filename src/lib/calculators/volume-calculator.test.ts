import { describe, expect, it } from "vitest";
import { calculateVolume } from "./volume-calculator";

const BASE = {
  shape: "sphere" as const,
  unit: "meters" as const,
  radius: "3",
  edge: "4",
  length: "4",
  width: "3",
  height: "2",
};

describe("calculateVolume", () => {
  it("computes sphere, cone, cube, cylinder, rectangular tank, and capsule volumes", () => {
    const sphere = calculateVolume({ ...BASE, shape: "sphere" });
    expect(sphere.ok).toBe(true);
    if (sphere.ok) expect(sphere.result.volumeInSelectedUnit).toBeCloseTo(36 * Math.PI, 8);

    const cone = calculateVolume({ ...BASE, shape: "cone", radius: "3", height: "4" });
    expect(cone.ok).toBe(true);
    if (cone.ok) expect(cone.result.volumeInSelectedUnit).toBeCloseTo(12 * Math.PI, 8);

    const cube = calculateVolume({ ...BASE, shape: "cube", edge: "4" });
    expect(cube.ok && cube.result.volumeInSelectedUnit).toBe(64);

    const cyl = calculateVolume({ ...BASE, shape: "cylinder", radius: "2", height: "5" });
    expect(cyl.ok).toBe(true);
    if (cyl.ok) expect(cyl.result.volumeInSelectedUnit).toBeCloseTo(20 * Math.PI, 8);

    const tank = calculateVolume({ ...BASE, shape: "rectangular-tank" });
    expect(tank.ok).toBe(true);
    if (tank.ok) {
      expect(tank.result.volumeInSelectedUnit).toBe(24);
      expect(tank.result.volumeLiters).toBe(24000);
    }

    const capsule = calculateVolume({ ...BASE, shape: "capsule", radius: "3", height: "5" });
    expect(capsule.ok).toBe(true);
    if (capsule.ok) {
      expect(capsule.result.volumeInSelectedUnit).toBeCloseTo(45 * Math.PI + 36 * Math.PI, 8);
    }
  });

  it("converts feet to cubic meters and US gallons accurately", () => {
    const res = calculateVolume({ ...BASE, shape: "cube", unit: "feet", edge: "1" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.volumeCubicFeet).toBeCloseTo(1, 8);
    expect(res.result.volumeCubicMeters).toBeCloseTo(0.3048 ** 3, 8);
    expect(res.result.volumeUsGallons).toBeCloseTo(7.48051948, 4);
  });

  it("rejects zero, negative, and invalid inputs", () => {
    expect(calculateVolume({ ...BASE, shape: "sphere", radius: "0" }).ok).toBe(false);
    expect(calculateVolume({ ...BASE, shape: "cube", edge: "-2" }).ok).toBe(false);
    expect(calculateVolume({ ...BASE, shape: "cone", height: "abc" }).ok).toBe(false);
  });
});
