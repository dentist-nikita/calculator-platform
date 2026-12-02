"use client";

import { useMemo, useState } from "react";
import {
  calculateMargin,
  formatCurrency,
  formatPercent,
  type MarginField,
  type MarginInput,
  type MarginMode,
} from "@/lib/calculators/margin-calculator";

const INITIAL_INPUT: MarginInput = {
  mode: "cost-revenue",
  cost: "120",
  revenue: "160",
  marginPercent: "25",
  markupPercent: "33.33",
};

const MODE_LABELS: Record<MarginMode, string> = {
  "cost-revenue": "Cost & Revenue",
  "cost-margin": "Cost & Margin %",
  "cost-markup": "Cost & Markup %",
};

export function MarginCalculator() {
  const [form, setForm] = useState<MarginInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateMargin(form), [form]);

  function updateField<K extends keyof MarginInput>(key: K, value: MarginInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: MarginField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="margin-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">FINANCE · PROFITABILITY</p>
          <h2 id="margin-calculator-heading">Calculate gross margin, markup &amp; profit</h2>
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

      <div className="mode-picker" role="group" aria-label="Margin calculation mode">
        {(Object.keys(MODE_LABELS) as MarginMode[]).map((modeKey) => (
          <button
            key={modeKey}
            type="button"
            className={`mode-picker__button${form.mode === modeKey ? " is-active" : ""}`}
            aria-pressed={form.mode === modeKey}
            onClick={() => updateField("mode", modeKey)}
          >
            {MODE_LABELS[modeKey]}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label
                htmlFor="margin-cost"
                title="Direct cost of goods sold or service delivery ($0 to $100,000,000)."
              >
                Cost ($)
              </label>
              <span className="sr-only" id="margin-cost-hint">
                Direct cost of goods sold or service delivery ($0 to $100,000,000).
              </span>
              <div className={`number-input${fieldError("cost") ? " has-error" : ""}`}>
                <input
                  id="margin-cost"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.cost}
                  aria-describedby={`margin-cost-hint${fieldError("cost") ? " margin-cost-error" : ""}`}
                  aria-invalid={fieldError("cost") ? true : undefined}
                  onChange={(e) => updateField("cost", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  $
                </span>
              </div>
              {fieldError("cost") && (
                <p className="field__error" id="margin-cost-error" role="alert">
                  {fieldError("cost")}
                </p>
              )}
            </div>

            {form.mode === "cost-revenue" && (
              <div className="field">
                <label
                  htmlFor="margin-revenue"
                  title="Selling price or total revenue (greater than $0 up to $100,000,000)."
                >
                  Revenue ($)
                </label>
                <span className="sr-only" id="margin-revenue-hint">
                  Selling price or total revenue (greater than $0 up to $100,000,000).
                </span>
                <div className={`number-input${fieldError("revenue") ? " has-error" : ""}`}>
                  <input
                    id="margin-revenue"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.revenue}
                    aria-describedby={`margin-revenue-hint${fieldError("revenue") ? " margin-revenue-error" : ""}`}
                    aria-invalid={fieldError("revenue") ? true : undefined}
                    onChange={(e) => updateField("revenue", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    $
                  </span>
                </div>
                {fieldError("revenue") && (
                  <p className="field__error" id="margin-revenue-error" role="alert">
                    {fieldError("revenue")}
                  </p>
                )}
              </div>
            )}

            {form.mode === "cost-margin" && (
              <div className="field">
                <label
                  htmlFor="margin-percent"
                  title="Target gross profit margin percentage (less than 100%)."
                >
                  Gross Margin (%)
                </label>
                <span className="sr-only" id="margin-percent-hint">
                  Target gross profit margin percentage (less than 100%).
                </span>
                <div className={`number-input${fieldError("marginPercent") ? " has-error" : ""}`}>
                  <input
                    id="margin-percent"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.marginPercent}
                    aria-describedby={`margin-percent-hint${fieldError("marginPercent") ? " margin-percent-error" : ""}`}
                    aria-invalid={fieldError("marginPercent") ? true : undefined}
                    onChange={(e) => updateField("marginPercent", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    %
                  </span>
                </div>
                {fieldError("marginPercent") && (
                  <p className="field__error" id="margin-percent-error" role="alert">
                    {fieldError("marginPercent")}
                  </p>
                )}
              </div>
            )}

            {form.mode === "cost-markup" && (
              <div className="field">
                <label
                  htmlFor="margin-markup"
                  title="Target markup percentage over cost (-100% to 10,000%)."
                >
                  Markup (%)
                </label>
                <span className="sr-only" id="margin-markup-hint">
                  Target markup percentage over cost (-100% to 10,000%).
                </span>
                <div className={`number-input${fieldError("markupPercent") ? " has-error" : ""}`}>
                  <input
                    id="margin-markup"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.markupPercent}
                    aria-describedby={`margin-markup-hint${fieldError("markupPercent") ? " margin-markup-error" : ""}`}
                    aria-invalid={fieldError("markupPercent") ? true : undefined}
                    onChange={(e) => updateField("markupPercent", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    %
                  </span>
                </div>
                {fieldError("markupPercent") && (
                  <p className="field__error" id="margin-markup-error" role="alert">
                    {fieldError("markupPercent")}
                  </p>
                )}
              </div>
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
                <p className="answer-panel__label">
                  {res.mode === "cost-revenue" ? "GROSS MARGIN" : "SELLING REVENUE"}
                </p>
                <p className="answer-panel__value">
                  {res.mode === "cost-revenue"
                    ? res.grossMarginPercent !== null
                      ? formatPercent(res.grossMarginPercent)
                      : "N/A"
                    : formatCurrency(res.revenue)}
                </p>
                <p className="answer-panel__explanation">
                  Gross Profit: {formatCurrency(res.grossProfit)} · Markup:{" "}
                  {res.markupPercent !== null ? formatPercent(res.markupPercent) : "N/A (cost is $0)"}
                  {res.mode !== "cost-revenue" && res.grossMarginPercent !== null
                    ? ` · Margin: ${formatPercent(res.grossMarginPercent)}`
                    : ""}
                  .
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span>{" "}
                {res.mode === "cost-revenue"
                  ? "Margin = (Revenue − Cost) ÷ Revenue × 100"
                  : res.mode === "cost-margin"
                    ? "Revenue = Cost ÷ (1 − Margin ÷ 100)"
                    : "Revenue = Cost × (1 + Markup ÷ 100)"}
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Gross Profit</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.grossProfit)}</strong>
                  <span className="mortgage-stat__sub">Revenue − Cost</span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Gross Margin</span>
                  <strong className="mortgage-stat__value">
                    {res.grossMarginPercent !== null
                      ? formatPercent(res.grossMarginPercent)
                      : "N/A"}
                  </strong>
                  <span className="mortgage-stat__sub">Profit ÷ Revenue</span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Markup</span>
                  <strong className="mortgage-stat__value">
                    {res.markupPercent !== null ? formatPercent(res.markupPercent) : "N/A"}
                  </strong>
                  <span className="mortgage-stat__sub">Profit ÷ Cost</span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Cost / Revenue</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.cost)} / {formatCurrency(res.revenue)}
                  </strong>
                  <span className="mortgage-stat__sub">Unit economics</span>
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
