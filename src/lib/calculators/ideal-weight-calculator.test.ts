import { describe, expect, it } from "vitest";
import { calculateIdealWeight } from "./ideal-weight-calculator";

describe("calculateIdealWeight", () => {
  it("computes standard male IBW at 5 ft 10 in (70 in)", () => {
    const res = calculateIdealWeight({
      unitSystem: "us",
      sex: "male",
      heightFeet: "5",
      heightInches: "10",
      heightCm: "178",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // 10 inches over 5 ft
    // Robinson: 52 + 19 = 71.0 kg
    // Miller: 56.2 + 14.1 = 70.3 kg
    // Devine: 50 + 23 = 73.0 kg
    // Hamwi: 48 + 27 = 75.0 kg
    expect(res.result.inchesOverFiveFeet).toBeCloseTo(10, 6);
    expect(res.result.formulas[0].weightKg).toBeCloseTo(71.0, 4);
    expect(res.result.formulas[1].weightKg).toBeCloseTo(70.3, 4);
    expect(res.result.formulas[2].weightKg).toBeCloseTo(73.0, 4);
    expect(res.result.formulas[3].weightKg).toBeCloseTo(75.0, 4);
    expect(res.result.belowFiveFeetWarning).toBe(false);
    expect(res.result.bmiHealthyMinKg).toBeCloseTo(58.48, 1);
    expect(res.result.bmiHealthyMaxKg).toBeCloseTo(78.72, 1);
  });

  it("computes female IBW in metric units (165 cm)", () => {
    const res = calculateIdealWeight({
      unitSystem: "metric",
      sex: "female",
      heightFeet: "5",
      heightInches: "5",
      heightCm: "165",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    const inchesOver5 = 165 / 2.54 - 60; // ~4.96063
    expect(res.result.formulas[0].weightKg).toBeCloseTo(49 + 1.7 * inchesOver5, 4);
    expect(res.result.formulas[1].weightKg).toBeCloseTo(53.1 + 1.36 * inchesOver5, 4);
    expect(res.result.formulas[2].weightKg).toBeCloseTo(45.5 + 2.3 * inchesOver5, 4);
    expect(res.result.formulas[3].weightKg).toBeCloseTo(45.5 + 2.2 * inchesOver5, 4);
  });

  it("flags belowFiveFeetWarning when height is under 60 inches", () => {
    const res = calculateIdealWeight({
      unitSystem: "us",
      sex: "female",
      heightFeet: "4",
      heightInches: "10",
      heightCm: "147",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.belowFiveFeetWarning).toBe(true);
    expect(res.result.inchesOverFiveFeet).toBeCloseTo(-2, 6);
  });

  it("rejects out-of-range and non-numeric inputs", () => {
    const badFeet = calculateIdealWeight({
      unitSystem: "us",
      sex: "male",
      heightFeet: "2",
      heightInches: "0",
      heightCm: "178",
    });
    expect(badFeet.ok).toBe(false);
    if (!badFeet.ok) expect(badFeet.field).toBe("heightFeet");

    const badCm = calculateIdealWeight({
      unitSystem: "metric",
      sex: "male",
      heightFeet: "5",
      heightInches: "10",
      heightCm: "abc",
    });
    expect(badCm.ok).toBe(false);
    if (!badCm.ok) expect(badCm.field).toBe("heightCm");
  });
});
