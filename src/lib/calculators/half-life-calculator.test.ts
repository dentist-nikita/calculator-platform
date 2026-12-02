import { describe, expect, it } from "vitest";
import { calculateHalfLife } from "./half-life-calculator";

describe("half-life-calculator", () => {
  it("solves for remaining quantity N(t)", () => {
    const res = calculateHalfLife({
      solveFor: "nt",
      n0: "100",
      nt: "",
      t: "15",
      tHalf: "5",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.primaryValue).toBeCloseTo(12.5, 8);
    expect(res.result.halfLivesElapsed).toBeCloseTo(3, 8);
    expect(res.result.percentRemaining).toBeCloseTo(12.5, 8);
  });

  it("solves for initial quantity N0, time t, and half-life t1/2", () => {
    const n0Res = calculateHalfLife({ solveFor: "n0", n0: "", nt: "25", t: "10", tHalf: "5" });
    expect(n0Res.ok).toBe(true);
    if (n0Res.ok) expect(n0Res.result.primaryValue).toBeCloseTo(100, 8);

    const tRes = calculateHalfLife({ solveFor: "t", n0: "100", nt: "12.5", t: "", tHalf: "5" });
    expect(tRes.ok).toBe(true);
    if (tRes.ok) expect(tRes.result.primaryValue).toBeCloseTo(15, 8);

    const halfRes = calculateHalfLife({ solveFor: "tHalf", n0: "100", nt: "25", t: "10", tHalf: "" });
    expect(halfRes.ok).toBe(true);
    if (halfRes.ok) expect(halfRes.result.primaryValue).toBeCloseTo(5, 8);
  });

  it("handles t = 0 boundary when solving for N(t)", () => {
    const res = calculateHalfLife({ solveFor: "nt", n0: "80", nt: "", t: "0", tHalf: "10" });
    expect(res.ok).toBe(true);
    if (res.ok) expect(res.result.primaryValue).toBe(80);
  });

  it("rejects non-positive quantities, negative time, and impossible decay ratios", () => {
    const badN0 = calculateHalfLife({ solveFor: "nt", n0: "0", nt: "", t: "10", tHalf: "5" });
    expect(badN0.ok).toBe(false);
    if (!badN0.ok) expect(badN0.field).toBe("n0");

    const badNtForT = calculateHalfLife({ solveFor: "t", n0: "50", nt: "100", t: "", tHalf: "5" });
    expect(badNtForT.ok).toBe(false);
    if (!badNtForT.ok) expect(badNtForT.field).toBe("nt");

    const zeroTForHalf = calculateHalfLife({ solveFor: "tHalf", n0: "100", nt: "50", t: "0", tHalf: "" });
    expect(zeroTForHalf.ok).toBe(false);
    if (!zeroTForHalf.ok) expect(zeroTForHalf.field).toBe("t");
  });
});
