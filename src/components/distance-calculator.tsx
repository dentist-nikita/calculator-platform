"use client";

import { useMemo, useState } from "react";
import {
  calculateDistance,
  type DistanceField,
  type DistanceInput,
  type DistanceMode,
} from "@/lib/calculators/distance-calculator";

const INITIAL_INPUT: DistanceInput = {
  mode: "2d",
  x1: "1",
  y1: "1",
  z1: "1",
  x2: "4",
  y2: "5",
  z2: "5",
  lat1: "38.8976",
  lon1: "-77.0366",
  lat2: "39.9496",
  lon2: "-75.1503",
};

const MODE_OPTIONS: { id: DistanceMode; label: string }[] = [
  { id: "2d", label: "2D Euclidean" },
  { id: "3d", label: "3D Euclidean" },
  { id: "latlong", label: "Lat / Long (Earth)" },
];

function fmt(n: number, decimals = 4): string {
  const rounded = Number(n.toFixed(decimals));
  const clean = Object.is(rounded, -0) ? 0 : rounded;
  return clean.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

export function DistanceCalculator() {
  const [form, setForm] = useState<DistanceInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateDistance(form), [form]);

  function fieldError(field: DistanceField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  function renderField(field: DistanceField, label: string, tooltip: string, unit?: string) {
    const err = fieldError(field);
    return (
      <div className="field" key={field}>
        <label htmlFor={`dist-${field}`} title={tooltip}>
          {label}
        </label>
        <span className="sr-only" id={`dist-${field}-hint`}>
          {tooltip}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <input
            id={`dist-${field}`}
            type="text"
            inputMode="decimal"
            maxLength={32}
            value={form[field]}
            aria-invalid={err ? true : undefined}
            aria-describedby={`dist-${field}-hint${err ? ` dist-${field}-error` : ""}`}
            onChange={(e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))}
          />
          {unit && <span className="unit">{unit}</span>}
        </div>
        {err && (
          <p className="field__error" id={`dist-${field}-error`} role="alert">
            {err}
          </p>
        )}
      </div>
    );
  }

  return (
    <section className="calculator-card" aria-label="Distance calculator">
      <div className="calculator-card__topline">
        <span className="local-badge">Calculated on this device</span>
        <button
          type="button"
          className="reset-btn"
          onClick={() => setForm(INITIAL_INPUT)}
        >
          Reset defaults
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="mode-picker" role="group" aria-label="Distance calculation mode">
            {MODE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={form.mode === opt.id ? "is-active" : undefined}
                aria-pressed={form.mode === opt.id}
                onClick={() => setForm((prev) => ({ ...prev, mode: opt.id }))}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="input-grid">
            {form.mode === "2d" && (
              <>
                {renderField("x1", "Point 1: x₁", "X-coordinate of Point 1")}
                {renderField("y1", "Point 1: y₁", "Y-coordinate of Point 1")}
                {renderField("x2", "Point 2: x₂", "X-coordinate of Point 2")}
                {renderField("y2", "Point 2: y₂", "Y-coordinate of Point 2")}
              </>
            )}
            {form.mode === "3d" && (
              <>
                {renderField("x1", "Point 1: x₁", "X-coordinate of Point 1")}
                {renderField("y1", "Point 1: y₁", "Y-coordinate of Point 1")}
                {renderField("z1", "Point 1: z₁", "Z-coordinate of Point 1")}
                {renderField("x2", "Point 2: x₂", "X-coordinate of Point 2")}
                {renderField("y2", "Point 2: y₂", "Y-coordinate of Point 2")}
                {renderField("z2", "Point 2: z₂", "Z-coordinate of Point 2")}
              </>
            )}
            {form.mode === "latlong" && (
              <>
                {renderField("lat1", "Point 1 Latitude", "Decimal degrees between -90 and 90", "°")}
                {renderField("lon1", "Point 1 Longitude", "Decimal degrees between -180 and 180", "°")}
                {renderField("lat2", "Point 2 Latitude", "Decimal degrees between -90 and 90", "°")}
                {renderField("lon2", "Point 2 Longitude", "Decimal degrees between -180 and 180", "°")}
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
              calculation.result.mode === "latlong" ? (
                <>
                  <span className="answer-panel__eyebrow">GREAT-CIRCLE DISTANCE</span>
                  <div className="answer-panel__value">
                    {fmt(calculation.result.distanceKm ?? 0, 2)} km
                  </div>
                  <p className="formula-caption">
                    Haversine formula (IUGG mean Earth radius R = 6,371.0088 km)
                  </p>
                  <div className="mortgage-summary-grid">
                    <div className="mortgage-stat">
                      <span>Statute Miles</span>
                      <strong>{fmt(calculation.result.distanceMiles ?? 0, 2)} mi</strong>
                    </div>
                    <div className="mortgage-stat">
                      <span>Nautical Miles</span>
                      <strong>{fmt(calculation.result.distanceNauticalMiles ?? 0, 2)} nmi</strong>
                    </div>
                    <div className="mortgage-stat">
                      <span>Meters</span>
                      <strong>{fmt(calculation.result.distanceMeters ?? 0, 0)} m</strong>
                    </div>
                    <div className="mortgage-stat">
                      <span>Initial Bearing</span>
                      <strong>{fmt(calculation.result.initialBearingDeg ?? 0, 1)}°</strong>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <span className="answer-panel__eyebrow">
                    {calculation.result.mode.toUpperCase()} EUCLIDEAN DISTANCE
                  </span>
                  <div className="answer-panel__value">
                    d = {fmt(calculation.result.distance)}
                  </div>
                  <p className="formula-caption">
                    Δx = {fmt(calculation.result.dx ?? 0)} · Δy = {fmt(calculation.result.dy ?? 0)}
                    {calculation.result.dz !== undefined
                      ? ` · Δz = ${fmt(calculation.result.dz)}`
                      : ""}
                  </p>
                  <div className="mortgage-summary-grid">
                    <div className="mortgage-stat">
                      <span>Midpoint</span>
                      <strong>
                        ({fmt(calculation.result.midpoint?.x ?? 0)},{" "}
                        {fmt(calculation.result.midpoint?.y ?? 0)}
                        {calculation.result.midpoint?.z !== undefined
                          ? `, ${fmt(calculation.result.midpoint.z)}`
                          : ""}
                        )
                      </strong>
                    </div>
                  </div>
                </>
              )
            ) : (
              <>
                <span className="answer-panel__eyebrow">CHECK YOUR INPUT</span>
                <p className="answer-panel__error">{calculation.error}</p>
              </>
            )}
          </div>
          <p className="mortgage-disclosure">
            Great-circle distance models Earth as a sphere (R = 6,371.0088 km); local elevation is
            not included.
          </p>
        </div>
      </div>
    </section>
  );
}
