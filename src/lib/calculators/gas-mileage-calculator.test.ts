import { describe, expect, it } from "vitest";
import { calculateGasMileage } from "./gas-mileage-calculator";

describe("calculateGasMileage", () => {
  it("computes US MPG, L/100km, km/L, and fuel cost from odometer readings", () => {
    const res = calculateGasMileage({
      unitSystem: "us",
      inputMode: "odometer",
      currentOdometer: "12360",
      previousOdometer: "12000",
      distance: "360",
      fuelAdded: "15",
      fuelPrice: "3.50",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.distanceMiles).toBe(360);
      expect(res.result.mpgUs).toBeCloseTo(24, 4);
      expect(res.result.litersPer100Km).toBeCloseTo(9.8006, 3);
      expect(res.result.kmPerLiter).toBeCloseTo(10.2034, 3);
      expect(res.result.totalFuelCost).toBeCloseTo(52.5, 2);
      expect(res.result.costPerMile).toBeCloseTo(0.1458, 4);
    }
  });

  it("computes metric fuel economy from direct distance", () => {
    const res = calculateGasMileage({
      unitSystem: "metric",
      inputMode: "distance",
      currentOdometer: "18900",
      previousOdometer: "18300",
      distance: "600",
      fuelAdded: "42",
      fuelPrice: "",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.litersPer100Km).toBeCloseTo(7.0, 4);
      expect(res.result.kmPerLiter).toBeCloseTo(14.2857, 3);
      expect(res.result.mpgUs).toBeCloseTo(33.602, 2);
      expect(res.result.totalFuelCost).toBeNull();
    }
  });

  it("rejects current odometer <= previous odometer", () => {
    const res = calculateGasMileage({
      unitSystem: "us",
      inputMode: "odometer",
      currentOdometer: "12000",
      previousOdometer: "12000",
      distance: "360",
      fuelAdded: "15",
      fuelPrice: "3.50",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("currentOdometer");
    }
  });

  it("rejects zero fuel added", () => {
    const res = calculateGasMileage({
      unitSystem: "us",
      inputMode: "distance",
      currentOdometer: "12360",
      previousOdometer: "12000",
      distance: "360",
      fuelAdded: "0",
      fuelPrice: "3.50",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("fuelAdded");
    }
  });
});
