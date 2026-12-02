import { describe, expect, it } from "vitest";
import { calculateWindChill } from "./wind-chill-calculator";

describe("calculateWindChill", () => {
  it("computes standard NWS wind chill for 30 °F and 15 mph", () => {
    const res = calculateWindChill({
      temperature: "30",
      temperatureUnit: "F",
      windSpeed: "15",
      windSpeedUnit: "mph",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.windChillF).toBeCloseTo(19.02, 1);
      expect(res.result.windChillC).toBeCloseTo(-7.21, 1);
      expect(res.result.frostbiteRisk).toBe("Low frostbite risk");
    }
  });

  it("handles metric inputs (0 °C, 24.14 km/h) consistently", () => {
    const res = calculateWindChill({
      temperature: "0",
      temperatureUnit: "C",
      windSpeed: "24.14016",
      windSpeedUnit: "kmh",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.airTempF).toBeCloseTo(32, 4);
      expect(res.result.windSpeedMph).toBeCloseTo(15, 3);
      expect(res.result.windChillF).toBeCloseTo(21.55, 1);
    }
  });

  it("accepts exact boundary 50 °F and 3 mph", () => {
    const res = calculateWindChill({
      temperature: "50",
      temperatureUnit: "F",
      windSpeed: "3",
      windSpeedUnit: "mph",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.windChillF).toBeCloseTo(49.68, 1);
    }
  });

  it("identifies extreme frostbite risk at -30 °F and 30 mph", () => {
    const res = calculateWindChill({
      temperature: "-30",
      temperatureUnit: "F",
      windSpeed: "30",
      windSpeedUnit: "mph",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.windChillF).toBeLessThan(-55);
      expect(res.result.frostbiteRisk).toContain("Extreme danger");
    }
  });

  it("rejects air temperature above 50 °F", () => {
    const res = calculateWindChill({
      temperature: "55",
      temperatureUnit: "F",
      windSpeed: "15",
      windSpeedUnit: "mph",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("temperature");
    }
  });

  it("rejects wind speed below 3 mph", () => {
    const res = calculateWindChill({
      temperature: "20",
      temperatureUnit: "F",
      windSpeed: "2.5",
      windSpeedUnit: "mph",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("windSpeed");
    }
  });

  it("rejects non-numeric input", () => {
    const res = calculateWindChill({
      temperature: "cold",
      temperatureUnit: "F",
      windSpeed: "10",
      windSpeedUnit: "mph",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("temperature");
    }
  });
});
