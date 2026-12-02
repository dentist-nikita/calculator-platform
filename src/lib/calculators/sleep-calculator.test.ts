import { describe, expect, it } from "vitest";
import { calculateSleepCycles } from "./sleep-calculator";

describe("sleep-calculator", () => {
  it("computes bedtimes for 6:30 AM wake-up with 15 min latency", () => {
    const res = calculateSleepCycles({
      mode: "wake-at",
      hour: "6",
      minute: "30",
      meridiem: "AM",
      latencyMinutes: "15",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 5 cycles = 7.5h + 15m = 7h45m before 6:30 AM -> 10:45 PM
    expect(res.result.primaryOption.cycles).toBe(5);
    expect(res.result.primaryOption.timeFormatted).toBe("10:45 PM");
    expect(res.result.options[0].timeFormatted).toBe("9:15 PM"); // 6 cycles
  });

  it("computes wake-up times for 11:00 PM bedtime across midnight", () => {
    const res = calculateSleepCycles({
      mode: "sleep-at",
      hour: "11",
      minute: "0",
      meridiem: "PM",
      latencyMinutes: "15",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 5 cycles = 7h45m after 11:00 PM -> 6:45 AM
    expect(res.result.primaryOption.timeFormatted).toBe("6:45 AM");
  });

  it("rejects invalid hour or latency > 60", () => {
    expect(
      calculateSleepCycles({
        mode: "wake-at",
        hour: "13",
        minute: "0",
        meridiem: "AM",
        latencyMinutes: "15",
      }).ok
    ).toBe(false);
    expect(
      calculateSleepCycles({
        mode: "wake-at",
        hour: "7",
        minute: "0",
        meridiem: "AM",
        latencyMinutes: "90",
      }).ok
    ).toBe(false);
  });
});
