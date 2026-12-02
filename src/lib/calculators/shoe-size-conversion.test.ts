import { describe, expect, it } from "vitest";
import { convertShoeSize } from "./shoe-size-conversion";

describe("shoe-size-conversion", () => {
  it("converts Men's US 9 to UK 8, EU 42.5, 27.0 cm", () => {
    const res = convertShoeSize({ category: "men", fromSystem: "us", size: "9" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.matched.uk).toBe(8);
    expect(res.result.matched.eu).toBe(42.5);
    expect(res.result.matched.cm).toBe(27.0);
    expect(res.result.isExact).toBe(true);
  });

  it("converts Women's 24.0 cm to US 7, UK 5, EU 38", () => {
    const res = convertShoeSize({ category: "women", fromSystem: "cm", size: "24" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.matched.us).toBe(7);
    expect(res.result.matched.uk).toBe(5);
    expect(res.result.matched.eu).toBe(38);
  });

  it("converts Youth US 4 to EU 36, 23.0 cm", () => {
    const res = convertShoeSize({ category: "youth", fromSystem: "us", size: "4" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.matched.eu).toBe(36);
    expect(res.result.matched.cm).toBe(23.0);
  });

  it("rejects out-of-range or non-numeric sizes", () => {
    expect(convertShoeSize({ category: "men", fromSystem: "us", size: "30" }).ok).toBe(false);
    expect(convertShoeSize({ category: "women", fromSystem: "eu", size: "abc" }).ok).toBe(false);
  });
});
