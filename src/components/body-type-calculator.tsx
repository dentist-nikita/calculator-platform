"use client";

import { useMemo, useState } from "react";
import {
  calculateBodyType,
  type BodyTypeField,
  type BodyTypeInput,
  type BodyTypeUnit,
} from "@/lib/calculators/body-type-calculator";

const INITIAL_INPUT: BodyTypeInput = {
  unit: "inches",
  bust: "36",
  waist: "26",
  highHip: "33",
  hip: "36",
};

export function BodyTypeCalculator() {
  const [form, setForm] = useState<BodyTypeInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateBodyType(form), [form]);

  function updateField<K extends keyof BodyTypeInput>(key: K, value: BodyTypeInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleUnitSwitch(nextUnit: BodyTypeUnit) {
    if (nextUnit === form.unit) return;
    setForm(
      nextUnit === "cm"
        ? { unit: "cm", bust: "90", waist: "60", highHip: "80", hip: "90" }
        : INITIAL_INPUT,
    );
  }

  function fieldError(key: BodyTypeField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;
  const unitLabel = form.unit === "inches" ? "in" : "cm";

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="body-type-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · BODY PROPORTIONS</p>
          <h2 id="body-type-calculator-heading">Enter bust, waist, high hip &amp; hip</h2>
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

      <div className="mode-picker" role="group" aria-label="Measurement units">
        {(
          [
            { id: "inches", label: "Inches (in)" },
            { id: "cm", label: "Centimeters (cm)" },
          ] as Array<{ id: BodyTypeUnit; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-pill${form.unit === item.id ? " is-active" : ""}`}
            aria-pressed={form.unit === item.id}
            onClick={() => handleUnitSwitch(item.id)}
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
                title="Circumference around the fullest part of the bust or chest."
                htmlFor="bt-bust"
              >
                Bust / chest size ({unitLabel})
              </label>
              <span className="sr-only" id="bt-bust-hint">
                Enter bust or chest circumference in {form.unit}.
              </span>
              <div className={`number-input${fieldError("bust") ? " has-error" : ""}`}>
                <input
                  id="bt-bust"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.bust}
                  aria-invalid={fieldError("bust") ? true : undefined}
                  aria-describedby={`bt-bust-hint${fieldError("bust") ? " bt-bust-error" : ""}`}
                  onChange={(e) => updateField("bust", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  {unitLabel}
                </span>
              </div>
              {fieldError("bust") && (
                <p className="field__error" id="bt-bust-error" role="alert">
                  {fieldError("bust")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="Circumference around the narrowest part of your natural waist."
                htmlFor="bt-waist"
              >
                Waist size ({unitLabel})
              </label>
              <span className="sr-only" id="bt-waist-hint">
                Enter natural waist circumference in {form.unit}.
              </span>
              <div className={`number-input${fieldError("waist") ? " has-error" : ""}`}>
                <input
                  id="bt-waist"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.waist}
                  aria-invalid={fieldError("waist") ? true : undefined}
                  aria-describedby={`bt-waist-hint${fieldError("waist") ? " bt-waist-error" : ""}`}
                  onChange={(e) => updateField("waist", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  {unitLabel}
                </span>
              </div>
              {fieldError("waist") && (
                <p className="field__error" id="bt-waist-error" role="alert">
                  {fieldError("waist")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="Circumference around the upper hip bone (about 3–4 inches below the waist)."
                htmlFor="bt-highHip"
              >
                High hip size ({unitLabel})
              </label>
              <span className="sr-only" id="bt-highHip-hint">
                Enter high hip circumference in {form.unit}.
              </span>
              <div className={`number-input${fieldError("highHip") ? " has-error" : ""}`}>
                <input
                  id="bt-highHip"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.highHip}
                  aria-invalid={fieldError("highHip") ? true : undefined}
                  aria-describedby={`bt-highHip-hint${
                    fieldError("highHip") ? " bt-highHip-error" : ""
                  }`}
                  onChange={(e) => updateField("highHip", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  {unitLabel}
                </span>
              </div>
              {fieldError("highHip") && (
                <p className="field__error" id="bt-highHip-error" role="alert">
                  {fieldError("highHip")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="Circumference around the fullest part of the hips and glutes."
                htmlFor="bt-hip"
              >
                Full hip size ({unitLabel})
              </label>
              <span className="sr-only" id="bt-hip-hint">
                Enter full hip circumference in {form.unit}.
              </span>
              <div className={`number-input${fieldError("hip") ? " has-error" : ""}`}>
                <input
                  id="bt-hip"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.hip}
                  aria-invalid={fieldError("hip") ? true : undefined}
                  aria-describedby={`bt-hip-hint${fieldError("hip") ? " bt-hip-error" : ""}`}
                  onChange={(e) => updateField("hip", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  {unitLabel}
                </span>
              </div>
              {fieldError("hip") && (
                <p className="field__error" id="bt-hip-error" role="alert">
                  {fieldError("hip")}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${res ? " answer-panel--success" : ""}`}
            aria-live="polite"
            aria-atomic="true"
          >
            {res ? (
              <>
                <p className="answer-panel__eyebrow">ESTIMATED BODY SHAPE</p>
                <div className="answer-panel__value">{res.shapeLabel}</div>
                <p className="answer-panel__sub">{res.shapeSummary}</p>
              </>
            ) : (
              <>
                <p className="answer-panel__eyebrow">CHECK YOUR INPUT</p>
                <div className="answer-panel__value">—</div>
                <p className="answer-panel__sub">
                  {!calculation.ok ? calculation.error : "Enter valid measurements."}
                </p>
              </>
            )}
          </div>

          {res && (
            <>
              <p className="formula-caption">
                NCSU FFIT anthropometric classification · WHR = Waist ÷ Hip
              </p>

              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>Waist-to-Hip Ratio (WHR)</span>
                  <strong>{res.waistToHipRatio.toFixed(2)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Bust − Waist</span>
                  <strong>{res.bustToWaistDiffIn.toFixed(1)} in</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Hip − Waist</span>
                  <strong>{res.hipToWaistDiffIn.toFixed(1)} in</strong>
                </div>
              </div>
            </>
          )}

          <p className="mortgage-disclosure">
            <strong>Anthropometric note:</strong> Body shape categories reflect apparel-sizing
            proportions (NCSU FFIT) rather than health diagnoses. Waist-to-hip ratio is provided
            for general informational reference only.
          </p>
        </div>
      </div>
    </section>
  );
}
