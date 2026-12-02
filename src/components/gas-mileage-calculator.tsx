"use client";

import { useMemo, useState } from "react";
import {
  calculateGasMileage,
  type GasInputMode,
  type GasMileageField,
  type GasMileageInput,
  type GasUnitSystem,
} from "@/lib/calculators/gas-mileage-calculator";

const DEFAULT_INPUT: GasMileageInput = {
  unitSystem: "us",
  inputMode: "odometer",
  currentOdometer: "12360",
  previousOdometer: "12000",
  distance: "360",
  fuelAdded: "15",
  fuelPrice: "3.50",
};

export function GasMileageCalculator() {
  const [form, setForm] = useState<GasMileageInput>(DEFAULT_INPUT);

  const calculation = useMemo(() => calculateGasMileage(form), [form]);
  const res = calculation.ok ? calculation.result : null;

  function fieldError(key: GasMileageField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function handleReset() {
    setForm(DEFAULT_INPUT);
  }

  const distUnit = form.unitSystem === "us" ? "miles" : "km";
  const fuelUnit = form.unitSystem === "us" ? "gal" : "L";

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="gas-mileage-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">TRANSPORTATION · FUEL ECONOMY</p>
          <h2 id="gas-mileage-calculator-heading">Enter odometer or trip fuel data</h2>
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

      <div className="mode-picker" role="group" aria-label="Unit system">
        <button
          type="button"
          className={form.unitSystem === "us" ? "is-active" : ""}
          onClick={() => setForm((prev) => ({ ...prev, unitSystem: "us" as GasUnitSystem }))}
        >
          US Units (MPG · miles · gal)
        </button>
        <button
          type="button"
          className={form.unitSystem === "metric" ? "is-active" : ""}
          onClick={() => setForm((prev) => ({ ...prev, unitSystem: "metric" as GasUnitSystem }))}
        >
          Metric (L/100km · km · L)
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="mode-picker" role="group" aria-label="Distance input method">
            <button
              type="button"
              className={form.inputMode === "odometer" ? "is-active" : ""}
              onClick={() =>
                setForm((prev) => ({ ...prev, inputMode: "odometer" as GasInputMode }))
              }
            >
              Odometer Readings
            </button>
            <button
              type="button"
              className={form.inputMode === "distance" ? "is-active" : ""}
              onClick={() =>
                setForm((prev) => ({ ...prev, inputMode: "distance" as GasInputMode }))
              }
            >
              Trip Distance
            </button>
          </div>

          <div className="input-grid">
            {form.inputMode === "odometer" ? (
              <>
                <div className="field">
                  <label
                    htmlFor="gm-currOdo"
                    title="Odometer reading at your current fill-up."
                  >
                    Current Odometer ({distUnit})
                  </label>
                  <span className="sr-only" id="gm-currOdo-hint">
                    Current odometer reading in {distUnit}, greater than previous odometer.
                  </span>
                  <div
                    className={`number-input${fieldError("currentOdometer") ? " has-error" : ""}`}
                  >
                    <input
                      id="gm-currOdo"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.currentOdometer}
                      aria-describedby={`gm-currOdo-hint${fieldError("currentOdometer") ? " gm-currOdo-error" : ""}`}
                      aria-invalid={fieldError("currentOdometer") ? true : undefined}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, currentOdometer: e.target.value }))
                      }
                    />
                    <span className="number-input__suffix">{distUnit}</span>
                  </div>
                  {fieldError("currentOdometer") && (
                    <p className="field__error" id="gm-currOdo-error" role="alert">
                      {fieldError("currentOdometer")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label
                    htmlFor="gm-prevOdo"
                    title="Odometer reading from your previous full-tank fill-up."
                  >
                    Previous Odometer ({distUnit})
                  </label>
                  <span className="sr-only" id="gm-prevOdo-hint">
                    Previous odometer reading in {distUnit}.
                  </span>
                  <div
                    className={`number-input${fieldError("previousOdometer") ? " has-error" : ""}`}
                  >
                    <input
                      id="gm-prevOdo"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.previousOdometer}
                      aria-describedby={`gm-prevOdo-hint${fieldError("previousOdometer") ? " gm-prevOdo-error" : ""}`}
                      aria-invalid={fieldError("previousOdometer") ? true : undefined}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, previousOdometer: e.target.value }))
                      }
                    />
                    <span className="number-input__suffix">{distUnit}</span>
                  </div>
                  {fieldError("previousOdometer") && (
                    <p className="field__error" id="gm-prevOdo-error" role="alert">
                      {fieldError("previousOdometer")}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <div className="field">
                <label htmlFor="gm-distance" title="Total distance driven since last fill-up.">
                  Distance Driven ({distUnit})
                </label>
                <span className="sr-only" id="gm-distance-hint">
                  Total distance driven in {distUnit}.
                </span>
                <div className={`number-input${fieldError("distance") ? " has-error" : ""}`}>
                  <input
                    id="gm-distance"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.distance}
                    aria-describedby={`gm-distance-hint${fieldError("distance") ? " gm-distance-error" : ""}`}
                    aria-invalid={fieldError("distance") ? true : undefined}
                    onChange={(e) => setForm((prev) => ({ ...prev, distance: e.target.value }))}
                  />
                  <span className="number-input__suffix">{distUnit}</span>
                </div>
                {fieldError("distance") && (
                  <p className="field__error" id="gm-distance-error" role="alert">
                    {fieldError("distance")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label htmlFor="gm-fuelAdded" title="Volume of fuel added to fill the tank.">
                Fuel Added ({fuelUnit})
              </label>
              <span className="sr-only" id="gm-fuelAdded-hint">
                Volume of fuel added in {fuelUnit}.
              </span>
              <div className={`number-input${fieldError("fuelAdded") ? " has-error" : ""}`}>
                <input
                  id="gm-fuelAdded"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.fuelAdded}
                  aria-describedby={`gm-fuelAdded-hint${fieldError("fuelAdded") ? " gm-fuelAdded-error" : ""}`}
                  aria-invalid={fieldError("fuelAdded") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, fuelAdded: e.target.value }))}
                />
                <span className="number-input__suffix">{fuelUnit}</span>
              </div>
              {fieldError("fuelAdded") && (
                <p className="field__error" id="gm-fuelAdded-error" role="alert">
                  {fieldError("fuelAdded")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                htmlFor="gm-fuelPrice"
                title="Optional price per gallon or liter to estimate fuel cost."
              >
                Fuel Price (Optional, $/{fuelUnit})
              </label>
              <span className="sr-only" id="gm-fuelPrice-hint">
                Optional fuel price per {fuelUnit}.
              </span>
              <div className={`number-input${fieldError("fuelPrice") ? " has-error" : ""}`}>
                <span className="number-input__prefix">$</span>
                <input
                  id="gm-fuelPrice"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.fuelPrice}
                  aria-describedby={`gm-fuelPrice-hint${fieldError("fuelPrice") ? " gm-fuelPrice-error" : ""}`}
                  aria-invalid={fieldError("fuelPrice") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, fuelPrice: e.target.value }))}
                />
              </div>
              {fieldError("fuelPrice") && (
                <p className="field__error" id="gm-fuelPrice-error" role="alert">
                  {fieldError("fuelPrice")}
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
                <p className="answer-panel__label">FUEL ECONOMY</p>
                <p className="answer-panel__value">
                  {form.unitSystem === "us" ? (
                    <>
                      {res.mpgUs.toFixed(2)} <span>MPG (US)</span>
                    </>
                  ) : (
                    <>
                      {res.litersPer100Km.toFixed(2)} <span>L/100km</span>
                    </>
                  )}
                </p>
                <p className="answer-panel__explanation">
                  {res.distanceMiles.toFixed(1)} miles ({res.distanceKm.toFixed(1)} km) on{" "}
                  {res.fuelGallonsUs.toFixed(2)} gal ({res.fuelLiters.toFixed(2)} L).
                  {res.totalFuelCost !== null
                    ? ` Total fuel cost: $${res.totalFuelCost.toFixed(2)}.`
                    : ""}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> {res.formulaSummary}
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">US MPG</span>
                  <strong className="mortgage-stat__value">{res.mpgUs.toFixed(2)}</strong>
                  <span className="mortgage-stat__sub">
                    Imp: {res.mpgImperial.toFixed(2)} MPG
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">L / 100 km</span>
                  <strong className="mortgage-stat__value">{res.litersPer100Km.toFixed(2)}</strong>
                  <span className="mortgage-stat__sub">Metric consumption</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">km / L</span>
                  <strong className="mortgage-stat__value">{res.kmPerLiter.toFixed(2)}</strong>
                  <span className="mortgage-stat__sub">Metric efficiency</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Cost / Mile</span>
                  <strong className="mortgage-stat__value">
                    {res.costPerMile !== null ? `$${res.costPerMile.toFixed(3)}` : "—"}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.costPer100Km !== null ? `$${res.costPer100Km.toFixed(2)} / 100 km` : "Enter fuel price"}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid odometer and fuel values."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
