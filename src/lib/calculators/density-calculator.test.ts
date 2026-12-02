import { describe, expect, it } from "vitest";
import { calculateDensity, type DensityInput } from "./density-calculator";

const BASE_INPUT: DensityInput = {
  solveFor: "density",
  density: "8960",
  densityUnit: "kg/m3",
  mass: "8960",
  massUnit: "kg",
  volume: "1",
  volumeUnit: "m3",
};

describe("calculateDensity", () => {
  it("solves density = mass / volume for copper (8960 kg/m³)", () => {
    const res = calculateDensity(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.primaryValue).toBeCloseTo(8960, 6);
    expect(res.result.densityGCm3).toBeCloseTo(8.96, 6);
  });

  it("solves mass = density * volume across mixed units", () => {
    const res = calculateDensity({
      ...BASE_INPUT,
      solveFor: "mass",
      density: "1",
      densityUnit: "g/cm3",
      volume: "2",
      volumeUnit: "L",
      massUnit: "kg",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.primaryValue).toBeCloseTo(2, 6);
  });

  it("solves volume = mass / density", () => {
    const res = calculateDensity({
      ...BASE_INPUT,
      solveFor: "volume",
      density: "1000",
      densityUnit: "kg/m3",
      mass: "500",
      massUnit: "kg",
      volumeUnit: "L",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.primaryValue).toBeCloseTo(500, 6);
  });

  it("rejects zero or negative inputs", () => {
    expect(calculateDensity({ ...BASE_INPUT, volume: "0" }).ok).toBe(false);
    expect(calculateDensity({ ...BASE_INPUT, mass: "-5" }).ok).toBe(false);
    expect(calculateDensity({ ...BASE_INPUT, solveFor: "mass", density: "0" }).ok).toBe(false);
  });
});
