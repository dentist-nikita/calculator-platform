"use client";

import { useMemo, useState } from "react";
import {
  calculateBraSize,
  type BraSizeField,
  type BraSizeInput,
  type BraUnit,
} from "@/lib/calculators/bra-size-calculator";

const INITIAL_INPUT: BraSizeInput = {
  unit: "in",
  underbust: "30",
  bust: "36",
};

export function BraSizeCalculator() {
  const [form, setForm] = useState<BraSizeInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateBraSize(form), [form]);

  function updateField<K extends keyof BraSizeInput>(key: K, value: BraSizeInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleUnitChange(unit: BraUnit) {
    if (unit === form.unit) return;
    setForm((prev) => ({
      unit,
      underbust: unit === "cm" ? "76" : "30",
      bust: unit === "cm" ? "91" : "36",
    }));
  }

  function fieldError(key: BraSizeField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="bra-size-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">SIZING REFERENCE · US / UK / EU (EN 13402)</p>
          <h2 id="bra-size-calculator-heading">
            Estimate approximate US, UK, and EU bra sizes from band and bust measurements
          </h2>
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

      <div className="mode-picker" role="group" aria-label="Measurement unit">
        {(
          [
            { id: "in", label: "Inches (in)" },
            { id: "cm", label: "Centimeters (cm)" },
          ] as Array<{ id: BraUnit; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.unit === item.id ? " is-active" : ""}`}
            aria-pressed={form.unit === item.id}
            onClick={() => handleUnitChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label
                title={
                  form.unit === "in"
                    ? "Snug ribcage measurement directly under the bust (22–56 in)."
                    : "Snug ribcage measurement directly under the bust (55–142 cm)."
                }
                htmlFor="bra-underbust"
              >
                Underbust (band)
              </label>
              <span className="sr-only" id="bra-underbust-hint">
                Enter snug underbust measurement in {form.unit === "in" ? "inches" : "centimeters"}.
              </span>
              <div className={`number-input${fieldError("underbust") ? " has-error" : ""}`}>
                <input
                  id="bra-underbust"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.underbust}
                  aria-invalid={fieldError("underbust") ? true : undefined}
                  aria-describedby={`bra-underbust-hint${
                    fieldError("underbust") ? " bra-underbust-error" : ""
                  }`}
                  onChange={(e) => updateField("underbust", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  {form.unit}
                </span>
              </div>
              {fieldError("underbust") && (
                <p className="field__error" id="bra-underbust-error" role="alert">
                  {fieldError("underbust")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title={
                  form.unit === "in"
                    ? "Measurement around the fullest part of the bust (24–68 in)."
                    : "Measurement around the fullest part of the bust (61–173 cm)."
                }
                htmlFor="bra-bust"
              >
                Bust (fullest)
              </label>
              <span className="sr-only" id="bra-bust-hint">
                Enter fullest bust measurement in {form.unit === "in" ? "inches" : "centimeters"}.
              </span>
              <div className={`number-input${fieldError("bust") ? " has-error" : ""}`}>
                <input
                  id="bra-bust"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.bust}
                  aria-invalid={fieldError("bust") ? true : undefined}
                  aria-describedby={`bra-bust-hint${
                    fieldError("bust") ? " bra-bust-error" : ""
                  }`}
                  onChange={(e) => updateField("bust", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  {form.unit}
                </span>
              </div>
              {fieldError("bust") && (
                <p className="field__error" id="bra-bust-error" role="alert">
                  {fieldError("bust")}
                </p>
              )}
            </div>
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
                <p className="answer-panel__label">APPROXIMATE BRA SIZE</p>
                <p className="answer-panel__value">
                  US {res.usSize} <span>· UK {res.ukSize} · EU {res.euSize}</span>
                </p>
                <p className="answer-panel__explanation">
                  Sister sizes (US): <strong>{res.sisterDown}</strong> (snugger band) or{" "}
                  <strong>{res.sisterUp}</strong> (looser band).{" "}
                  <strong>Approximate reference only:</strong> actual fit varies by brand, style,
                  and band elasticity.
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula:</span>
                {res.formulaSummary}
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">US / Canada</span>
                  <strong className="mortgage-stat__value">{res.usSize}</strong>
                  <span className="mortgage-stat__sub">Band {res.usBand} · Cup {res.usCup}</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">United Kingdom</span>
                  <strong className="mortgage-stat__value">{res.ukSize}</strong>
                  <span className="mortgage-stat__sub">Band {res.usBand} · Cup {res.ukCup}</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Europe (EN 13402)</span>
                  <strong className="mortgage-stat__value">{res.euSize}</strong>
                  <span className="mortgage-stat__sub">Band {res.euBand} cm · Cup {res.euCup}</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter valid underbust and bust measurements."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
