import { describe, expect, it } from "vitest";
import { calculateSalary, type SalaryInput } from "./salary-calculator";

const DEFAULT_INPUT: SalaryInput = {
  amount: "50",
  period: "hour",
  hoursPerWeek: "40",
  daysPerWeek: "5",
  holidaysPerYear: "10",
  vacationDaysPerYear: "15",
};

describe("calculateSalary", () => {
  it("converts default $50/hr across all 8 periods (unadjusted and adjusted)", () => {
    const res = calculateSalary(DEFAULT_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.totalWorkDaysPerYear).toBe(260);
    expect(res.result.adjustedWorkDaysPerYear).toBe(235);
    expect(res.result.unadjustedAnnual).toBeCloseTo(104000, 2);
    expect(res.result.adjustedAnnual).toBeCloseTo(94000, 2);

    const byPeriod = Object.fromEntries(res.result.rows.map((r) => [r.period, r]));
    expect(byPeriod.hour.unadjusted).toBeCloseTo(50, 2);
    expect(byPeriod.day.unadjusted).toBeCloseTo(400, 2);
    expect(byPeriod.week.unadjusted).toBeCloseTo(2000, 2);
    expect(byPeriod.biweek.unadjusted).toBeCloseTo(4000, 2);
    expect(byPeriod.semimonth.unadjusted).toBeCloseTo(4333.33, 2);
    expect(byPeriod.month.unadjusted).toBeCloseTo(8666.67, 2);
    expect(byPeriod.quarter.unadjusted).toBeCloseTo(26000, 2);
    expect(byPeriod.year.unadjusted).toBeCloseTo(104000, 2);

    expect(byPeriod.month.adjusted).toBeCloseTo(7833.33, 2);
    expect(byPeriod.hour.adjusted).toBeCloseTo(45.19, 2);
  });

  it("matches unadjusted and adjusted when holidays and vacation are 0", () => {
    const res = calculateSalary({
      amount: "120000",
      period: "year",
      hoursPerWeek: "40",
      daysPerWeek: "5",
      holidaysPerYear: "0",
      vacationDaysPerYear: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.adjustmentRatio).toBe(1);
    expect(res.result.unadjustedAnnual).toBe(120000);
    expect(res.result.adjustedAnnual).toBe(120000);
    for (const row of res.result.rows) {
      expect(row.unadjusted).toBeCloseTo(row.adjusted, 6);
    }
  });

  it("handles part-time schedule and semi-monthly input period", () => {
    const res = calculateSalary({
      amount: "2000",
      period: "semimonth",
      hoursPerWeek: "20",
      daysPerWeek: "4",
      holidaysPerYear: "4",
      vacationDaysPerYear: "4",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.unadjustedAnnual).toBeCloseTo(48000, 2);
    expect(res.result.totalWorkDaysPerYear).toBe(208);
    expect(res.result.adjustedWorkDaysPerYear).toBe(200);
    expect(res.result.adjustedAnnual).toBeCloseTo(48000 * (200 / 208), 2);
  });

  it("rejects zero or negative amount, invalid hours/days, and excessive time off", () => {
    const zeroAmount = calculateSalary({ ...DEFAULT_INPUT, amount: "0" });
    expect(zeroAmount.ok).toBe(false);
    if (!zeroAmount.ok) expect(zeroAmount.field).toBe("amount");

    const badHours = calculateSalary({ ...DEFAULT_INPUT, hoursPerWeek: "200" });
    expect(badHours.ok).toBe(false);
    if (!badHours.ok) expect(badHours.field).toBe("hoursPerWeek");

    const badDays = calculateSalary({ ...DEFAULT_INPUT, daysPerWeek: "8" });
    expect(badDays.ok).toBe(false);
    if (!badDays.ok) expect(badDays.field).toBe("daysPerWeek");

    const tooMuchTimeOff = calculateSalary({
      ...DEFAULT_INPUT,
      holidaysPerYear: "100",
      vacationDaysPerYear: "160",
    });
    expect(tooMuchTimeOff.ok).toBe(false);
    if (!tooMuchTimeOff.ok) {
      expect(tooMuchTimeOff.field).toBe("vacationDaysPerYear");
      expect(tooMuchTimeOff.error).toContain("total workdays per year");
    }
  });
});
