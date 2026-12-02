import { describe, expect, it } from "vitest";
import { calculateDistance } from "./distance-calculator";

describe("calculateDistance", () => {
  it("computes 2D Euclidean distance and midpoint", () => {
    const res = calculateDistance({
      mode: "2d",
      x1: "1",
      y1: "1",
      z1: "0",
      x2: "4",
      y2: "5",
      z2: "0",
      lat1: "0",
      lon1: "0",
      lat2: "0",
      lon2: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.distance).toBeCloseTo(5, 10);
    expect(res.result.midpoint).toEqual({ x: 2.5, y: 3 });
  });

  it("computes 3D Euclidean distance and midpoint", () => {
    const res = calculateDistance({
      mode: "3d",
      x1: "1",
      y1: "2",
      z1: "3",
      x2: "4",
      y2: "6",
      z2: "3",
      lat1: "0",
      lon1: "0",
      lat2: "0",
      lon2: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.distance).toBeCloseTo(5, 10);
    expect(res.result.midpoint).toEqual({ x: 2.5, y: 4, z: 3 });
  });

  it("computes Haversine great-circle distance between Washington DC and Philadelphia", () => {
    const res = calculateDistance({
      mode: "latlong",
      x1: "0",
      y1: "0",
      z1: "0",
      x2: "0",
      y2: "0",
      z2: "0",
      lat1: "38.8976",
      lon1: "-77.0366",
      lat2: "39.9496",
      lon2: "-75.1503",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.distanceKm).toBeCloseTo(199.83, 1);
    expect(res.result.distanceMiles).toBeCloseTo(124.17, 1);
  });

  it("handles zero distance for identical points", () => {
    const res = calculateDistance({
      mode: "latlong",
      x1: "0",
      y1: "0",
      z1: "0",
      x2: "0",
      y2: "0",
      z2: "0",
      lat1: "40",
      lon1: "-74",
      lat2: "40",
      lon2: "-74",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.distanceKm).toBe(0);
  });

  it("rejects out-of-range latitude/longitude and invalid numbers", () => {
    expect(
      calculateDistance({
        mode: "latlong",
        x1: "0",
        y1: "0",
        z1: "0",
        x2: "0",
        y2: "0",
        z2: "0",
        lat1: "95",
        lon1: "0",
        lat2: "0",
        lon2: "0",
      }).ok,
    ).toBe(false);

    expect(
      calculateDistance({
        mode: "2d",
        x1: "abc",
        y1: "0",
        z1: "0",
        x2: "1",
        y2: "1",
        z2: "0",
        lat1: "0",
        lon1: "0",
        lat2: "0",
        lon2: "0",
      }).ok,
    ).toBe(false);
  });
});
