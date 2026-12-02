import { describe, expect, it } from "vitest";
import { calculateMolarity, type MolarityInput } from "./molarity-calculator";

const BASE_INPUT: MolarityInput = {
  solveFor: "concentration",
  mass: "58.44",
  massUnit: "g",
  molarMass: "58.44",
  molarMassUnit: "g/mol",
  volume: "1",
  volumeUnit: "L",
  concentration: "1",
  concentrationUnit: "M",
};

describe("calculateMolarity", () => {
  it("computes concentration C = m / (Mw * V) for 1 mol NaCl in 1 L", () => {
    const res = calculateMolarity(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.concentrationM).toBeCloseTo(1, 6);
    expect(res.result.moles).toBeCloseTo(1, 6);
  });

  it("solves solute mass in mg for millimolar solution", () => {
    const res = calculateMolarity({
      ...BASE_INPUT,
      solveFor: "mass",
      massUnit: "mg",
      molarMass: "180.156",
      volume: "500",
      volumeUnit: "mL",
      concentration: "10",
      concentrationUnit: "mM",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 0.01 M * 0.5 L * 180.156 g/mol = 0.90078 g = 900.78 mg
    expect(res.result.primaryValue).toBeCloseTo(900.78, 4);
  });

  it("solves volume and molar mass", () => {
    const vol = calculateMolarity({
      ...BASE_INPUT,
      solveFor: "volume",
      mass: "116.88",
      concentration: "2",
      volumeUnit: "L",
    });
    expect(vol.ok && vol.result.primaryValue).toBeCloseTo(1, 6);

    const mw = calculateMolarity({
      ...BASE_INPUT,
      solveFor: "molarMass",
      mass: "18.015",
      volume: "0.5",
      concentration: "2",
    });
    expect(mw.ok && mw.result.primaryValue).toBeCloseTo(18.015, 6);
  });

  it("rejects zero or negative inputs", () => {
    expect(calculateMolarity({ ...BASE_INPUT, volume: "0" }).ok).toBe(false);
    expect(calculateMolarity({ ...BASE_INPUT, molarMass: "-58.44" }).ok).toBe(false);
  });
});
