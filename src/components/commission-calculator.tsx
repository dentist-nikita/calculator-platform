"use client";

import { useMemo, useState } from "react";
import {
  calculateCommission,
  formatCurrency,
  type CommissionField,
  type CommissionInput,
  type CommissionMode,
  type CommissionTier,
  type CommissionUnit,
} from "@/lib/calculators/commission-calculator";

const INITIAL_INPUT: CommissionInput = {
  mode: "simple",
  salesPrice: "200000",
  simpleRate: "3",
  hasBaseCommission: true,
  baseCommission: "1000",
  baseUnit: "$",
  isTiered: true,
  flatVariable: "3",
  flatVariableUnit: "%",
  tiers: [
    { upTo: "20000", rate: "3", unit: "%" },
    { upTo: "", rate: "5", unit: "%" },
    { upTo: "", rate: "", unit: "%" },
    { upTo: "", rate: "", unit: "%" },
  ],
};

export function CommissionCalculator() {
  const [form, setForm] = useState<CommissionInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateCommission(form), [form]);

  function updateField<K extends keyof CommissionInput>(key: K, value: CommissionInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function updateTier(index: number, patch: Partial<CommissionTier>) {
    setForm((prev) => ({
      ...prev,
      tiers: prev.tiers.map((t, i) => (i === index ? { ...t, ...patch } : t)),
    }));
  }

  function fieldError(key: CommissionField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="commission-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">SALES &amp; REAL ESTATE · FLAT OR TIERED COMMISSION</p>
          <h2 id="commission-heading">Calculate sales commission and net proceeds</h2>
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

      <div className="mode-picker" role="group" aria-label="Commission calculation mode">
        {(
          [
            { id: "simple", label: "Simple Rate (%)" },
            { id: "tiered", label: "Base + Tiered" },
          ] as { id: CommissionMode; label: string }[]
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            className={form.mode === m.id ? "is-active" : ""}
            aria-pressed={form.mode === m.id}
            onClick={() => updateField("mode", m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Total sale price or revenue volume ($)." htmlFor="comm-salesPrice">
                Sales Price / Volume ($)
              </label>
              <span className="sr-only" id="comm-salesPrice-hint">
                Total sales price or volume in US dollars.
              </span>
              <div className={`number-input${fieldError("salesPrice") ? " has-error" : ""}`}>
                <input
                  id="comm-salesPrice"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.salesPrice}
                  aria-describedby={`comm-salesPrice-hint${fieldError("salesPrice") ? " comm-salesPrice-error" : ""}`}
                  aria-invalid={fieldError("salesPrice") ? true : undefined}
                  onChange={(e) => updateField("salesPrice", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("salesPrice") && (
                <p className="field__error" id="comm-salesPrice-error" role="alert">
                  {fieldError("salesPrice")}
                </p>
              )}
            </div>

            {form.mode === "simple" ? (
              <div className="field">
                <label title="Flat commission percentage (0%–100%)." htmlFor="comm-simpleRate">
                  Commission Rate (%)
                </label>
                <span className="sr-only" id="comm-simpleRate-hint">
                  Flat commission percentage rate.
                </span>
                <div className={`number-input${fieldError("simpleRate") ? " has-error" : ""}`}>
                  <input
                    id="comm-simpleRate"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.simpleRate}
                    aria-describedby={`comm-simpleRate-hint${fieldError("simpleRate") ? " comm-simpleRate-error" : ""}`}
                    aria-invalid={fieldError("simpleRate") ? true : undefined}
                    onChange={(e) => updateField("simpleRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("simpleRate") && (
                  <p className="field__error" id="comm-simpleRate-error" role="alert">
                    {fieldError("simpleRate")}
                  </p>
                )}
              </div>
            ) : (
              <>
                <div className="field">
                  <label title="Fixed base commission or percentage before tiers." htmlFor="comm-baseCommission">
                    Base Commission ({form.baseUnit})
                  </label>
                  <span className="sr-only" id="comm-baseCommission-hint">
                    Base commission amount in dollars or percentage.
                  </span>
                  <div className={`number-input${fieldError("baseCommission") ? " has-error" : ""}`}>
                    <input
                      id="comm-baseCommission"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.baseCommission}
                      aria-describedby={`comm-baseCommission-hint${fieldError("baseCommission") ? " comm-baseCommission-error" : ""}`}
                      aria-invalid={fieldError("baseCommission") ? true : undefined}
                      onChange={(e) => updateField("baseCommission", e.target.value)}
                    />
                    <select
                      aria-label="Base commission unit"
                      value={form.baseUnit}
                      onChange={(e) => updateField("baseUnit", e.target.value as CommissionUnit)}
                    >
                      <option value="$">$</option>
                      <option value="%">%</option>
                    </select>
                  </div>
                  {fieldError("baseCommission") && (
                    <p className="field__error" id="comm-baseCommission-error" role="alert">
                      {fieldError("baseCommission")}
                    </p>
                  )}
                </div>

                {form.tiers.slice(0, 2).map((tier, idx) => {
                  const err = fieldError(`tier-${idx}`);
                  return (
                    <div className="field" key={idx}>
                      <label
                        title={`Tier ${idx + 1} rate (%) and upper sales cap (leave cap blank for uncapped).`}
                        htmlFor={`comm-tier-${idx}-rate`}
                      >
                        Tier {idx + 1} Rate (%) {idx === 0 ? "up to Cap" : "(Remainder)"}
                      </label>
                      <span className="sr-only" id={`comm-tier-${idx}-hint`}>
                        Commission rate for tier {idx + 1}.
                      </span>
                      <div className={`number-input${err ? " has-error" : ""}`}>
                        <input
                          id={`comm-tier-${idx}-rate`}
                          type="text"
                          inputMode="decimal"
                          maxLength={32}
                          value={tier.rate}
                          aria-describedby={`comm-tier-${idx}-hint${err ? ` comm-tier-${idx}-error` : ""}`}
                          aria-invalid={err ? true : undefined}
                          onChange={(e) => updateTier(idx, { rate: e.target.value })}
                        />
                        <span className="number-input__suffix" aria-hidden="true">%</span>
                      </div>
                      {err && (
                        <p className="field__error" id={`comm-tier-${idx}-error`} role="alert">
                          {err}
                        </p>
                      )}
                    </div>
                  );
                })}
              </>
            )}
          </div>

          {form.mode === "tiered" && (
            <details className="mortgage-disclosure">
              <summary>Tier thresholds &amp; additional tiers (optional)</summary>
              <div className="input-grid">
                <div className="field">
                  <label title="Upper sales bound for Tier 1 (e.g. 20000)." htmlFor="comm-tier-0-upTo">
                    Tier 1 Upper Bound ($)
                  </label>
                  <span className="sr-only" id="comm-tier-0-upTo-hint">
                    Upper sales threshold for Tier 1.
                  </span>
                  <div className="number-input">
                    <input
                      id="comm-tier-0-upTo"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.tiers[0].upTo}
                      aria-describedby="comm-tier-0-upTo-hint"
                      onChange={(e) => updateTier(0, { upTo: e.target.value })}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$</span>
                  </div>
                </div>

                <div className="field">
                  <label title="Upper sales bound for Tier 2 (blank = no cap)." htmlFor="comm-tier-1-upTo">
                    Tier 2 Upper Bound ($)
                  </label>
                  <span className="sr-only" id="comm-tier-1-upTo-hint">
                    Optional upper sales threshold for Tier 2.
                  </span>
                  <div className="number-input">
                    <input
                      id="comm-tier-1-upTo"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      placeholder="Uncapped"
                      value={form.tiers[1].upTo}
                      aria-describedby="comm-tier-1-upTo-hint"
                      onChange={(e) => updateTier(1, { upTo: e.target.value })}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$</span>
                  </div>
                </div>

                <div className="field">
                  <label title="Optional Tier 3 rate (%)." htmlFor="comm-tier-2-rate">
                    Tier 3 Rate (%)
                  </label>
                  <span className="sr-only" id="comm-tier-2-rate-hint">
                    Optional Tier 3 commission rate.
                  </span>
                  <div className="number-input">
                    <input
                      id="comm-tier-2-rate"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      placeholder="Optional"
                      value={form.tiers[2].rate}
                      aria-describedby="comm-tier-2-rate-hint"
                      onChange={(e) => updateTier(2, { rate: e.target.value })}
                    />
                    <span className="number-input__suffix" aria-hidden="true">%</span>
                  </div>
                </div>

                <div className="field">
                  <label title="Include or exclude base commission." htmlFor="comm-hasBase">
                    Include Base Commission
                  </label>
                  <span className="sr-only" id="comm-hasBase-hint">
                    Toggle base commission inclusion.
                  </span>
                  <div className="number-input">
                    <select
                      id="comm-hasBase"
                      aria-describedby="comm-hasBase-hint"
                      value={form.hasBaseCommission ? "yes" : "no"}
                      onChange={(e) => updateField("hasBaseCommission", e.target.value === "yes")}
                    >
                      <option value="yes">Yes (Include base)</option>
                      <option value="no">No (Tiers only)</option>
                    </select>
                  </div>
                </div>
              </div>
            </details>
          )}
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${res ? " answer-panel--success" : ""}`}
            aria-live="polite"
            aria-atomic="true"
          >
            {res ? (
              <>
                <p className="answer-panel__label">TOTAL COMMISSION</p>
                <p className="answer-panel__value">{formatCurrency(res.totalCommission)}</p>
                <p className="formula-caption">
                  Effective rate: <strong>{res.effectiveRatePct.toFixed(2)}%</strong> · Net proceeds:{" "}
                  <strong>{formatCurrency(res.netProceedsAfterCommission)}</strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid commission inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>Sales Volume</span>
                <strong>{formatCurrency(res.salesPrice)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Base Commission</span>
                <strong>{formatCurrency(res.baseCommissionAmount)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Variable Commission</span>
                <strong>{formatCurrency(res.variableCommissionAmount)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Net After Commission</span>
                <strong>{formatCurrency(res.netProceedsAfterCommission)}</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {res && res.tierBreakdowns.length > 0 && (
        <details className="mortgage-disclosure">
          <summary>Tier-by-tier commission breakdown ({res.tierBreakdowns.length} tiers)</summary>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Tier</th>
                  <th>Sales Range</th>
                  <th>Sales in Tier</th>
                  <th>Commission Earned</th>
                </tr>
              </thead>
              <tbody>
                {res.tierBreakdowns.map((row) => (
                  <tr key={row.tierIndex}>
                    <td>Tier {row.tierIndex}</td>
                    <td>{row.rangeLabel}</td>
                    <td>{formatCurrency(row.salesInTier)}</td>
                    <td>{formatCurrency(row.commissionEarned)}</td>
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
