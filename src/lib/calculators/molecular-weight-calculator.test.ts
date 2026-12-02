import { describe, expect, it } from "vitest";
import { calculateMolecularWeight } from "./molecular-weight-calculator";

describe("calculateMolecularWeight", () => {
  it("computes molar mass for H2O and C6H12O6", () => {
    const h2o = calculateMolecularWeight("H2O");
    expect(h2o.ok).toBe(true);
    if (h2o.ok) {
      expect(h2o.result.molarMass).toBeCloseTo(18.015, 3);
      expect(h2o.result.totalAtoms).toBe(3);
    }

    const glucose = calculateMolecularWeight("C6H12O6");
    expect(glucose.ok).toBe(true);
    if (glucose.ok) {
      expect(glucose.result.molarMass).toBeCloseTo(180.156, 3);
      expect(glucose.result.totalAtoms).toBe(24);
    }
  });

  it("handles parentheses and hydrates like Ca(OH)2 and CuSO4.5H2O", () => {
    const caoh2 = calculateMolecularWeight("Ca(OH)2");
    expect(caoh2.ok).toBe(true);
    if (caoh2.ok) {
      expect(caoh2.result.molarMass).toBeCloseTo(40.078 + 2 * (15.999 + 1.008), 3);
      expect(caoh2.result.totalAtoms).toBe(5);
    }

    const hydrate = calculateMolecularWeight("CuSO4.5H2O");
    expect(hydrate.ok).toBe(true);
    if (hydrate.ok) {
      expect(hydrate.result.molarMass).toBeCloseTo(249.681, 2);
    }
  });

  it("rejects unknown elements, unmatched parens, and empty/overlong formulas", () => {
    expect(calculateMolecularWeight("").ok).toBe(false);
    expect(calculateMolecularWeight("Xx2O").ok).toBe(false);
    expect(calculateMolecularWeight("Ca(OH").ok).toBe(false);
    expect(calculateMolecularWeight("()").ok).toBe(false);
    expect(calculateMolecularWeight("C".repeat(40)).ok).toBe(false);
  });
});
