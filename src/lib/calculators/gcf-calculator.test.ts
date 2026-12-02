import { describe, expect, it } from "vitest";
import { calculateGcf } from "./gcf-calculator";

describe("calculateGcf", () => {
  it("computes GCF and companion LCM of multiple integers", () => {
    const res = calculateGcf({ numbers: "24, 36, 60" });
    expect(res).toEqual({
      ok: true,
      result: {
        values: [BigInt(24), BigInt(36), BigInt(60)],
        gcf: BigInt(12),
        lcm: BigInt(360),
        count: 3,
      },
    });
  });

  it("handles large pairs and coprime numbers", () => {
    const large = calculateGcf({ numbers: "268442, 178296" });
    expect(large.ok).toBe(true);
    if (large.ok) {
      expect(large.result.gcf).toBe(BigInt(2));
    }

    const coprime = calculateGcf({ numbers: "17, 29" });
    expect(coprime.ok).toBe(true);
    if (coprime.ok) {
      expect(coprime.result.gcf).toBe(BigInt(1));
    }
  });

  it("handles single zero boundary cleanly", () => {
    const res = calculateGcf({ numbers: "0, 48" });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.gcf).toBe(BigInt(48));
      expect(res.result.lcm).toBe(BigInt(0));
    }
  });

  it("rejects all zeros, fewer than 2 numbers, decimals, and out-of-range inputs", () => {
    expect(calculateGcf({ numbers: "0, 0" })).toMatchObject({ ok: false, field: "numbers" });
    expect(calculateGcf({ numbers: "" })).toMatchObject({ ok: false, field: "numbers" });
    expect(calculateGcf({ numbers: "48" })).toMatchObject({ ok: false, field: "numbers" });
    expect(calculateGcf({ numbers: "24, 3.5" })).toMatchObject({ ok: false, field: "numbers" });
    expect(calculateGcf({ numbers: "1000000000001, 2" })).toMatchObject({
      ok: false,
      field: "numbers",
    });
  });
});
