import { describe, expect, it } from "vitest";
import { calculateDayCount, type DayCounterInput } from "./day-counter";

const BASE_INPUT: DayCounterInput = {
  startDate: "2026-01-01",
  endDate: "2026-01-31",
  includeEndDay: false,
  excludeHolidays: false,
  selectedHolidays: ["newYears", "mlk"],
};

describe("calculateDayCount", () => {
  it("counts exclusive calendar days, weeks, weekdays, and weekend days", () => {
    const res = calculateDayCount(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.totalDays).toBe(30);
    expect(res.result.weeks).toBe(4);
    expect(res.result.remainingDays).toBe(2);
    expect(res.result.weekdays).toBe(22);
    expect(res.result.weekendDays).toBe(8);
    expect(res.result.businessDays).toBe(22);
  });

  it("includes end day and excludes US federal holidays when enabled", () => {
    const res = calculateDayCount({
      ...BASE_INPUT,
      includeEndDay: true,
      excludeHolidays: true,
      selectedHolidays: ["newYears", "mlk"],
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.totalDays).toBe(31);
    expect(res.result.holidaysMatched).toBe(2); // Jan 1 (Thu) + Jan 19 (Mon)
    expect(res.result.businessDays).toBe(20);
  });

  it("handles same-day boundary cleanly", () => {
    const excl = calculateDayCount({ ...BASE_INPUT, endDate: "2026-01-01", includeEndDay: false });
    expect(excl.ok).toBe(true);
    if (excl.ok) expect(excl.result.totalDays).toBe(0);

    const incl = calculateDayCount({ ...BASE_INPUT, endDate: "2026-01-01", includeEndDay: true });
    expect(incl.ok).toBe(true);
    if (incl.ok) expect(incl.result.totalDays).toBe(1);
  });

  it("rejects end date before start date and invalid dates", () => {
    const badOrder = calculateDayCount({
      ...BASE_INPUT,
      startDate: "2026-02-01",
      endDate: "2026-01-15",
    });
    expect(badOrder.ok).toBe(false);
    if (!badOrder.ok) expect(badOrder.field).toBe("endDate");

    const badDate = calculateDayCount({ ...BASE_INPUT, startDate: "2026-02-30" });
    expect(badDate.ok).toBe(false);
    if (!badDate.ok) expect(badDate.field).toBe("startDate");
  });
});
