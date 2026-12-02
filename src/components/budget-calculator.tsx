"use client";

import { useMemo, useState } from "react";
import {
  calculateBudget,
  formatCurrency,
  type BudgetField,
  type BudgetFrequency,
  type BudgetInput,
  type BudgetLineItem,
} from "@/lib/calculators/budget-calculator";

const INITIAL_INPUT: BudgetInput = {
  salary: { amount: "80000", frequency: "year" },
  pension: { amount: "0", frequency: "year" },
  investment: { amount: "1000", frequency: "year" },
  otherIncome: { amount: "2000", frequency: "year" },
  taxRate: "28",
  mortgage: { amount: "0", frequency: "month" },
  propertyTax: { amount: "0", frequency: "year" },
  rental: { amount: "1400", frequency: "month" },
  homeInsurance: { amount: "200", frequency: "year" },
  hoaFee: { amount: "0", frequency: "year" },
  homeMaintenance: { amount: "0", frequency: "month" },
  utilities: { amount: "250", frequency: "month" },
  autoLoan: { amount: "250", frequency: "month" },
  autoInsurance: { amount: "700", frequency: "year" },
  gasoline: { amount: "100", frequency: "month" },
  autoMaintenance: { amount: "600", frequency: "year" },
  parkingTolls: { amount: "20", frequency: "month" },
  otherTransportation: { amount: "0", frequency: "month" },
  creditCard: { amount: "0", frequency: "month" },
  studentLoan: { amount: "250", frequency: "month" },
  otherLoans: { amount: "0", frequency: "month" },
};

type LineItemKey = Exclude<BudgetField, "taxRate">;

const INCOME_ITEMS: { key: LineItemKey; label: string; hint: string }[] = [
  { key: "pension", label: "Pension / Social Security", hint: "Annual or monthly pension income." },
  { key: "investment", label: "Investment Income", hint: "Dividends, interest, or rental income." },
  { key: "otherIncome", label: "Other Income", hint: "Bonuses, side income, or other inflows." },
];

const HOUSING_ITEMS: { key: LineItemKey; label: string; hint: string }[] = [
  { key: "mortgage", label: "Mortgage Payment", hint: "Monthly or annual mortgage payment." },
  { key: "propertyTax", label: "Property Tax", hint: "Annual or monthly property taxes." },
  { key: "homeInsurance", label: "Home / Renters Insurance", hint: "Homeowners or renters insurance." },
  { key: "hoaFee", label: "HOA / Condo Fee", hint: "Homeowners association dues." },
  { key: "homeMaintenance", label: "Home Maintenance", hint: "Repairs and upkeep." },
];

const TRANSPORT_ITEMS: { key: LineItemKey; label: string; hint: string }[] = [
  { key: "autoLoan", label: "Auto Loan / Lease", hint: "Monthly or annual vehicle payment." },
  { key: "autoInsurance", label: "Auto Insurance", hint: "Vehicle insurance premiums." },
  { key: "gasoline", label: "Fuel / Charging", hint: "Gasoline or EV charging." },
  { key: "autoMaintenance", label: "Auto Maintenance", hint: "Tires, oil, and repairs." },
  { key: "parkingTolls", label: "Parking & Tolls", hint: "Parking, transit, and tolls." },
  { key: "otherTransportation", label: "Other Transport", hint: "Rideshare or transit passes." },
];

const DEBT_ITEMS: { key: LineItemKey; label: string; hint: string }[] = [
  { key: "creditCard", label: "Credit Card Payments", hint: "Monthly credit card payments." },
  { key: "studentLoan", label: "Student Loan Payments", hint: "Monthly student loan payments." },
  { key: "otherLoans", label: "Personal / Other Loans", hint: "Other installment debt payments." },
];

export function BudgetCalculator() {
  const [form, setForm] = useState<BudgetInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateBudget(form), [form]);

  function updateLineItem(key: LineItemKey, patch: Partial<BudgetLineItem>) {
    setForm((prev) => ({
      ...prev,
      [key]: { ...prev[key], ...patch },
    }));
  }

  function fieldError(key: BudgetField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  function renderLineItem(item: { key: LineItemKey; label: string; hint: string }) {
    const val = form[item.key];
    const err = fieldError(item.key);
    const id = `budget-${item.key}`;
    return (
      <div className="field" key={item.key}>
        <label title={item.hint} htmlFor={id}>
          {item.label} ($)
        </label>
        <span className="sr-only" id={`${id}-hint`}>
          {item.hint}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <input
            id={id}
            type="text"
            inputMode="decimal"
            maxLength={32}
            value={val.amount}
            aria-describedby={`${id}-hint${err ? ` ${id}-error` : ""}`}
            aria-invalid={err ? true : undefined}
            onChange={(e) => updateLineItem(item.key, { amount: e.target.value })}
          />
          <select
            aria-label={`${item.label} frequency`}
            value={val.frequency}
            onChange={(e) =>
              updateLineItem(item.key, { frequency: e.target.value as BudgetFrequency })
            }
          >
            <option value="month">/mo</option>
            <option value="year">/yr</option>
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
    <section className="calculator-card" id="calculator" aria-labelledby="budget-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HOUSEHOLD CASH FLOW · INCOME, EXPENSES &amp; DTI</p>
          <h2 id="budget-heading">Plan your monthly and annual budget</h2>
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
            {renderLineItem({
              key: "salary",
              label: "Salary / Wages",
              hint: "Gross salary or wages before taxes.",
            })}

            <div className="field">
              <label title="Effective combined federal, state, and payroll tax rate (%)." htmlFor="budget-taxRate">
                Effective Tax Rate (%)
              </label>
              <span className="sr-only" id="budget-taxRate-hint">
                Effective income tax rate percentage.
              </span>
              <div className={`number-input${fieldError("taxRate") ? " has-error" : ""}`}>
                <input
                  id="budget-taxRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.taxRate}
                  aria-describedby={`budget-taxRate-hint${fieldError("taxRate") ? " budget-taxRate-error" : ""}`}
                  aria-invalid={fieldError("taxRate") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, taxRate: e.target.value }))}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("taxRate") && (
                <p className="field__error" id="budget-taxRate-error" role="alert">
                  {fieldError("taxRate")}
                </p>
              )}
            </div>

            {renderLineItem({
              key: "rental",
              label: "Rent",
              hint: "Monthly or annual rent payment.",
            })}

            {renderLineItem({
              key: "utilities",
              label: "Utilities",
              hint: "Electric, gas, water, and internet.",
            })}
          </div>

          <details className="mortgage-disclosure">
            <summary>Additional income &amp; housing items (optional)</summary>
            <div className="input-grid">
              {INCOME_ITEMS.map(renderLineItem)}
              {HOUSING_ITEMS.map(renderLineItem)}
            </div>
          </details>

          <details className="mortgage-disclosure">
            <summary>Transportation &amp; debt payments (optional)</summary>
            <div className="input-grid">
              {TRANSPORT_ITEMS.map(renderLineItem)}
              {DEBT_ITEMS.map(renderLineItem)}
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
                  {res.monthlySurplus >= 0 ? "MONTHLY SURPLUS (SAVINGS)" : "MONTHLY DEFICIT"}
                </p>
                <p className="answer-panel__value">{formatCurrency(res.monthlySurplus)}</p>
                <p className="formula-caption">
                  Annual surplus: <strong>{formatCurrency(res.annualSurplus)}</strong> · Savings
                  rate: <strong>{res.savingsRatePct.toFixed(1)}%</strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid budget inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>Net Monthly Income</span>
                <strong>{formatCurrency(res.netMonthlyIncome)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Monthly Expenses</span>
                <strong>{formatCurrency(res.totalMonthlyExpenses)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Housing Ratio (Gross)</span>
                <strong>{res.housingRatioPct.toFixed(1)}%</strong>
              </div>
              <div className="mortgage-stat">
                <span>Debt-to-Income (DTI)</span>
                <strong>{res.dtiRatioPct.toFixed(1)}%</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {res && (
        <details className="mortgage-disclosure">
          <summary>Category breakdown (monthly &amp; annual)</summary>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Monthly</th>
                  <th>Annual</th>
                  <th>% of Net Income</th>
                </tr>
              </thead>
              <tbody>
                {res.categories.map((cat) => (
                  <tr key={cat.category}>
                    <td>{cat.category}</td>
                    <td>{formatCurrency(cat.monthly)}</td>
                    <td>{formatCurrency(cat.annual)}</td>
                    <td>{cat.shareOfNetIncomePct.toFixed(1)}%</td>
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
