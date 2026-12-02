import { describe, expect, it } from "vitest";
import { calculateLove } from "./love-calculator";

describe("calculateLove", () => {
  it("is deterministic and symmetric regardless of name order or casing", () => {
    const ab = calculateLove({ nameOne: "Alice", nameTwo: "Bob" });
    const ba = calculateLove({ nameOne: "  bob ", nameTwo: "ALICE" });
    expect(ab.ok).toBe(true);
    expect(ba.ok).toBe(true);
    if (ab.ok && ba.ok) {
      expect(ab.result.scorePercent).toBe(ba.result.scorePercent);
      expect(ab.result.scorePercent).toBeGreaterThanOrEqual(0);
      expect(ab.result.scorePercent).toBeLessThanOrEqual(100);
      expect(ab.result.disclaimer).toContain("Entertainment-only");
    }
  });

  it("rejects empty names", () => {
    const res = calculateLove({ nameOne: "   ", nameTwo: "Bob" });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("nameOne");
    }
  });

  it("rejects names longer than 32 characters", () => {
    const res = calculateLove({ nameOne: "Alice", nameTwo: "B".repeat(33) });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("nameTwo");
    }
  });
});
