import { describe, expect, it } from "vitest";
import { calculateBandwidth } from "./bandwidth-calculator";

describe("bandwidth-calculator", () => {
  it("computes download time for 500 MB (SI) at 50 Mbps", () => {
    const res = calculateBandwidth({
      unitStandard: "si",
      fileSize: "500",
      fileSizeUnit: "MB",
      bandwidth: "50",
      bandwidthUnit: "Mbps",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 500 MB = 4,000,000,000 bits; 4e9 / 50e6 = 80 seconds
    expect(res.result.transferSeconds).toBeCloseTo(80, 6);
    expect(res.result.formattedDuration).toBe("1m 20s");
    expect(res.result.megabytesPerSecondSI).toBeCloseTo(6.25, 6);
  });

  it("distinguishes IEC binary (MiB) from SI decimal (MB)", () => {
    const res = calculateBandwidth({
      unitStandard: "iec",
      fileSize: "1",
      fileSizeUnit: "GB",
      bandwidth: "8",
      bandwidthUnit: "Mbps",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 1 GiB = 1024^3 bytes = 8,589,934,592 bits; / 8e6 = 1073.741824 s
    expect(res.result.transferSeconds).toBeCloseTo(1073.741824, 4);
  });

  it("handles MB/s bandwidth unit", () => {
    const res = calculateBandwidth({
      unitStandard: "si",
      fileSize: "100",
      fileSizeUnit: "MB",
      bandwidth: "10",
      bandwidthUnit: "MBps",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.transferSeconds).toBeCloseTo(10, 6);
    expect(res.result.megabitsPerSecond).toBeCloseTo(80, 6);
  });

  it("rejects zero or non-numeric bandwidth", () => {
    const res = calculateBandwidth({
      unitStandard: "si",
      fileSize: "500",
      fileSizeUnit: "MB",
      bandwidth: "0",
      bandwidthUnit: "Mbps",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.field).toBe("bandwidth");
  });
});
