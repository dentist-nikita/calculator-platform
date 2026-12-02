import { describe, expect, it } from "vitest";
import { calculateLog } from "./log-calculator";

describe("log-calculator", () => {
  it("computes base-10, natural, base-2, and custom-base logarithms", () => {
    const r10 = calculateLog({ value: "100", baseMode: "10", customBase: "5" });
    expect(r10.ok).toBe(true);
    if (r10.ok) expect(r10.result.logarithm).toBeCloseTo(2, 10);

    const rE = calculateLog({ value: "1", baseMode: "e", customBase: "5" });
    expect(rE.ok).toBe(true);
    if (rE.ok) expect(rE.result.logarithm).toBe(0);

    const r2 = calculateLog({ value: "64", baseMode: "2", customBase: "5" });
    expect(r2.ok).toBe(true);
    if (r2.ok) expect(r2.result.logarithm).toBeCloseTo(6, 10);

    const rCustom = calculateLog({ value: "125", baseMode: "custom", customBase: "5" });
    expect(rCustom.ok).toBe(true);
    if (rCustom.ok) expect(rCustom.result.logarithm).toBeCloseTo(3, 10);
  });

  it("rejects non-positive x and invalid custom bases (<= 0 or === 1)", () => {
    const zeroX = calculateLog({ value: "0", baseMode: "10", customBase: "5" });
    expect(zeroX.ok).toBe(false);
    if (!zeroX.ok) expect(zeroX.field).toBe("value");

    const baseOne = calculateLog({ value: "10", baseMode: "custom", customBase: "1" });
    expect(baseOne.ok).toBe(false);
    if (!baseOne.ok) expect(baseOne.field).toBe("customBase");

    const negBase = calculateLog({ value: "10", baseMode: "custom", customBase: "-2" });
    expect(negBase.ok).toBe(false);
    if (!negBase.ok) expect(negBase.field).toBe("customBase");
  });
});
