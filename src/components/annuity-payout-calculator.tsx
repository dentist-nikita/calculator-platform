"use client";

import { useMemo, useState } from "react";
import {
  calculateAnnuityPayout,
  formatCurrency,
  PAYOUT_FREQUENCY_PERIODS,
  type AnnuityPayoutField,
  type AnnuityPayoutInput,
  type AnnuityPayoutMode,
  type PayoutFrequency,
} from "@/lib/calculators/annuity-payout-calculator";

const INITIAL_INPUT: AnnuityPayoutInput = {
  mode: "fixed-years",
  startingPrincipal: "500000",
  interestRate: "6",
  yearsToPayout: "10",
  payoutAmount: "5000",
  payoutFrequency: "monthly",
};

export function AnnuityPayoutCalculator() {
  const [form, setForm] = useState<AnnuityPayoutInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateAnnuityPayout(form), [form]);

  function updateField<K extends AnnuityPayoutField>(key: K, value: AnnuityPayoutInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: AnnuityPayoutField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;
  const freqLabel = PAYOUT_FREQUENCY_PERIODS[form.payoutFrequency].label.toLowerCase();

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="annuity-payout-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">ANNUITY DECUMULATION · PAYOUT SCHEDULE</p>
          <h2 id="annuity-payout-heading">Calculate fixed-term payouts or withdrawal duration</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge"><span aria-hidden="true">●</span> Calculated on this device</span>
          <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_INPUT)}>
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="Payout calculation mode">
        {(
          [
            { id: "fixed-years", label: "Fixed payout length (solve for payment)" },
            { id: "fixed-payout", label: "Fixed payout amount (solve for duration)" },
          ] as { id: AnnuityPayoutMode; label: string }[]
        ).map((mode) => (
          <button
            key={mode.id}
            type="button"
            className={`mode-picker__button${form.mode === mode.id ? " is-active" : ""}`}
            aria-pressed={form.mode === mode.id}
            onClick={() => updateField("mode", mode.id)}
          >
            {mode.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Starting annuity principal ($1 to $100,000,000)." htmlFor="ap-startingPrincipal">
                Starting Principal ($)
              </label>
              <span className="sr-only" id="ap-startingPrincipal-hint">
                Starting annuity principal ($1 to $100,000,000).
              </span>
              <div className={`number-input${fieldError("startingPrincipal") ? " has-error" : ""}`}>
                <input
                  id="ap-startingPrincipal"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.startingPrincipal}
                  aria-describedby={`ap-startingPrincipal-hint${fieldError("startingPrincipal") ? " ap-startingPrincipal-error" : ""}`}
                  aria-invalid={fieldError("startingPrincipal") ? true : undefined}
                  onChange={(e) => updateField("startingPrincipal", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("startingPrincipal") && (
                <p className="field__error" id="ap-startingPrincipal-error" role="alert">
                  {fieldError("startingPrincipal")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Annual interest or investment return rate (0% to 50%)." htmlFor="ap-interestRate">
                Interest / Return Rate (%)
              </label>
              <span className="sr-only" id="ap-interestRate-hint">
                Annual interest or investment return rate (0% to 50%).
              </span>
              <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                <input
                  id="ap-interestRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.interestRate}
                  aria-describedby={`ap-interestRate-hint${fieldError("interestRate") ? " ap-interestRate-error" : ""}`}
                  aria-invalid={fieldError("interestRate") ? true : undefined}
                  onChange={(e) => updateField("interestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("interestRate") && (
                <p className="field__error" id="ap-interestRate-error" role="alert">
                  {fieldError("interestRate")}
                </p>
              )}
            </div>

            {form.mode === "fixed-years" ? (
              <div className="field">
                <label title="Number of years to receive payouts (0.1 to 100)." htmlFor="ap-yearsToPayout">
                  Years to Payout
                </label>
                <span className="sr-only" id="ap-yearsToPayout-hint">
                  Number of years to receive payouts (0.1 to 100).
                </span>
                <div className={`number-input${fieldError("yearsToPayout") ? " has-error" : ""}`}>
                  <input
                    id="ap-yearsToPayout"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.yearsToPayout}
                    aria-describedby={`ap-yearsToPayout-hint${fieldError("yearsToPayout") ? " ap-yearsToPayout-error" : ""}`}
                    aria-invalid={fieldError("yearsToPayout") ? true : undefined}
                    onChange={(e) => updateField("yearsToPayout", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">yr</span>
                </div>
                {fieldError("yearsToPayout") && (
                  <p className="field__error" id="ap-yearsToPayout-error" role="alert">
                    {fieldError("yearsToPayout")}
                  </p>
                )}
              </div>
            ) : (
              <div className="field">
                <label title="Desired withdrawal amount per payout period ($1 to $10,000,000)." htmlFor="ap-payoutAmount">
                  Payout Amount ($/period)
                </label>
                <span className="sr-only" id="ap-payoutAmount-hint">
                  Desired withdrawal amount per payout period ($1 to $10,000,000).
                </span>
                <div className={`number-input${fieldError("payoutAmount") ? " has-error" : ""}`}>
                  <input
                    id="ap-payoutAmount"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.payoutAmount}
                    aria-describedby={`ap-payoutAmount-hint${fieldError("payoutAmount") ? " ap-payoutAmount-error" : ""}`}
                    aria-invalid={fieldError("payoutAmount") ? true : undefined}
                    onChange={(e) => updateField("payoutAmount", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("payoutAmount") && (
                  <p className="field__error" id="ap-payoutAmount-error" role="alert">
                    {fieldError("payoutAmount")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label title="How often payouts are distributed each year." htmlFor="ap-payoutFrequency">
                Payout Frequency
              </label>
              <span className="sr-only" id="ap-payoutFrequency-hint">
                How often payouts are distributed each year.
              </span>
              <div className="number-input">
                <select
                  id="ap-payoutFrequency"
                  value={form.payoutFrequency}
                  aria-describedby="ap-payoutFrequency-hint"
                  onChange={(e) => updateField("payoutFrequency", e.target.value as PayoutFrequency)}
                >
                  {(Object.keys(PAYOUT_FREQUENCY_PERIODS) as PayoutFrequency[]).map((key) => (
                    <option key={key} value={key}>
                      {PAYOUT_FREQUENCY_PERIODS[key].label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                {res.mode === "fixed-years" ? (
                  <>
                    <p className="answer-panel__label">PAYOUT PER PERIOD ({freqLabel.toUpperCase()})</p>
                    <p className="answer-panel__value">{formatCurrency(res.payoutPerPeriod)}</p>
                    <p className="answer-panel__explanation">
                      Equals {formatCurrency(res.annualPayout)} per year over {res.yearsToPayout?.toFixed(1)} years
                      ({res.totalPeriods} total payouts).
                    </p>
                  </>
                ) : (
                  <>
                    <p className="answer-panel__label">PAYOUT DURATION</p>
                    <p className="answer-panel__value">
                      {res.lastsIndefinitely
                        ? "Indefinite (Perpetuity)"
                        : `${(res.yearsToPayout ?? 0).toFixed(1)} years`}
                    </p>
                    <p className="answer-panel__explanation">
                      {res.lastsIndefinitely
                        ? `Your ${formatCurrency(res.payoutPerPeriod)} ${freqLabel} payout is less than or equal to periodic interest, so principal never depletes.`
                        : `Supports ${Math.round(res.totalPeriods ?? 0)} ${freqLabel} payouts of ${formatCurrency(res.payoutPerPeriod)}.`}
                    </p>
                  </>
                )}
              </div>
              <p className="formula-caption">
                <span>Formula</span> P = PV · i ÷ [1 − (1 + i)^(−N)] · i = r ÷ m
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Annual Payout</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.annualPayout)}</strong>
                  <span className="mortgage-stat__sub">{res.periodsPerYear} payouts / year</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Payouts</span>
                  <strong className="mortgage-stat__value">
                    {res.totalPayout !== null ? formatCurrency(res.totalPayout) : "Perpetual"}
                  </strong>
                  <span className="mortgage-stat__sub">Starting principal: {formatCurrency(res.startingPrincipal)}</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Interest Earned</span>
                  <strong className="mortgage-stat__value">
                    {res.totalInterestEarned !== null ? formatCurrency(res.totalInterestEarned) : "Ongoing"}
                  </strong>
                  <span className="mortgage-stat__sub">At {res.interestRate}% nominal annual rate</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid annuity payout details to calculate."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && res.schedule.length > 0 && (
        <details className="mortgage-disclosure" style={{ marginTop: "18px" }}>
          <summary>
            Annual Payout Schedule ({res.schedule.length} {res.lastsIndefinitely ? "years preview" : "years"})
          </summary>
          <div className="mortgage-disclosure__body">
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Starting Balance</th>
                    <th>Annual Payout</th>
                    <th>Interest Earned</th>
                    <th>Ending Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {res.schedule.map((row) => (
                    <tr key={row.year}>
                      <td>{row.year}</td>
                      <td>{formatCurrency(row.startingBalance)}</td>
                      <td>{formatCurrency(row.annualPayout)}</td>
                      <td>{formatCurrency(row.interestEarned)}</td>
                      <td>{formatCurrency(row.endingBalance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </details>
      )}
    </section>
  );
}
