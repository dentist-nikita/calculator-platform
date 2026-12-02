import { describe, expect, it } from "vitest";
import { calculateStairs, formatInchesToSixteenth } from "./stair-calculator";

describe("calculateStairs", () => {
  it("calculates standard 9 ft (108 in) staircase in auto mode", () => {
    const res = calculateStairs({
      stepMode: "auto",
      totalRise: "108",
      totalRiseUnit: "inches",
      treadDepth: "10.5",
      treadDepthUnit: "inches",
      targetRiser: "7.25",
      targetRiserUnit: "inches",
      numberOfSteps: "15",
      includeTopTread: false,
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.numberOfRisers).toBe(15);
    expect(res.result.numberOfTreads).toBe(14);
    expect(res.result.riserHeightIn).toBeCloseTo(7.2, 4);
    expect(res.result.totalRunIn).toBeCloseTo(147, 4);
    expect(res.result.stringerLengthIn).toBeCloseTo(Math.hypot(108, 147), 4);
    expect(res.result.stairAngleDeg).toBeCloseTo(34.439, 2);
    expect(res.result.ircCompliant).toBe(true);
    expect(res.result.steps).toHaveLength(15);
  });

  it("supports metric and mixed units (feet + centimeters)", () => {
    const res = calculateStairs({
      stepMode: "manual",
      totalRise: "9",
      totalRiseUnit: "feet",
      treadDepth: "26.67",
      treadDepthUnit: "centimeters",
      targetRiser: "7.25",
      targetRiserUnit: "inches",
      numberOfSteps: "15",
      includeTopTread: true,
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.totalRiseIn).toBeCloseTo(108, 4);
    expect(res.result.treadDepthIn).toBeCloseTo(10.5, 2);
    expect(res.result.numberOfTreads).toBe(15);
    expect(res.result.totalRunIn).toBeCloseTo(157.5, 1);
  });

  it("flags IRC non-compliance when riser > 7.75 in or tread < 10 in", () => {
    const res = calculateStairs({
      stepMode: "manual",
      totalRise: "16",
      totalRiseUnit: "inches",
      treadDepth: "9.5",
      treadDepthUnit: "inches",
      targetRiser: "7",
      targetRiserUnit: "inches",
      numberOfSteps: "2",
      includeTopTread: false,
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.riserHeightIn).toBe(8);
    expect(res.result.ircRiserOk).toBe(false);
    expect(res.result.ircTreadOk).toBe(false);
    expect(res.result.ircCompliant).toBe(false);
  });

  it("handles 1-step boundary without top tread (totalRun = 0)", () => {
    const res = calculateStairs({
      stepMode: "manual",
      totalRise: "7",
      totalRiseUnit: "inches",
      treadDepth: "11",
      treadDepthUnit: "inches",
      targetRiser: "7",
      targetRiserUnit: "inches",
      numberOfSteps: "1",
      includeTopTread: false,
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.numberOfTreads).toBe(0);
    expect(res.result.totalRunIn).toBe(0);
    expect(res.result.stringerLengthIn).toBe(7);
  });

  it("rejects zero, negative, non-numeric, and out-of-range inputs", () => {
    const zeroRise = calculateStairs({
      stepMode: "auto",
      totalRise: "0",
      totalRiseUnit: "inches",
      treadDepth: "10.5",
      treadDepthUnit: "inches",
      targetRiser: "7.25",
      targetRiserUnit: "inches",
      numberOfSteps: "15",
      includeTopTread: false,
    });
    expect(zeroRise.ok).toBe(false);
    if (!zeroRise.ok) expect(zeroRise.field).toBe("totalRise");

    const badTread = calculateStairs({
      stepMode: "auto",
      totalRise: "108",
      totalRiseUnit: "inches",
      treadDepth: "abc",
      treadDepthUnit: "inches",
      targetRiser: "7.25",
      targetRiserUnit: "inches",
      numberOfSteps: "15",
      includeTopTread: false,
    });
    expect(badTread.ok).toBe(false);
    if (!badTread.ok) expect(badTread.field).toBe("treadDepth");

    const badSteps = calculateStairs({
      stepMode: "manual",
      totalRise: "108",
      totalRiseUnit: "inches",
      treadDepth: "10.5",
      treadDepthUnit: "inches",
      targetRiser: "7.25",
      targetRiserUnit: "inches",
      numberOfSteps: "15.5",
      includeTopTread: false,
    });
    expect(badSteps.ok).toBe(false);
    if (!badSteps.ok) expect(badSteps.field).toBe("numberOfSteps");
  });

  it("formats architectural 1/16 inch fractions cleanly", () => {
    expect(formatInchesToSixteenth(7.25)).toBe('7 1/4"');
    expect(formatInchesToSixteenth(7)).toBe('7"');
    expect(formatInchesToSixteenth(10.5)).toBe('10 1/2"');
  });
});
