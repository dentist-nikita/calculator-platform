"use client";

import { useMemo, useState } from "react";
import {
  calculateHorsepower,
  type DistanceUnit,
  type ForceUnit,
  type HorsepowerField,
  type HorsepowerInput,
  type HorsepowerMode,
  type TimeUnit,
  type TorqueUnit,
} from "@/lib/calculators/horsepower-calculator";

const DEFAULT_INPUT: HorsepowerInput = {
  mode: "torque-rpm",
  torque: "350",
  torqueUnit: "lb-ft",
  rpm: "5252",
  force: "550",
  forceUnit: "lbf",
  distance: "1",
  distanceUnit: "ft",
  time: "1",
  timeUnit: "s",
};

export function HorsepowerCalculator() {
  const [form, setForm] = useState<HorsepowerInput>(DEFAULT_INPUT);

  const calculation = useMemo(() => calculateHorsepower(form), [form]);
  const res = calculation.ok ? calculation.result : null;

  function fieldError(key: HorsepowerField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function handleReset() {
    setForm(DEFAULT_INPUT);
  }

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="horsepower-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">TRANSPORTATION · MECHANICAL &amp; ROTATIONAL POWER</p>
          <h2 id="horsepower-calculator-heading">Calculate horsepower</h2>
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

      <div className="mode-picker" role="group" aria-label="Horsepower calculation method">
        <button
          type="button"
          className={form.mode === "torque-rpm" ? "is-active" : ""}
          onClick={() => setForm((prev) => ({ ...prev, mode: "torque-rpm" as HorsepowerMode }))}
        >
          Torque × RPM
        </button>
        <button
          type="button"
          className={form.mode === "force-distance-time" ? "is-active" : ""}
          onClick={() =>
            setForm((prev) => ({ ...prev, mode: "force-distance-time" as HorsepowerMode }))
          }
        >
          Force, Distance &amp; Time
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {form.mode === "torque-rpm" ? (
              <>
                <div className="field">
                  <label htmlFor="hp-torque" title="Rotational torque in lb-ft or N·m.">
                    Torque
                  </label>
                  <span className="sr-only" id="hp-torque-hint">
                    Engine or shaft torque in pound-feet or Newton-meters.
                  </span>
                  <div className={`number-input${fieldError("torque") ? " has-error" : ""}`}>
                    <input
                      id="hp-torque"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.torque}
                      aria-describedby={`hp-torque-hint${fieldError("torque") ? " hp-torque-error" : ""}`}
                      aria-invalid={fieldError("torque") ? true : undefined}
                      onChange={(e) => setForm((prev) => ({ ...prev, torque: e.target.value }))}
                    />
                    <select
                      aria-label="Torque unit"
                      value={form.torqueUnit}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, torqueUnit: e.target.value as TorqueUnit }))
                      }
                    >
                      <option value="lb-ft">lb-ft</option>
                      <option value="nm">N·m</option>
                    </select>
                  </div>
                  {fieldError("torque") && (
                    <p className="field__error" id="hp-torque-error" role="alert">
                      {fieldError("torque")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="hp-rpm" title="Rotational speed in revolutions per minute.">
                    Engine Speed (RPM)
                  </label>
                  <span className="sr-only" id="hp-rpm-hint">
                    Rotational speed in revolutions per minute.
                  </span>
                  <div className={`number-input${fieldError("rpm") ? " has-error" : ""}`}>
                    <input
                      id="hp-rpm"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.rpm}
                      aria-describedby={`hp-rpm-hint${fieldError("rpm") ? " hp-rpm-error" : ""}`}
                      aria-invalid={fieldError("rpm") ? true : undefined}
                      onChange={(e) => setForm((prev) => ({ ...prev, rpm: e.target.value }))}
                    />
                    <span className="number-input__suffix">RPM</span>
                  </div>
                  {fieldError("rpm") && (
                    <p className="field__error" id="hp-rpm-error" role="alert">
                      {fieldError("rpm")}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="field">
                  <label htmlFor="hp-force" title="Applied force.">
                    Force
                  </label>
                  <span className="sr-only" id="hp-force-hint">
                    Applied force in Newtons, kilonewtons, pound-force, or kilogram-force.
                  </span>
                  <div className={`number-input${fieldError("force") ? " has-error" : ""}`}>
                    <input
                      id="hp-force"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.force}
                      aria-describedby={`hp-force-hint${fieldError("force") ? " hp-force-error" : ""}`}
                      aria-invalid={fieldError("force") ? true : undefined}
                      onChange={(e) => setForm((prev) => ({ ...prev, force: e.target.value }))}
                    />
                    <select
                      aria-label="Force unit"
                      value={form.forceUnit}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, forceUnit: e.target.value as ForceUnit }))
                      }
                    >
                      <option value="lbf">lbf</option>
                      <option value="N">N</option>
                      <option value="kN">kN</option>
                      <option value="kgf">kgf</option>
                    </select>
                  </div>
                  {fieldError("force") && (
                    <p className="field__error" id="hp-force-error" role="alert">
                      {fieldError("force")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="hp-distance" title="Distance over which the force acts.">
                    Distance
                  </label>
                  <span className="sr-only" id="hp-distance-hint">
                    Distance moved in feet, meters, kilometers, yards, or miles.
                  </span>
                  <div className={`number-input${fieldError("distance") ? " has-error" : ""}`}>
                    <input
                      id="hp-distance"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.distance}
                      aria-describedby={`hp-distance-hint${fieldError("distance") ? " hp-distance-error" : ""}`}
                      aria-invalid={fieldError("distance") ? true : undefined}
                      onChange={(e) => setForm((prev) => ({ ...prev, distance: e.target.value }))}
                    />
                    <select
                      aria-label="Distance unit"
                      value={form.distanceUnit}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          distanceUnit: e.target.value as DistanceUnit,
                        }))
                      }
                    >
                      <option value="ft">ft</option>
                      <option value="m">m</option>
                      <option value="km">km</option>
                      <option value="yd">yd</option>
                      <option value="mi">mi</option>
                    </select>
                  </div>
                  {fieldError("distance") && (
                    <p className="field__error" id="hp-distance-error" role="alert">
                      {fieldError("distance")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="hp-time" title="Elapsed time (> 0).">
                    Time
                  </label>
                  <span className="sr-only" id="hp-time-hint">
                    Elapsed time in seconds, minutes, or hours.
                  </span>
                  <div className={`number-input${fieldError("time") ? " has-error" : ""}`}>
                    <input
                      id="hp-time"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.time}
                      aria-describedby={`hp-time-hint${fieldError("time") ? " hp-time-error" : ""}`}
                      aria-invalid={fieldError("time") ? true : undefined}
                      onChange={(e) => setForm((prev) => ({ ...prev, time: e.target.value }))}
                    />
                    <select
                      aria-label="Time unit"
                      value={form.timeUnit}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, timeUnit: e.target.value as TimeUnit }))
                      }
                    >
                      <option value="s">sec</option>
                      <option value="min">min</option>
                      <option value="hr">hr</option>
                    </select>
                  </div>
                  {fieldError("time") && (
                    <p className="field__error" id="hp-time-error" role="alert">
                      {fieldError("time")}
                    </p>
                  )}
                </div>
              </>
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
                <p className="answer-panel__label">MECHANICAL HORSEPOWER</p>
                <p className="answer-panel__value">
                  {res.mechanicalHp.toFixed(2)} <span>hp</span>
                </p>
                <p className="answer-panel__explanation">
                  Equals <strong>{res.kilowatts.toFixed(2)} kW</strong> (
                  {res.watts.toLocaleString("en-US", { maximumFractionDigits: 1 })} W) or{" "}
                  <strong>{res.metricHp.toFixed(2)} PS</strong> (metric horsepower).
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> {res.formulaSummary}
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Kilowatts</span>
                  <strong className="mortgage-stat__value">{res.kilowatts.toFixed(3)} kW</strong>
                  <span className="mortgage-stat__sub">SI power unit</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Metric HP (PS)</span>
                  <strong className="mortgage-stat__value">{res.metricHp.toFixed(2)} PS</strong>
                  <span className="mortgage-stat__sub">735.5 W per PS</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Boiler HP</span>
                  <strong className="mortgage-stat__value">{res.boilerHp.toFixed(3)}</strong>
                  <span className="mortgage-stat__sub">9,809.5 W per BHP</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">BTU / Hour</span>
                  <strong className="mortgage-stat__value">
                    {res.btuPerHour.toLocaleString("en-US", { maximumFractionDigits: 0 })}
                  </strong>
                  <span className="mortgage-stat__sub">Thermal equivalent</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid power inputs."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
