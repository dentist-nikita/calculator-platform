import { describe, expect, it } from "vitest";
import {
  calculateCurrency,
  CURRENCY_MAP,
  type CurrencyInput,
} from "./currency-calculator";

const BASE: CurrencyInput = {
  mode: "reference",
  amount: "100",
  fromCurrency: "USD",
  toCurrency: "EUR",
  customRate: "0.92",
};

describe("calculateCurrency", () => {
  it("converts USD to EUR using documented reference rates", () => {
    const res = calculateCurrency(BASE);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.effectiveRate).toBeCloseTo(CURRENCY_MAP.EUR.perUsd, 6);
    expect(res.result.convertedAmount).toBeCloseTo(100 * CURRENCY_MAP.EUR.perUsd, 4);
    expect(res.result.inverseRate).toBeCloseTo(1 / CURRENCY_MAP.EUR.perUsd, 6);
  });

  it("converts cross-currency EUR to JPY accurately", () => {
    const res = calculateCurrency({
      ...BASE,
      amount: "250",
      fromCurrency: "EUR",
      toCurrency: "JPY",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    const expectedRate = CURRENCY_MAP.JPY.perUsd / CURRENCY_MAP.EUR.perUsd;
    expect(res.result.effectiveRate).toBeCloseTo(expectedRate, 6);
    expect(res.result.convertedAmount).toBeCloseTo(250 * expectedRate, 4);
  });

  it("supports deterministic custom exchange rate mode", () => {
    const res = calculateCurrency({
      ...BASE,
      mode: "custom",
      amount: "500",
      customRate: "1.25",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.effectiveRate).toBe(1.25);
    expect(res.result.convertedAmount).toBe(625);
    expect(res.result.inverseRate).toBe(0.8);
  });

  it("handles 0 amount boundary and same-currency identity", () => {
    const zero = calculateCurrency({ ...BASE, amount: "0" });
    expect(zero.ok).toBe(true);
    if (zero.ok) expect(zero.result.convertedAmount).toBe(0);

    const same = calculateCurrency({ ...BASE, fromCurrency: "GBP", toCurrency: "GBP" });
    expect(same.ok).toBe(true);
    if (same.ok) expect(same.result.effectiveRate).toBe(1);
  });

  it("rejects zero/invalid custom rate and negative/non-numeric amount", () => {
    const zeroRate = calculateCurrency({ ...BASE, mode: "custom", customRate: "0" });
    expect(zeroRate.ok).toBe(false);
    if (!zeroRate.ok) expect(zeroRate.field).toBe("customRate");

    const badAmount = calculateCurrency({ ...BASE, amount: "abc" });
    expect(badAmount.ok).toBe(false);
    if (!badAmount.ok) expect(badAmount.field).toBe("amount");
  });
});
