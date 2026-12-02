import { describe, expect, it } from "vitest";
import { calculatePythagorean } from "./pythagorean-theorem-calculator";

describe("calculatePythagorean", () => {
  it("solves hypotenuse c for 3-4-5 triangle", () => {
    const res = calculatePythagorean({ solveFor: "c", a: "3", b: "4", c: "" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.c).toBeCloseTo(5, 10);
    expect(res.result.area).toBeCloseTo(6, 10);
    expect(res.result.perimeter).toBeCloseTo(12, 10);
    expect(res.result.altitude).toBeCloseTo(2.4, 10);
    expect(res.result.angleAlphaDeg).toBeCloseTo(36.8698976, 5);
    expect(res.result.angleBetaDeg).toBeCloseTo(53.1301024, 5);
  });

  it("solves leg a for 5-12-13 triangle", () => {
    const res = calculatePythagorean({ solveFor: "a", a: "", b: "12", c: "13" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.a).toBeCloseTo(5, 10);
    expect(res.result.area).toBeCloseTo(30, 10);
    expect(res.result.perimeter).toBeCloseTo(30, 10);
  });

  it("solves leg b when a and c are given", () => {
    const res = calculatePythagorean({ solveFor: "b", a: "8", b: "", c: "17" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.b).toBeCloseTo(15, 10);
  });

  it("rejects hypotenuse <= leg when solving for a or b", () => {
    const res1 = calculatePythagorean({ solveFor: "a", a: "", b: "5", c: "5" });
    expect(res1.ok).toBe(false);
    const res2 = calculatePythagorean({ solveFor: "b", a: "6", b: "", c: "4" });
    expect(res2.ok).toBe(false);
  });

  it("rejects zero, negative, and non-numeric inputs", () => {
    expect(calculatePythagorean({ solveFor: "c", a: "0", b: "4", c: "" }).ok).toBe(false);
    expect(calculatePythagorean({ solveFor: "c", a: "-3", b: "4", c: "" }).ok).toBe(false);
    expect(calculatePythagorean({ solveFor: "c", a: "abc", b: "4", c: "" }).ok).toBe(false);
  });
});
