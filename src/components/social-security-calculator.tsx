"use client";

import { useMemo, useState } from "react";
import {
  calculateSocialSecurity,
  formatCurrency,
  type SocialSecurityField,
  type SocialSecurityInput,
} from "@/lib/calculators/social-security-calculator";

const INITIAL_INPUT: SocialSecurityInput = {
  fraMonthlyBenefit: "2500",
  claimAge1: "62",
  claimAge2: "70",
  lifeExpectancy: "85",
  colaRate: "2.5",
};

export function SocialSecurityCalculator() {
  const [form, setForm] = useState<SocialSecurityInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateSocialSecurity(form), [form]);

  function updateField<K extends SocialSecurityField>(key: K, value: SocialSecurityInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: SocialSecurityField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="ss-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">SOCIAL SECURITY · CLAIMING AGE 62–70 VS. FRA (67)</p>
          <h2 id="ss-heading">Compare Social Security claiming ages &amp; break-even</h2>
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

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Estimated monthly benefit at Full Retirement Age 67 (Primary Insurance Amount) in today's dollars." htmlFor="ss-fraMonthlyBenefit">
                Monthly Benefit at Age 67 ($)
              </label>
              <span className="sr-only" id="ss-fraMonthlyBenefit-hint">
                Estimated monthly Social Security benefit at Full Retirement Age 67 in US dollars.
              </span>
              <div className={`number-input${fieldError("fraMonthlyBenefit") ? " has-error" : ""}`}>
                <input
                  id="ss-fraMonthlyBenefit"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.fraMonthlyBenefit}
                  aria-describedby={`ss-fraMonthlyBenefit-hint${fieldError("fraMonthlyBenefit") ? " ss-fraMonthlyBenefit-error" : ""}`}
                  aria-invalid={fieldError("fraMonthlyBenefit") ? true : undefined}
                  onChange={(e) => updateField("fraMonthlyBenefit", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$/mo</span>
              </div>
              {fieldError("fraMonthlyBenefit") && (
                <p className="field__error" id="ss-fraMonthlyBenefit-error" role="alert">
                  {fieldError("fraMonthlyBenefit")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="First claiming age to compare (62 to 70)." htmlFor="ss-claimAge1">
                Claiming Age A (62–70)
              </label>
              <span className="sr-only" id="ss-claimAge1-hint">
                First Social Security claiming age between 62 and 70.
              </span>
              <div className={`number-input${fieldError("claimAge1") ? " has-error" : ""}`}>
                <input
                  id="ss-claimAge1"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.claimAge1}
                  aria-describedby={`ss-claimAge1-hint${fieldError("claimAge1") ? " ss-claimAge1-error" : ""}`}
                  aria-invalid={fieldError("claimAge1") ? true : undefined}
                  onChange={(e) => updateField("claimAge1", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("claimAge1") && (
                <p className="field__error" id="ss-claimAge1-error" role="alert">
                  {fieldError("claimAge1")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Second claiming age to compare (62 to 70)." htmlFor="ss-claimAge2">
                Claiming Age B (62–70)
              </label>
              <span className="sr-only" id="ss-claimAge2-hint">
                Second Social Security claiming age between 62 and 70.
              </span>
              <div className={`number-input${fieldError("claimAge2") ? " has-error" : ""}`}>
                <input
                  id="ss-claimAge2"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.claimAge2}
                  aria-describedby={`ss-claimAge2-hint${fieldError("claimAge2") ? " ss-claimAge2-error" : ""}`}
                  aria-invalid={fieldError("claimAge2") ? true : undefined}
                  onChange={(e) => updateField("claimAge2", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("claimAge2") && (
                <p className="field__error" id="ss-claimAge2-error" role="alert">
                  {fieldError("claimAge2")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Planning life expectancy age in whole years." htmlFor="ss-lifeExpectancy">
                Life Expectancy (Age)
              </label>
              <span className="sr-only" id="ss-lifeExpectancy-hint">
                Planning life expectancy age in whole years.
              </span>
              <div className={`number-input${fieldError("lifeExpectancy") ? " has-error" : ""}`}>
                <input
                  id="ss-lifeExpectancy"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.lifeExpectancy}
                  aria-describedby={`ss-lifeExpectancy-hint${fieldError("lifeExpectancy") ? " ss-lifeExpectancy-error" : ""}`}
                  aria-invalid={fieldError("lifeExpectancy") ? true : undefined}
                  onChange={(e) => updateField("lifeExpectancy", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("lifeExpectancy") && (
                <p className="field__error" id="ss-lifeExpectancy-error" role="alert">
                  {fieldError("lifeExpectancy")}
                </p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Annual Cost-of-Living Adjustment (COLA) assumption (optional)</summary>
            <div className="input-grid">
              <div className="field">
                <label title="Estimated annual SSA Cost-of-Living Adjustment (COLA %); set 0% for today's dollars." htmlFor="ss-colaRate">
                  Annual COLA (%)
                </label>
                <span className="sr-only" id="ss-colaRate-hint">
                  Estimated annual Cost-of-Living Adjustment percentage.
                </span>
                <div className={`number-input${fieldError("colaRate") ? " has-error" : ""}`}>
                  <input
                    id="ss-colaRate"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.colaRate}
                    aria-describedby={`ss-colaRate-hint${fieldError("colaRate") ? " ss-colaRate-error" : ""}`}
                    aria-invalid={fieldError("colaRate") ? true : undefined}
                    onChange={(e) => updateField("colaRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("colaRate") && (
                  <p className="field__error" id="ss-colaRate-error" role="alert">
                    {fieldError("colaRate")}
                  </p>
                )}
              </div>
            </div>
          </details>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${res ? " answer-panel--success" : ""}`}
            aria-live="polite"
            aria-atomic="true"
          >
            {res ? (
              <>
                <p className="answer-panel__label">
                  {res.higherLifetimeOption === "tie"
                    ? "EQUAL LIFETIME BENEFITS"
                    : `AGE ${res.higherLifetimeOption === "age2" ? res.scenario2.claimAge : res.scenario1.claimAge} LEADS BY AGE ${res.lifeExpectancy}`}
                </p>
                <p className="answer-panel__value">
                  {res.higherLifetimeOption === "tie"
                    ? formatCurrency(res.scenario1.cumulativeBenefit)
                    : `+${formatCurrency(res.lifetimeDifference)}`}
                </p>
                <p className="formula-caption">
                  {res.breakEvenAge !== null
                    ? `Break-even age: ${res.breakEvenAge}`
                    : "No break-even within life expectancy"}{" "}
                  · Estimate only, not an official SSA statement.
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid Social Security inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>Age {res.scenario1.claimAge} ({res.scenario1.factorPercent.toFixed(1)}% FRA)</span>
                <strong>{formatCurrency(res.scenario1.initialMonthlyBenefit)}/mo</strong>
              </div>
              <div className="mortgage-stat">
                <span>Age {res.scenario1.claimAge} Lifetime Total</span>
                <strong>{formatCurrency(res.scenario1.cumulativeBenefit)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Age {res.scenario2.claimAge} ({res.scenario2.factorPercent.toFixed(1)}% FRA)</span>
                <strong>{formatCurrency(res.scenario2.initialMonthlyBenefit)}/mo</strong>
              </div>
              <div className="mortgage-stat">
                <span>Age {res.scenario2.claimAge} Lifetime Total</span>
                <strong>{formatCurrency(res.scenario2.cumulativeBenefit)}</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {res && (
        <details className="mortgage-disclosure">
          <summary>All claiming ages (62–70) &amp; cumulative comparison</summary>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Claim Age</th>
                  <th>% of FRA (67)</th>
                  <th>Monthly Benefit (Today&apos;s $)</th>
                  <th>Cumulative by Age {res.lifeExpectancy}</th>
                </tr>
              </thead>
              <tbody>
                {res.allAgesTable.map((row) => (
                  <tr key={row.claimAge}>
                    <td>{row.claimAge}</td>
                    <td>{row.factorPercent.toFixed(2)}%</td>
                    <td>{formatCurrency(row.monthlyBenefitToday)}</td>
                    <td>{formatCurrency(row.cumulativeBenefit)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}
    </section>
  );
}
