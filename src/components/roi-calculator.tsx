"use client";

import { useMemo, useState } from "react";
import {
  calculateRoi,
  formatCurrency,
  type RoiCalculatorInput,
  type RoiField,
  type RoiTimeMode,
} from "@/lib/calculators/roi-calculator";

const INITIAL_INPUT: RoiCalculatorInput = {
  amountInvested: "1000",
  amountReturned: "2000",
  timeMode: "length",
  investmentLength: "2.5",
  startDate: "2026-12-01",
  endDate: "2030-12-31",
};

const TIME_MODE_LABELS: Record<RoiTimeMode, string> = {
  length: "Use Investment Length",
  dates: "Use Exact Dates",
};

export function RoiCalculator() {
  const [form, setForm] = useState<RoiCalculatorInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateRoi(form), [form]);

  function updateField<K extends RoiField>(key: K, value: RoiCalculatorInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: RoiField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="roi-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">INVESTMENT TOOL · SIMPLE &amp; ANNUALIZED ROI</p>
          <h2 id="roi-calculator-heading">Measure total &amp; annualized return</h2>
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

      <div className="mode-picker" role="group" aria-label="Investment duration input mode">
        {(Object.keys(TIME_MODE_LABELS) as RoiTimeMode[]).map((modeKey) => (
          <button
            key={modeKey}
            type="button"
            className={`mode-picker__button${form.timeMode === modeKey ? " is-active" : ""}`}
            aria-pressed={form.timeMode === modeKey}
            onClick={() => updateField("timeMode", modeKey)}
          >
            {TIME_MODE_LABELS[modeKey]}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Initial capital invested." htmlFor="roi-amountInvested">
                Amount Invested ($)
              </label>
              <span className="sr-only" id="roi-amountInvested-hint">
                Enter the initial amount invested in US dollars, greater than zero.
              </span>
              <div className={`number-input${fieldError("amountInvested") ? " has-error" : ""}`}>
                <input
                  id="roi-amountInvested"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.amountInvested}
                  aria-describedby={`roi-amountInvested-hint${fieldError("amountInvested") ? " roi-amountInvested-error" : ""}`}
                  aria-invalid={fieldError("amountInvested") ? true : undefined}
                  onChange={(e) => updateField("amountInvested", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("amountInvested") && (
                <p className="field__error" id="roi-amountInvested-error" role="alert">
                  {fieldError("amountInvested")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Ending value or total amount returned." htmlFor="roi-amountReturned">
                Amount Returned ($)
              </label>
              <span className="sr-only" id="roi-amountReturned-hint">
                Enter the ending investment value or amount returned in US dollars.
              </span>
              <div className={`number-input${fieldError("amountReturned") ? " has-error" : ""}`}>
                <input
                  id="roi-amountReturned"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.amountReturned}
                  aria-describedby={`roi-amountReturned-hint${fieldError("amountReturned") ? " roi-amountReturned-error" : ""}`}
                  aria-invalid={fieldError("amountReturned") ? true : undefined}
                  onChange={(e) => updateField("amountReturned", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("amountReturned") && (
                <p className="field__error" id="roi-amountReturned-error" role="alert">
                  {fieldError("amountReturned")}
                </p>
              )}
            </div>

            {form.timeMode === "length" ? (
              <div className="field">
                <label title="Total holding period in years." htmlFor="roi-investmentLength">
                  Investment Length (Years)
                </label>
                <span className="sr-only" id="roi-investmentLength-hint">
                  Enter the investment holding period in years, e.g. 2.5.
                </span>
                <div className={`number-input${fieldError("investmentLength") ? " has-error" : ""}`}>
                  <input
                    id="roi-investmentLength"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.investmentLength}
                    aria-describedby={`roi-investmentLength-hint${fieldError("investmentLength") ? " roi-investmentLength-error" : ""}`}
                    aria-invalid={fieldError("investmentLength") ? true : undefined}
                    onChange={(e) => updateField("investmentLength", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">yr</span>
                </div>
                {fieldError("investmentLength") && (
                  <p className="field__error" id="roi-investmentLength-error" role="alert">
                    {fieldError("investmentLength")}
                  </p>
                )}
              </div>
            ) : (
              <>
                <div className="field">
                  <label title="Investment start date." htmlFor="roi-startDate">
                    From Date
                  </label>
                  <span className="sr-only" id="roi-startDate-hint">
                    Enter the investment start date in YYYY-MM-DD format.
                  </span>
                  <div className={`number-input${fieldError("startDate") ? " has-error" : ""}`}>
                    <input
                      id="roi-startDate"
                      type="date"
                      maxLength={32}
                      value={form.startDate}
                      aria-describedby={`roi-startDate-hint${fieldError("startDate") ? " roi-startDate-error" : ""}`}
                      aria-invalid={fieldError("startDate") ? true : undefined}
                      onChange={(e) => updateField("startDate", e.target.value)}
                    />
                  </div>
                  {fieldError("startDate") && (
                    <p className="field__error" id="roi-startDate-error" role="alert">
                      {fieldError("startDate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Investment end date." htmlFor="roi-endDate">
                    To Date
                  </label>
                  <span className="sr-only" id="roi-endDate-hint">
                    Enter the investment end date in YYYY-MM-DD format.
                  </span>
                  <div className={`number-input${fieldError("endDate") ? " has-error" : ""}`}>
                    <input
                      id="roi-endDate"
                      type="date"
                      maxLength={32}
                      value={form.endDate}
                      aria-describedby={`roi-endDate-hint${fieldError("endDate") ? " roi-endDate-error" : ""}`}
                      aria-invalid={fieldError("endDate") ? true : undefined}
                      onChange={(e) => updateField("endDate", e.target.value)}
                    />
                  </div>
                  {fieldError("endDate") && (
                    <p className="field__error" id="roi-endDate-error" role="alert">
                      {fieldError("endDate")}
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">RETURN ON INVESTMENT (ROI)</p>
                <p className="answer-panel__value">{res.simpleRoiPercent.toFixed(2)}%</p>
                <p className="answer-panel__explanation">
                  Annualized ROI: <strong>{res.annualizedRoiPercent.toFixed(2)}%</strong>/yr over{" "}
                  {res.durationYears.toFixed(2)} years
                  {res.durationDays !== null ? ` (${res.durationDays.toLocaleString("en-US")} days)` : ""}.
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> Annualized ROI = (Returned ÷ Invested)^(1 ÷ t) − 1
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Investment Gain / Loss</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.investmentGain)}</strong>
                  <span className="mortgage-stat__sub">
                    {formatCurrency(res.amountReturned)} returned vs {formatCurrency(res.amountInvested)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Annualized ROI (CAGR)</span>
                  <strong className="mortgage-stat__value">{res.annualizedRoiPercent.toFixed(2)}%</strong>
                  <span className="mortgage-stat__sub">Compound annual return</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Investment Length</span>
                  <strong className="mortgage-stat__value">{res.durationYears.toFixed(2)} yr</strong>
                  <span className="mortgage-stat__sub">
                    {res.durationDays !== null ? `${res.durationDays.toLocaleString("en-US")} calendar days` : "Entered duration"}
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
