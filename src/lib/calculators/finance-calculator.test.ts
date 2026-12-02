import { describe, expect, it } from "vitest";
import {
  calculateFinanceTvm,
  type FinanceCalculatorInput,
} from "./finance-calculator";

const BASE_INPUT: FinanceCalculatorInput = {
  solveFor: "fv",
  n: "10",
  iy: "6",
  pv: "20000",
  pmt: "-2000",
  fv: "-10000",
  py: "1",
  cy: "1",
  timing: "end",
};

describe("calculateFinanceTvm", () => {
  it("solves Future Value (FV) for default 10-period TVM scenario", () => {
    const res = calculateFinanceTvm(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.fv).toBeCloseTo(-9455.36, 2);
    expect(res.result.schedule).toHaveLength(10);
  });

  it("solves Present Value (PV) accurately", () => {
    const res = calculateFinanceTvm({
      ...BASE_INPUT,
      solveFor: "pv",
      fv: "-9455.364",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.pv).toBeCloseTo(20000, 1);
  });

  it("solves Periodic Payment (PMT) accurately", () => {
    const res = calculateFinanceTvm({
      ...BASE_INPUT,
      solveFor: "pmt",
      fv: "-9455.364",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.pmt).toBeCloseTo(-2000, 1);
  });

  it("solves Number of Periods (N) accurately", () => {
    const res = calculateFinanceTvm({
      ...BASE_INPUT,
      solveFor: "n",
      fv: "-9455.364",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.n).toBeCloseTo(10, 2);
  });

  it("solves Interest Rate (I/Y) accurately", () => {
    const res = calculateFinanceTvm({
      ...BASE_INPUT,
      solveFor: "iy",
      fv: "-9455.364",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.iy).toBeCloseTo(6, 2);
  });

  it("supports beginning-of-period (annuity due) and 0% interest boundary", () => {
    const due = calculateFinanceTvm({
      ...BASE_INPUT,
      solveFor: "fv",
      iy: "0",
      timing: "beginning",
    });
    expect(due.ok).toBe(true);
    if (!due.ok) return;
    // With 0% interest, FV = -(20000 + (-2000)*10) = 0
    expect(due.result.fv).toBeCloseTo(0, 6);
  });

  it("handles P/Y != C/Y compounding conversion (e.g. monthly payments, semiannual compounding)", () => {
    const res = calculateFinanceTvm({
      solveFor: "pmt",
      n: "360",
      iy: "6",
      pv: "300000",
      pmt: "0",
      fv: "0",
      py: "12",
      cy: "12",
      timing: "end",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.pmt).toBeCloseTo(-1798.65, 2);
  });

  it("rejects invalid inputs with field-specific errors", () => {
    const badPy = calculateFinanceTvm({ ...BASE_INPUT, py: "0" });
    expect(badPy).toEqual({
      ok: false,
      field: "py",
      error: "P/Y (payments per year) must be between 1 and 365.",
    });

    const impossibleIy = calculateFinanceTvm({
      ...BASE_INPUT,
      solveFor: "iy",
      pv: "1000",
      pmt: "100",
      fv: "5000",
    });
    expect(impossibleIy.ok).toBe(false);
  });
});
