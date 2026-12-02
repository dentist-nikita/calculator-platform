"use client";

import { useMemo, useState } from "react";
import {
  calculateBac,
  type AlcoholInputMode,
  type BacField,
  type BacInput,
  type BacSex,
  type WeightUnit,
} from "@/lib/calculators/bac-calculator";

const INITIAL_INPUT: BacInput = {
  sex: "male",
  weightUnit: "lbs",
  bodyWeight: "170",
  alcoholInputMode: "drinks",
  standardDrinks: "3",
  alcoholGrams: "42",
  hoursElapsed: "2",
};

export function BacCalculator() {
  const [form, setForm] = useState<BacInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateBac(form), [form]);

  function updateField<K extends keyof BacInput>(key: K, value: BacInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: BacField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="bac-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · WIDMARK BAC ESTIMATE</p>
          <h2 id="bac-calculator-heading">Enter body weight, alcohol, and time elapsed</h2>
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

      <div className="mode-picker" role="group" aria-label="Alcohol input mode">
        {(
          [
            { id: "drinks", label: "US Standard Drinks (14 g each)" },
            { id: "grams", label: "Pure Alcohol (grams)" },
          ] as Array<{ id: AlcoholInputMode; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${
              form.alcoholInputMode === item.id ? " is-active" : ""
            }`}
            aria-pressed={form.alcoholInputMode === item.id}
            onClick={() => updateField("alcoholInputMode", item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Biological sex determines Widmark distribution constant r." htmlFor="bac-sex">
                Sex (Widmark r)
              </label>
              <span className="sr-only" id="bac-sex-hint">
                Select male (r = 0.68) or female (r = 0.55).
              </span>
              <div className="mode-picker" role="group" aria-label="Sex">
                {(
                  [
                    { id: "male", label: "Male (r = 0.68)" },
                    { id: "female", label: "Female (r = 0.55)" },
                  ] as Array<{ id: BacSex; label: string }>
                ).map((item) => (
                  <button
                    key={item.id}
                    id={item.id === "male" ? "bac-sex" : undefined}
                    type="button"
                    className={`mode-picker__button${form.sex === item.id ? " is-active" : ""}`}
                    aria-pressed={form.sex === item.id}
                    onClick={() => updateField("sex", item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label title="Weight unit (lbs or kg)." htmlFor="bac-weightUnit">
                Weight unit
              </label>
              <span className="sr-only" id="bac-weightUnit-hint">
                Select pounds or kilograms.
              </span>
              <div className="mode-picker" role="group" aria-label="Weight unit">
                {(
                  [
                    { id: "lbs", label: "Pounds (lbs)" },
                    { id: "kg", label: "Kilograms (kg)" },
                  ] as Array<{ id: WeightUnit; label: string }>
                ).map((item) => (
                  <button
                    key={item.id}
                    id={item.id === "lbs" ? "bac-weightUnit" : undefined}
                    type="button"
                    className={`mode-picker__button${
                      form.weightUnit === item.id ? " is-active" : ""
                    }`}
                    aria-pressed={form.weightUnit === item.id}
                    onClick={() => updateField("weightUnit", item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label
                title={
                  form.weightUnit === "lbs"
                    ? "Body weight in pounds (60–600 lbs)."
                    : "Body weight in kilograms (27–275 kg)."
                }
                htmlFor="bac-weight"
              >
                Body weight
              </label>
              <span className="sr-only" id="bac-weight-hint">
                Enter body weight in {form.weightUnit === "lbs" ? "pounds" : "kilograms"}.
              </span>
              <div className={`number-input${fieldError("bodyWeight") ? " has-error" : ""}`}>
                <input
                  id="bac-weight"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.bodyWeight}
                  aria-invalid={fieldError("bodyWeight") ? true : undefined}
                  aria-describedby={`bac-weight-hint${
                    fieldError("bodyWeight") ? " bac-weight-error" : ""
                  }`}
                  onChange={(e) => updateField("bodyWeight", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  {form.weightUnit}
                </span>
              </div>
              {fieldError("bodyWeight") && (
                <p className="field__error" id="bac-weight-error" role="alert">
                  {fieldError("bodyWeight")}
                </p>
              )}
            </div>

            {form.alcoholInputMode === "drinks" ? (
              <div className="field">
                <label
                  title="Number of US standard drinks (14 g pure alcohol each, e.g., 12 oz 5% beer, 5 oz 12% wine, 1.5 oz 40% spirits)."
                  htmlFor="bac-drinks"
                >
                  US standard drinks
                </label>
                <span className="sr-only" id="bac-drinks-hint">
                  Enter number of US standard drinks (0 to 30, 14 grams alcohol each).
                </span>
                <div className={`number-input${fieldError("standardDrinks") ? " has-error" : ""}`}>
                  <input
                    id="bac-drinks"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.standardDrinks}
                    aria-invalid={fieldError("standardDrinks") ? true : undefined}
                    aria-describedby={`bac-drinks-hint${
                      fieldError("standardDrinks") ? " bac-drinks-error" : ""
                    }`}
                    onChange={(e) => updateField("standardDrinks", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    drinks
                  </span>
                </div>
                {fieldError("standardDrinks") && (
                  <p className="field__error" id="bac-drinks-error" role="alert">
                    {fieldError("standardDrinks")}
                  </p>
                )}
              </div>
            ) : (
              <div className="field">
                <label title="Total grams of pure ethanol consumed (0–420 g)." htmlFor="bac-grams">
                  Pure alcohol consumed
                </label>
                <span className="sr-only" id="bac-grams-hint">
                  Enter total grams of pure alcohol consumed (0 to 420 grams).
                </span>
                <div className={`number-input${fieldError("alcoholGrams") ? " has-error" : ""}`}>
                  <input
                    id="bac-grams"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.alcoholGrams}
                    aria-invalid={fieldError("alcoholGrams") ? true : undefined}
                    aria-describedby={`bac-grams-hint${
                      fieldError("alcoholGrams") ? " bac-grams-error" : ""
                    }`}
                    onChange={(e) => updateField("alcoholGrams", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    g
                  </span>
                </div>
                {fieldError("alcoholGrams") && (
                  <p className="field__error" id="bac-grams-error" role="alert">
                    {fieldError("alcoholGrams")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label title="Hours elapsed since your first drink (0–48 hours)." htmlFor="bac-hours">
                Hours since first drink
              </label>
              <span className="sr-only" id="bac-hours-hint">
                Enter hours elapsed since first drink from 0 to 48.
              </span>
              <div className={`number-input${fieldError("hoursElapsed") ? " has-error" : ""}`}>
                <input
                  id="bac-hours"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.hoursElapsed}
                  aria-invalid={fieldError("hoursElapsed") ? true : undefined}
                  aria-describedby={`bac-hours-hint${
                    fieldError("hoursElapsed") ? " bac-hours-error" : ""
                  }`}
                  onChange={(e) => updateField("hoursElapsed", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  hrs
                </span>
              </div>
              {fieldError("hoursElapsed") && (
                <p className="field__error" id="bac-hours-error" role="alert">
                  {fieldError("hoursElapsed")}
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
                <p className="answer-panel__label">ESTIMATED BLOOD ALCOHOL CONCENTRATION</p>
                <p className="answer-panel__value">
                  {res.estimatedBacPercent.toFixed(3)}%{" "}
                  <span>
                    · {res.aboveUsLegalLimit ? "≥ 0.08% US DUI limit" : "Below 0.08%"}
                  </span>
                </p>
                <p className="answer-panel__explanation">
                  {res.impairmentBand}.{" "}
                  <strong>Safety warning: Estimate only — never use to determine fitness to drive.</strong>{" "}
                  Real BAC varies widely with food, liver metabolism, medications, and drink
                  strength.
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula:</span>
                {res.formulaSummary}
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Time to 0.00% (from now)</span>
                  <strong className="mortgage-stat__value">
                    {res.hoursToZeroFromNow.toFixed(1)} hrs
                  </strong>
                  <span className="mortgage-stat__sub">At 0.015%/hr avg.</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Peak (unmetabolized)</span>
                  <strong className="mortgage-stat__value">
                    {res.peakBacPercent.toFixed(3)}%
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.alcoholGrams.toFixed(0)} g ethanol
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Standard drinks eq.</span>
                  <strong className="mortgage-stat__value">
                    {res.standardDrinksEquivalent.toFixed(1)}
                  </strong>
                  <span className="mortgage-stat__sub">14 g pure alcohol/drink</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter valid weight, alcohol amount, and elapsed hours."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
