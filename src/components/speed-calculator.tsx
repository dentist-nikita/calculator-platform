"use client";

import { useMemo, useState } from "react";
import {
  calculateSpeed,
  type DistanceUnit,
  type SpeedField,
  type SpeedInput,
  type SpeedSolveFor,
  type SpeedUnit,
} from "@/lib/calculators/speed-calculator";

const INITIAL_INPUT: SpeedInput = {
  solveFor: "speed",
  speed: "60",
  speedUnit: "mph",
  distance: "120",
  distanceUnit: "mi",
  hours: "2",
  minutes: "0",
  seconds: "0",
};

function fmt(n: number, decimals = 3): string {
  if (Math.abs(n) >= 1e9 || (n !== 0 && Math.abs(n) < 1e-4)) return n.toExponential(4);
  return n.toLocaleString("en-US", { maximumFractionDigits: decimals });
}

export function SpeedCalculator() {
  const [form, setForm] = useState<SpeedInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateSpeed(form), [form]);

  function fieldError(field: SpeedField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  return (
    <section className="calculator-card" aria-label="Speed calculator">
      <div className="calculator-card__topline">
        <span className="local-badge">Calculated on this device</span>
        <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_INPUT)}>
          Reset defaults
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="mode-picker" role="group" aria-label="Solve for variable">
            {(
              [
                { id: "speed", label: "Solve Speed" },
                { id: "distance", label: "Solve Distance" },
                { id: "time", label: "Solve Time" },
              ] as { id: SpeedSolveFor; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={form.solveFor === opt.id ? "is-active" : undefined}
                aria-pressed={form.solveFor === opt.id}
                onClick={() => setForm((prev) => ({ ...prev, solveFor: opt.id }))}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="input-grid">
            {form.solveFor !== "speed" && (
              <div className="field">
                <label htmlFor="speed-val" title="Average speed">
                  Speed (v)
                </label>
                <span className="sr-only" id="speed-val-hint">
                  Enter speed as a positive number
                </span>
                <div className={`number-input${fieldError("speed") ? " has-error" : ""}`}>
                  <input
                    id="speed-val"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.speed}
                    aria-invalid={fieldError("speed") ? true : undefined}
                    aria-describedby={`speed-val-hint${fieldError("speed") ? " speed-val-error" : ""}`}
                    onChange={(e) => setForm((prev) => ({ ...prev, speed: e.target.value }))}
                  />
                  <span className="unit">{form.speedUnit}</span>
                </div>
                {fieldError("speed") && (
                  <p className="field__error" id="speed-val-error" role="alert">
                    {fieldError("speed")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label htmlFor="speed-unit" title="Unit of speed">
                Speed Unit
              </label>
              <span className="sr-only" id="speed-unit-hint">
                Select speed unit
              </span>
              <div className="number-input">
                <select
                  id="speed-unit"
                  value={form.speedUnit}
                  aria-describedby="speed-unit-hint"
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, speedUnit: e.target.value as SpeedUnit }))
                  }
                  style={{ width: "100%", height: "100%", border: 0, background: "transparent", fontSize: "15px" }}
                >
                  <option value="mph">mph (miles/hour)</option>
                  <option value="km/h">km/h (kilometers/hour)</option>
                  <option value="m/s">m/s (meters/second)</option>
                  <option value="knots">knots (nmi/hour)</option>
                  <option value="ft/s">ft/s (feet/second)</option>
                </select>
              </div>
            </div>

            {form.solveFor !== "distance" && (
              <div className="field">
                <label htmlFor="speed-dist" title="Total distance traveled">
                  Distance (d)
                </label>
                <span className="sr-only" id="speed-dist-hint">
                  Enter distance as a positive number
                </span>
                <div className={`number-input${fieldError("distance") ? " has-error" : ""}`}>
                  <input
                    id="speed-dist"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.distance}
                    aria-invalid={fieldError("distance") ? true : undefined}
                    aria-describedby={`speed-dist-hint${fieldError("distance") ? " speed-dist-error" : ""}`}
                    onChange={(e) => setForm((prev) => ({ ...prev, distance: e.target.value }))}
                  />
                  <span className="unit">{form.distanceUnit}</span>
                </div>
                {fieldError("distance") && (
                  <p className="field__error" id="speed-dist-error" role="alert">
                    {fieldError("distance")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label htmlFor="speed-dist-unit" title="Unit of distance">
                Distance Unit
              </label>
              <span className="sr-only" id="speed-dist-unit-hint">
                Select distance unit
              </span>
              <div className="number-input">
                <select
                  id="speed-dist-unit"
                  value={form.distanceUnit}
                  aria-describedby="speed-dist-unit-hint"
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, distanceUnit: e.target.value as DistanceUnit }))
                  }
                  style={{ width: "100%", height: "100%", border: 0, background: "transparent", fontSize: "15px" }}
                >
                  <option value="mi">Miles (mi)</option>
                  <option value="km">Kilometers (km)</option>
                  <option value="m">Meters (m)</option>
                  <option value="ft">Feet (ft)</option>
                  <option value="yd">Yards (yd)</option>
                  <option value="nmi">Nautical Miles (nmi)</option>
                </select>
              </div>
            </div>

            {form.solveFor !== "time" && (
              <>
                <div className="field">
                  <label htmlFor="speed-hours" title="Elapsed hours">
                    Hours
                  </label>
                  <span className="sr-only" id="speed-hours-hint">
                    Enter hours
                  </span>
                  <div className={`number-input${fieldError("hours") ? " has-error" : ""}`}>
                    <input
                      id="speed-hours"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.hours}
                      aria-invalid={fieldError("hours") ? true : undefined}
                      aria-describedby={`speed-hours-hint${fieldError("hours") ? " speed-hours-error" : ""}`}
                      onChange={(e) => setForm((prev) => ({ ...prev, hours: e.target.value }))}
                    />
                    <span className="unit">hr</span>
                  </div>
                  {fieldError("hours") && (
                    <p className="field__error" id="speed-hours-error" role="alert">
                      {fieldError("hours")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="speed-minutes" title="Elapsed minutes">
                    Minutes
                  </label>
                  <span className="sr-only" id="speed-minutes-hint">
                    Enter minutes
                  </span>
                  <div className={`number-input${fieldError("minutes") ? " has-error" : ""}`}>
                    <input
                      id="speed-minutes"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.minutes}
                      aria-invalid={fieldError("minutes") ? true : undefined}
                      aria-describedby={`speed-minutes-hint${fieldError("minutes") ? " speed-minutes-error" : ""}`}
                      onChange={(e) => setForm((prev) => ({ ...prev, minutes: e.target.value }))}
                    />
                    <span className="unit">min</span>
                  </div>
                  {fieldError("minutes") && (
                    <p className="field__error" id="speed-minutes-error" role="alert">
                      {fieldError("minutes")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="speed-seconds" title="Elapsed seconds">
                    Seconds
                  </label>
                  <span className="sr-only" id="speed-seconds-hint">
                    Enter seconds
                  </span>
                  <div className={`number-input${fieldError("seconds") ? " has-error" : ""}`}>
                    <input
                      id="speed-seconds"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.seconds}
                      aria-invalid={fieldError("seconds") ? true : undefined}
                      aria-describedby={`speed-seconds-hint${fieldError("seconds") ? " speed-seconds-error" : ""}`}
                      onChange={(e) => setForm((prev) => ({ ...prev, seconds: e.target.value }))}
                    />
                    <span className="unit">sec</span>
                  </div>
                  {fieldError("seconds") && (
                    <p className="field__error" id="speed-seconds-error" role="alert">
                      {fieldError("seconds")}
                    </p>
                  )}
                </div>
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
              <>
                <span className="answer-panel__eyebrow">
                  {calculation.result.solveFor === "speed"
                    ? "SPEED (v = d ÷ t)"
                    : calculation.result.solveFor === "distance"
                      ? "DISTANCE (d = v × t)"
                      : "TRAVEL TIME (t = d ÷ v)"}
                </span>
                <div className="answer-panel__value">{calculation.result.primaryText}</div>
                <div className="mortgage-summary-grid">
                  <div className="mortgage-stat">
                    <span>mph</span>
                    <strong>{fmt(calculation.result.speedMph)} mph</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>km/h</span>
                    <strong>{fmt(calculation.result.speedKmh)} km/h</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>m/s</span>
                    <strong>{fmt(calculation.result.speedMps)} m/s</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Knots</span>
                    <strong>{fmt(calculation.result.speedKnots)} kn</strong>
                  </div>
                </div>
              </>
            ) : (
              <>
                <span className="answer-panel__eyebrow">CHECK YOUR INPUT</span>
                <p className="answer-panel__error">{calculation.error}</p>
              </>
            )}
          </div>
          <p className="mortgage-disclosure">
            1 mph = 1.609344 km/h (exact) · 1 knot = 1.852 km/h (exact BIPM).
          </p>
        </div>
      </div>
    </section>
  );
}
