"use client";

import { useMemo, useState } from "react";
import {
  calculateBond,
  formatCurrency,
  type BondCouponUnit,
  type BondDayCount,
  type BondField,
  type BondFrequency,
  type BondInput,
  type BondMode,
  type BondSolveFor,
} from "@/lib/calculators/bond-calculator";

const INITIAL_INPUT: BondInput = {
  mode: "solve",
  solveFor: "price",
  bondPrice: "97.33",
  faceValue: "100",
  yieldToMaturity: "6",
  yearsToMaturity: "3",
  couponValue: "5",
  couponUnit: "%",
  couponFrequency: "annually",
  settlementDate: "2026-12-01",
  maturityDate: "2029-11-27",
  dayCount: "30/360",
};

export function BondCalculator() {
  const [form, setForm] = useState<BondInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateBond(form), [form]);

  function updateField<K extends keyof BondInput>(key: K, value: BondInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: BondField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="bond-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">FIXED INCOME · BOND PRICING, YTM &amp; ACCRUED INTEREST</p>
          <h2 id="bond-heading">Calculate bond price, yield to maturity, and dirty price</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
          <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_INPUT)}>
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="Bond calculation mode">
        <button
          type="button"
          aria-pressed={form.mode === "solve"}
          onClick={() => updateField("mode", "solve" as BondMode)}
        >
          Price / Yield / Maturity
        </button>
        <button
          type="button"
          aria-pressed={form.mode === "dirty"}
          onClick={() => updateField("mode", "dirty" as BondMode)}
        >
          Clean &amp; Dirty Price (Dates)
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {form.mode === "solve" && (
              <div className="field">
                <label title="Choose which bond parameter to solve for." htmlFor="bond-solveFor">
                  Solve For
                </label>
                <span className="sr-only" id="bond-solveFor-hint">
                  Select whether to solve for bond price, yield to maturity, or time to maturity.
                </span>
                <div className="number-input">
                  <select
                    id="bond-solveFor"
                    aria-describedby="bond-solveFor-hint"
                    value={form.solveFor}
                    onChange={(e) => updateField("solveFor", e.target.value as BondSolveFor)}
                  >
                    <option value="price">Bond Price ($)</option>
                    <option value="yield">Yield to Maturity (%)</option>
                    <option value="years">Time to Maturity (Years)</option>
                  </select>
                </div>
              </div>
            )}

            <div className="field">
              <label title="Par or face value repaid at bond maturity (often $100 or $1,000)." htmlFor="bond-faceValue">
                Face Value ($)
              </label>
              <span className="sr-only" id="bond-faceValue-hint">
                Bond face or par value in US dollars.
              </span>
              <div className={`number-input${fieldError("faceValue") ? " has-error" : ""}`}>
                <input
                  id="bond-faceValue"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.faceValue}
                  aria-describedby={`bond-faceValue-hint${fieldError("faceValue") ? " bond-faceValue-error" : ""}`}
                  aria-invalid={fieldError("faceValue") ? true : undefined}
                  onChange={(e) => updateField("faceValue", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("faceValue") && (
                <p className="field__error" id="bond-faceValue-error" role="alert">
                  {fieldError("faceValue")}
                </p>
              )}
            </div>

            {form.mode === "solve" && form.solveFor !== "price" && (
              <div className="field">
                <label title="Current market price of the bond." htmlFor="bond-bondPrice">
                  Bond Price ($)
                </label>
                <span className="sr-only" id="bond-bondPrice-hint">
                  Current market bond price in US dollars.
                </span>
                <div className={`number-input${fieldError("bondPrice") ? " has-error" : ""}`}>
                  <input
                    id="bond-bondPrice"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.bondPrice}
                    aria-describedby={`bond-bondPrice-hint${fieldError("bondPrice") ? " bond-bondPrice-error" : ""}`}
                    aria-invalid={fieldError("bondPrice") ? true : undefined}
                    onChange={(e) => updateField("bondPrice", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("bondPrice") && (
                  <p className="field__error" id="bond-bondPrice-error" role="alert">
                    {fieldError("bondPrice")}
                  </p>
                )}
              </div>
            )}

            {(form.mode === "dirty" || form.solveFor !== "yield") && (
              <div className="field">
                <label title="Annualized yield to maturity (YTM) required by the market." htmlFor="bond-yieldToMaturity">
                  Yield to Maturity (%)
                </label>
                <span className="sr-only" id="bond-yieldToMaturity-hint">
                  Annualized yield to maturity percentage.
                </span>
                <div className={`number-input${fieldError("yieldToMaturity") ? " has-error" : ""}`}>
                  <input
                    id="bond-yieldToMaturity"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.yieldToMaturity}
                    aria-describedby={`bond-yieldToMaturity-hint${fieldError("yieldToMaturity") ? " bond-yieldToMaturity-error" : ""}`}
                    aria-invalid={fieldError("yieldToMaturity") ? true : undefined}
                    onChange={(e) => updateField("yieldToMaturity", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("yieldToMaturity") && (
                  <p className="field__error" id="bond-yieldToMaturity-error" role="alert">
                    {fieldError("yieldToMaturity")}
                  </p>
                )}
              </div>
            )}

            {form.mode === "solve" && form.solveFor !== "years" && (
              <div className="field">
                <label title="Remaining years until the bond matures." htmlFor="bond-yearsToMaturity">
                  Time to Maturity (Years)
                </label>
                <span className="sr-only" id="bond-yearsToMaturity-hint">
                  Remaining time to maturity in years.
                </span>
                <div className={`number-input${fieldError("yearsToMaturity") ? " has-error" : ""}`}>
                  <input
                    id="bond-yearsToMaturity"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.yearsToMaturity}
                    aria-describedby={`bond-yearsToMaturity-hint${fieldError("yearsToMaturity") ? " bond-yearsToMaturity-error" : ""}`}
                    aria-invalid={fieldError("yearsToMaturity") ? true : undefined}
                    onChange={(e) => updateField("yearsToMaturity", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">yr</span>
                </div>
                {fieldError("yearsToMaturity") && (
                  <p className="field__error" id="bond-yearsToMaturity-error" role="alert">
                    {fieldError("yearsToMaturity")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label title="Annual coupon rate (%) or annual dollar coupon ($) paid by the bond." htmlFor="bond-couponValue">
                Annual Coupon ({form.couponUnit})
              </label>
              <span className="sr-only" id="bond-couponValue-hint">
                Annual coupon rate or dollar amount.
              </span>
              <div className={`number-input${fieldError("couponValue") ? " has-error" : ""}`}>
                <input
                  id="bond-couponValue"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.couponValue}
                  aria-describedby={`bond-couponValue-hint${fieldError("couponValue") ? " bond-couponValue-error" : ""}`}
                  aria-invalid={fieldError("couponValue") ? true : undefined}
                  onChange={(e) => updateField("couponValue", e.target.value)}
                />
                <select
                  aria-label="Coupon unit"
                  value={form.couponUnit}
                  onChange={(e) => updateField("couponUnit", e.target.value as BondCouponUnit)}
                  style={{ border: 0, background: "transparent", fontWeight: 600 }}
                >
                  <option value="%">%</option>
                  <option value="$">$</option>
                </select>
              </div>
              {fieldError("couponValue") && (
                <p className="field__error" id="bond-couponValue-error" role="alert">
                  {fieldError("couponValue")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="How often coupon interest payments are distributed each year." htmlFor="bond-couponFrequency">
                Coupon Frequency
              </label>
              <span className="sr-only" id="bond-couponFrequency-hint">
                Frequency of coupon payments per year.
              </span>
              <div className="number-input">
                <select
                  id="bond-couponFrequency"
                  aria-describedby="bond-couponFrequency-hint"
                  value={form.couponFrequency}
                  onChange={(e) => updateField("couponFrequency", e.target.value as BondFrequency)}
                >
                  <option value="annually">Annually (1/yr)</option>
                  <option value="semiannually">Semiannually (2/yr)</option>
                  <option value="quarterly">Quarterly (4/yr)</option>
                  <option value="monthly">Monthly (12/yr)</option>
                </select>
              </div>
            </div>

            {form.mode === "dirty" && (
              <>
                <div className="field">
                  <label title="Trade settlement date in YYYY-MM-DD format." htmlFor="bond-settlementDate">
                    Settlement Date
                  </label>
                  <span className="sr-only" id="bond-settlementDate-hint">
                    Trade settlement date in YYYY-MM-DD format.
                  </span>
                  <div className={`number-input${fieldError("settlementDate") ? " has-error" : ""}`}>
                    <input
                      id="bond-settlementDate"
                      type="date"
                      maxLength={32}
                      value={form.settlementDate}
                      aria-describedby={`bond-settlementDate-hint${fieldError("settlementDate") ? " bond-settlementDate-error" : ""}`}
                      aria-invalid={fieldError("settlementDate") ? true : undefined}
                      onChange={(e) => updateField("settlementDate", e.target.value)}
                    />
                  </div>
                  {fieldError("settlementDate") && (
                    <p className="field__error" id="bond-settlementDate-error" role="alert">
                      {fieldError("settlementDate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Bond maturity date in YYYY-MM-DD format." htmlFor="bond-maturityDate">
                    Maturity Date
                  </label>
                  <span className="sr-only" id="bond-maturityDate-hint">
                    Bond maturity date in YYYY-MM-DD format.
                  </span>
                  <div className={`number-input${fieldError("maturityDate") ? " has-error" : ""}`}>
                    <input
                      id="bond-maturityDate"
                      type="date"
                      maxLength={32}
                      value={form.maturityDate}
                      aria-describedby={`bond-maturityDate-hint${fieldError("maturityDate") ? " bond-maturityDate-error" : ""}`}
                      aria-invalid={fieldError("maturityDate") ? true : undefined}
                      onChange={(e) => updateField("maturityDate", e.target.value)}
                    />
                  </div>
                  {fieldError("maturityDate") && (
                    <p className="field__error" id="bond-maturityDate-error" role="alert">
                      {fieldError("maturityDate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Day-count convention used to compute accrued interest." htmlFor="bond-dayCount">
                    Day-Count Convention
                  </label>
                  <span className="sr-only" id="bond-dayCount-hint">
                    Day-count convention for accrued interest.
                  </span>
                  <div className="number-input">
                    <select
                      id="bond-dayCount"
                      aria-describedby="bond-dayCount-hint"
                      value={form.dayCount}
                      onChange={(e) => updateField("dayCount", e.target.value as BondDayCount)}
                    >
                      <option value="30/360">30/360 (Corporate / Muni)</option>
                      <option value="actual/actual">Actual/Actual (Treasury)</option>
                    </select>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${res ? " answer-panel--success" : ""}`}
            aria-live="polite"
            aria-atomic="true"
          >
            {res ? (
              <>
                <p className="answer-panel__label">{res.primaryLabel}</p>
                <p className="answer-panel__value">{res.primaryValueFormatted}</p>
                <p className="formula-caption">
                  {res.mode === "dirty" ? (
                    <>
                      Dirty price: <strong>{formatCurrency(res.dirtyPrice)}</strong> · Accrued:{" "}
                      <strong>{formatCurrency(res.accruedInterest)}</strong>
                    </>
                  ) : (
                    <>
                      Status: <strong>{res.priceStatus} bond</strong> · Current yield:{" "}
                      <strong>{res.currentYieldPercent.toFixed(2)}%</strong>
                    </>
                  )}
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid bond inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>{res.mode === "dirty" ? "Dirty (Full) Price" : "Bond Price"}</span>
                <strong>{formatCurrency(res.mode === "dirty" ? res.dirtyPrice : res.price)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Yield to Maturity</span>
                <strong>{res.yieldToMaturityPercent.toFixed(3)}%</strong>
              </div>
              <div className="mortgage-stat">
                <span>Current Yield</span>
                <strong>{res.currentYieldPercent.toFixed(2)}%</strong>
              </div>
              <div className="mortgage-stat">
                <span>{res.mode === "dirty" ? "Next Coupon" : "Total Coupons"}</span>
                <strong>
                  {res.mode === "dirty" && res.nextCouponDate
                    ? res.nextCouponDate
                    : formatCurrency(res.totalCoupons)}
                </strong>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
