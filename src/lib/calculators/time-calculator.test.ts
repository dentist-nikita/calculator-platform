import { describe, expect, it } from "vitest";
import { calculateTime, type TimeCalculatorInput } from "./time-calculator";

const BASE_ARITHMETIC: TimeCalculatorInput = {
  mode: "arithmetic",
  operation: "add",
  days1: "1",
  hours1: "14",
  minutes1: "45",
  seconds1: "30",
  days2: "0",
  hours2: "11",
  minutes2: "30",
  seconds2: "45",
  startHour: "8",
  startMinute: "30",
  startSecond: "0",
  startPeriod: "AM",
  deltaDays: "0",
  deltaHours: "5",
  deltaMinutes: "45",
  deltaSeconds: "0",
};

describe("calculateTime", () => {
  it("adds two durations with carry-over across seconds, minutes, hours, and days", () => {
    const res = calculateTime(BASE_ARITHMETIC);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.breakdown.isNegative).toBe(false);
    expect(res.result.breakdown.days).toBe(2);
    expect(res.result.breakdown.hours).toBe(2);
    expect(res.result.breakdown.minutes).toBe(16);
    expect(res.result.breakdown.seconds).toBe(15);
    expect(res.result.breakdown.totalSeconds).toBe(180975);
  });

  it("subtracts durations and handles negative results cleanly", () => {
    const res = calculateTime({
      ...BASE_ARITHMETIC,
      operation: "subtract",
      days1: "0",
      hours1: "2",
      minutes1: "0",
      seconds1: "0",
      days2: "0",
      hours2: "3",
      minutes2: "15",
      seconds2: "30",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.breakdown.isNegative).toBe(true);
    expect(res.result.breakdown.days).toBe(0);
    expect(res.result.breakdown.hours).toBe(1);
    expect(res.result.breakdown.minutes).toBe(15);
    expect(res.result.breakdown.seconds).toBe(30);
    expect(res.result.breakdown.totalSeconds).toBe(-4530);
  });

  it("adds time to a clock time and crosses midnight", () => {
    const res = calculateTime({
      ...BASE_ARITHMETIC,
      mode: "fromTime",
      operation: "add",
      startHour: "10",
      startMinute: "30",
      startSecond: "0",
      startPeriod: "PM",
      deltaDays: "0",
      deltaHours: "3",
      deltaMinutes: "15",
      deltaSeconds: "20",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.clockResult?.time12h).toBe("1:45:20 AM");
    expect(res.result.clockResult?.time24h).toBe("01:45:20");
    expect(res.result.clockResult?.dayOffset).toBe(1);
    expect(res.result.clockResult?.dayOffsetLabel).toBe("Next day (+1 day)");
  });

  it("subtracts time from 12:00 AM and wraps to previous day", () => {
    const res = calculateTime({
      ...BASE_ARITHMETIC,
      mode: "fromTime",
      operation: "subtract",
      startHour: "12",
      startMinute: "0",
      startSecond: "0",
      startPeriod: "AM",
      deltaDays: "0",
      deltaHours: "1",
      deltaMinutes: "30",
      deltaSeconds: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.clockResult?.time12h).toBe("10:30:00 PM");
    expect(res.result.clockResult?.time24h).toBe("22:30:00");
    expect(res.result.clockResult?.dayOffset).toBe(-1);
  });

  it("rejects invalid non-numeric or out-of-range inputs", () => {
    const badNeg = calculateTime({ ...BASE_ARITHMETIC, hours1: "-2" });
    expect(badNeg.ok).toBe(false);
    if (!badNeg.ok) expect(badNeg.field).toBe("hours1");

    const badClockHour = calculateTime({
      ...BASE_ARITHMETIC,
      mode: "fromTime",
      startHour: "13",
      startPeriod: "AM",
    });
    expect(badClockHour.ok).toBe(false);
    if (!badClockHour.ok) expect(badClockHour.field).toBe("startHour");
  });
});
