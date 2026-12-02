"use client";

import { useMemo, useState } from "react";
import {
  calculateRentVsBuy,
  FILING_STATUS_LABELS,
  formatCurrency,
  type FilingStatus,
  type RentVsBuyField,
  type RentVsBuyInput,
} from "@/lib/calculators/rent-vs-buy-calculator";

const INITIAL_INPUT: RentVsBuyInput = {
  homePrice: "500000",
  downPaymentPercent: "20",
  interestRate: "7.125",
  loanTermYears: "30",
  holdingYears: "10",
  monthlyRent: "3000",
  buyingClosingPercent: "2",
  sellingClosingPercent: "7",
  propertyTaxPercent: "1.5",
  propertyTaxIncreasePercent: "3",
  homeInsuranceAnnual: "2500",
  hoaMonthly: "0",
  maintenancePercent: "1.5",
  homeAppreciationPercent: "3",
  costInflationPercent: "3",
  rentIncreasePercent: "3",
  rentersInsuranceMonthly: "15",
  securityDeposit: "3000",
  upfrontRentCost: "100",
  investmentReturnPercent: "5",
  marginalTaxRatePercent: "25",
  filingStatus: "married_jointly",
};

export function RentVsBuyCalculator() {
  const [form, setForm] = useState<RentVsBuyInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateRentVsBuy(form), [form]);

  function updateField<K extends RentVsBuyField>(key: K, value: RentVsBuyInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: RentVsBuyField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  function renderNumberField(
    id: string,
    label: string,
    tooltip: string,
    field: RentVsBuyField,
    suffix: string,
    inputMode: "decimal" | "numeric" = "decimal"
  ) {
    const err = fieldError(field);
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
            inputMode={inputMode}
            maxLength={32}
            value={form[field] as string}
            aria-describedby={`${id}-hint${err ? ` ${id}-error` : ""}`}
            aria-invalid={err ? true : undefined}
            onChange={(e) => updateField(field, e.target.value as RentVsBuyInput[typeof field])}
          />
          <span className="number-input__suffix" aria-hidden="true">
            {suffix}
          </span>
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
    <section className="calculator-card" id="calculator" aria-labelledby="rent-vs-buy-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">RENT VS. BUY · NET WEALTH &amp; BREAK-EVEN</p>
          <h2 id="rent-vs-buy-heading">Compare buying a home against renting &amp; investing</h2>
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
            {renderNumberField(
              "rvb-homePrice",
              "Home Price ($)",
              "Purchase price of the home you are considering.",
              "homePrice",
              "$"
            )}
            {renderNumberField(
              "rvb-downPaymentPercent",
              "Down Payment (%)",
              "Percentage of the home price paid upfront.",
              "downPaymentPercent",
              "%"
            )}
            {renderNumberField(
              "rvb-interestRate",
              "Interest Rate (% APR)",
              "Fixed annual mortgage interest rate.",
              "interestRate",
              "%"
            )}
            {renderNumberField(
              "rvb-loanTermYears",
              "Loan Term (Years)",
              "Mortgage amortization term in whole years (1 to 50).",
              "loanTermYears",
              "yr",
              "numeric"
            )}
            {renderNumberField(
              "rvb-holdingYears",
              "Planned Stay (Years)",
              "How many years you plan to stay in the home (1 to 50).",
              "holdingYears",
              "yr",
              "numeric"
            )}
            {renderNumberField(
              "rvb-monthlyRent",
              "Monthly Rent ($)",
              "Comparable monthly rent for a similar property.",
              "monthlyRent",
              "$/mo"
            )}
          </div>

          <details className="mortgage-disclosure">
            <summary>Homeownership costs, taxes, maintenance &amp; appreciation</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                {renderNumberField(
                  "rvb-buyingClosingPercent",
                  "Buying Closing Costs (%)",
                  "Upfront buyer closing costs as a percentage of home price.",
                  "buyingClosingPercent",
                  "%"
                )}
                {renderNumberField(
                  "rvb-sellingClosingPercent",
                  "Selling Closing Costs (%)",
                  "Agent commission and seller closing costs when selling.",
                  "sellingClosingPercent",
                  "%"
                )}
                {renderNumberField(
                  "rvb-propertyTaxPercent",
                  "Property Tax (%/yr)",
                  "Annual property tax rate as a percentage of initial home price.",
                  "propertyTaxPercent",
                  "%"
                )}
                {renderNumberField(
                  "rvb-propertyTaxIncreasePercent",
                  "Property Tax Increase (%/yr)",
                  "Expected annual growth rate of property taxes.",
                  "propertyTaxIncreasePercent",
                  "%"
                )}
                {renderNumberField(
                  "rvb-homeInsuranceAnnual",
                  "Home Insurance ($/yr)",
                  "Annual homeowners insurance premium in Year 1.",
                  "homeInsuranceAnnual",
                  "$/yr"
                )}
                {renderNumberField(
                  "rvb-hoaMonthly",
                  "HOA Fee ($/mo)",
                  "Monthly homeowners association or condo dues.",
                  "hoaMonthly",
                  "$/mo"
                )}
                {renderNumberField(
                  "rvb-maintenancePercent",
                  "Maintenance (%/yr)",
                  "Annual repairs and upkeep as a percentage of home price.",
                  "maintenancePercent",
                  "%"
                )}
                {renderNumberField(
                  "rvb-homeAppreciationPercent",
                  "Home Appreciation (%/yr)",
                  "Expected annual home value appreciation rate.",
                  "homeAppreciationPercent",
                  "%"
                )}
                {renderNumberField(
                  "rvb-costInflationPercent",
                  "Cost & Insurance Inflation (%/yr)",
                  "Annual inflation rate for insurance, HOA, and maintenance.",
                  "costInflationPercent",
                  "%"
                )}
              </div>
            </div>
          </details>

          <details className="mortgage-disclosure">
            <summary>Renting assumptions, investment return &amp; tax filing</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                {renderNumberField(
                  "rvb-rentIncreasePercent",
                  "Annual Rent Increase (%)",
                  "Expected annual rent escalation rate.",
                  "rentIncreasePercent",
                  "%"
                )}
                {renderNumberField(
                  "rvb-rentersInsuranceMonthly",
                  "Renter's Insurance ($/mo)",
                  "Monthly renter's insurance premium.",
                  "rentersInsuranceMonthly",
                  "$/mo"
                )}
                {renderNumberField(
                  "rvb-securityDeposit",
                  "Security Deposit ($)",
                  "Refundable security deposit paid at move-in.",
                  "securityDeposit",
                  "$"
                )}
                {renderNumberField(
                  "rvb-upfrontRentCost",
                  "Upfront Rental Fees ($)",
                  "Non-refundable application, broker, or move-in fees.",
                  "upfrontRentCost",
                  "$"
                )}
                {renderNumberField(
                  "rvb-investmentReturnPercent",
                  "Investment Return (%/yr)",
                  "Annual return earned on the renter's invested cash.",
                  "investmentReturnPercent",
                  "%"
                )}
                {renderNumberField(
                  "rvb-marginalTaxRatePercent",
                  "Marginal Tax Rate (%)",
                  "Combined marginal federal and state income tax rate.",
                  "marginalTaxRatePercent",
                  "%"
                )}
                <div className="field">
                  <label title="Federal tax filing status for standard deduction comparison." htmlFor="rvb-filingStatus">
                    Tax Filing Status
                  </label>
                  <span className="sr-only" id="rvb-filingStatus-hint">
                    Select federal tax filing status for itemized deduction savings.
                  </span>
                  <select
                    id="rvb-filingStatus"
                    value={form.filingStatus}
                    aria-describedby="rvb-filingStatus-hint"
                    onChange={(e) => updateField("filingStatus", e.target.value as FilingStatus)}
                  >
                    {(Object.keys(FILING_STATUS_LABELS) as FilingStatus[]).map((status) => (
                      <option key={status} value={status}>
                        {FILING_STATUS_LABELS[status]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </details>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">
                  {res.netAdvantageAtHorizon >= 0
                    ? `BUYING AHEAD AT YEAR ${res.holdingYears}`
                    : `RENTING AHEAD AT YEAR ${res.holdingYears}`}
                </p>
                <p className="answer-panel__value">
                  {formatCurrency(Math.abs(res.netAdvantageAtHorizon))}
                </p>
                <p className="answer-panel__explanation">
                  {res.netAdvantageAtHorizon >= 0
                    ? `Buying leaves you ${formatCurrency(res.netAdvantageAtHorizon)} wealthier after ${res.holdingYears} years.`
                    : `Renting & investing leaves you ${formatCurrency(Math.abs(res.netAdvantageAtHorizon))} wealthier after ${res.holdingYears} years.`}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> Net Advantage = (Home Equity − Selling Costs) − Renter Portfolio
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Break-Even Year</span>
                  <strong className="mortgage-stat__value">
                    {res.breakEvenYear !== null ? `Year ${res.breakEvenYear}` : "Beyond horizon"}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.breakEvenYear !== null
                      ? "First year buying beats renting"
                      : "Renting stays ahead across schedule"}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Buyer Net Wealth</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.buyerNetWealthAtHorizon)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    After {form.sellingClosingPercent}% selling costs
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Renter Net Wealth</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.renterNetWealthAtHorizon)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    Portfolio + {formatCurrency(Number(form.securityDeposit) || 0)} deposit
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Monthly Mortgage P&amp;I</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.monthlyPI)}</strong>
                  <span className="mortgage-stat__sub">
                    Initial cash: {formatCurrency(res.initialBuyCash)}
                  </span>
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
        <div className="mortgage-results">
          <div className="mortgage-summary-grid">
            <div className="mortgage-stat">
              <span className="mortgage-stat__label">Home Value (Year {res.holdingYears})</span>
              <strong className="mortgage-stat__value">{formatCurrency(res.homeValueAtHorizon)}</strong>
              <span className="mortgage-stat__sub">
                Remaining loan: {formatCurrency(res.loanBalanceAtHorizon)}
              </span>
            </div>
            <div className="mortgage-stat">
              <span className="mortgage-stat__label">Total Buy Cash Outflow</span>
              <strong className="mortgage-stat__value">
                {formatCurrency(res.totalBuyOutflowAtHorizon)}
              </strong>
              <span className="mortgage-stat__sub">Down payment, closing &amp; annual costs</span>
            </div>
            <div className="mortgage-stat">
              <span className="mortgage-stat__label">Total Rent Cash Outflow</span>
              <strong className="mortgage-stat__value">
                {formatCurrency(res.totalRentOutflowAtHorizon)}
              </strong>
              <span className="mortgage-stat__sub">Rent, insurance &amp; upfront fees</span>
            </div>
            <div className="mortgage-stat">
              <span className="mortgage-stat__label">Initial Mortgage Loan</span>
              <strong className="mortgage-stat__value">{formatCurrency(res.loanAmount)}</strong>
              <span className="mortgage-stat__sub">
                Down payment: {formatCurrency(res.downPaymentAmount)}
              </span>
            </div>
          </div>

          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <div>
                <h3>Year-by-Year Net Wealth Comparison</h3>
                <p>Annual cash outflows, home equity after selling costs, and invested renter wealth.</p>
              </div>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Year</th>
                    <th scope="col">Buy Outflow</th>
                    <th scope="col">Rent Outflow</th>
                    <th scope="col">Home Value</th>
                    <th scope="col">Loan Balance</th>
                    <th scope="col">Buyer Wealth</th>
                    <th scope="col">Renter Wealth</th>
                    <th scope="col">Buy Advantage</th>
                  </tr>
                </thead>
                <tbody>
                  {res.schedule.map((row) => (
                    <tr key={row.year}>
                      <td>Year {row.year}</td>
                      <td>{formatCurrency(row.annualBuyOutflow)}</td>
                      <td>{formatCurrency(row.annualRentOutflow)}</td>
                      <td>{formatCurrency(row.homeValue)}</td>
                      <td>{formatCurrency(row.loanBalance)}</td>
                      <td>{formatCurrency(row.buyerNetWealth)}</td>
                      <td>{formatCurrency(row.renterNetWealth)}</td>
                      <td>{formatCurrency(row.netAdvantageBuying)}</td>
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
