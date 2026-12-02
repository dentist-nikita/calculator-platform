"use client";

import { useMemo, useState } from "react";
import {
  calculateRmd,
  formatCurrency,
  type RmdField,
  type RmdInput,
} from "@/lib/calculators/rmd-calculator";

const INITIAL_INPUT: RmdInput = {
  birthYear: "1952",
  rmdYear: "2026",
  accountBalance: "500000",
  spouseSoleBeneficiary: "no",
  spouseBirthYear: "1955",
  estimatedReturn: "5",
};

export function RmdCalculator() {
  const [form, setForm] = useState<RmdInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateRmd(form), [form]);

  function updateField<K extends RmdField>(key: K, value: RmdInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: RmdField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="rmd-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">IRS PUB. 590-B · SECURE 2.0 ACT</p>
          <h2 id="rmd-heading">Calculate your Required Minimum Distribution (RMD)</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge"><span aria-hidden="true">●</span> Calculated on this device</span>
          <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_INPUT)}>
            Reset defaults
          </button>
        </div>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Your 4-digit birth year (1905 to 2005)." htmlFor="rmd-birthYear">
                Your Year of Birth
              </label>
              <span className="sr-only" id="rmd-birthYear-hint">
                Your 4-digit birth year (1905 to 2005).
              </span>
              <div className={`number-input${fieldError("birthYear") ? " has-error" : ""}`}>
                <input
                  id="rmd-birthYear"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.birthYear}
                  aria-describedby={`rmd-birthYear-hint${fieldError("birthYear") ? " rmd-birthYear-error" : ""}`}
                  aria-invalid={fieldError("birthYear") ? true : undefined}
                  onChange={(e) => updateField("birthYear", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("birthYear") && (
                <p className="field__error" id="rmd-birthYear-error" role="alert">
                  {fieldError("birthYear")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Tax year for which you are calculating the RMD (2024 to 2050)." htmlFor="rmd-rmdYear">
                RMD Distribution Year
              </label>
              <span className="sr-only" id="rmd-rmdYear-hint">
                Tax year for which you are calculating the RMD (2024 to 2050).
              </span>
              <div className={`number-input${fieldError("rmdYear") ? " has-error" : ""}`}>
                <input
                  id="rmd-rmdYear"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.rmdYear}
                  aria-describedby={`rmd-rmdYear-hint${fieldError("rmdYear") ? " rmd-rmdYear-error" : ""}`}
                  aria-invalid={fieldError("rmdYear") ? true : undefined}
                  onChange={(e) => updateField("rmdYear", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("rmdYear") && (
                <p className="field__error" id="rmd-rmdYear-error" role="alert">
                  {fieldError("rmdYear")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Retirement account balance as of December 31 of the prior year ($0 to $100,000,000)." htmlFor="rmd-accountBalance">
                Prior Dec 31 Balance ($)
              </label>
              <span className="sr-only" id="rmd-accountBalance-hint">
                Retirement account balance as of December 31 of the prior year.
              </span>
              <div className={`number-input${fieldError("accountBalance") ? " has-error" : ""}`}>
                <input
                  id="rmd-accountBalance"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.accountBalance}
                  aria-describedby={`rmd-accountBalance-hint${fieldError("accountBalance") ? " rmd-accountBalance-error" : ""}`}
                  aria-invalid={fieldError("accountBalance") ? true : undefined}
                  onChange={(e) => updateField("accountBalance", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("accountBalance") && (
                <p className="field__error" id="rmd-accountBalance-error" role="alert">
                  {fieldError("accountBalance")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Expected annual investment return for the multi-year projection (0% to 25%)." htmlFor="rmd-estimatedReturn">
                Estimated Return (%)
              </label>
              <span className="sr-only" id="rmd-estimatedReturn-hint">
                Expected annual investment return for the multi-year projection (0% to 25%).
              </span>
              <div className={`number-input${fieldError("estimatedReturn") ? " has-error" : ""}`}>
                <input
                  id="rmd-estimatedReturn"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.estimatedReturn}
                  aria-describedby={`rmd-estimatedReturn-hint${fieldError("estimatedReturn") ? " rmd-estimatedReturn-error" : ""}`}
                  aria-invalid={fieldError("estimatedReturn") ? true : undefined}
                  onChange={(e) => updateField("estimatedReturn", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("estimatedReturn") && (
                <p className="field__error" id="rmd-estimatedReturn-error" role="alert">
                  {fieldError("estimatedReturn")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Whether your spouse is the sole primary beneficiary of the account." htmlFor="rmd-spouseSoleBeneficiary">
                Spouse Sole Beneficiary?
              </label>
              <span className="sr-only" id="rmd-spouseSoleBeneficiary-hint">
                Whether your spouse is the sole primary beneficiary of the account.
              </span>
              <div className="number-input">
                <select
                  id="rmd-spouseSoleBeneficiary"
                  value={form.spouseSoleBeneficiary}
                  aria-describedby="rmd-spouseSoleBeneficiary-hint"
                  onChange={(e) => updateField("spouseSoleBeneficiary", e.target.value as "no" | "yes")}
                >
                  <option value="no">No (or not &gt;10 yrs younger)</option>
                  <option value="yes">Yes</option>
                </select>
              </div>
            </div>

            {form.spouseSoleBeneficiary === "yes" && (
              <div className="field">
                <label title="Your spouse's 4-digit birth year (1905 to 2015)." htmlFor="rmd-spouseBirthYear">
                  Spouse Year of Birth
                </label>
                <span className="sr-only" id="rmd-spouseBirthYear-hint">
                  Your spouse&apos;s 4-digit birth year (1905 to 2015).
                </span>
                <div className={`number-input${fieldError("spouseBirthYear") ? " has-error" : ""}`}>
                  <input
                    id="rmd-spouseBirthYear"
                    type="text"
                    inputMode="numeric"
                    maxLength={32}
                    value={form.spouseBirthYear}
                    aria-describedby={`rmd-spouseBirthYear-hint${fieldError("spouseBirthYear") ? " rmd-spouseBirthYear-error" : ""}`}
                    aria-invalid={fieldError("spouseBirthYear") ? true : undefined}
                    onChange={(e) => updateField("spouseBirthYear", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">yr</span>
                </div>
                {fieldError("spouseBirthYear") && (
                  <p className="field__error" id="rmd-spouseBirthYear-error" role="alert">
                    {fieldError("spouseBirthYear")}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">
                  {res.rmdRequiredThisYear ? `${res.rmdYear} REQUIRED DISTRIBUTION` : `NO RMD REQUIRED IN ${res.rmdYear}`}
                </p>
                <p className="answer-panel__value">
                  {res.rmdRequiredThisYear ? formatCurrency(res.rmdAmount) : "$0.00"}
                </p>
                <p className="answer-panel__explanation">
                  {res.rmdRequiredThisYear
                    ? `At age ${res.ageInRmdYear}, your IRS Table III distribution period is ${res.distributionPeriod}.`
                    : `At age ${res.ageInRmdYear}, your RMD start age is ${res.rmdStartAge} (first RMD year: ${res.firstRmdYear}).`}
                  {res.usesTableII &&
                    " Note: Because your sole-beneficiary spouse is >10 years younger, IRS Joint Life Table II may yield a smaller RMD."}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> RMD = Prior Dec 31 Balance ÷ Distribution Period
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">RMD Start Age</span>
                  <strong className="mortgage-stat__value">Age {res.rmdStartAge}</strong>
                  <span className="mortgage-stat__sub">First RMD year: {res.firstRmdYear}</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Age in {res.rmdYear}</span>
                  <strong className="mortgage-stat__value">{res.ageInRmdYear}</strong>
                  <span className="mortgage-stat__sub">
                    {res.distributionPeriod !== null
                      ? `Table III factor: ${res.distributionPeriod}`
                      : "Before RMD start age"}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Withdrawal Rate</span>
                  <strong className="mortgage-stat__value">
                    {res.accountBalance > 0 && res.rmdRequiredThisYear
                      ? `${((res.rmdAmount / res.accountBalance) * 100).toFixed(2)}%`
                      : "0.00%"}
                  </strong>
                  <span className="mortgage-stat__sub">Of prior Dec 31 balance</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid birth year and balance to calculate RMD."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && res.schedule.length > 0 && (
        <details className="mortgage-disclosure" style={{ marginTop: "18px" }}>
          <summary>Multi-Year RMD Projection ({res.schedule.length} years)</summary>
          <div className="mortgage-disclosure__body">
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Age</th>
                    <th>Beginning Balance</th>
                    <th>Factor</th>
                    <th>RMD</th>
                    <th>Ending Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {res.schedule.map((row) => (
                    <tr key={row.year}>
                      <td>{row.year}</td>
                      <td>{row.age}</td>
                      <td>{formatCurrency(row.beginningBalance)}</td>
                      <td>{row.distributionPeriod.toFixed(1)}</td>
                      <td>{formatCurrency(row.rmdAmount)}</td>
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
