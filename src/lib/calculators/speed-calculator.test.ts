import { describe, expect, it } from "vitest";
import { calculateSpeed, type SpeedInput } from "./speed-calculator";

const BASE_INPUT: SpeedInput = {
  solveFor: "speed",
  speed: "60",
  speedUnit: "mph",
  distance: "120",
  distanceUnit: "mi",
  hours: "2",
  minutes: "0",
  seconds: "0",
};

describe("calculateSpeed", () => {
  it("solves speed = distance / time (120 mi in 2 hr = 60 mph)", () => {
    const res = calculateSpeed(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.speedMph).toBeCloseTo(60, 6);
    expect(res.result.speedKmh).toBeCloseTo(96.56064, 5);
    expect(res.result.speedMps).toBeCloseTo(26.8224, 4);
  });

  it("solves distance = speed * time", () => {
    const res = calculateSpeed({
      ...BASE_INPUT,
      solveFor: "distance",
      speed: "100",
      speedUnit: "km/h",
      distanceUnit: "km",
      hours: "1",
      minutes: "30",
      seconds: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.distanceKm).toBeCloseTo(150, 6);
  });

  it("solves time = distance / speed", () => {
    const res = calculateSpeed({
      ...BASE_INPUT,
      solveFor: "time",
      speed: "50",
      speedUnit: "knots",
      distance: "100",
      distanceUnit: "nmi",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.totalSeconds).toBeCloseTo(7200, 6);
    expect(res.result.hoursPart).toBe(2);
    expect(res.result.minutesPart).toBe(0);
  });

  it("rejects zero time or zero speed", () => {
    expect(
      calculateSpeed({ ...BASE_INPUT, hours: "0", minutes: "0", seconds: "0" }).ok,
    ).toBe(false);
    expect(calculateSpeed({ ...BASE_INPUT, solveFor: "time", speed: "0" }).ok).toBe(false);
  });
});
