import { describe, expect, it } from "vitest";
import { calculateLcm } from "./lcm-calculator";

describe("calculateLcm", () => {
  it("computes LCM and companion GCF of multiple integers", () => {
    const res = calculateLcm({ numbers: "12, 18, 24" });
    expect(res).toEqual({
      ok: true,
      result: {
        values: [BigInt(12), BigInt(18), BigInt(24)],
        lcm: BigInt(72),
        gcf: BigInt(6),
        count: 3,
      },
    });
  });

  it("handles coprime numbers and negative integers", () => {
    const coprime = calculateLcm({ numbers: "7, 13" });
    expect(coprime.ok).toBe(true);
    if (coprime.ok) {
      expect(coprime.result.lcm).toBe(BigInt(91));
      expect(coprime.result.gcf).toBe(BigInt(1));
    }

    const neg = calculateLcm({ numbers: "-12, 15" });
    expect(neg.ok).toBe(true);
    if (neg.ok) {
      expect(neg.result.lcm).toBe(BigInt(60));
      expect(neg.result.gcf).toBe(BigInt(3));
    }
  });

  it("handles zero boundary cleanly", () => {
    const res = calculateLcm({ numbers: "12, 0" });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.lcm).toBe(BigInt(0));
      expect(res.result.gcf).toBe(BigInt(12));
    }
  });

  it("rejects fewer than 2 numbers, empty items, decimals, and out-of-range inputs", () => {
    expect(calculateLcm({ numbers: "" })).toMatchObject({ ok: false, field: "numbers" });
    expect(calculateLcm({ numbers: "12" })).toMatchObject({ ok: false, field: "numbers" });
    expect(calculateLcm({ numbers: "12, " })).toMatchObject({ ok: false, field: "numbers" });
    expect(calculateLcm({ numbers: "12, 3.5" })).toMatchObject({ ok: false, field: "numbers" });
    expect(calculateLcm({ numbers: "1000000000001, 2" })).toMatchObject({
      ok: false,
      field: "numbers",
    });
  });
});
