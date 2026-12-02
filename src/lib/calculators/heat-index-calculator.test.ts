import { describe, expect, it } from "vitest";
import { calculateHeatIndex } from "./heat-index-calculator";

describe("calculateHeatIndex", () => {
  it("computes NWS Rothfusz Heat Index for 90 °F and 65% RH", () => {
    const res = calculateHeatIndex({
      mode: "rh",
      temperature: "90",
      temperatureUnit: "F",
      relativeHumidity: "65",
      dewPoint: "76",
      dewPointUnit: "F",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.heatIndexF).toBeCloseTo(102.65, 1);
      expect(res.result.cautionLevel).toBe("Extreme Caution");
    }
  });

  it("computes Heat Index from dew point mode", () => {
    const res = calculateHeatIndex({
      mode: "dewpoint",
      temperature: "32",
      temperatureUnit: "C",
      relativeHumidity: "60",
      dewPoint: "24",
      dewPointUnit: "C",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.relativeHumidity).toBeCloseTo(62.8, 0);
      expect(res.result.heatIndexF).toBeGreaterThan(95);
    }
  });

  it("applies NWS high-humidity adjustment for 82 °F and 90% RH", () => {
    const res = calculateHeatIndex({
      mode: "rh",
      temperature: "82",
      temperatureUnit: "F",
      relativeHumidity: "90",
      dewPoint: "79",
      dewPointUnit: "F",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.heatIndexF).toBeCloseTo(91.99, 1);
    }
  });

  it("rejects air temperature below 80 °F", () => {
    const res = calculateHeatIndex({
      mode: "rh",
      temperature: "75",
      temperatureUnit: "F",
      relativeHumidity: "70",
      dewPoint: "64",
      dewPointUnit: "F",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("temperature");
    }
  });

  it("rejects relative humidity below 40%", () => {
    const res = calculateHeatIndex({
      mode: "rh",
      temperature: "95",
      temperatureUnit: "F",
      relativeHumidity: "35",
      dewPoint: "60",
      dewPointUnit: "F",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("relativeHumidity");
    }
  });

  it("rejects dew point higher than air temperature", () => {
    const res = calculateHeatIndex({
      mode: "dewpoint",
      temperature: "85",
      temperatureUnit: "F",
      relativeHumidity: "60",
      dewPoint: "90",
      dewPointUnit: "F",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("dewPoint");
    }
  });
});
