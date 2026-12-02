"use client";

import { useMemo, useState } from "react";
import {
  calculateEstateTax,
  ESTATE_TAX_YEAR_LABELS,
  formatCurrency,
  type EstateTaxField,
  type EstateTaxInput,
  type EstateTaxYear,
} from "@/lib/calculators/estate-tax-calculator";

const INITIAL_INPUT: EstateTaxInput = {
  taxYear: "2026",
  residence: "3500000",
  stocks: "8000000",
  savings: "1500000",
  vehicles: "200000",
  retirement: "2500000",
  lifeInsurance: "2000000",
  otherAssets: "300000",
  debts: "500000",
  funeralAndAdmin: "100000",
  charitable: "400000",
  stateEstateTax: "0",
  lifetimeGifted: "1000000",
};

type NumericFieldConfig = {
  key: Exclude<EstateTaxField, "taxYear">;
  label: string;
  tooltip: string;
  hint: string;
};

const CORE_ASSET_FIELDS: NumericFieldConfig[] = [
  {
    key: "residence",
    label: "Residence & Real Estate ($)",
    tooltip: "Fair market value of primary home, vacation property, and other real estate.",
    hint: "Enter fair market value of residence and real estate in US dollars.",
  },
  {
    key: "stocks",
    label: "Stocks, Bonds & Investments ($)",
    tooltip: "Taxable brokerage accounts, mutual funds, bonds, and business interests.",
    hint: "Enter value of stocks, bonds, and non-retirement investments in US dollars.",
  },
  {
    key: "savings",
    label: "Savings, CDs & Checking ($)",
    tooltip: "Cash, checking, high-yield savings, money market accounts, and CDs.",
    hint: "Enter cash, savings, CDs, and checking balances in US dollars.",
  },
  {
    key: "retirement",
    label: "Retirement Plans ($)",
    tooltip: "401(k), IRA, Roth IRA, and pension balances included in the gross estate.",
    hint: "Enter total retirement account balances in US dollars.",
  },
  {
    key: "lifeInsurance",
    label: "Life Insurance Benefit ($)",
    tooltip: "Death benefit of policies owned by the decedent (unless held in an ILIT).",
    hint: "Enter life insurance death benefit included in the estate in US dollars.",
  },
  {
    key: "debts",
    label: "Debts & Mortgages ($)",
    tooltip: "Outstanding mortgages, personal loans, credit cards, and enforceable claims.",
    hint: "Enter total estate debts and mortgages in US dollars.",
  },
];

const EXTRA_FIELDS: NumericFieldConfig[] = [
  {
    key: "vehicles",
    label: "Vehicles, Boats & Property ($)",
    tooltip: "Estimated fair market value of vehicles, boats, art, and collectibles.",
    hint: "Enter value of vehicles and personal property in US dollars.",
  },
  {
    key: "otherAssets",
    label: "Other Assets ($)",
    tooltip: "Any remaining assets not listed above.",
    hint: "Enter value of other estate assets in US dollars.",
  },
  {
    key: "funeralAndAdmin",
    label: "Funeral & Admin Expenses ($)",
    tooltip: "Deductible funeral costs, executor fees, and estate administration expenses.",
    hint: "Enter funeral and administration expenses in US dollars.",
  },
  {
    key: "charitable",
    label: "Charitable Bequests ($)",
    tooltip: "Amounts left to qualified charitable organizations (IRC § 2055).",
    hint: "Enter deductible charitable contributions in US dollars.",
  },
  {
    key: "stateEstateTax",
    label: "State Estate / Inheritance Tax ($)",
    tooltip: "Deductible state estate or inheritance taxes paid (IRC § 2058).",
    hint: "Enter state estate or inheritance tax in US dollars.",
  },
  {
    key: "lifetimeGifted",
    label: "Lifetime Taxable Gifts ($)",
    tooltip: "Cumulative prior taxable gifts above the annual exclusion that use up exemption.",
    hint: "Enter cumulative lifetime taxable gifts in US dollars.",
  },
];

export function EstateTaxCalculator() {
  const [form, setForm] = useState<EstateTaxInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateEstateTax(form), [form]);

  function updateField<K extends EstateTaxField>(key: K, value: EstateTaxInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: EstateTaxField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function renderDollarField(cfg: NumericFieldConfig) {
    const err = fieldError(cfg.key);
    const id = `estate-${cfg.key}`;
    return (
      <div className="field" key={cfg.key}>
        <label title={cfg.tooltip} htmlFor={id}>
          {cfg.label}
        </label>
        <span className="sr-only" id={`${id}-hint`}>
          {cfg.hint}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <input
            id={id}
            type="text"
            inputMode="decimal"
            maxLength={32}
            value={form[cfg.key]}
            aria-describedby={`${id}-hint${err ? ` ${id}-error` : ""}`}
            aria-invalid={err ? true : undefined}
            onChange={(e) => updateField(cfg.key, e.target.value)}
          />
          <span className="number-input__suffix" aria-hidden="true">
            $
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

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="estate-tax-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">US FEDERAL ESTATE TAX · FORM 706 MODEL</p>
          <h2 id="estate-tax-heading">Estimate federal estate tax</h2>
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

      <div className="mode-picker" role="group" aria-label="Federal estate tax year">
        {(Object.keys(ESTATE_TAX_YEAR_LABELS) as EstateTaxYear[]).map((year) => (
          <button
            key={year}
            type="button"
            className={`mode-picker__button${form.taxYear === year ? " is-active" : ""}`}
            aria-pressed={form.taxYear === year}
            onClick={() => updateField("taxYear", year)}
          >
            {ESTATE_TAX_YEAR_LABELS[year]}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {CORE_ASSET_FIELDS.map(renderDollarField)}
          </div>

          <details className="optional-details">
            <summary>Other assets, deductions &amp; lifetime taxable gifts (6 fields)</summary>
            <div className="input-grid" style={{ marginTop: "12px" }}>
              {EXTRA_FIELDS.map(renderDollarField)}
            </div>
          </details>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">
                  ESTIMATED FEDERAL ESTATE TAX ({res.taxYear})
                </p>
                <p className="answer-panel__value">
                  {formatCurrency(res.estimatedFederalEstateTax)}
                </p>
                <p className="answer-panel__explanation">
                  {res.estimatedFederalEstateTax > 0
                    ? `Taxable base of ${formatCurrency(res.taxBase)} exceeds the ${formatCurrency(res.exemptionAmount)} exemption by ${formatCurrency(res.amountOverExemption)}.`
                    : `Taxable base of ${formatCurrency(res.taxBase)} is within the ${formatCurrency(res.exemptionAmount)} federal exemption.`}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> Tax = TentativeTax(Taxable Estate + Lifetime Gifts) − Credit(Exemption)
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Gross Estate</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.grossEstate)}</strong>
                  <span className="mortgage-stat__sub">
                    Deductions: {formatCurrency(res.totalDeductions)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Taxable Estate + Gifts</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.taxBase)}</strong>
                  <span className="mortgage-stat__sub">
                    Exemption: {formatCurrency(res.exemptionAmount)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Net Estate After Tax</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.netEstateAfterFederalTax)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    Effective rate: {res.effectiveTaxRatePercent.toFixed(2)}%
                  </span>
                </div>
              </div>

              <p className="mortgage-disclosure">
                <strong>Source &amp; Disclaimer:</strong> Based on IRS Form 706 &amp; IRC § 2001(c)
                unified rates using the 2025 ($13.99M, IRS Rev. Proc. 2024-40) and 2026 ($15.00M)
                federal basic exclusion amounts. This is an estimate only and not tax or legal
                advice.
              </p>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : ""}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
