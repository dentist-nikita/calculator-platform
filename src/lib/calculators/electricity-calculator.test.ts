import { describe, expect, it } from "vitest";
import { calculateElectricity } from "./electricity-calculator";

describe("electricity-calculator", () => {
  it("computes kWh and cost for 1000 W running 4 hours/day at $0.16/kWh", () => {
    const res = calculateElectricity({
      power: "1000",
      powerUnit: "W",
      hoursPerDay: "4",
      ratePerKwh: "0.16",
      daysPerMonth: "30",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.dailyKwh).toBeCloseTo(4, 6);
    expect(res.result.monthlyKwh).toBeCloseTo(120, 6);
    expect(res.result.annualKwh).toBeCloseTo(1460, 6);
    expect(res.result.dailyCost).toBeCloseTo(0.64, 6);
    expect(res.result.monthlyCost).toBeCloseTo(19.2, 6);
    expect(res.result.annualCost).toBeCloseTo(233.6, 6);
  });

  it("supports kW unit and 0 hours/day boundary", () => {
    const res = calculateElectricity({
      power: "1.5",
      powerUnit: "kW",
      hoursPerDay: "0",
      ratePerKwh: "0.20",
      daysPerMonth: "30",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.watts).toBe(1500);
    expect(res.result.dailyKwh).toBe(0);
    expect(res.result.monthlyCost).toBe(0);
  });

  it("rejects hours > 24 and negative rate", () => {
    const badHours = calculateElectricity({
      power: "500",
      powerUnit: "W",
      hoursPerDay: "25",
      ratePerKwh: "0.16",
      daysPerMonth: "30",
    });
    expect(badHours.ok).toBe(false);
    if (!badHours.ok) expect(badHours.field).toBe("hoursPerDay");

    const badRate = calculateElectricity({
      power: "500",
      powerUnit: "W",
      hoursPerDay: "5",
      ratePerKwh: "-0.1",
      daysPerMonth: "30",
    });
    expect(badRate.ok).toBe(false);
    if (!badRate.ok) expect(badRate.field).toBe("ratePerKwh");
  });
});
