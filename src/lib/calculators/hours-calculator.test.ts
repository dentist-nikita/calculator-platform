import { describe, expect, it } from "vitest";
import { calculateHours, type HoursCalculatorInput } from "./hours-calculator";

const BASE_INPUT: HoursCalculatorInput = {
  mode: "time",
  startDate: "2026-12-01",
  startTime: "8:30",
  startPeriod: "AM",
  endDate: "2026-12-02",
  endTime: "5:30",
  endPeriod: "PM",
  breakMinutes: "30",
};

describe("calculateHours", () => {
  it("calculates standard workday hours with break deduction", () => {
    const res = calculateHours(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.hours).toBe(8);
    expect(res.result.minutes).toBe(30);
    expect(res.result.decimalHours).toBeCloseTo(8.5, 6);
    expect(res.result.totalMinutes).toBe(510);
    expect(res.result.crossedMidnight).toBe(false);
  });

  it("handles overnight shifts in time-only mode", () => {
    const res = calculateHours({
      ...BASE_INPUT,
      startTime: "10:15",
      startPeriod: "PM",
      endTime: "6:45",
      endPeriod: "AM",
      breakMinutes: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.crossedMidnight).toBe(true);
    expect(res.result.hours).toBe(8);
    expect(res.result.minutes).toBe(30);
    expect(res.result.decimalHours).toBeCloseTo(8.5, 6);
  });

  it("calculates multi-day elapsed hours in datetime mode", () => {
    const res = calculateHours({
      ...BASE_INPUT,
      mode: "datetime",
      startDate: "2026-12-01",
      startTime: "09:00",
      startPeriod: "24h",
      endDate: "2026-12-03",
      endTime: "14:30",
      endPeriod: "24h",
      breakMinutes: "60",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.days).toBe(2);
    expect(res.result.hours).toBe(4);
    expect(res.result.minutes).toBe(30);
    expect(res.result.decimalHours).toBeCloseTo(52.5, 6);
  });

  it("rejects invalid time formats, break > duration, and end before start in datetime mode", () => {
    const badTime = calculateHours({ ...BASE_INPUT, startTime: "13:00", startPeriod: "AM" });
    expect(badTime.ok).toBe(false);
    if (!badTime.ok) expect(badTime.field).toBe("startTime");

    const badBreak = calculateHours({ ...BASE_INPUT, breakMinutes: "600" });
    expect(badBreak.ok).toBe(false);
    if (!badBreak.ok) expect(badBreak.field).toBe("breakMinutes");

    const badOrder = calculateHours({
      ...BASE_INPUT,
      mode: "datetime",
      startDate: "2026-12-05",
      endDate: "2026-12-01",
    });
    expect(badOrder.ok).toBe(false);
    if (!badOrder.ok) expect(badOrder.field).toBe("endDate");
  });
});
