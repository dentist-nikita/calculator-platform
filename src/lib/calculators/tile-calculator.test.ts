import { describe, expect, it } from "vitest";
import { calculateTile, type TileInput } from "./tile-calculator";

const BASE_INPUT: TileInput = {
  mode: "dimensions",
  tileLength: "12",
  tileLengthUnit: "in",
  tileWidth: "12",
  tileWidthUnit: "in",
  totalLength: "12",
  totalLengthUnit: "ft",
  totalWidth: "10",
  totalWidthUnit: "ft",
  totalArea: "120",
  totalAreaUnit: "sqft",
  groutGap: "0",
  groutGapUnit: "in",
  wastePct: "10",
  tilesPerBox: "12",
  unitPrice: "",
  priceUnit: "perBox",
};

describe("calculateTile", () => {
  it("calculates exact tile count, waste allowance, and boxes for 12x12 in tiles", () => {
    const res = calculateTile(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.areaSqFt).toBeCloseTo(120, 6);
    expect(res.result.netTiles).toBe(120);
    expect(res.result.tilesWithWaste).toBe(132);
    expect(res.result.boxesNeeded).toBe(11); // ceil(132 / 12)
  });

  it("accounts for grout gap and calculates box pricing", () => {
    const res = calculateTile({
      ...BASE_INPUT,
      mode: "area",
      totalArea: "100",
      totalAreaUnit: "sqft",
      groutGap: "0.25",
      groutGapUnit: "in",
      wastePct: "0",
      tilesPerBox: "10",
      unitPrice: "45",
      priceUnit: "perBox",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 14400 / (12.25 * 12.25) = 95.96 => ceil = 96 tiles => 10 boxes => $450
    expect(res.result.netTiles).toBe(96);
    expect(res.result.boxesNeeded).toBe(10);
    expect(res.result.estimatedCost).toBeCloseTo(450, 2);
  });

  it("rejects zero tile dimensions and per-box pricing without box size", () => {
    const badTile = calculateTile({ ...BASE_INPUT, tileLength: "0" });
    expect(badTile.ok).toBe(false);
    if (!badTile.ok) expect(badTile.field).toBe("tileLength");

    const badBox = calculateTile({
      ...BASE_INPUT,
      tilesPerBox: "",
      unitPrice: "40",
      priceUnit: "perBox",
    });
    expect(badBox.ok).toBe(false);
    if (!badBox.ok) expect(badBox.field).toBe("tilesPerBox");
  });
});
