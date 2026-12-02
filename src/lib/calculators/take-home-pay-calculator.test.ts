import { describe, expect, it } from "vitest";
import {
  calculateTakeHomePay,
  type TakeHomePayInput,
} from "./take-home-pay-calculator";

const BASE: TakeHomePayInput = {
  taxYear: "2026",
  filingStatus: "single",
  annualGross: "80000",
  payFrequency: "biweekly",
  preTax401kPercent: "5",
  preTaxHsaHealth: "1200",
  stateTaxRate: "4.5",
  localTaxRate: "0",
};

describe("calculateTakeHomePay", () => {
  it("computes 2026 bi-weekly paycheck with 401(k), HSA, FICA, and state tax", () => {
    const res = calculateTakeHomePay(BASE);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // 401k = 4,000; HSA = 1,200; Federal AGI = 74,800
    // Std Ded (2026 Single) = 16,100 -> Federal taxable = 58,700
    // Federal tax = 1,240 + 4,560 + (58,700 - 50,400)*0.22 = 5,800 + 1,826 = 7,626
    // FICA wages = 80,000 - 1,200 = 78,800
    // SS = 78,800 * 0.062 = 4,885.60; Medicare = 78,800 * 0.0145 = 1,142.60
    // State = 74,800 * 0.045 = 3,366
    expect(res.result.preTax401kAnnual).toBeCloseTo(4000, 2);
    expect(res.result.federalIncomeTax).toBeCloseTo(7626, 2);
    expect(res.result.socialSecurityTax).toBeCloseTo(4885.6, 2);
    expect(res.result.medicareTax).toBeCloseTo(1142.6, 2);
    expect(res.result.additionalMedicareTax).toBe(0);
    expect(res.result.stateIncomeTax).toBeCloseTo(3366, 2);
    expect(res.result.perPaycheckNet).toBeCloseTo(res.result.annualNet / 26, 4);
  });

  it("caps Social Security at 2026 wage base and applies 0.9% Additional Medicare", () => {
    const res = calculateTakeHomePay({
      ...BASE,
      annualGross: "250000",
      preTax401kPercent: "0",
      preTaxHsaHealth: "0",
      stateTaxRate: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // 2026 SS wage base = 184,500 -> max SS = 11,439.00
    // Medicare = 250,000 * 0.0145 = 3,625.00
    // Additional Medicare (Single > 200,000) = 50,000 * 0.009 = 450.00
    expect(res.result.socialSecurityTax).toBeCloseTo(11439, 2);
    expect(res.result.medicareTax).toBeCloseTo(3625, 2);
    expect(res.result.additionalMedicareTax).toBeCloseTo(450, 2);
  });

  it("handles 0 gross salary boundary", () => {
    const res = calculateTakeHomePay({
      ...BASE,
      annualGross: "0",
      preTaxHsaHealth: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.annualNet).toBe(0);
    expect(res.result.effectiveTotalTaxRate).toBe(0);
  });

  it("rejects pre-tax deductions exceeding gross salary and invalid percentages", () => {
    const exceed = calculateTakeHomePay({
      ...BASE,
      annualGross: "5000",
      preTax401kPercent: "50",
      preTaxHsaHealth: "3000",
    });
    expect(exceed.ok).toBe(false);
    if (!exceed.ok) expect(exceed.field).toBe("preTaxHsaHealth");

    const badState = calculateTakeHomePay({ ...BASE, stateTaxRate: "30" });
    expect(badState.ok).toBe(false);
    if (!badState.ok) expect(badState.field).toBe("stateTaxRate");
  });
});
