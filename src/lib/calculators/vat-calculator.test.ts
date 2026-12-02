import { describe, expect, it } from "vitest";
import { calculateVat } from "./vat-calculator";

describe("calculateVat", () => {
  it("adds 12.5% VAT to $1,200 net price", () => {
    const out = calculateVat({ mode: "add", vatRate: "12.5", amount: "1200" });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.netPrice).toBeCloseTo(1200, 2);
    expect(out.result.vatAmount).toBeCloseTo(150, 2);
    expect(out.result.grossPrice).toBeCloseTo(1350, 2);
  });

  it("removes 20% VAT from $1,200 gross price", () => {
    const out = calculateVat({ mode: "remove", vatRate: "20", amount: "1200" });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.netPrice).toBeCloseTo(1000, 2);
    expect(out.result.vatAmount).toBeCloseTo(200, 2);
    expect(out.result.grossPrice).toBeCloseTo(1200, 2);
  });

  it("handles 0% VAT rate and $0 amount", () => {
    const zeroRate = calculateVat({ mode: "remove", vatRate: "0", amount: "500" });
    expect(zeroRate.ok).toBe(true);
    if (zeroRate.ok) {
      expect(zeroRate.result.netPrice).toBe(500);
      expect(zeroRate.result.vatAmount).toBe(0);
    }
    const zeroAmt = calculateVat({ mode: "add", vatRate: "15", amount: "0" });
    expect(zeroAmt.ok).toBe(true);
  });

  it("rejects invalid VAT rate or negative amount", () => {
    expect(calculateVat({ mode: "add", vatRate: "120", amount: "100" }).ok).toBe(false);
    expect(calculateVat({ mode: "add", vatRate: "10", amount: "-50" }).ok).toBe(false);
    expect(calculateVat({ mode: "add", vatRate: "", amount: "100" }).ok).toBe(false);
  });
});
