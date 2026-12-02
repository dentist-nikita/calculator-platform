"use client";

import { useMemo, useState } from "react";
import {
  calculateTireSize,
  type TireSizeField,
  type TireSizeInput,
} from "@/lib/calculators/tire-size-calculator";

const DEFAULT_INPUT: TireSizeInput = {
  tire1Width: "265",
  tire1Aspect: "70",
  tire1Rim: "17",
  tire2Width: "285",
  tire2Aspect: "70",
  tire2Rim: "17",
};

export function TireSizeCalculator() {
  const [form, setForm] = useState<TireSizeInput>(DEFAULT_INPUT);

  const calculation = useMemo(() => calculateTireSize(form), [form]);
  const res = calculation.ok ? calculation.result : null;

  function fieldError(key: TireSizeField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function handleReset() {
    setForm(DEFAULT_INPUT);
  }

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="tire-size-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">TRANSPORTATION · P-METRIC TIRE COMPARISON</p>
          <h2 id="tire-size-calculator-heading">Compare two tire sizes</h2>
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

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label htmlFor="ts-w1" title="Section width of Tire 1 in millimeters (e.g. 265).">
                Tire 1 Width (mm)
              </label>
              <span className="sr-only" id="ts-w1-hint">
                Current tire section width in millimeters, 100 to 500.
              </span>
              <div className={`number-input${fieldError("tire1Width") ? " has-error" : ""}`}>
                <input
                  id="ts-w1"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.tire1Width}
                  aria-describedby={`ts-w1-hint${fieldError("tire1Width") ? " ts-w1-error" : ""}`}
                  aria-invalid={fieldError("tire1Width") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, tire1Width: e.target.value }))}
                />
                <span className="number-input__suffix">mm</span>
              </div>
              {fieldError("tire1Width") && (
                <p className="field__error" id="ts-w1-error" role="alert">
                  {fieldError("tire1Width")}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="ts-a1" title="Aspect ratio (sidewall height % of width) of Tire 1.">
                Tire 1 Aspect Ratio
              </label>
              <span className="sr-only" id="ts-a1-hint">
                Current tire aspect ratio percentage, 20 to 100.
              </span>
              <div className={`number-input${fieldError("tire1Aspect") ? " has-error" : ""}`}>
                <input
                  id="ts-a1"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.tire1Aspect}
                  aria-describedby={`ts-a1-hint${fieldError("tire1Aspect") ? " ts-a1-error" : ""}`}
                  aria-invalid={fieldError("tire1Aspect") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, tire1Aspect: e.target.value }))}
                />
                <span className="number-input__suffix">%</span>
              </div>
              {fieldError("tire1Aspect") && (
                <p className="field__error" id="ts-a1-error" role="alert">
                  {fieldError("tire1Aspect")}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="ts-r1" title="Wheel rim diameter of Tire 1 in inches (e.g. 17).">
                Tire 1 Wheel (in)
              </label>
              <span className="sr-only" id="ts-r1-hint">
                Current tire wheel diameter in inches, 10 to 30.
              </span>
              <div className={`number-input${fieldError("tire1Rim") ? " has-error" : ""}`}>
                <input
                  id="ts-r1"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.tire1Rim}
                  aria-describedby={`ts-r1-hint${fieldError("tire1Rim") ? " ts-r1-error" : ""}`}
                  aria-invalid={fieldError("tire1Rim") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, tire1Rim: e.target.value }))}
                />
                <span className="number-input__suffix">in</span>
              </div>
              {fieldError("tire1Rim") && (
                <p className="field__error" id="ts-r1-error" role="alert">
                  {fieldError("tire1Rim")}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="ts-w2" title="Section width of Tire 2 in millimeters (e.g. 285).">
                Tire 2 Width (mm)
              </label>
              <span className="sr-only" id="ts-w2-hint">
                New tire section width in millimeters, 100 to 500.
              </span>
              <div className={`number-input${fieldError("tire2Width") ? " has-error" : ""}`}>
                <input
                  id="ts-w2"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.tire2Width}
                  aria-describedby={`ts-w2-hint${fieldError("tire2Width") ? " ts-w2-error" : ""}`}
                  aria-invalid={fieldError("tire2Width") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, tire2Width: e.target.value }))}
                />
                <span className="number-input__suffix">mm</span>
              </div>
              {fieldError("tire2Width") && (
                <p className="field__error" id="ts-w2-error" role="alert">
                  {fieldError("tire2Width")}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="ts-a2" title="Aspect ratio (sidewall height % of width) of Tire 2.">
                Tire 2 Aspect Ratio
              </label>
              <span className="sr-only" id="ts-a2-hint">
                New tire aspect ratio percentage, 20 to 100.
              </span>
              <div className={`number-input${fieldError("tire2Aspect") ? " has-error" : ""}`}>
                <input
                  id="ts-a2"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.tire2Aspect}
                  aria-describedby={`ts-a2-hint${fieldError("tire2Aspect") ? " ts-a2-error" : ""}`}
                  aria-invalid={fieldError("tire2Aspect") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, tire2Aspect: e.target.value }))}
                />
                <span className="number-input__suffix">%</span>
              </div>
              {fieldError("tire2Aspect") && (
                <p className="field__error" id="ts-a2-error" role="alert">
                  {fieldError("tire2Aspect")}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="ts-r2" title="Wheel rim diameter of Tire 2 in inches.">
                Tire 2 Wheel (in)
              </label>
              <span className="sr-only" id="ts-r2-hint">
                New tire wheel diameter in inches, 10 to 30.
              </span>
              <div className={`number-input${fieldError("tire2Rim") ? " has-error" : ""}`}>
                <input
                  id="ts-r2"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.tire2Rim}
                  aria-describedby={`ts-r2-hint${fieldError("tire2Rim") ? " ts-r2-error" : ""}`}
                  aria-invalid={fieldError("tire2Rim") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, tire2Rim: e.target.value }))}
                />
                <span className="number-input__suffix">in</span>
              </div>
              {fieldError("tire2Rim") && (
                <p className="field__error" id="ts-r2-error" role="alert">
                  {fieldError("tire2Rim")}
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
                <p className="answer-panel__label">DIAMETER DIFFERENCE</p>
                <p className="answer-panel__value">
                  {res.diameterDiffPercent >= 0 ? "+" : ""}
                  {res.diameterDiffPercent.toFixed(2)}%{" "}
                  <span>
                    ({res.diameterDiffIn >= 0 ? "+" : ""}
                    {res.diameterDiffIn.toFixed(2)} in)
                  </span>
                </p>
                <p className="answer-panel__explanation">
                  {res.withinThreePercentRule
                    ? "Within the ±3% industry guideline for safe fitment and ABS calibration."
                    : "Exceeds the ±3% industry guideline — check fender clearance, gearing, and ABS/speedometer calibration."}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> {res.formulaSummary}
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">At 60 mph Indicated</span>
                  <strong className="mortgage-stat__value">
                    {res.speedAt60Mph.toFixed(1)} mph
                  </strong>
                  <span className="mortgage-stat__sub">Actual road speed</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">At 70 mph Indicated</span>
                  <strong className="mortgage-stat__value">
                    {res.speedAt70Mph.toFixed(1)} mph
                  </strong>
                  <span className="mortgage-stat__sub">Highway speed</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Revs / Mile Diff</span>
                  <strong className="mortgage-stat__value">
                    {res.revsPerMileDiff >= 0 ? "+" : ""}
                    {res.revsPerMileDiff.toFixed(1)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.tire1.revsPerMile.toFixed(0)} vs {res.tire2.revsPerMile.toFixed(0)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Sidewall Diff</span>
                  <strong className="mortgage-stat__value">
                    {res.sidewallDiffIn >= 0 ? "+" : ""}
                    {res.sidewallDiffIn.toFixed(2)} in
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.sidewallDiffPercent >= 0 ? "+" : ""}
                    {res.sidewallDiffPercent.toFixed(1)}%
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid tire dimensions."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="table-scroll">
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Metric</th>
                <th>Tire 1 ({res.tire1.code})</th>
                <th>Tire 2 ({res.tire2.code})</th>
                <th>Difference</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Overall Diameter</td>
                <td>
                  {res.tire1.diameterIn.toFixed(2)} in ({res.tire1.diameterMm.toFixed(0)} mm)
                </td>
                <td>
                  {res.tire2.diameterIn.toFixed(2)} in ({res.tire2.diameterMm.toFixed(0)} mm)
                </td>
                <td>
                  {res.diameterDiffIn >= 0 ? "+" : ""}
                  {res.diameterDiffIn.toFixed(2)} in ({res.diameterDiffPercent.toFixed(2)}%)
                </td>
              </tr>
              <tr>
                <td>Section Width</td>
                <td>
                  {res.tire1.widthIn.toFixed(2)} in ({res.tire1.widthMm} mm)
                </td>
                <td>
                  {res.tire2.widthIn.toFixed(2)} in ({res.tire2.widthMm} mm)
                </td>
                <td>{res.tire2.widthMm - res.tire1.widthMm} mm</td>
              </tr>
              <tr>
                <td>Sidewall Height</td>
                <td>
                  {res.tire1.sidewallIn.toFixed(2)} in ({res.tire1.sidewallMm.toFixed(1)} mm)
                </td>
                <td>
                  {res.tire2.sidewallIn.toFixed(2)} in ({res.tire2.sidewallMm.toFixed(1)} mm)
                </td>
                <td>
                  {res.sidewallDiffIn >= 0 ? "+" : ""}
                  {res.sidewallDiffIn.toFixed(2)} in
                </td>
              </tr>
              <tr>
                <td>Circumference</td>
                <td>{res.tire1.circumferenceIn.toFixed(2)} in</td>
                <td>{res.tire2.circumferenceIn.toFixed(2)} in</td>
                <td>
                  {res.circumferenceDiffIn >= 0 ? "+" : ""}
                  {res.circumferenceDiffIn.toFixed(2)} in
                </td>
              </tr>
              <tr>
                <td>Revolutions / Mile</td>
                <td>{res.tire1.revsPerMile.toFixed(1)}</td>
                <td>{res.tire2.revsPerMile.toFixed(1)}</td>
                <td>
                  {res.revsPerMileDiff >= 0 ? "+" : ""}
                  {res.revsPerMileDiff.toFixed(1)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
