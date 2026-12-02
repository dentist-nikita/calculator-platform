import { describe, expect, it } from "vitest";
import { calculateBodySurfaceArea } from "./body-surface-area-calculator";

describe("calculateBodySurfaceArea", () => {
  it("computes Mosteller, Du Bois, Haycock, and Gehan-George in metric units", () => {
    const res = calculateBodySurfaceArea({
      unitSystem: "metric",
      heightFeet: "5",
      heightInches: "9",
      weightLbs: "155",
      heightCm: "180",
      weightKg: "80",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // Mosteller: sqrt(180 * 80 / 3600) = sqrt(4) = 2.0000 m²
    expect(res.result.primaryMosteller.bsaM2).toBeCloseTo(2.0, 6);
    // Du Bois: 0.007184 * 80^0.425 * 180^0.725 ≈ 1.99996
    expect(res.result.formulas[1].bsaM2).toBeCloseTo(
      0.007184 * Math.pow(80, 0.425) * Math.pow(180, 0.725),
      6
    );
    expect(res.result.formulas[2].bsaM2).toBeCloseTo(
      0.024265 * Math.pow(80, 0.5378) * Math.pow(180, 0.3964),
      6
    );
    expect(res.result.formulas[3].bsaM2).toBeCloseTo(
      0.0235 * Math.pow(80, 0.51456) * Math.pow(180, 0.42246),
      6
    );
  });

  it("computes BSA in US units (5 ft 9 in, 155 lbs)", () => {
    const res = calculateBodySurfaceArea({
      unitSystem: "us",
      heightFeet: "5",
      heightInches: "9",
      weightLbs: "155",
      heightCm: "175",
      weightKg: "70",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.primaryMosteller.bsaM2).toBeGreaterThan(1.8);
    expect(res.result.primaryMosteller.bsaM2).toBeLessThan(2.0);
  });

  it("rejects out-of-range height and weight inputs", () => {
    const badHeight = calculateBodySurfaceArea({
      unitSystem: "metric",
      heightFeet: "5",
      heightInches: "9",
      weightLbs: "155",
      heightCm: "10",
      weightKg: "70",
    });
    expect(badHeight.ok).toBe(false);
    if (!badHeight.ok) expect(badHeight.field).toBe("heightCm");
  });
});
