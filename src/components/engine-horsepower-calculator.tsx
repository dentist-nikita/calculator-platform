"use client";

import { useMemo, useState } from "react";
import {
  calculateEngineHorsepower,
  type EngineHpField,
  type EngineHpInput,
  type EngineHpMode,
  type SpeedUnit,
  type WeightUnit,
} from "@/lib/calculators/engine-horsepower-calculator";

const DEFAULT_INPUT: EngineHpInput = {
  mode: "et",
  weight: "3500",
  weightUnit: "lb",
  etSeconds: "13.5",
  trapSpeed: "102",
  speedUnit: "mph",
};

export function EngineHorsepowerCalculator() {
  const [form, setForm] = useState<EngineHpInput>(DEFAULT_INPUT);

  const calculation = useMemo(() => calculateEngineHorsepower(form), [form]);
  const res = calculation.ok ? calculation.result : null;

  function fieldError(key: EngineHpField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function handleReset() {
    setForm(DEFAULT_INPUT);
  }

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="engine-hp-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">TRANSPORTATION · QUARTER-MILE EMPIRICAL HP</p>
          <h2 id="engine-hp-calculator-heading">Estimate horsepower from quarter-mile run</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
          <button type="button" className="reset-btn" onClick={handleReset}>
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="Quarter-mile estimation method">
        <button
          type="button"
          className={form.mode === "et" ? "is-active" : ""}
          onClick={() => setForm((prev) => ({ ...prev, mode: "et" as EngineHpMode }))}
        >
          Elapsed Time (ET) Method
        </button>
        <button
          type="button"
          className={form.mode === "trap-speed" ? "is-active" : ""}
          onClick={() => setForm((prev) => ({ ...prev, mode: "trap-speed" as EngineHpMode }))}
        >
          Trap-Speed Method
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label
                htmlFor="ehp-weight"
                title="Total race weight including vehicle, driver, and fuel."
              >
                Vehicle Weight (with Driver)
              </label>
              <span className="sr-only" id="ehp-weight-hint">
                Total vehicle weight including driver and fuel.
              </span>
              <div className={`number-input${fieldError("weight") ? " has-error" : ""}`}>
                <input
                  id="ehp-weight"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.weight}
                  aria-describedby={`ehp-weight-hint${fieldError("weight") ? " ehp-weight-error" : ""}`}
                  aria-invalid={fieldError("weight") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, weight: e.target.value }))}
                />
                <select
                  aria-label="Weight unit"
                  value={form.weightUnit}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, weightUnit: e.target.value as WeightUnit }))
                  }
                >
                  <option value="lb">lb</option>
                  <option value="kg">kg</option>
                  <option value="ton">US ton</option>
                </select>
              </div>
              {fieldError("weight") && (
                <p className="field__error" id="ehp-weight-error" role="alert">
                  {fieldError("weight")}
                </p>
              )}
            </div>

            {form.mode === "et" ? (
              <div className="field">
                <label
                  htmlFor="ehp-et"
                  title="Quarter-mile elapsed time in seconds (3 to 60 seconds)."
                >
                  Quarter-Mile Elapsed Time (ET)
                </label>
                <span className="sr-only" id="ehp-et-hint">
                  Quarter-mile elapsed time in seconds between 3 and 60.
                </span>
                <div className={`number-input${fieldError("etSeconds") ? " has-error" : ""}`}>
                  <input
                    id="ehp-et"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.etSeconds}
                    aria-describedby={`ehp-et-hint${fieldError("etSeconds") ? " ehp-et-error" : ""}`}
                    aria-invalid={fieldError("etSeconds") ? true : undefined}
                    onChange={(e) => setForm((prev) => ({ ...prev, etSeconds: e.target.value }))}
                  />
                  <span className="number-input__suffix">sec</span>
                </div>
                {fieldError("etSeconds") && (
                  <p className="field__error" id="ehp-et-error" role="alert">
                    {fieldError("etSeconds")}
                  </p>
                )}
              </div>
            ) : (
              <div className="field">
                <label
                  htmlFor="ehp-speed"
                  title="Quarter-mile trap speed at the finish line."
                >
                  Quarter-Mile Trap Speed
                </label>
                <span className="sr-only" id="ehp-speed-hint">
                  Quarter-mile trap speed in mph, km/h, or m/s.
                </span>
                <div className={`number-input${fieldError("trapSpeed") ? " has-error" : ""}`}>
                  <input
                    id="ehp-speed"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.trapSpeed}
                    aria-describedby={`ehp-speed-hint${fieldError("trapSpeed") ? " ehp-speed-error" : ""}`}
                    aria-invalid={fieldError("trapSpeed") ? true : undefined}
                    onChange={(e) => setForm((prev) => ({ ...prev, trapSpeed: e.target.value }))}
                  />
                  <select
                    aria-label="Speed unit"
                    value={form.speedUnit}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, speedUnit: e.target.value as SpeedUnit }))
                    }
                  >
                    <option value="mph">mph</option>
                    <option value="kmh">km/h</option>
                    <option value="ms">m/s</option>
                  </select>
                </div>
                {fieldError("trapSpeed") && (
                  <p className="field__error" id="ehp-speed-error" role="alert">
                    {fieldError("trapSpeed")}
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
                <p className="answer-panel__label">ESTIMATED WHEEL HORSEPOWER</p>
                <p className="answer-panel__value">
                  {Math.round(res.wheelHp).toLocaleString("en-US")} <span>whp</span>
                </p>
                <p className="answer-panel__explanation">
                  Empirical estimate for {Math.round(res.weightLbs).toLocaleString("en-US")} lb (
                  {Math.round(res.weightKg).toLocaleString("en-US")} kg). Estimated crank HP is
                  higher due to drivetrain loss.
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> {res.formulaSummary}
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Est. Crank (Manual)</span>
                  <strong className="mortgage-stat__value">
                    {Math.round(res.estimatedCrankHpManual)} hp
                  </strong>
                  <span className="mortgage-stat__sub">Assumes ~15% drivetrain loss</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Est. Crank (Auto)</span>
                  <strong className="mortgage-stat__value">
                    {Math.round(res.estimatedCrankHpAuto)} hp
                  </strong>
                  <span className="mortgage-stat__sub">Assumes ~18% drivetrain loss</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Wheel Power (kW)</span>
                  <strong className="mortgage-stat__value">
                    {res.kilowattsWheel.toFixed(1)} kW
                  </strong>
                  <span className="mortgage-stat__sub">SI equivalent</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Power-to-Weight</span>
                  <strong className="mortgage-stat__value">
                    {(res.weightLbs / res.wheelHp).toFixed(1)} lb/hp
                  </strong>
                  <span className="mortgage-stat__sub">Weight per wheel HP</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid vehicle weight and run data."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
