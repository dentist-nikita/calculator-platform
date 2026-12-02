import { describe, expect, it } from "vitest";
import { calculateBraSize } from "./bra-size-calculator";

describe("bra-size-calculator", () => {
  it("calculates US/UK/EU size for 30 in underbust and 36 in bust (34B)", () => {
    const res = calculateBraSize({ unit: "in", underbust: "30", bust: "36" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.usSize).toBe("34B");
    expect(res.result.ukSize).toBe("34B");
    expect(res.result.euSize).toBe("75B");
  });

  it("handles odd underbust (31 in -> 36 band) and DD/E cup mapping", () => {
    const res = calculateBraSize({ unit: "in", underbust: "31", bust: "42" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.usSize).toBe("36DDD/F");
    expect(res.result.ukSize).toBe("36E");
  });

  it("supports centimeters input", () => {
    const res = calculateBraSize({ unit: "cm", underbust: "75", bust: "90" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.euBand).toBe(75);
  });

  it("rejects bust smaller than underbust", () => {
    const res = calculateBraSize({ unit: "in", underbust: "34", bust: "32" });
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.field).toBe("bust");
  });
});
