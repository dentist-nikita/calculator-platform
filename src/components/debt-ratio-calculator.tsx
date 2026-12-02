"use client";

import { useMemo, useState } from "react";
import {
  calculateDebtRatio,
  formatCurrency,
  type DebtRatioField,
  type DebtRatioInput,
  type PeriodUnit,
} from "@/lib/calculators/debt-ratio-calculator";

const INITIAL_INPUT: DebtRatioInput = {
  salary: "60000",
  salaryUnit: "year",
  pension: "0",
  pensionUnit: "year",
  investment: "0",
  investmentUnit: "year",
  otherIncome: "0",
  otherIncomeUnit: "year",
  rent: "1200",
  rentUnit: "month",
  mortgage: "0",
  mortgageUnit: "month",
  propertyTax: "0",
  propertyTaxUnit: "year",
  hoa: "0",
  hoaUnit: "month",
  homeInsurance: "0",
  homeInsuranceUnit: "year",
  creditCards: "200",
  creditCardsUnit: "month",
  studentLoan: "0",
  studentLoanUnit: "month",
  autoLoan: "250",
  autoLoanUnit: "month",
  otherLoans: "0",
  otherLoansUnit: "month",
};

export function DebtRatioCalculator() {
  const [form, setForm] = useState<DebtRatioInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateDebtRatio(form), [form]);

  function updateField<K extends DebtRatioField>(key: K, value: DebtRatioInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: DebtRatioField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  function renderPeriodField(
    id: string,
    label: string,
    tooltip: string,
    valueKey: DebtRatioField,
    unitKey: DebtRatioField
  ) {
    const err = fieldError(valueKey);
    const val = form[valueKey] as string;
    const unit = form[unitKey] as PeriodUnit;
    return (
      <div className="field">
        <label title={tooltip} htmlFor={id}>
          {label}
        </label>
        <span className="sr-only" id={`${id}-hint`}>
          {tooltip}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <input
            id={id}
            type="text"
            inputMode="decimal"
            maxLength={32}
            value={val}
            aria-describedby={`${id}-hint${err ? ` ${id}-error` : ""}`}
            aria-invalid={err ? true : undefined}
            onChange={(e) => updateField(valueKey, e.target.value as DebtRatioInput[typeof valueKey])}
          />
          <select
            aria-label={`${label} period`}
            value={unit}
            onChange={(e) =>
              updateField(unitKey, e.target.value as DebtRatioInput[typeof unitKey])
            }
          >
            <option value="month">/ mo</option>
            <option value="year">/ yr</option>
          </select>
        </div>
        {err && (
          <p className="field__error" id={`${id}-error`} role="alert">
            {err}
          </p>
        )}
      </div>
    );
  }

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="debt-ratio-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">DEBT-TO-INCOME · FRONT-END &amp; BACK-END DTI</p>
          <h2 id="debt-ratio-heading">Enter your gross income &amp; monthly debt payments</h2>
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
            {renderPeriodField(
              "dti-salary",
              "Salary & Earned Income ($)",
              "Gross salary, wages, or self-employment income before taxes.",
              "salary",
              "salaryUnit"
            )}
            {renderPeriodField(
              "dti-rent",
              "Monthly Rent ($)",
              "Current monthly rent payment if renting.",
              "rent",
              "rentUnit"
            )}
            {renderPeriodField(
              "dti-mortgage",
              "Mortgage Payment ($)",
              "Monthly mortgage principal and interest payment.",
              "mortgage",
              "mortgageUnit"
            )}
            {renderPeriodField(
              "dti-creditCards",
              "Credit Cards ($)",
              "Minimum monthly credit card payments.",
              "creditCards",
              "creditCardsUnit"
            )}
            {renderPeriodField(
              "dti-autoLoan",
              "Auto Loan ($)",
              "Monthly auto loan or lease payments.",
              "autoLoan",
              "autoLoanUnit"
            )}
            {renderPeriodField(
              "dti-studentLoan",
              "Student Loans ($)",
              "Monthly student loan payments.",
              "studentLoan",
              "studentLoanUnit"
            )}
          </div>

          <details className="mortgage-disclosure">
            <summary>Additional income, property tax, HOA &amp; other loans</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                {renderPeriodField(
                  "dti-pension",
                  "Pension & Social Security ($)",
                  "Gross pension, annuity, or Social Security benefits.",
                  "pension",
                  "pensionUnit"
                )}
                {renderPeriodField(
                  "dti-investment",
                  "Investment & Savings ($)",
                  "Recurring dividends, interest, or rental income.",
                  "investment",
                  "investmentUnit"
                )}
                {renderPeriodField(
                  "dti-otherIncome",
                  "Other Income ($)",
                  "Any other verifiable gross income.",
                  "otherIncome",
                  "otherIncomeUnit"
                )}
                {renderPeriodField(
                  "dti-propertyTax",
                  "Property Tax ($)",
                  "Property tax for your primary residence.",
                  "propertyTax",
                  "propertyTaxUnit"
                )}
                {renderPeriodField(
                  "dti-homeInsurance",
                  "Homeowners Insurance ($)",
                  "Homeowners insurance premium.",
                  "homeInsurance",
                  "homeInsuranceUnit"
                )}
                {renderPeriodField(
                  "dti-hoa",
                  "HOA / Co-op Fees ($)",
                  "Homeowners association or condo dues.",
                  "hoa",
                  "hoaUnit"
                )}
                {renderPeriodField(
                  "dti-otherLoans",
                  "Other Loans & Liabilities ($)",
                  "Personal loans, child support, alimony, or other obligations.",
                  "otherLoans",
                  "otherLoansUnit"
                )}
              </div>
            </div>
          </details>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">BACK-END DTI RATIO</p>
                <p className="answer-panel__value">{res.backEndDtiPercent.toFixed(1)}%</p>
                <p className="answer-panel__explanation">
                  Status: <strong>{res.status}</strong> · {formatCurrency(res.totalMonthlyDebt)} total monthly debt on{" "}
                  {formatCurrency(res.monthlyIncome)} gross monthly income.
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> Back-End DTI = (Housing Debt + Other Debt) ÷ Gross Monthly Income × 100
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Front-End DTI</span>
                  <strong className="mortgage-stat__value">{res.frontEndDtiPercent.toFixed(1)}%</strong>
                  <span className="mortgage-stat__sub">
                    Housing: {formatCurrency(res.monthlyHousingDebt)}/mo
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Non-Housing Debt</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.monthlyOtherDebt)}</strong>
                  <span className="mortgage-stat__sub">
                    {((res.monthlyOtherDebt / res.monthlyIncome) * 100).toFixed(1)}% of monthly income
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Gross Monthly Income</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.monthlyIncome)}</strong>
                  <span className="mortgage-stat__sub">
                    {formatCurrency(res.annualIncome)} per year
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Remaining Income</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.remainingMonthlyIncome)}</strong>
                  <span className="mortgage-stat__sub">Pre-tax income after debt</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Fix the highlighted input to calculate."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-summary-grid">
          <div className="mortgage-stat">
            <span className="mortgage-stat__label">Total Monthly Debt</span>
            <strong className="mortgage-stat__value">{formatCurrency(res.totalMonthlyDebt)}</strong>
            <span className="mortgage-stat__sub">Housing + recurring obligations</span>
          </div>
          <div className="mortgage-stat">
            <span className="mortgage-stat__label">Conventional Benchmark</span>
            <strong className="mortgage-stat__value">≤ 36%</strong>
            <span className="mortgage-stat__sub">28% front-end / 36% back-end target</span>
          </div>
          <div className="mortgage-stat">
            <span className="mortgage-stat__label">Qualified Mortgage Cap</span>
            <strong className="mortgage-stat__value">43%</strong>
            <span className="mortgage-stat__sub">Standard FHA / QM underwriting ceiling</span>
          </div>
          <div className="mortgage-stat">
            <span className="mortgage-stat__label">DTI Assessment</span>
            <strong className="mortgage-stat__value">{res.status}</strong>
            <span className="mortgage-stat__sub">
              {res.backEndDtiPercent <= 36
                ? "Well within conventional limits"
                : res.backEndDtiPercent <= 43
                  ? "Acceptable for many loan programs"
                  : "Consider paying down debt before applying"}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
