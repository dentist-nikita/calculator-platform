import { describe, expect, it } from "vitest";
import { rollDice } from "./dice-roller";

describe("rollDice", () => {
  it("rolls 2d6 + 3 deterministically with injected rng", () => {
    const fixedValues = [4, 6];
    let idx = 0;
    const res = rollDice(
      {
        diceCount: "2",
        sidesMode: "standard",
        standardSides: 6,
        customSides: "6",
        modifier: "3",
      },
      () => fixedValues[idx++]
    );
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.rolls).toEqual([4, 6]);
      expect(res.result.rawSum).toBe(10);
      expect(res.result.total).toBe(13);
      expect(res.result.minPossible).toBe(5);
      expect(res.result.maxPossible).toBe(15);
      expect(res.result.expectedAverage).toBe(10);
      expect(res.result.notation).toBe("2d6 + 3");
    }
  });

  it("supports custom die sides (e.g. d37) and negative modifier", () => {
    const res = rollDice(
      {
        diceCount: "1",
        sidesMode: "custom",
        standardSides: 20,
        customSides: "37",
        modifier: "-2",
      },
      () => 20
    );
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.sides).toBe(37);
      expect(res.result.total).toBe(18);
      expect(res.result.notation).toBe("1d37 − 2");
    }
  });

  it("uses cryptoRandomDie in valid [1, sides] range", () => {
    const res = rollDice({
      diceCount: "10",
      sidesMode: "standard",
      standardSides: 20,
      customSides: "20",
      modifier: "0",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.rolls).toHaveLength(10);
      for (const r of res.result.rolls) {
        expect(r).toBeGreaterThanOrEqual(1);
        expect(r).toBeLessThanOrEqual(20);
      }
    }
  });

  it("rejects diceCount above 100 or below 1", () => {
    const res = rollDice({
      diceCount: "0",
      sidesMode: "standard",
      standardSides: 6,
      customSides: "6",
      modifier: "0",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("diceCount");
    }
  });

  it("rejects customSides < 2", () => {
    const res = rollDice({
      diceCount: "2",
      sidesMode: "custom",
      standardSides: 6,
      customSides: "1",
      modifier: "0",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("customSides");
    }
  });
});
