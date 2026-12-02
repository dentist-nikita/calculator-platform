import { describe, expect, it } from "vitest";
import { calculateIra, type IraInput } from "./ira-calculator";

const BASE_INPUT: IraInput = {
  currentBalance: "30000",
  annualContribution: "7500",
  expectedReturn: "6.5",
  currentAge: "30",
  retirementAge: "65",
  currentTaxRate: "22",
  retirementTaxRate: "15",
};

describe("IRA Calculator (Traditional vs. Roth)", () => {
  it("favors Traditional IRA when retirement tax rate is lower than current tax rate", () => {
    const res = calculateIra(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.winner).toBe("traditional");
    expect(res.result.traditionalAfterTaxBalance).toBeGreaterThan(res.result.rothBalance);
    expect(res.result.annualSchedule).toHaveLength(35);
  });

  it("favors Roth IRA when retirement tax rate is higher than current tax rate", () => {
    const res = calculateIra({
      ...BASE_INPUT,
      currentTaxRate: "15",
      retirementTaxRate: "25",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.winner).toBe("roth");
    expect(res.result.rothBalance).toBeGreaterThan(res.result.traditionalAfterTaxBalance);
  });

  it("produces an exact tie when current and retirement tax rates are equal", () => {
    const res = calculateIra({
      ...BASE_INPUT,
      currentTaxRate: "22",
      retirementTaxRate: "22",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.winner).toBe("tie");
    expect(res.result.rothAdvantage).toBeCloseTo(0, 6);
  });

  it("rejects invalid age and tax rate bounds", () => {
    const badAge = calculateIra({ ...BASE_INPUT, retirementAge: "30" });
    expect(badAge.ok).toBe(false);
    if (!badAge.ok) expect(badAge.field).toBe("retirementAge");

    const badTax = calculateIra({ ...BASE_INPUT, currentTaxRate: "70" });
    expect(badTax.ok).toBe(false);
    if (!badTax.ok) expect(badTax.field).toBe("currentTaxRate");
  });
});
