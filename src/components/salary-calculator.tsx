"use client";

import { useMemo, useState } from "react";
import {
  calculateSalary,
  formatCurrency,
  SALARY_PERIOD_LABELS,
  type SalaryField,
  type SalaryInput,
  type SalaryPeriod,
} from "@/lib/calculators/salary-calculator";

const INITIAL_INPUT: SalaryInput = {
  amount: "50",
  period: "hour",
  hoursPerWeek: "40",
  daysPerWeek: "5",
  holidaysPerYear: "10",
  vacationDaysPerYear: "15",
};

const PERIOD_OPTIONS: { value: SalaryPeriod; label: string }[] = [
  { value: "hour", label: "Hour" },
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "biweek", label: "Bi-week (every 2 weeks)" },
  { value: "semimonth", label: "Semi-month (24/year)" },
  { value: "month", label: "Month" },
  { value: "quarter", label: "Quarter" },
  { value: "year", label: "Year" },
];

export function SalaryCalculator() {
  const [form, setForm] = useState<SalaryInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateSalary(form), [form]);

  function updateField<K extends SalaryField>(key: K, value: SalaryInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: SalaryField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="salary-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">GROSS PAY CONVERTER · US SCHEDULE</p>
          <h2 id="salary-calculator-heading">Enter your pay rate &amp; work schedule</h2>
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
          <label title="Gross pay before taxes and deductions." htmlFor="salary-amount">Salary Amount ($)</label>
          <span className="sr-only" id="salary-amount-hint">
            Gross pay before taxes and deductions.
          </span>
          <div className={`number-input${fieldError("amount") ? " has-error" : ""}`}>
            <input
              id="salary-amount"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.amount}
              aria-describedby={`salary-amount-hint${fieldError("amount") ? " salary-amount-error" : ""}`}
              aria-invalid={fieldError("amount") ? true : undefined}
              onChange={(e) => updateField("amount", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">
              $
            </span>
          </div>
          {fieldError("amount") && (
            <p className="field__error" id="salary-amount-error" role="alert">
              {fieldError("amount")}
            </p>
          )}
        </div>

        <div className="field">
          <label title="Period for the entered salary amount." htmlFor="salary-period">Pay Frequency</label>
          <span className="sr-only" id="salary-period-hint">
            Period for the entered salary amount.
          </span>
          <div className="number-input">
            <select
              id="salary-period"
              value={form.period}
              aria-describedby="salary-period-hint"
              onChange={(e) => updateField("period", e.target.value as SalaryPeriod)}
              style={{ width: "100%", background: "transparent", border: 0, font: "inherit", color: "inherit" }}
            >
              {PERIOD_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field">
          <label title="Standard full-time is 40 hours/week." htmlFor="salary-hoursPerWeek">Hours per Week</label>
          <span className="sr-only" id="salary-hoursPerWeek-hint">
            Standard full-time is 40 hours/week.
          </span>
          <div className={`number-input${fieldError("hoursPerWeek") ? " has-error" : ""}`}>
            <input
              id="salary-hoursPerWeek"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.hoursPerWeek}
              aria-describedby={`salary-hoursPerWeek-hint${fieldError("hoursPerWeek") ? " salary-hoursPerWeek-error" : ""}`}
              aria-invalid={fieldError("hoursPerWeek") ? true : undefined}
              onChange={(e) => updateField("hoursPerWeek", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">
              hr
            </span>
          </div>
          {fieldError("hoursPerWeek") && (
            <p className="field__error" id="salary-hoursPerWeek-error" role="alert">
              {fieldError("hoursPerWeek")}
            </p>
          )}
        </div>

        <div className="field">
          <label title="Standard workweek is 5 days/week." htmlFor="salary-daysPerWeek">Days per Week</label>
          <span className="sr-only" id="salary-daysPerWeek-hint">
            Standard workweek is 5 days/week.
          </span>
          <div className={`number-input${fieldError("daysPerWeek") ? " has-error" : ""}`}>
            <input
              id="salary-daysPerWeek"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.daysPerWeek}
              aria-describedby={`salary-daysPerWeek-hint${fieldError("daysPerWeek") ? " salary-daysPerWeek-error" : ""}`}
              aria-invalid={fieldError("daysPerWeek") ? true : undefined}
              onChange={(e) => updateField("daysPerWeek", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">
              d
            </span>
          </div>
          {fieldError("daysPerWeek") && (
            <p className="field__error" id="salary-daysPerWeek-error" role="alert">
              {fieldError("daysPerWeek")}
            </p>
          )}
        </div>

        <div className="field">
          <label title="Unpaid holidays or non-working holidays." htmlFor="salary-holidaysPerYear">Holidays per Year</label>
          <span className="sr-only" id="salary-holidaysPerYear-hint">
            Unpaid holidays or non-working holidays.
          </span>
          <div className={`number-input${fieldError("holidaysPerYear") ? " has-error" : ""}`}>
            <input
              id="salary-holidaysPerYear"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.holidaysPerYear}
              aria-describedby={`salary-holidaysPerYear-hint${fieldError("holidaysPerYear") ? " salary-holidaysPerYear-error" : ""}`}
              aria-invalid={fieldError("holidaysPerYear") ? true : undefined}
              onChange={(e) => updateField("holidaysPerYear", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">
              d
            </span>
          </div>
          {fieldError("holidaysPerYear") && (
            <p className="field__error" id="salary-holidaysPerYear-error" role="alert">
              {fieldError("holidaysPerYear")}
            </p>
          )}
        </div>

        <div className="field">
          <label title="Unpaid vacation or PTO days off per year." htmlFor="salary-vacationDaysPerYear">Vacation Days per Year</label>
          <span className="sr-only" id="salary-vacationDaysPerYear-hint">
            Unpaid vacation or PTO days off per year.
          </span>
          <div className={`number-input${fieldError("vacationDaysPerYear") ? " has-error" : ""}`}>
            <input
              id="salary-vacationDaysPerYear"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.vacationDaysPerYear}
              aria-describedby={`salary-vacationDaysPerYear-hint${fieldError("vacationDaysPerYear") ? " salary-vacationDaysPerYear-error" : ""}`}
              aria-invalid={fieldError("vacationDaysPerYear") ? true : undefined}
              onChange={(e) => updateField("vacationDaysPerYear", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">
              d
            </span>
          </div>
          {fieldError("vacationDaysPerYear") && (
            <p className="field__error" id="salary-vacationDaysPerYear-error" role="alert">
              {fieldError("vacationDaysPerYear")}
            </p>
          )}
        </div>
          </div>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">UNADJUSTED ANNUAL GROSS PAY</p>
                <p className="answer-panel__value">{formatCurrency(res.unadjustedAnnual)}</p>
                <p className="answer-panel__explanation">
                  Based on {formatCurrency(res.inputAmount)} {SALARY_PERIOD_LABELS[res.inputPeriod].toLowerCase()} across{" "}
                  {res.totalWorkDaysPerYear} workdays ({res.totalWorkHoursPerYear.toLocaleString("en-US")} hrs/yr).
                  Adjusted for {res.holidaysPerYear + res.vacationDaysPerYear} days off:{" "}
                  {formatCurrency(res.adjustedAnnual)}/year.
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula</span> Adjusted = Unadjusted × (({res.totalWorkDaysPerYear} −{" "}
                {res.holidaysPerYear + res.vacationDaysPerYear}) ÷ {res.totalWorkDaysPerYear})
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Unadjusted Annual</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.unadjustedAnnual)}</strong>
                  <span className="mortgage-stat__sub">52-week full-year basis</span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Adjusted Annual</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.adjustedAnnual)}</strong>
                  <span className="mortgage-stat__sub">
                    {(res.adjustmentRatio * 100).toFixed(1)}% of full-year schedule
                  </span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Working Days / Year</span>
                  <strong className="mortgage-stat__value">
                    {res.adjustedWorkDaysPerYear} / {res.totalWorkDaysPerYear}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.holidaysPerYear} holidays + {res.vacationDaysPerYear} vacation
                  </span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Working Hours / Year</span>
                  <strong className="mortgage-stat__value">
                    {Math.round(res.adjustedWorkHoursPerYear).toLocaleString("en-US")} hrs
                  </strong>
                  <span className="mortgage-stat__sub">
                    vs. {res.totalWorkHoursPerYear.toLocaleString("en-US")} unadjusted hrs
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

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Pay conversion across all frequencies</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Pay Period</th>
                    <th scope="col">Unadjusted</th>
                    <th scope="col">Holidays &amp; Vacation Adjusted</th>
                  </tr>
                </thead>
                <tbody>
                  {res.rows.map((row) => (
                    <tr key={row.period}>
                      <td>{row.label}</td>
                      <td>{formatCurrency(row.unadjusted)}</td>
                      <td>{formatCurrency(row.adjusted)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
