import { describe, expect, it } from "vitest";
import { calculateHealthyWeight } from "./healthy-weight-calculator";

describe("calculateHealthyWeight", () => {
  it("computes CDC healthy weight range for 5 ft 10 in", () => {
    const res = calculateHealthyWeight({
      unitSystem: "us",
      heightFeet: "5",
      heightInches: "10",
      heightCm: "178",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // 70 in = 1.778 m, h^2 = 3.161284
    expect(res.result.healthyMinKg).toBeCloseTo(58.4838, 2);
    expect(res.result.healthyMaxKg).toBeCloseTo(78.716, 2);
    expect(res.result.healthyMinLbs).toBeCloseTo(128.93, 1);
    expect(res.result.healthyMaxLbs).toBeCloseTo(173.54, 1);
    expect(res.result.bands).toHaveLength(5);
  });

  it("computes metric healthy weight range for 180 cm", () => {
    const res = calculateHealthyWeight({
      unitSystem: "metric",
      heightFeet: "5",
      heightInches: "11",
      heightCm: "180",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // 1.8^2 = 3.24
    expect(res.result.healthyMinKg).toBeCloseTo(18.5 * 3.24, 4);
    expect(res.result.healthyMaxKg).toBeCloseTo(24.9 * 3.24, 4);
  });

  it("rejects out-of-range and invalid height inputs", () => {
    const low = calculateHealthyWeight({
      unitSystem: "metric",
      heightFeet: "5",
      heightInches: "0",
      heightCm: "50",
    });
    expect(low.ok).toBe(false);
    if (!low.ok) expect(low.field).toBe("heightCm");

    const badInches = calculateHealthyWeight({
      unitSystem: "us",
      heightFeet: "5",
      heightInches: "12",
      heightCm: "180",
    });
    expect(badInches.ok).toBe(false);
    if (!badInches.ok) expect(badInches.field).toBe("heightInches");
  });
});
