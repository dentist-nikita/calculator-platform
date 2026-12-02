import { describe, expect, it } from "vitest";
import { calculateCommission, type CommissionInput } from "./commission-calculator";

const BASE: CommissionInput = {
  mode: "simple",
  salesPrice: "200000",
  simpleRate: "3",
  hasBaseCommission: true,
  baseCommission: "1000",
  baseUnit: "$",
  isTiered: true,
  flatVariable: "3",
  flatVariableUnit: "%",
  tiers: [
    { upTo: "20000", rate: "3", unit: "%" },
    { upTo: "", rate: "5", unit: "%" },
    { upTo: "", rate: "", unit: "%" },
    { upTo: "", rate: "", unit: "%" },
  ],
};

describe("calculateCommission", () => {
  it("computes simple commission (3% of $200,000 = $6,000)", () => {
    const out = calculateCommission(BASE);
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.totalCommission).toBeCloseTo(6000, 2);
    expect(out.result.netProceedsAfterCommission).toBeCloseTo(194000, 2);
  });

  it("computes base + progressive tiered commission ($1,000 + 3% on $20k + 5% on $180k = $10,600)", () => {
    const out = calculateCommission({ ...BASE, mode: "tiered" });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.baseCommissionAmount).toBe(1000);
    expect(out.result.variableCommissionAmount).toBe(9600);
    expect(out.result.totalCommission).toBe(10600);
    expect(out.result.tierBreakdowns).toHaveLength(2);
  });

  it("handles $0 sales price and non-decreasing tier validation", () => {
    const zero = calculateCommission({ ...BASE, salesPrice: "0" });
    expect(zero.ok).toBe(true);
    if (zero.ok) expect(zero.result.totalCommission).toBe(0);

    const badTier = calculateCommission({
      ...BASE,
      mode: "tiered",
      tiers: [
        { upTo: "50000", rate: "3", unit: "%" },
        { upTo: "40000", rate: "5", unit: "%" },
      ],
    });
    expect(badTier.ok).toBe(false);
  });
});
