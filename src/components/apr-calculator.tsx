"use client";

import { useMemo, useState } from "react";
import {
  calculateApr,
  COMPOUNDING_LABELS,
  formatCurrency,
  PAYBACK_LABELS,
  type AprCalculatorInput,
  type AprField,
  type AprMode,
  type CompoundingFrequency,
  type PaybackFrequency,
} from "@/lib/calculators/apr-calculator";

const INITIAL_INPUT: AprCalculatorInput = {
  mode: "general",
  loanAmount: "100000",
  termYears: "10",
  termMonths: "0",
  interestRate: "6",
  compounding: "monthly",
  payback: "monthly",
  loanedFees: "0",
  upfrontFees: "2500",
  houseValue: "350000",
  downPaymentPercent: "20",
  mortgageTermYears: "30",
  mortgageInterestRate: "6.2",
  loanFees: "3500",
  points: "0.5",
  pmiAnnual: "0",
};

const MODE_LABELS: Record<AprMode, string> = {
  general: "General APR",
  mortgage: "Mortgage APR",
};

const SELECT_STYLE = {
  width: "100%",
  height: "100%",
  border: 0,
  background: "transparent",
  padding: "0 12px",
  fontSize: "15px",
  color: "#23332d",
} as const;

export function AprCalculator() {
  const [form, setForm] = useState<AprCalculatorInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateApr(form), [form]);

  function updateField<K extends AprField>(key: K, value: AprCalculatorInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: AprField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="apr-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">APR TOOL · FEES, POINTS &amp; EFFECTIVE RATE</p>
          <h2 id="apr-calculator-heading">Calculate real Annual Percentage Rate</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
          <button
            type="button"
            className="reset-btn"
            onClick={() => setForm(INITIAL_INPUT)}
          >
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="APR calculator mode">
        {(Object.keys(MODE_LABELS) as AprMode[]).map((modeKey) => (
          <button
            key={modeKey}
            type="button"
            className={`mode-picker__button${form.mode === modeKey ? " is-active" : ""}`}
            aria-pressed={form.mode === modeKey}
            onClick={() => updateField("mode", modeKey)}
          >
            {MODE_LABELS[modeKey]}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          {form.mode === "general" ? (
            <div className="input-grid">
              <div className="field">
                <label title="Nominal principal amount borrowed." htmlFor="apr-loanAmount">
                  Loan Amount ($)
                </label>
                <span className="sr-only" id="apr-loanAmount-hint">
                  Enter the nominal loan principal in US dollars.
                </span>
                <div className={`number-input${fieldError("loanAmount") ? " has-error" : ""}`}>
                  <input
                    id="apr-loanAmount"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.loanAmount}
                    aria-describedby={`apr-loanAmount-hint${fieldError("loanAmount") ? " apr-loanAmount-error" : ""}`}
                    aria-invalid={fieldError("loanAmount") ? true : undefined}
                    onChange={(e) => updateField("loanAmount", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("loanAmount") && (
                  <p className="field__error" id="apr-loanAmount-error" role="alert">
                    {fieldError("loanAmount")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Whole years in the loan term." htmlFor="apr-termYears">
                  Loan Term (Years)
                </label>
                <span className="sr-only" id="apr-termYears-hint">
                  Enter whole years for the loan term, from 0 to 100.
                </span>
                <div className={`number-input${fieldError("termYears") ? " has-error" : ""}`}>
                  <input
                    id="apr-termYears"
                    type="text"
                    inputMode="numeric"
                    maxLength={32}
                    value={form.termYears}
                    aria-describedby={`apr-termYears-hint${fieldError("termYears") ? " apr-termYears-error" : ""}`}
                    aria-invalid={fieldError("termYears") ? true : undefined}
                    onChange={(e) => updateField("termYears", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">yr</span>
                </div>
                {fieldError("termYears") && (
                  <p className="field__error" id="apr-termYears-error" role="alert">
                    {fieldError("termYears")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Additional months beyond whole years." htmlFor="apr-termMonths">
                  Additional Months
                </label>
                <span className="sr-only" id="apr-termMonths-hint">
                  Enter additional months from 0 to 1199.
                </span>
                <div className={`number-input${fieldError("termMonths") ? " has-error" : ""}`}>
                  <input
                    id="apr-termMonths"
                    type="text"
                    inputMode="numeric"
                    maxLength={32}
                    value={form.termMonths}
                    aria-describedby={`apr-termMonths-hint${fieldError("termMonths") ? " apr-termMonths-error" : ""}`}
                    aria-invalid={fieldError("termMonths") ? true : undefined}
                    onChange={(e) => updateField("termMonths", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">mo</span>
                </div>
                {fieldError("termMonths") && (
                  <p className="field__error" id="apr-termMonths-error" role="alert">
                    {fieldError("termMonths")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Contract note interest rate before fees." htmlFor="apr-interestRate">
                  Interest Rate (% Nominal)
                </label>
                <span className="sr-only" id="apr-interestRate-hint">
                  Enter the nominal annual interest rate percentage from 0 to 100.
                </span>
                <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                  <input
                    id="apr-interestRate"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.interestRate}
                    aria-describedby={`apr-interestRate-hint${fieldError("interestRate") ? " apr-interestRate-error" : ""}`}
                    aria-invalid={fieldError("interestRate") ? true : undefined}
                    onChange={(e) => updateField("interestRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("interestRate") && (
                  <p className="field__error" id="apr-interestRate-error" role="alert">
                    {fieldError("interestRate")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Fees added to the loan balance and repaid over time." htmlFor="apr-loanedFees">
                  Loaned Fees ($)
                </label>
                <span className="sr-only" id="apr-loanedFees-hint">
                  Enter fees rolled into the loan principal in US dollars.
                </span>
                <div className={`number-input${fieldError("loanedFees") ? " has-error" : ""}`}>
                  <input
                    id="apr-loanedFees"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.loanedFees}
                    aria-describedby={`apr-loanedFees-hint${fieldError("loanedFees") ? " apr-loanedFees-error" : ""}`}
                    aria-invalid={fieldError("loanedFees") ? true : undefined}
                    onChange={(e) => updateField("loanedFees", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("loanedFees") && (
                  <p className="field__error" id="apr-loanedFees-error" role="alert">
                    {fieldError("loanedFees")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Prepaid finance charges deducted from loan proceeds at closing." htmlFor="apr-upfrontFees">
                  Upfront Fees ($)
                </label>
                <span className="sr-only" id="apr-upfrontFees-hint">
                  Enter upfront origination or closing fees paid out of pocket in US dollars.
                </span>
                <div className={`number-input${fieldError("upfrontFees") ? " has-error" : ""}`}>
                  <input
                    id="apr-upfrontFees"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.upfrontFees}
                    aria-describedby={`apr-upfrontFees-hint${fieldError("upfrontFees") ? " apr-upfrontFees-error" : ""}`}
                    aria-invalid={fieldError("upfrontFees") ? true : undefined}
                    onChange={(e) => updateField("upfrontFees", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("upfrontFees") && (
                  <p className="field__error" id="apr-upfrontFees-error" role="alert">
                    {fieldError("upfrontFees")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="How often nominal interest compounds." htmlFor="apr-compounding">
                  Compounding
                </label>
                <span className="sr-only" id="apr-compounding-hint">
                  Select how often nominal interest compounds.
                </span>
                <div className="number-input">
                  <select
                    id="apr-compounding"
                    style={SELECT_STYLE}
                    value={form.compounding}
                    aria-describedby="apr-compounding-hint"
                    onChange={(e) => updateField("compounding", e.target.value as CompoundingFrequency)}
                  >
                    {(Object.keys(COMPOUNDING_LABELS) as CompoundingFrequency[]).map((key) => (
                      <option key={key} value={key}>
                        {COMPOUNDING_LABELS[key]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field">
                <label title="How often scheduled loan payments are made." htmlFor="apr-payback">
                  Pay Back
                </label>
                <span className="sr-only" id="apr-payback-hint">
                  Select how often scheduled payments are made.
                </span>
                <div className="number-input">
                  <select
                    id="apr-payback"
                    style={SELECT_STYLE}
                    value={form.payback}
                    aria-describedby="apr-payback-hint"
                    onChange={(e) => updateField("payback", e.target.value as PaybackFrequency)}
                  >
                    {(Object.keys(PAYBACK_LABELS) as PaybackFrequency[]).map((key) => (
                      <option key={key} value={key}>
                        {PAYBACK_LABELS[key]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          ) : (
            <div className="input-grid">
              <div className="field">
                <label title="Purchase price or appraised value of the home." htmlFor="apr-houseValue">
                  Home Price ($)
                </label>
                <span className="sr-only" id="apr-houseValue-hint">
                  Enter the home purchase price in US dollars.
                </span>
                <div className={`number-input${fieldError("houseValue") ? " has-error" : ""}`}>
                  <input
                    id="apr-houseValue"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.houseValue}
                    aria-describedby={`apr-houseValue-hint${fieldError("houseValue") ? " apr-houseValue-error" : ""}`}
                    aria-invalid={fieldError("houseValue") ? true : undefined}
                    onChange={(e) => updateField("houseValue", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("houseValue") && (
                  <p className="field__error" id="apr-houseValue-error" role="alert">
                    {fieldError("houseValue")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Percentage of home price paid upfront." htmlFor="apr-downPaymentPercent">
                  Down Payment (%)
                </label>
                <span className="sr-only" id="apr-downPaymentPercent-hint">
                  Enter the down payment percentage from 0 to less than 100.
                </span>
                <div className={`number-input${fieldError("downPaymentPercent") ? " has-error" : ""}`}>
                  <input
                    id="apr-downPaymentPercent"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.downPaymentPercent}
                    aria-describedby={`apr-downPaymentPercent-hint${fieldError("downPaymentPercent") ? " apr-downPaymentPercent-error" : ""}`}
                    aria-invalid={fieldError("downPaymentPercent") ? true : undefined}
                    onChange={(e) => updateField("downPaymentPercent", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("downPaymentPercent") && (
                  <p className="field__error" id="apr-downPaymentPercent-error" role="alert">
                    {fieldError("downPaymentPercent")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Mortgage amortization length in years." htmlFor="apr-mortgageTermYears">
                  Loan Term (Years)
                </label>
                <span className="sr-only" id="apr-mortgageTermYears-hint">
                  Enter mortgage term in whole years from 1 to 50.
                </span>
                <div className={`number-input${fieldError("mortgageTermYears") ? " has-error" : ""}`}>
                  <input
                    id="apr-mortgageTermYears"
                    type="text"
                    inputMode="numeric"
                    maxLength={32}
                    value={form.mortgageTermYears}
                    aria-describedby={`apr-mortgageTermYears-hint${fieldError("mortgageTermYears") ? " apr-mortgageTermYears-error" : ""}`}
                    aria-invalid={fieldError("mortgageTermYears") ? true : undefined}
                    onChange={(e) => updateField("mortgageTermYears", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">yr</span>
                </div>
                {fieldError("mortgageTermYears") && (
                  <p className="field__error" id="apr-mortgageTermYears-error" role="alert">
                    {fieldError("mortgageTermYears")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Contract note interest rate." htmlFor="apr-mortgageInterestRate">
                  Interest Rate (% Note)
                </label>
                <span className="sr-only" id="apr-mortgageInterestRate-hint">
                  Enter the mortgage note interest rate percentage from 0 to 100.
                </span>
                <div className={`number-input${fieldError("mortgageInterestRate") ? " has-error" : ""}`}>
                  <input
                    id="apr-mortgageInterestRate"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.mortgageInterestRate}
                    aria-describedby={`apr-mortgageInterestRate-hint${fieldError("mortgageInterestRate") ? " apr-mortgageInterestRate-error" : ""}`}
                    aria-invalid={fieldError("mortgageInterestRate") ? true : undefined}
                    onChange={(e) => updateField("mortgageInterestRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("mortgageInterestRate") && (
                  <p className="field__error" id="apr-mortgageInterestRate-error" role="alert">
                    {fieldError("mortgageInterestRate")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Origination, underwriting, and lender closing fees." htmlFor="apr-loanFees">
                  Loan Fees ($)
                </label>
                <span className="sr-only" id="apr-loanFees-hint">
                  Enter upfront lender closing and origination fees in US dollars.
                </span>
                <div className={`number-input${fieldError("loanFees") ? " has-error" : ""}`}>
                  <input
                    id="apr-loanFees"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.loanFees}
                    aria-describedby={`apr-loanFees-hint${fieldError("loanFees") ? " apr-loanFees-error" : ""}`}
                    aria-invalid={fieldError("loanFees") ? true : undefined}
                    onChange={(e) => updateField("loanFees", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("loanFees") && (
                  <p className="field__error" id="apr-loanFees-error" role="alert">
                    {fieldError("loanFees")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Discount points paid upfront (1 point = 1% of loan amount)." htmlFor="apr-points">
                  Discount Points (%)
                </label>
                <span className="sr-only" id="apr-points-hint">
                  Enter discount points as a percentage of the loan amount from 0 to 20.
                </span>
                <div className={`number-input${fieldError("points") ? " has-error" : ""}`}>
                  <input
                    id="apr-points"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.points}
                    aria-describedby={`apr-points-hint${fieldError("points") ? " apr-points-error" : ""}`}
                    aria-invalid={fieldError("points") ? true : undefined}
                    onChange={(e) => updateField("points", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">pts</span>
                </div>
                {fieldError("points") && (
                  <p className="field__error" id="apr-points-error" role="alert">
                    {fieldError("points")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Annual private mortgage insurance cost if down payment is below 20%." htmlFor="apr-pmiAnnual">
                  Annual PMI ($/yr)
                </label>
                <span className="sr-only" id="apr-pmiAnnual-hint">
                  Enter annual private mortgage insurance in US dollars per year.
                </span>
                <div className={`number-input${fieldError("pmiAnnual") ? " has-error" : ""}`}>
                  <input
                    id="apr-pmiAnnual"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.pmiAnnual}
                    aria-describedby={`apr-pmiAnnual-hint${fieldError("pmiAnnual") ? " apr-pmiAnnual-error" : ""}`}
                    aria-invalid={fieldError("pmiAnnual") ? true : undefined}
                    onChange={(e) => updateField("pmiAnnual", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">/yr</span>
                </div>
                {fieldError("pmiAnnual") && (
                  <p className="field__error" id="apr-pmiAnnual-error" role="alert">
                    {fieldError("pmiAnnual")}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">REAL APR (EFFECTIVE)</p>
                <p className="answer-panel__value">{res.realAprPercent.toFixed(3)}%</p>
                <p className="answer-panel__explanation">
                  Compared to {res.nominalRatePercent.toFixed(3)}% nominal rate across{" "}
                  {res.totalPaymentsCount} payments of {formatCurrency(res.periodicPayment)}.
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> Net Financed = Σ P ÷ (1 + APR ÷ m)^k
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Loan Amount</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.loanAmount)}</strong>
                  <span className="mortgage-stat__sub">
                    Net financed: {formatCurrency(res.netAmountFinanced)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Upfront Fees &amp; Points</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.upfrontCharges)}</strong>
                  <span className="mortgage-stat__sub">
                    {res.loanedFees > 0 ? `Plus ${formatCurrency(res.loanedFees)} loaned` : "Deducted from proceeds"}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total of {res.totalPaymentsCount} Payments</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.totalPayments)}</strong>
                  <span className="mortgage-stat__sub">
                    Finance charge: {formatCurrency(res.totalInterestAndFees)}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">{!calculation.ok ? calculation.error : ""}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
