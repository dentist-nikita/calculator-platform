"use client";

import { useMemo, useState } from "react";
import {
  calculateGdp,
  type GdpField,
  type GdpInput,
} from "@/lib/calculators/gdp-calculator";

const INITIAL_INPUT: GdpInput = {
  mode: "expenditure",
  personalConsumption: "18500",
  grossInvestment: "4800",
  governmentSpending: "4700",
  exports: "3000",
  imports: "3800",
  employeeCompensation: "14200",
  proprietorsIncome: "1900",
  rentalIncome: "980",
  corporateProfits: "3200",
  interestIncome: "620",
  indirectBusinessTaxes: "1950",
  depreciation: "4400",
  netForeignIncome: "-150",
};

function fmtCurrency(n: number): string {
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  });
}

export function GdpCalculator() {
  const [form, setForm] = useState<GdpInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateGdp(form), [form]);

  function fieldError(field: GdpField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  function renderField(field: GdpField, label: string, tooltip: string) {
    const err = fieldError(field);
    const id = `gdp-${field}`;
    return (
      <div className="field" key={field}>
        <label htmlFor={id} title={tooltip}>
          {label}
        </label>
        <span className="sr-only" id={`${id}-hint`}>
          {tooltip}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <span className="unit">$</span>
          <input
            id={id}
            type="text"
            inputMode="decimal"
            maxLength={32}
            value={form[field]}
            aria-invalid={err ? true : undefined}
            aria-describedby={`${id}-hint${err ? ` ${id}-error` : ""}`}
            onChange={(e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))}
          />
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
    <section className="calculator-card" aria-label="GDP calculator">
      <div className="calculator-card__topline">
        <span className="local-badge">Calculated on this device</span>
        <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_INPUT)}>
          Reset defaults
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="mode-picker" role="group" aria-label="GDP calculation approach">
            <button
              type="button"
              className={form.mode === "expenditure" ? "is-active" : undefined}
              aria-pressed={form.mode === "expenditure"}
              onClick={() => setForm((prev) => ({ ...prev, mode: "expenditure" }))}
            >
              Expenditure Approach
            </button>
            <button
              type="button"
              className={form.mode === "income" ? "is-active" : undefined}
              aria-pressed={form.mode === "income"}
              onClick={() => setForm((prev) => ({ ...prev, mode: "income" }))}
            >
              Income Approach
            </button>
          </div>

          <div className="input-grid">
            {form.mode === "expenditure" ? (
              <>
                {renderField("personalConsumption", "Personal Consumption (C)", "Household spending on goods and services")}
                {renderField("grossInvestment", "Gross Investment (I)", "Business capital, equipment, and inventory investment")}
                {renderField("governmentSpending", "Government Spending (G)", "Federal, state, and local government purchases")}
                {renderField("exports", "Exports (X)", "Goods and services sold abroad")}
                {renderField("imports", "Imports (M)", "Goods and services purchased from abroad")}
              </>
            ) : (
              <>
                {renderField("employeeCompensation", "Employee Compensation", "Wages, salaries, and employer-paid benefits")}
                {renderField("proprietorsIncome", "Proprietors' Income", "Net income of unincorporated businesses")}
                {renderField("rentalIncome", "Rental Income", "Net income earned from property rentals")}
                {renderField("corporateProfits", "Corporate Profits", "Pre-tax profits of corporations")}
                {renderField("interestIncome", "Interest Income", "Net interest earned by households and businesses")}
                {renderField("indirectBusinessTaxes", "Indirect Business Taxes", "Sales, excise, and property taxes")}
                {renderField("depreciation", "Depreciation", "Capital consumption allowance")}
                {renderField("netForeignIncome", "Net Income of Foreigners", "Income earned domestically by foreigners minus domestic income earned abroad (may be negative)")}
              </>
            )}
          </div>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${calculation.ok ? " answer-panel--success" : ""}`}
            aria-live="polite"
          >
            {calculation.ok ? (
              calculation.result.mode === "expenditure" ? (
                <>
                  <span className="answer-panel__eyebrow">GROSS DOMESTIC PRODUCT</span>
                  <div className="answer-panel__value">{fmtCurrency(calculation.result.gdp)}</div>
                  <p className="formula-caption">
                    GDP = C + I + G + (X − M) · Net Exports: {fmtCurrency(calculation.result.netExports)}
                  </p>
                  <div className="mortgage-summary-grid">
                    <div className="mortgage-stat">
                      <span>Consumption Share</span>
                      <strong>{calculation.result.consumptionSharePct.toFixed(1)}%</strong>
                    </div>
                    <div className="mortgage-stat">
                      <span>Investment Share</span>
                      <strong>{calculation.result.investmentSharePct.toFixed(1)}%</strong>
                    </div>
                    <div className="mortgage-stat">
                      <span>Government Share</span>
                      <strong>{calculation.result.governmentSharePct.toFixed(1)}%</strong>
                    </div>
                    <div className="mortgage-stat">
                      <span>Net Exports Share</span>
                      <strong>{calculation.result.netExportsSharePct.toFixed(1)}%</strong>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <span className="answer-panel__eyebrow">GROSS DOMESTIC PRODUCT</span>
                  <div className="answer-panel__value">{fmtCurrency(calculation.result.gdp)}</div>
                  <p className="formula-caption">
                    National Income: {fmtCurrency(calculation.result.nationalIncome)}
                  </p>
                  <div className="mortgage-summary-grid">
                    <div className="mortgage-stat">
                      <span>National Income</span>
                      <strong>{fmtCurrency(calculation.result.nationalIncome)}</strong>
                    </div>
                    <div className="mortgage-stat">
                      <span>GNP</span>
                      <strong>{fmtCurrency(calculation.result.gnp)}</strong>
                    </div>
                    <div className="mortgage-stat">
                      <span>Indirect Taxes</span>
                      <strong>{fmtCurrency(calculation.result.indirectBusinessTaxes)}</strong>
                    </div>
                    <div className="mortgage-stat">
                      <span>Depreciation</span>
                      <strong>{fmtCurrency(calculation.result.depreciation)}</strong>
                    </div>
                  </div>
                </>
              )
            ) : (
              <>
                <span className="answer-panel__eyebrow">CHECK YOUR INPUT</span>
                <p className="answer-panel__error">{calculation.error}</p>
              </>
            )}
          </div>
          <p className="mortgage-disclosure">
            Use consistent currency units (e.g., all values in billions of USD) across every field.
          </p>
        </div>
      </div>
    </section>
  );
}
