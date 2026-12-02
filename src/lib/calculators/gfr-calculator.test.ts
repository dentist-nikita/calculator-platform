import { describe, expect, it } from "vitest";
import { calculateGfr, type GfrInput } from "./gfr-calculator";

const BASE_CR: GfrInput = {
  equationMode: "creatinine",
  creatinineUnit: "mg_dl",
  creatinine: "0.9",
  cystatinC: "0.85",
  age: "50",
  sex: "male",
};

describe("calculateGfr", () => {
  it("computes CKD-EPI 2021 race-free creatinine eGFR for male SCr = 0.9 mg/dL, age 50", () => {
    const res = calculateGfr(BASE_CR);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // 142 * 1^(-0.302) * 1^(-1.200) * 0.9938^50 * 1.0 = 142 * 0.73274... ≈ 104.05
    expect(res.result.egfr).toBeCloseTo(104.05, 1);
    expect(res.result.kdigoStage.stage).toBe("G1");
  });

  it("computes CKD-EPI 2021 creatinine eGFR for female in µmol/L", () => {
    const res = calculateGfr({
      ...BASE_CR,
      creatinineUnit: "umol_l",
      creatinine: "120",
      age: "65",
      sex: "female",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // 120 / 88.4 = 1.3575 mg/dL -> eGFR ≈ 43.33 (G3b)
    expect(res.result.creatinineMgDl).toBeCloseTo(1.3575, 3);
    expect(res.result.egfr).toBeCloseTo(43.33, 1);
    expect(res.result.kdigoStage.stage).toBe("G3b");
  });

  it("computes CKD-EPI 2021 combined creatinine + cystatin C equation", () => {
    const res = calculateGfr({
      ...BASE_CR,
      equationMode: "creatinine-cystatin",
      creatinine: "1.1",
      cystatinC: "1.2",
      age: "60",
      sex: "female",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.egfr).toBeGreaterThan(45);
    expect(res.result.egfr).toBeLessThan(65);
    expect(res.result.cystatinCMgL).toBe(1.2);
  });

  it("classifies severe kidney failure (G5) at high creatinine", () => {
    const res = calculateGfr({
      ...BASE_CR,
      creatinine: "6.5",
      age: "70",
      sex: "male",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.egfr).toBeLessThan(15);
    expect(res.result.kdigoStage.stage).toBe("G5");
  });

  it("rejects pediatric/out-of-range age and invalid creatinine or cystatin C", () => {
    const underAge = calculateGfr({ ...BASE_CR, age: "12" });
    expect(underAge.ok).toBe(false);
    if (!underAge.ok) expect(underAge.field).toBe("age");

    const badScr = calculateGfr({ ...BASE_CR, creatinine: "0" });
    expect(badScr.ok).toBe(false);
    if (!badScr.ok) expect(badScr.field).toBe("creatinine");

    const badCys = calculateGfr({
      ...BASE_CR,
      equationMode: "creatinine-cystatin",
      cystatinC: "",
    });
    expect(badCys.ok).toBe(false);
    if (!badCys.ok) expect(badCys.field).toBe("cystatinC");
  });
});
