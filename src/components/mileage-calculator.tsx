"use client";

import { useMemo, useState } from "react";
import {
  calculateMileage,
  type DistanceUnit,
  type MileageField,
  type MileageInput,
  type MileageInputMode,
} from "@/lib/calculators/mileage-calculator";

const DEFAULT_INPUT: MileageInput = {
  distanceUnit: "mi",
  inputMode: "distance",
  distance: "215",
  startOdometer: "12000",
  endOdometer: "12215",
  averageSpeed: "60",
  reimbursementRate: "0.70",
  mpg: "28",
  fuelPrice: "3.50",
};

export function MileageCalculator() {
  const [form, setForm] = useState<MileageInput>(DEFAULT_INPUT);

  const calculation = useMemo(() => calculateMileage(form), [form]);
  const res = calculation.ok ? calculation.result : null;

  function fieldError(key: MileageField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function handleReset() {
    setForm(DEFAULT_INPUT);
  }

  const speedLabel = form.distanceUnit === "mi" ? "mph" : "km/h";

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="mileage-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">TRANSPORTATION · TRIP TIME &amp; IRS MILEAGE</p>
          <h2 id="mileage-calculator-heading">Estimate driving time &amp; mileage reimbursement</h2>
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

      <div className="mode-picker" role="group" aria-label="Distance input method">
        <button
          type="button"
          className={form.inputMode === "distance" ? "is-active" : ""}
          onClick={() => setForm((prev) => ({ ...prev, inputMode: "distance" as MileageInputMode }))}
        >
          Direct Trip Distance
        </button>
        <button
          type="button"
          className={form.inputMode === "odometer" ? "is-active" : ""}
          onClick={() => setForm((prev) => ({ ...prev, inputMode: "odometer" as MileageInputMode }))}
        >
          Odometer Start / End
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {form.inputMode === "distance" ? (
              <div className="field">
                <label htmlFor="mil-distance" title="Total trip distance in miles or kilometers.">
                  Trip Distance
                </label>
                <span className="sr-only" id="mil-distance-hint">
                  Total trip distance in miles or kilometers.
                </span>
                <div className={`number-input${fieldError("distance") ? " has-error" : ""}`}>
                  <input
                    id="mil-distance"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.distance}
                    aria-describedby={`mil-distance-hint${fieldError("distance") ? " mil-distance-error" : ""}`}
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
                    <option value="mi">mi</option>
                    <option value="km">km</option>
                  </select>
                </div>
                {fieldError("distance") && (
                  <p className="field__error" id="mil-distance-error" role="alert">
                    {fieldError("distance")}
                  </p>
                )}
              </div>
            ) : (
              <>
                <div className="field">
                  <label htmlFor="mil-startOdo" title="Starting odometer reading.">
                    Starting Odometer ({form.distanceUnit})
                  </label>
                  <span className="sr-only" id="mil-startOdo-hint">
                    Starting odometer reading.
                  </span>
                  <div className={`number-input${fieldError("startOdometer") ? " has-error" : ""}`}>
                    <input
                      id="mil-startOdo"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.startOdometer}
                      aria-describedby={`mil-startOdo-hint${fieldError("startOdometer") ? " mil-startOdo-error" : ""}`}
                      aria-invalid={fieldError("startOdometer") ? true : undefined}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, startOdometer: e.target.value }))
                      }
                    />
                    <span className="number-input__suffix">{form.distanceUnit}</span>
                  </div>
                  {fieldError("startOdometer") && (
                    <p className="field__error" id="mil-startOdo-error" role="alert">
                      {fieldError("startOdometer")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="mil-endOdo" title="Ending odometer reading.">
                    Ending Odometer ({form.distanceUnit})
                  </label>
                  <span className="sr-only" id="mil-endOdo-hint">
                    Ending odometer reading, greater than or equal to starting odometer.
                  </span>
                  <div className={`number-input${fieldError("endOdometer") ? " has-error" : ""}`}>
                    <input
                      id="mil-endOdo"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.endOdometer}
                      aria-describedby={`mil-endOdo-hint${fieldError("endOdometer") ? " mil-endOdo-error" : ""}`}
                      aria-invalid={fieldError("endOdometer") ? true : undefined}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, endOdometer: e.target.value }))
                      }
                    />
                    <span className="number-input__suffix">{form.distanceUnit}</span>
                  </div>
                  {fieldError("endOdometer") && (
                    <p className="field__error" id="mil-endOdo-error" role="alert">
                      {fieldError("endOdometer")}
                    </p>
                  )}
                </div>
              </>
            )}

            <div className="field">
              <label htmlFor="mil-speed" title="Estimated average driving speed.">
                Average Speed ({speedLabel})
              </label>
              <span className="sr-only" id="mil-speed-hint">
                Average driving speed in {speedLabel}.
              </span>
              <div className={`number-input${fieldError("averageSpeed") ? " has-error" : ""}`}>
                <input
                  id="mil-speed"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.averageSpeed}
                  aria-describedby={`mil-speed-hint${fieldError("averageSpeed") ? " mil-speed-error" : ""}`}
                  aria-invalid={fieldError("averageSpeed") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, averageSpeed: e.target.value }))}
                />
                <span className="number-input__suffix">{speedLabel}</span>
              </div>
              {fieldError("averageSpeed") && (
                <p className="field__error" id="mil-speed-error" role="alert">
                  {fieldError("averageSpeed")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                htmlFor="mil-rate"
                title="Reimbursement rate per mile (2025 IRS standard business rate is $0.70/mi)."
              >
                Mileage Rate ($/mile)
              </label>
              <span className="sr-only" id="mil-rate-hint">
                Mileage reimbursement rate in dollars per mile.
              </span>
              <div
                className={`number-input${fieldError("reimbursementRate") ? " has-error" : ""}`}
              >
                <span className="number-input__prefix">$</span>
                <input
                  id="mil-rate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.reimbursementRate}
                  aria-describedby={`mil-rate-hint${fieldError("reimbursementRate") ? " mil-rate-error" : ""}`}
                  aria-invalid={fieldError("reimbursementRate") ? true : undefined}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, reimbursementRate: e.target.value }))
                  }
                />
              </div>
              {fieldError("reimbursementRate") && (
                <p className="field__error" id="mil-rate-error" role="alert">
                  {fieldError("reimbursementRate")}
                </p>
              )}
            </div>
          </div>

          <details>
            <summary>Optional fuel cost comparison (MPG &amp; gas price)</summary>
            <div className="input-grid">
              <div className="field">
                <label htmlFor="mil-mpg" title="Vehicle fuel economy in miles per gallon.">
                  Fuel Economy (MPG)
                </label>
                <span className="sr-only" id="mil-mpg-hint">
                  Optional vehicle fuel economy in miles per gallon.
                </span>
                <div className={`number-input${fieldError("mpg") ? " has-error" : ""}`}>
                  <input
                    id="mil-mpg"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.mpg}
                    aria-describedby={`mil-mpg-hint${fieldError("mpg") ? " mil-mpg-error" : ""}`}
                    aria-invalid={fieldError("mpg") ? true : undefined}
                    onChange={(e) => setForm((prev) => ({ ...prev, mpg: e.target.value }))}
                  />
                  <span className="number-input__suffix">MPG</span>
                </div>
                {fieldError("mpg") && (
                  <p className="field__error" id="mil-mpg-error" role="alert">
                    {fieldError("mpg")}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="mil-fuelPrice" title="Gasoline price per US gallon.">
                  Fuel Price ($/gal)
                </label>
                <span className="sr-only" id="mil-fuelPrice-hint">
                  Optional fuel price per gallon.
                </span>
                <div className={`number-input${fieldError("fuelPrice") ? " has-error" : ""}`}>
                  <span className="number-input__prefix">$</span>
                  <input
                    id="mil-fuelPrice"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.fuelPrice}
                    aria-describedby={`mil-fuelPrice-hint${fieldError("fuelPrice") ? " mil-fuelPrice-error" : ""}`}
                    aria-invalid={fieldError("fuelPrice") ? true : undefined}
                    onChange={(e) => setForm((prev) => ({ ...prev, fuelPrice: e.target.value }))}
                  />
                </div>
                {fieldError("fuelPrice") && (
                  <p className="field__error" id="mil-fuelPrice-error" role="alert">
                    {fieldError("fuelPrice")}
                  </p>
                )}
              </div>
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
                <p className="answer-panel__label">MILEAGE REIMBURSEMENT &amp; DRIVE TIME</p>
                <p className="answer-panel__value">
                  ${res.reimbursementUsd.toFixed(2)}{" "}
                  <span>
                    ({res.drivingHoursPart} hr {res.drivingMinutesPart} min)
                  </span>
                </p>
                <p className="answer-panel__explanation">
                  {res.distanceMiles.toFixed(1)} miles ({res.distanceKm.toFixed(1)} km) at $
                  {res.reimbursementRatePerMile.toFixed(2)}/mi.
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> {res.formulaSummary}
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Driving Time</span>
                  <strong className="mortgage-stat__value">
                    {res.drivingHoursPart}h {res.drivingMinutesPart}m
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.drivingTimeHours.toFixed(2)} hours total
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Distance</span>
                  <strong className="mortgage-stat__value">
                    {res.distanceMiles.toFixed(1)} mi
                  </strong>
                  <span className="mortgage-stat__sub">{res.distanceKm.toFixed(1)} km</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Est. Fuel Cost</span>
                  <strong className="mortgage-stat__value">
                    {res.estimatedFuelCostUsd !== null
                      ? `$${res.estimatedFuelCostUsd.toFixed(2)}`
                      : "—"}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.estimatedFuelGallons !== null
                      ? `${res.estimatedFuelGallons.toFixed(2)} gal`
                      : "Expand fuel options"}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Net After Fuel</span>
                  <strong className="mortgage-stat__value">
                    {res.netAfterFuelUsd !== null ? `$${res.netAfterFuelUsd.toFixed(2)}` : "—"}
                  </strong>
                  <span className="mortgage-stat__sub">Covers wear &amp; maintenance</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid trip distance and speed."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
