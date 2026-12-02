import { describe, expect, it } from "vitest";
import { calculatePace, formatDuration, type PaceInput } from "./pace-calculator";

const DEFAULT_PACE: PaceInput = {
  mode: "pace",
  time: "00:25:00",
  distance: "5",
  distanceUnit: "km",
  pace: "08:00",
  paceUnit: "per-mile",
};

describe("calculatePace", () => {
  it("solves for pace given time and distance", () => {
    const res = calculatePace(DEFAULT_PACE);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.formattedPacePerKm).toBe("05:00");
    expect(res.result.formattedPacePerMile).toBe("08:03");
    expect(res.result.speedKph).toBeCloseTo(12.0, 2);
    expect(res.result.raceSplits.find((s) => s.id === "10k")?.formattedTime).toBe("50:00");
  });

  it("solves for finish time given distance and pace", () => {
    const res = calculatePace({
      ...DEFAULT_PACE,
      mode: "time",
      distance: "10",
      distanceUnit: "km",
      pace: "05:00",
      paceUnit: "per-km",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.totalSeconds).toBeCloseTo(3000, 3);
    expect(res.result.formattedTime).toBe("50:00");
  });

  it("solves for distance given time and pace", () => {
    const res = calculatePace({
      ...DEFAULT_PACE,
      mode: "distance",
      time: "01:00:00",
      pace: "08:00",
      paceUnit: "per-mile",
      distanceUnit: "mi",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.distanceMiles).toBeCloseTo(7.5, 4);
    expect(res.result.distanceKm).toBeCloseTo(12.0701, 3);
  });

  it("supports yards and meters conversions", () => {
    const res = calculatePace({
      ...DEFAULT_PACE,
      mode: "pace",
      time: "02:00",
      distance: "800",
      distanceUnit: "m",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.formattedPacePerKm).toBe("02:30");
    expect(formatDuration(3661)).toBe("1:01:01");
  });

  it("rejects zero time, invalid mm:ss, and non-positive distance", () => {
    const zeroTime = calculatePace({ ...DEFAULT_PACE, time: "00:00" });
    expect(zeroTime.ok).toBe(false);
    if (!zeroTime.ok) expect(zeroTime.field).toBe("time");

    const badSeconds = calculatePace({ ...DEFAULT_PACE, time: "10:75" });
    expect(badSeconds.ok).toBe(false);
    if (!badSeconds.ok) expect(badSeconds.field).toBe("time");

    const zeroDist = calculatePace({ ...DEFAULT_PACE, distance: "0" });
    expect(zeroDist.ok).toBe(false);
    if (!zeroDist.ok) expect(zeroDist.field).toBe("distance");
  });
});
