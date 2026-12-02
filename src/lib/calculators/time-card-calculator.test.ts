import { describe, expect, it } from "vitest";
import { calculateTimeCard, type TimeCardInput } from "./time-card-calculator";

const BASE_INPUT: TimeCardInput = {
  rows: [
    { day: "Monday", from: "8:30 AM", to: "5:00 PM", breakTime: "0:30" },
    { day: "Tuesday", from: "8:30 AM", to: "5:00 PM", breakTime: "0:30" },
    { day: "Wednesday", from: "8:30 AM", to: "5:00 PM", breakTime: "0:30" },
    { day: "Thursday", from: "8:30 AM", to: "5:00 PM", breakTime: "0:30" },
    { day: "Friday", from: "8:30 AM", to: "5:00 PM", breakTime: "0:30" },
    { day: "Saturday", from: "", to: "", breakTime: "" },
    { day: "Sunday", from: "", to: "", breakTime: "" },
  ],
  hourlyRate: "25",
  overtimeThresholdHours: "40",
  overtimeMultiplier: "1.5",
};

describe("calculateTimeCard", () => {
  it("calculates a standard 40-hour week with 30-minute daily breaks", () => {
    const res = calculateTimeCard(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.totalHours).toBeCloseTo(40, 6);
    expect(res.result.wholeHours).toBe(40);
    expect(res.result.remainingMinutes).toBe(0);
    expect(res.result.regularHours).toBeCloseTo(40, 6);
    expect(res.result.overtimeHours).toBe(0);
    expect(res.result.totalPay).toBeCloseTo(1000, 2);
  });

  it("computes overtime pay and supports 24-hour and overnight shifts", () => {
    const rows = [...BASE_INPUT.rows];
    rows[5] = { day: "Saturday", from: "22:00", to: "04:00", breakTime: "30" }; // 5.5 hrs
    const res = calculateTimeCard({ ...BASE_INPUT, rows });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.rows[5].crossedMidnight).toBe(true);
    expect(res.result.rows[5].decimalHours).toBeCloseTo(5.5, 6);
    expect(res.result.totalHours).toBeCloseTo(45.5, 6);
    expect(res.result.overtimeHours).toBeCloseTo(5.5, 6);
    // 40*25 + 5.5*25*1.5 = 1000 + 206.25 = 1206.25
    expect(res.result.totalPay).toBeCloseTo(1206.25, 2);
  });

  it("rejects partial rows, invalid times, and break exceeding shift", () => {
    const partialRows = [...BASE_INPUT.rows];
    partialRows[0] = { day: "Monday", from: "8:30 AM", to: "", breakTime: "" };
    const badPartial = calculateTimeCard({ ...BASE_INPUT, rows: partialRows });
    expect(badPartial.ok).toBe(false);
    if (!badPartial.ok) expect(badPartial.field).toBe("row-0-to");

    const badBreakRows = [...BASE_INPUT.rows];
    badBreakRows[0] = { day: "Monday", from: "8:30 AM", to: "9:00 AM", breakTime: "45" };
    const badBreak = calculateTimeCard({ ...BASE_INPUT, rows: badBreakRows });
    expect(badBreak.ok).toBe(false);
    if (!badBreak.ok) expect(badBreak.field).toBe("row-0-breakTime");
  });
});
