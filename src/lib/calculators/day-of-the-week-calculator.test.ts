import { describe, expect, it } from "vitest";
import { calculateDayOfWeek } from "./day-of-the-week-calculator";

describe("calculateDayOfWeek", () => {
  it("identifies historic Gregorian dates accurately (July 4, 1776 was Thursday)", () => {
    const res = calculateDayOfWeek({ date: "1776-07-04" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.dayOfWeek).toBe("Thursday");
    expect(res.result.isWeekend).toBe(false);
    expect(res.result.isLeapYear).toBe(true);
    expect(res.result.dayOfYear).toBe(186);
    expect(res.result.quarter).toBe(3);
    expect(res.result.occurrenceInMonth).toBe("1st Thursday of July");
  });

  it("computes ISO 8601 week-year boundaries correctly", () => {
    const res = calculateDayOfWeek({ date: "2021-01-01" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.dayOfWeek).toBe("Friday");
    expect(res.result.isoWeek).toBe(53);
    expect(res.result.isoWeekYear).toBe(2020);
  });

  it("handles leap day Feb 29, 2024", () => {
    const res = calculateDayOfWeek({ date: "2024-02-29" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.dayOfWeek).toBe("Thursday");
    expect(res.result.isLeapYear).toBe(true);
    expect(res.result.dayOfYear).toBe(60);
    expect(res.result.daysRemainingInYear).toBe(306);
  });

  it("rejects invalid dates and pre-1583 dates", () => {
    const badLeap = calculateDayOfWeek({ date: "2025-02-29" });
    expect(badLeap.ok).toBe(false);

    const badYear = calculateDayOfWeek({ date: "1500-01-01" });
    expect(badYear.ok).toBe(false);
  });
});
