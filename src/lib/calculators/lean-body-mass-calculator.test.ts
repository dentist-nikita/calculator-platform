import { describe, expect, it } from "vitest";
import { calculateLeanBodyMass } from "./lean-body-mass-calculator";

describe("calculateLeanBodyMass", () => {
  it("computes Boer, James, and Hume for a 178 cm, 72 kg male", () => {
    const res = calculateLeanBodyMass({
      unitSystem: "metric",
      sex: "male",
      heightFeet: "5",
      heightInches: "10",
      weightLbs: "160",
      heightCm: "178",
      weightKg: "72",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // Boer: 0.407*72 + 0.267*178 - 19.2 = 29.304 + 47.526 - 19.2 = 57.63 kg
    // James: 1.1*72 - 128*(72/178)^2 = 79.2 - 20.94624 = 58.25376 kg
    // Hume: 0.3281*72 + 0.33929*178 - 29.5336 = 23.6232 + 60.39362 - 29.5336 = 54.48322 kg
    expect(res.result.formulas[0].lbmKg).toBeCloseTo(57.63, 2);
    expect(res.result.formulas[1].lbmKg).toBeCloseTo(58.2538, 2);
    expect(res.result.formulas[2].lbmKg).toBeCloseTo(54.4832, 2);
    expect(res.result.jamesWarning).toBe(false);
  });

  it("computes female LBM in US units", () => {
    const res = calculateLeanBodyMass({
      unitSystem: "us",
      sex: "female",
      heightFeet: "5",
      heightInches: "5",
      weightLbs: "140",
      heightCm: "165",
      weightKg: "63.5",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    const hCm = 65 * 2.54;
    const wKg = 140 * 0.45359237;
    const expectedBoer = 0.252 * wKg + 0.473 * hCm - 48.3;
    expect(res.result.primaryBoer.lbmKg).toBeCloseTo(expectedBoer, 3);
  });

  it("flags James outOfDomain at extreme weight-to-height ratio", () => {
    const res = calculateLeanBodyMass({
      unitSystem: "metric",
      sex: "female",
      heightFeet: "5",
      heightInches: "0",
      weightLbs: "550",
      heightCm: "152",
      weightKg: "250",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.jamesWarning).toBe(true);
  });

  it("rejects invalid weight or height inputs", () => {
    const res = calculateLeanBodyMass({
      unitSystem: "us",
      sex: "male",
      heightFeet: "5",
      heightInches: "10",
      weightLbs: "10",
      heightCm: "178",
      weightKg: "72",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.field).toBe("weightLbs");
  });
});
