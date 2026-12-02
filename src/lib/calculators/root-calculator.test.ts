import { describe, expect, it } from "vitest";
import { calculateRoot } from "./root-calculator";

describe("calculateRoot", () => {
  it("computes exact square roots", () => {
    const res = calculateRoot({ mode: "square", radicand: "144" });
    expect(res).toEqual({
      ok: true,
      result: {
        mode: "square",
        radicand: 144,
        index: 2,
        root: 12,
        isExact: true,
        reciprocalExponent: 0.5,
      },
    });
  });

  it("computes irrational square roots", () => {
    const res = calculateRoot({ mode: "square", radicand: "2" });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.root).toBeCloseTo(Math.SQRT2, 12);
      expect(res.result.isExact).toBe(false);
    }
  });

  it("computes negative cube roots", () => {
    const res = calculateRoot({ mode: "cube", radicand: "-27" });
    expect(res).toEqual({
      ok: true,
      result: {
        mode: "cube",
        radicand: -27,
        index: 3,
        root: -3,
        isExact: true,
        reciprocalExponent: 1 / 3,
      },
    });
  });

  it("computes general nth roots including odd negative and zero boundary", () => {
    const fourth = calculateRoot({ mode: "nth", index: "4", radicand: "81" });
    expect(fourth.ok).toBe(true);
    if (fourth.ok) {
      expect(fourth.result.root).toBe(3);
      expect(fourth.result.isExact).toBe(true);
    }

    const fifthNeg = calculateRoot({ mode: "nth", index: "5", radicand: "-32" });
    expect(fifthNeg.ok).toBe(true);
    if (fifthNeg.ok) {
      expect(fifthNeg.result.root).toBe(-2);
      expect(fifthNeg.result.isExact).toBe(true);
    }

    const zero = calculateRoot({ mode: "nth", index: "4", radicand: "0" });
    expect(zero.ok).toBe(true);
    if (zero.ok) {
      expect(zero.result.root).toBe(0);
      expect(zero.result.isExact).toBe(true);
    }
  });

  it("rejects even roots of negative numbers", () => {
    const sq = calculateRoot({ mode: "square", radicand: "-16" });
    expect(sq.ok).toBe(false);
    if (!sq.ok) {
      expect(sq.field).toBe("radicand");
    }

    const fourth = calculateRoot({ mode: "nth", index: "4", radicand: "-16" });
    expect(fourth.ok).toBe(false);
    if (!fourth.ok) {
      expect(fourth.field).toBe("radicand");
    }
  });

  it("rejects invalid index or out-of-range inputs", () => {
    expect(calculateRoot({ mode: "nth", index: "0", radicand: "16" })).toMatchObject({
      ok: false,
      field: "index",
    });
    expect(calculateRoot({ mode: "nth", index: "2.5", radicand: "16" })).toMatchObject({
      ok: false,
      field: "index",
    });
    expect(calculateRoot({ mode: "nth", index: "1001", radicand: "16" })).toMatchObject({
      ok: false,
      field: "index",
    });
    expect(calculateRoot({ mode: "square", radicand: "" })).toMatchObject({
      ok: false,
      field: "radicand",
    });
    expect(calculateRoot({ mode: "square", radicand: "1e16" })).toMatchObject({
      ok: false,
      field: "radicand",
    });
  });
});
