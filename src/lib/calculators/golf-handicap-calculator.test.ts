import { describe, expect, it } from "vitest";
import {
  calculateCourseHandicap,
  calculateWhsHandicapIndex,
} from "./golf-handicap-calculator";

describe("golf-handicap-calculator", () => {
  it("calculates WHS Score Differentials and Handicap Index for 5 rounds", () => {
    const res = calculateWhsHandicapIndex([
      { adjustedGrossScore: "85", courseRating: "70.3", slopeRating: "126", pcc: "0" },
      { adjustedGrossScore: "82", courseRating: "71.0", slopeRating: "120", pcc: "0" },
      { adjustedGrossScore: "88", courseRating: "70.0", slopeRating: "118", pcc: "0" },
      { adjustedGrossScore: "84", courseRating: "72.0", slopeRating: "125", pcc: "0" },
      { adjustedGrossScore: "86", courseRating: "71.5", slopeRating: "122", pcc: "0" },
    ]);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // Lowest differential: (113/120)*(82 - 71.0) = 10.358 -> 10.4
    expect(res.result.usedCount).toBe(1);
    expect(res.result.adjustment).toBe(0);
    expect(res.result.handicapIndex).toBe(10.4);
  });

  it("applies -2.0 WHS adjustment when only 3 rounds are entered", () => {
    const res = calculateWhsHandicapIndex([
      { adjustedGrossScore: "83.3", courseRating: "72.0", slopeRating: "113", pcc: "0" },
      { adjustedGrossScore: "90", courseRating: "72.0", slopeRating: "113", pcc: "0" },
      { adjustedGrossScore: "92", courseRating: "72.0", slopeRating: "113", pcc: "0" },
    ]);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // Lowest diff = 11.3, minus 2.0 = 9.3
    expect(res.result.handicapIndex).toBe(9.3);
  });

  it("computes WHS Course Handicap accurately", () => {
    const res = calculateCourseHandicap({
      handicapIndex: "10.0",
      slopeRating: "121",
      courseRating: "70.0",
      par: "72",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 10 * (121/113) + (70 - 72) = 10.708 - 2 = 8.708 -> 9
    expect(res.result.courseHandicap).toBe(9);
  });

  it("rejects out-of-range slope rating", () => {
    const res = calculateCourseHandicap({
      handicapIndex: "10",
      slopeRating: "200",
      courseRating: "70",
      par: "72",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.field).toBe("slopeRating");
  });
});
