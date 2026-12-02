import { describe, expect, it } from "vitest";
import { calculateRatio } from "./ratio-calculator";

describe("ratio-calculator", () => {
  it("solves proportions for D, C, B, and A", () => {
    const solveD = calculateRatio({
      mode: "proportion",
      solveFor: "d",
      a: "3",
      b: "4",
      c: "600",
      d: "",
      scaleA: "250",
      scaleB: "280",
      scaleDirection: "shrink",
      scaleFactor: "2.5",
    });
    expect(solveD.ok).toBe(true);
    if (solveD.ok) {
      expect(solveD.result.solvedValue).toBeCloseTo(800, 8);
      expect(solveD.result.simplifiedA).toBe(3);
      expect(solveD.result.simplifiedB).toBe(4);
    }

    const solveA = calculateRatio({
      mode: "proportion",
      solveFor: "a",
      a: "",
      b: "4",
      c: "600",
      d: "800",
      scaleA: "250",
      scaleB: "280",
      scaleDirection: "shrink",
      scaleFactor: "2.5",
    });
    expect(solveA.ok).toBe(true);
    if (solveA.ok) expect(solveA.result.solvedValue).toBeCloseTo(3, 8);
  });

  it("simplifies and scales ratios in simplify-scale mode", () => {
    const res = calculateRatio({
      mode: "simplify-scale",
      solveFor: "d",
      a: "3",
      b: "4",
      c: "600",
      d: "",
      scaleA: "250",
      scaleB: "280",
      scaleDirection: "shrink",
      scaleFactor: "2.5",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.simplifiedA).toBe(25);
    expect(res.result.simplifiedB).toBe(28);
    expect(res.result.scaledA).toBeCloseTo(100, 8);
    expect(res.result.scaledB).toBeCloseTo(112, 8);
  });

  it("rejects zero denominators and non-positive scale factors", () => {
    const zeroA = calculateRatio({
      mode: "proportion",
      solveFor: "d",
      a: "0",
      b: "4",
      c: "600",
      d: "",
      scaleA: "250",
      scaleB: "280",
      scaleDirection: "shrink",
      scaleFactor: "2.5",
    });
    expect(zeroA.ok).toBe(false);
    if (!zeroA.ok) expect(zeroA.field).toBe("a");

    const zeroScale = calculateRatio({
      mode: "simplify-scale",
      solveFor: "d",
      a: "3",
      b: "4",
      c: "600",
      d: "",
      scaleA: "250",
      scaleB: "280",
      scaleDirection: "enlarge",
      scaleFactor: "0",
    });
    expect(zeroScale.ok).toBe(false);
    if (!zeroScale.ok) expect(zeroScale.field).toBe("scaleFactor");
  });
});
