import { describe, expect, it } from "vitest";
import { calculateDewPoint } from "./dew-point-calculator";

describe("calculateDewPoint", () => {
  it("computes dew point for 20 °C and 65% RH", () => {
    const res = calculateDewPoint({
      mode: "dewpoint",
      temperature: "20",
      temperatureUnit: "C",
      relativeHumidity: "65",
      dewPoint: "13",
      dewPointUnit: "C",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.dewPointC).toBeCloseTo(13.21, 1);
      expect(res.result.dewPointF).toBeCloseTo(55.78, 1);
    }
  });

  it("returns dew point equal to air temperature at 100% RH", () => {
    const res = calculateDewPoint({
      mode: "dewpoint",
      temperature: "72",
      temperatureUnit: "F",
      relativeHumidity: "100",
      dewPoint: "72",
      dewPointUnit: "F",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.dewPointF).toBeCloseTo(72, 2);
    }
  });

  it("solves for relative humidity from temperature and dew point", () => {
    const res = calculateDewPoint({
      mode: "humidity",
      temperature: "80",
      temperatureUnit: "F",
      relativeHumidity: "50",
      dewPoint: "60",
      dewPointUnit: "F",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.relativeHumidity).toBeCloseTo(50.5, 0);
    }
  });

  it("rejects relative humidity of 0%", () => {
    const res = calculateDewPoint({
      mode: "dewpoint",
      temperature: "70",
      temperatureUnit: "F",
      relativeHumidity: "0",
      dewPoint: "50",
      dewPointUnit: "F",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("relativeHumidity");
    }
  });

  it("rejects dew point above air temperature", () => {
    const res = calculateDewPoint({
      mode: "humidity",
      temperature: "70",
      temperatureUnit: "F",
      relativeHumidity: "50",
      dewPoint: "75",
      dewPointUnit: "F",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("dewPoint");
    }
  });
});
