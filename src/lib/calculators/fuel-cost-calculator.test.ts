import { describe, expect, it } from "vitest";
import {
  calculateFuelCost,
  formatCurrency,
  formatNumber,
  KM_PER_MILE,
  LITERS_PER_US_GALLON,
} from "./fuel-cost-calculator";

describe("calculateFuelCost", () => {
  it("computes US imperial trip fuel and cost accurately", () => {
    const res = calculateFuelCost({
      distance: "300",
      distanceUnit: "miles",
      efficiency: "25",
      efficiencyUnit: "mpg",
      fuelPrice: "3.50",
      priceUnit: "gallon",
      roundTrip: false,
      passengers: "1",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.fuelGallons).toBeCloseTo(12, 6);
    expect(res.result.fuelLiters).toBeCloseTo(12 * LITERS_PER_US_GALLON, 6);
    expect(res.result.totalCost).toBeCloseTo(42, 6);
    expect(res.result.costPerMile).toBeCloseTo(0.14, 6);
  });

  it("computes metric trip fuel and cost accurately (km, L/100 km, $/L)", () => {
    const res = calculateFuelCost({
      distance: "500",
      distanceUnit: "km",
      efficiency: "10",
      efficiencyUnit: "l100km",
      fuelPrice: "1.80",
      priceUnit: "liter",
      roundTrip: false,
      passengers: "1",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.fuelLiters).toBeCloseTo(50, 6);
    expect(res.result.fuelGallons).toBeCloseTo(50 / LITERS_PER_US_GALLON, 6);
    expect(res.result.totalCost).toBeCloseTo(90, 6);
    expect(res.result.costPerKm).toBeCloseTo(0.18, 6);
  });

  it("handles mixed units (miles + L/100km + per gallon) and km/L", () => {
    const mixed = calculateFuelCost({
      distance: "100",
      distanceUnit: "miles",
      efficiency: "10",
      efficiencyUnit: "l100km",
      fuelPrice: "4",
      priceUnit: "gallon",
      roundTrip: false,
      passengers: "1",
    });
    expect(mixed.ok).toBe(true);
    if (mixed.ok) {
      const expectedLiters = (100 * KM_PER_MILE * 10) / 100;
      const expectedGallons = expectedLiters / LITERS_PER_US_GALLON;
      expect(mixed.result.fuelGallons).toBeCloseTo(expectedGallons, 6);
      expect(mixed.result.totalCost).toBeCloseTo(expectedGallons * 4, 6);
    }

    const kml = calculateFuelCost({
      distance: "200",
      distanceUnit: "km",
      efficiency: "20",
      efficiencyUnit: "kml",
      fuelPrice: "2",
      priceUnit: "liter",
      roundTrip: false,
      passengers: "1",
    });
    expect(kml.ok).toBe(true);
    if (kml.ok) {
      expect(kml.result.fuelLiters).toBeCloseTo(10, 6);
      expect(kml.result.totalCost).toBeCloseTo(20, 6);
    }
  });

  it("handles round trip and passenger split", () => {
    const res = calculateFuelCost({
      distance: "300",
      distanceUnit: "miles",
      efficiency: "25",
      efficiencyUnit: "mpg",
      fuelPrice: "3.50",
      priceUnit: "gallon",
      roundTrip: true,
      passengers: "4",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.effectiveDistance).toBe(600);
    expect(res.result.fuelGallons).toBeCloseTo(24, 6);
    expect(res.result.totalCost).toBeCloseTo(84, 6);
    expect(res.result.costPerPassenger).toBeCloseTo(21, 6);
  });

  it("handles 0 distance and 0 fuel price boundary", () => {
    const res = calculateFuelCost({
      distance: "0",
      distanceUnit: "miles",
      efficiency: "25",
      efficiencyUnit: "mpg",
      fuelPrice: "0",
      priceUnit: "gallon",
      roundTrip: false,
      passengers: "1",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.totalCost).toBe(0);
    expect(res.result.costPerMile).toBe(0);
  });

  it("rejects zero efficiency, invalid passengers, or non-numeric inputs", () => {
    const zeroEff = calculateFuelCost({
      distance: "300",
      distanceUnit: "miles",
      efficiency: "0",
      efficiencyUnit: "mpg",
      fuelPrice: "3.50",
      priceUnit: "gallon",
      roundTrip: false,
      passengers: "1",
    });
    expect(zeroEff.ok).toBe(false);
    if (!zeroEff.ok) expect(zeroEff.field).toBe("efficiency");

    const badPassengers = calculateFuelCost({
      distance: "300",
      distanceUnit: "miles",
      efficiency: "25",
      efficiencyUnit: "mpg",
      fuelPrice: "3.50",
      priceUnit: "gallon",
      roundTrip: false,
      passengers: "0",
    });
    expect(badPassengers.ok).toBe(false);
    if (!badPassengers.ok) expect(badPassengers.field).toBe("passengers");

    const badDist = calculateFuelCost({
      distance: "xyz",
      distanceUnit: "miles",
      efficiency: "25",
      efficiencyUnit: "mpg",
      fuelPrice: "3.50",
      priceUnit: "gallon",
      roundTrip: false,
      passengers: "1",
    });
    expect(badDist.ok).toBe(false);
    if (!badDist.ok) expect(badDist.field).toBe("distance");
  });

  it("formats currency and numbers cleanly", () => {
    expect(formatCurrency(42)).toBe("$42.00");
    expect(formatNumber(12.3456, 2)).toBe("12.35");
  });
});
