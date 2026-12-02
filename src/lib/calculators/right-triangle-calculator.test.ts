import { describe, expect, it } from "vitest";
import { calculateRightTriangle } from "./right-triangle-calculator";

describe("calculateRightTriangle", () => {
  it("solves from two legs (3, 4)", () => {
    const res = calculateRightTriangle({
      mode: "legs",
      angleUnit: "degrees",
      a: "3",
      b: "4",
      c: "",
      alpha: "",
      beta: "",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.c).toBeCloseTo(5, 10);
    expect(res.result.area).toBeCloseTo(6, 10);
    expect(res.result.perimeter).toBeCloseTo(12, 10);
    expect(res.result.altitude).toBeCloseTo(2.4, 10);
    expect(res.result.inradius).toBeCloseTo(1, 10);
    expect(res.result.circumradius).toBeCloseTo(2.5, 10);
  });

  it("solves from hypotenuse and angle alpha (c=10, alpha=30°)", () => {
    const res = calculateRightTriangle({
      mode: "hyp-alpha",
      angleUnit: "degrees",
      a: "",
      b: "",
      c: "10",
      alpha: "30",
      beta: "",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.a).toBeCloseTo(5, 8);
    expect(res.result.b).toBeCloseTo(5 * Math.sqrt(3), 8);
    expect(res.result.betaDeg).toBeCloseTo(60, 8);
  });

  it("solves from leg a and angle beta in radians", () => {
    const res = calculateRightTriangle({
      mode: "leg-a-beta",
      angleUnit: "radians",
      a: "10",
      b: "",
      c: "",
      alpha: "",
      beta: String(Math.PI / 4),
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.b).toBeCloseTo(10, 6);
    expect(res.result.c).toBeCloseTo(10 * Math.SQRT2, 6);
  });

  it("rejects invalid hypotenuse <= leg and out-of-range angles", () => {
    expect(
      calculateRightTriangle({
        mode: "leg-a-hyp",
        angleUnit: "degrees",
        a: "6",
        b: "",
        c: "5",
        alpha: "",
        beta: "",
      }).ok,
    ).toBe(false);

    expect(
      calculateRightTriangle({
        mode: "hyp-alpha",
        angleUnit: "degrees",
        a: "",
        b: "",
        c: "10",
        alpha: "90",
        beta: "",
      }).ok,
    ).toBe(false);
  });
});
