import { describe, expect, it } from "vitest";
import { calculateHorsepower } from "./horsepower-calculator";

describe("calculateHorsepower", () => {
  it("computes mechanical HP from torque (lb-ft) and RPM (crossing at 5252 RPM)", () => {
    const res = calculateHorsepower({
      mode: "torque-rpm",
      torque: "350",
      torqueUnit: "lb-ft",
      rpm: "5252.1131",
      force: "550",
      forceUnit: "lbf",
      distance: "1",
      distanceUnit: "ft",
      time: "1",
      timeUnit: "s",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.mechanicalHp).toBeCloseTo(350, 1);
      expect(res.result.kilowatts).toBeCloseTo(260.995, 2);
    }
  });

  it("computes exactly 1 mechanical HP from 550 lbf over 1 ft in 1 s", () => {
    const res = calculateHorsepower({
      mode: "force-distance-time",
      torque: "350",
      torqueUnit: "lb-ft",
      rpm: "5252",
      force: "550",
      forceUnit: "lbf",
      distance: "1",
      distanceUnit: "ft",
      time: "1",
      timeUnit: "s",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.mechanicalHp).toBeCloseTo(1.0, 5);
      expect(res.result.watts).toBeCloseTo(745.7, 1);
    }
  });

  it("returns 0 HP when RPM is 0", () => {
    const res = calculateHorsepower({
      mode: "torque-rpm",
      torque: "350",
      torqueUnit: "lb-ft",
      rpm: "0",
      force: "100",
      forceUnit: "N",
      distance: "10",
      distanceUnit: "m",
      time: "2",
      timeUnit: "s",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.mechanicalHp).toBe(0);
    }
  });

  it("rejects zero time in force-distance-time mode", () => {
    const res = calculateHorsepower({
      mode: "force-distance-time",
      torque: "350",
      torqueUnit: "lb-ft",
      rpm: "5252",
      force: "100",
      forceUnit: "N",
      distance: "10",
      distanceUnit: "m",
      time: "0",
      timeUnit: "s",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("time");
    }
  });
});
