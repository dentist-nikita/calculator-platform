import { describe, expect, it } from "vitest";
import { calculateTimeDuration, type TimeDurationInput } from "./time-duration-calculator";

const BASE_INPUT: TimeDurationInput = {
  mode: "time",
  startDate: "2026-12-01",
  startHour: "8",
  startMinute: "30",
  startSecond: "15",
  startPeriod: "AM",
  endDate: "2026-12-02",
  endHour: "5",
  endMinute: "45",
  endSecond: "50",
  endPeriod: "PM",
};

describe("calculateTimeDuration", () => {
  it("computes duration with seconds precision between two clock times", () => {
    const res = calculateTimeDuration(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.days).toBe(0);
    expect(res.result.hours).toBe(9);
    expect(res.result.minutes).toBe(15);
    expect(res.result.seconds).toBe(35);
    expect(res.result.totalSeconds).toBe(9 * 3600 + 15 * 60 + 35);
    expect(res.result.crossedMidnight).toBe(false);
  });

  it("wraps overnight in time-only mode", () => {
    const res = calculateTimeDuration({
      ...BASE_INPUT,
      startHour: "23",
      startMinute: "15",
      startSecond: "30",
      startPeriod: "24h",
      endHour: "01",
      endMinute: "00",
      endSecond: "10",
      endPeriod: "24h",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.crossedMidnight).toBe(true);
    expect(res.result.hours).toBe(1);
    expect(res.result.minutes).toBe(44);
    expect(res.result.seconds).toBe(40);
  });

  it("computes multi-day duration in datetime mode", () => {
    const res = calculateTimeDuration({
      ...BASE_INPUT,
      mode: "datetime",
      startDate: "2026-12-01",
      startHour: "10",
      startMinute: "0",
      startSecond: "0",
      startPeriod: "AM",
      endDate: "2026-12-04",
      endHour: "1",
      endMinute: "30",
      endSecond: "45",
      endPeriod: "PM",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.days).toBe(3);
    expect(res.result.hours).toBe(3);
    expect(res.result.minutes).toBe(30);
    expect(res.result.seconds).toBe(45);
  });

  it("rejects invalid hours/seconds and end before start in datetime mode", () => {
    const badHour = calculateTimeDuration({ ...BASE_INPUT, startHour: "0", startPeriod: "AM" });
    expect(badHour.ok).toBe(false);
    if (!badHour.ok) expect(badHour.field).toBe("startHour");

    const badOrder = calculateTimeDuration({
      ...BASE_INPUT,
      mode: "datetime",
      startDate: "2026-12-10",
      endDate: "2026-12-01",
    });
    expect(badOrder.ok).toBe(false);
    if (!badOrder.ok) expect(badOrder.field).toBe("endDate");
  });
});
