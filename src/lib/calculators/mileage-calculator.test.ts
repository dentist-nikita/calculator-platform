import { describe, expect, it } from "vitest";
import { calculateMileage } from "./mileage-calculator";

describe("calculateMileage", () => {
  it("computes driving time, IRS reimbursement, and fuel cost for 215 miles at 60 mph", () => {
    const res = calculateMileage({
      distanceUnit: "mi",
      inputMode: "distance",
      distance: "215",
      startOdometer: "12000",
      endOdometer: "12215",
      averageSpeed: "60",
      reimbursementRate: "0.70",
      mpg: "25",
      fuelPrice: "3.50",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.drivingHoursPart).toBe(3);
      expect(res.result.drivingMinutesPart).toBe(35);
      expect(res.result.reimbursementUsd).toBeCloseTo(150.5, 2);
      expect(res.result.estimatedFuelGallons).toBeCloseTo(8.6, 4);
      expect(res.result.estimatedFuelCostUsd).toBeCloseTo(30.1, 2);
      expect(res.result.netAfterFuelUsd).toBeCloseTo(120.4, 2);
    }
  });

  it("supports odometer mode and zero distance boundary", () => {
    const res = calculateMileage({
      distanceUnit: "mi",
      inputMode: "odometer",
      distance: "0",
      startOdometer: "5000",
      endOdometer: "5000",
      averageSpeed: "55",
      reimbursementRate: "0.70",
      mpg: "",
      fuelPrice: "",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.distanceMiles).toBe(0);
      expect(res.result.reimbursementUsd).toBe(0);
      expect(res.result.estimatedFuelGallons).toBeNull();
    }
  });

  it("rejects ending odometer less than starting odometer", () => {
    const res = calculateMileage({
      distanceUnit: "mi",
      inputMode: "odometer",
      distance: "100",
      startOdometer: "5200",
      endOdometer: "5000",
      averageSpeed: "55",
      reimbursementRate: "0.70",
      mpg: "25",
      fuelPrice: "3.50",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("endOdometer");
    }
  });
});
