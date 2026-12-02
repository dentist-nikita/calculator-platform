"use client";

import { useMemo, useState } from "react";
import {
  calculateFuelCost,
  formatCurrency,
  formatNumber,
  type DistanceUnit,
  type EfficiencyUnit,
  type FuelCostField,
  type FuelCostInput,
  type PriceUnit,
} from "@/lib/calculators/fuel-cost-calculator";

const INITIAL_INPUT: FuelCostInput = {
  distance: "300",
  distanceUnit: "miles",
  efficiency: "25",
  efficiencyUnit: "mpg",
  fuelPrice: "3.50",
  priceUnit: "gallon",
  roundTrip: false,
  passengers: "1",
};

const SELECT_STYLE = {
  border: 0,
  background: "transparent",
  padding: "0 8px",
  fontSize: "14px",
  color: "#23332d",
  height: "100%",
  cursor: "pointer",
} as const;

export function FuelCostCalculator() {
  const [form, setForm] = useState<FuelCostInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateFuelCost(form), [form]);

  function updateField<K extends keyof FuelCostInput>(key: K, value: FuelCostInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: FuelCostField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="fuel-cost-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">TRANSPORTATION · TRIP PLANNING</p>
          <h2 id="fuel-cost-calculator-heading">Estimate trip fuel &amp; cost</h2>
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

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label
                htmlFor="fuel-distance"
                title="One-way trip distance (0 to 1,000,000)."
              >
                Trip Distance
              </label>
              <span className="sr-only" id="fuel-distance-hint">
                Enter one-way trip distance from 0 to 1,000,000 and choose miles or kilometers.
              </span>
              <div className={`number-input${fieldError("distance") ? " has-error" : ""}`}>
                <input
                  id="fuel-distance"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.distance}
                  aria-describedby={`fuel-distance-hint${fieldError("distance") ? " fuel-distance-error" : ""}`}
                  aria-invalid={fieldError("distance") ? true : undefined}
                  onChange={(e) => updateField("distance", e.target.value)}
                />
                <label className="sr-only" htmlFor="fuel-distanceUnit">
                  Distance Unit
                </label>
                <select
                  id="fuel-distanceUnit"
                  value={form.distanceUnit}
                  style={SELECT_STYLE}
                  onChange={(e) => updateField("distanceUnit", e.target.value as DistanceUnit)}
                >
                  <option value="miles">miles</option>
                  <option value="km">km</option>
                </select>
              </div>
              {fieldError("distance") && (
                <p className="field__error" id="fuel-distance-error" role="alert">
                  {fieldError("distance")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                htmlFor="fuel-efficiency"
                title="Vehicle fuel economy in MPG, L/100 km, or km/L (greater than 0)."
              >
                Fuel Efficiency
              </label>
              <span className="sr-only" id="fuel-efficiency-hint">
                Enter vehicle fuel efficiency greater than 0 and choose MPG, L/100 km, or km/L.
              </span>
              <div className={`number-input${fieldError("efficiency") ? " has-error" : ""}`}>
                <input
                  id="fuel-efficiency"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.efficiency}
                  aria-describedby={`fuel-efficiency-hint${fieldError("efficiency") ? " fuel-efficiency-error" : ""}`}
                  aria-invalid={fieldError("efficiency") ? true : undefined}
                  onChange={(e) => updateField("efficiency", e.target.value)}
                />
                <label className="sr-only" htmlFor="fuel-efficiencyUnit">
                  Fuel Efficiency Unit
                </label>
                <select
                  id="fuel-efficiencyUnit"
                  value={form.efficiencyUnit}
                  style={SELECT_STYLE}
                  onChange={(e) =>
                    updateField("efficiencyUnit", e.target.value as EfficiencyUnit)
                  }
                >
                  <option value="mpg">MPG</option>
                  <option value="l100km">L/100 km</option>
                  <option value="kml">km/L</option>
                </select>
              </div>
              {fieldError("efficiency") && (
                <p className="field__error" id="fuel-efficiency-error" role="alert">
                  {fieldError("efficiency")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                htmlFor="fuel-price"
                title="Fuel price per US gallon or per liter ($0 to $1,000)."
              >
                Fuel Price ($)
              </label>
              <span className="sr-only" id="fuel-price-hint">
                Enter fuel price from $0 to $1,000 per US gallon or per liter.
              </span>
              <div className={`number-input${fieldError("fuelPrice") ? " has-error" : ""}`}>
                <input
                  id="fuel-price"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.fuelPrice}
                  aria-describedby={`fuel-price-hint${fieldError("fuelPrice") ? " fuel-price-error" : ""}`}
                  aria-invalid={fieldError("fuelPrice") ? true : undefined}
                  onChange={(e) => updateField("fuelPrice", e.target.value)}
                />
                <label className="sr-only" htmlFor="fuel-priceUnit">
                  Fuel Price Unit
                </label>
                <select
                  id="fuel-priceUnit"
                  value={form.priceUnit}
                  style={SELECT_STYLE}
                  onChange={(e) => updateField("priceUnit", e.target.value as PriceUnit)}
                >
                  <option value="gallon">per gal</option>
                  <option value="liter">per L</option>
                </select>
              </div>
              {fieldError("fuelPrice") && (
                <p className="field__error" id="fuel-price-error" role="alert">
                  {fieldError("fuelPrice")}
                </p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Round-trip &amp; passenger split options</summary>
            <div className="mortgage-disclosure__body">
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={form.roundTrip}
                  onChange={(e) => updateField("roundTrip", e.target.checked)}
                />
                <span>Calculate round trip (doubles distance)</span>
              </label>

              <div className="input-grid">
                <div className="field">
                  <label
                    htmlFor="fuel-passengers"
                    title="Whole number of people splitting the fuel cost (1 to 20)."
                  >
                    Split Between (Passengers)
                  </label>
                  <span className="sr-only" id="fuel-passengers-hint">
                    Whole number of people splitting the fuel cost from 1 to 20.
                  </span>
                  <div className={`number-input${fieldError("passengers") ? " has-error" : ""}`}>
                    <input
                      id="fuel-passengers"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.passengers}
                      aria-describedby={`fuel-passengers-hint${fieldError("passengers") ? " fuel-passengers-error" : ""}`}
                      aria-invalid={fieldError("passengers") ? true : undefined}
                      onChange={(e) => updateField("passengers", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      ppl
                    </span>
                  </div>
                  {fieldError("passengers") && (
                    <p className="field__error" id="fuel-passengers-error" role="alert">
                      {fieldError("passengers")}
                    </p>
                  )}
                </div>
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
                <p className="answer-panel__label">
                  {res.roundTrip ? "ESTIMATED ROUND-TRIP FUEL COST" : "ESTIMATED TRIP FUEL COST"}
                </p>
                <p className="answer-panel__value">{formatCurrency(res.totalCost)}</p>
                <p className="answer-panel__explanation">
                  Fuel needed: {formatNumber(res.fuelGallons, 2)} US gal (
                  {formatNumber(res.fuelLiters, 2)} L) for{" "}
                  {formatNumber(res.effectiveDistance, 1)}{" "}
                  {res.distanceUnit === "miles" ? "miles" : "km"}
                  {res.passengers > 1
                    ? ` · ${formatCurrency(res.costPerPassenger)} per person (${res.passengers} people)`
                    : ""}
                  .
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span>{" "}
                Fuel Used = Distance ÷ Efficiency ; Trip Cost = Fuel Used × Price per Unit
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Fuel Required</span>
                  <strong className="mortgage-stat__value">
                    {formatNumber(res.fuelGallons, 2)} gal
                  </strong>
                  <span className="mortgage-stat__sub">
                    {formatNumber(res.fuelLiters, 2)} liters
                  </span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Cost per Mile</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.costPerMile)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {formatCurrency(res.costPerKm)} / km
                  </span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Economy Equivalent</span>
                  <strong className="mortgage-stat__value">
                    {formatNumber(res.mpgEquivalent, 1)} MPG
                  </strong>
                  <span className="mortgage-stat__sub">
                    {formatNumber(res.l100kmEquivalent, 1)} L/100 km
                  </span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">
                    {res.passengers > 1 ? "Cost per Person" : "Trip Distance"}
                  </span>
                  <strong className="mortgage-stat__value">
                    {res.passengers > 1
                      ? formatCurrency(res.costPerPassenger)
                      : `${formatNumber(res.distanceMiles, 1)} mi`}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.passengers > 1
                      ? `Split ${res.passengers} ways`
                      : `${formatNumber(res.distanceKm, 1)} km`}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">{!calculation.ok ? calculation.error : ""}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
