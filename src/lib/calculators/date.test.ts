import { describe, expect, it } from "vitest";
import { calculateDate } from "./date";

describe("calculateDate - between mode", () => {
  it("computes days, weeks, calendar breakdown, and business days between two dates", () => {
    const res = calculateDate({
      mode: "between",
      startDate: "2026-01-01",
      endDate: "2026-12-31",
      includeEndDay: false,
    });
    expect(res.ok).toBe(true);
    if (!res.ok || res.result.mode !== "between") return;
    expect(res.result.totalDays).toBe(364);
    expect(res.result.weeks).toBe(52);
    expect(res.result.remainingDays).toBe(0);
    expect(res.result.businessDays).toBe(260);
    expect(res.result.weekendDays).toBe(104);
    expect(res.result.calendarYears).toBe(0);
    expect(res.result.calendarMonths).toBe(11);
    expect(res.result.calendarDays).toBe(30);
    expect(res.result.isReversed).toBe(false);
  });

  it("respects includeEndDay toggle for weekdays and weekends", () => {
    // 2026-01-05 is Monday, 2026-01-09 is Friday
    const excluded = calculateDate({
      mode: "between",
      startDate: "2026-01-05",
      endDate: "2026-01-09",
      includeEndDay: false,
    });
    expect(excluded.ok).toBe(true);
    if (excluded.ok && excluded.result.mode === "between") {
      expect(excluded.result.totalDays).toBe(4);
      expect(excluded.result.businessDays).toBe(4);
      expect(excluded.result.weekendDays).toBe(0);
    }

    const included = calculateDate({
      mode: "between",
      startDate: "2026-01-05",
      endDate: "2026-01-09",
      includeEndDay: true,
    });
    expect(included.ok).toBe(true);
    if (included.ok && included.result.mode === "between") {
      expect(included.result.totalDays).toBe(5);
      expect(included.result.businessDays).toBe(5);
      expect(included.result.weekendDays).toBe(0);
    }
  });

  it("handles same-day and reversed dates cleanly", () => {
    const sameDay = calculateDate({
      mode: "between",
      startDate: "2026-06-15",
      endDate: "2026-06-15",
      includeEndDay: false,
    });
    expect(sameDay.ok).toBe(true);
    if (sameDay.ok && sameDay.result.mode === "between") {
      expect(sameDay.result.totalDays).toBe(0);
      expect(sameDay.result.businessDays).toBe(0);
    }

    const reversed = calculateDate({
      mode: "between",
      startDate: "2026-06-20",
      endDate: "2026-06-15",
      includeEndDay: false,
    });
    expect(reversed.ok).toBe(true);
    if (reversed.ok && reversed.result.mode === "between") {
      expect(reversed.result.isReversed).toBe(true);
      expect(reversed.result.totalDays).toBe(5);
    }
  });
});

describe("calculateDate - add-subtract mode", () => {
  it("adds and subtracts years, months, weeks, and days with month-end clamping", () => {
    const leapClamp = calculateDate({
      mode: "add-subtract",
      baseDate: "2024-01-31",
      operation: "add",
      years: "0",
      months: "1",
      weeks: "0",
      days: "0",
    });
    expect(leapClamp.ok).toBe(true);
    if (leapClamp.ok && leapClamp.result.mode === "add-subtract") {
      expect(leapClamp.result.resultDate).toBe("2024-02-29");
      expect(leapClamp.result.dayOfWeek).toBe("Thursday");
      expect(leapClamp.result.totalDaysDelta).toBe(29);
    }

    const nonLeapClamp = calculateDate({
      mode: "add-subtract",
      baseDate: "2026-01-31",
      operation: "add",
      years: "0",
      months: "1",
      weeks: "0",
      days: "0",
    });
    expect(nonLeapClamp.ok).toBe(true);
    if (nonLeapClamp.ok && nonLeapClamp.result.mode === "add-subtract") {
      expect(nonLeapClamp.result.resultDate).toBe("2026-02-28");
      expect(nonLeapClamp.result.dayOfWeek).toBe("Saturday");
    }

    const sub = calculateDate({
      mode: "add-subtract",
      baseDate: "2026-03-15",
      operation: "subtract",
      years: "1",
      months: "0",
      weeks: "2",
      days: "1",
    });
    expect(sub.ok).toBe(true);
    if (sub.ok && sub.result.mode === "add-subtract") {
      expect(sub.result.resultDate).toBe("2025-02-28");
      expect(sub.result.totalDaysDelta).toBe(-380);
    }
  });

  it("rejects invalid dates and invalid integer offsets", () => {
    const badDate = calculateDate({
      mode: "between",
      startDate: "2025-02-29",
      endDate: "2026-01-01",
      includeEndDay: false,
    });
    expect(badDate.ok).toBe(false);
    if (!badDate.ok) expect(badDate.field).toBe("startDate");

    const badOffset = calculateDate({
      mode: "add-subtract",
      baseDate: "2026-01-01",
      operation: "add",
      years: "-1",
      months: "0",
      weeks: "0",
      days: "0",
    });
    expect(badOffset.ok).toBe(false);
    if (!badOffset.ok) expect(badOffset.field).toBe("years");
  });
});
