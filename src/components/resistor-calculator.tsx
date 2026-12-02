"use client";

import { useMemo, useState } from "react";
import {
  calculateResistorColorCode,
  calculateResistorNetwork,
  MULTIPLIER_COLORS,
  RESISTOR_COLORS,
  SIGNIFICANT_DIGIT_COLORS,
  TEMP_COEFF_COLORS,
  TOLERANCE_COLORS,
  type BandColor,
  type BandCount,
  type ResistorColorInput,
  type ResistorMode,
} from "@/lib/calculators/resistor-calculator";

const INITIAL_COLOR_INPUT: ResistorColorInput = {
  bandCount: "4",
  band1: "yellow",
  band2: "violet",
  band3: "black",
  multiplier: "red",
  tolerance: "gold",
  tempCoeff: "brown",
};

const INITIAL_NETWORK_TEXT = "100, 220, 330";

export function ResistorCalculator() {
  const [mode, setMode] = useState<ResistorMode>("color");
  const [colorForm, setColorForm] = useState<ResistorColorInput>(INITIAL_COLOR_INPUT);
  const [networkText, setNetworkText] = useState<string>(INITIAL_NETWORK_TEXT);

  const colorCalc = useMemo(() => calculateResistorColorCode(colorForm), [colorForm]);
  const networkCalc = useMemo(
    () => calculateResistorNetwork({ valuesText: networkText }),
    [networkText]
  );

  function updateColor<K extends keyof ResistorColorInput>(
    key: K,
    value: ResistorColorInput[K]
  ) {
    setColorForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleReset() {
    setColorForm(INITIAL_COLOR_INPUT);
    setNetworkText(INITIAL_NETWORK_TEXT);
  }

  const activeBands: BandColor[] =
    colorForm.bandCount === "4"
      ? [colorForm.band1, colorForm.band2, colorForm.multiplier, colorForm.tolerance]
      : colorForm.bandCount === "5"
      ? [
          colorForm.band1,
          colorForm.band2,
          colorForm.band3,
          colorForm.multiplier,
          colorForm.tolerance,
        ]
      : [
          colorForm.band1,
          colorForm.band2,
          colorForm.band3,
          colorForm.multiplier,
          colorForm.tolerance,
          colorForm.tempCoeff,
        ];

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="resistor-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">ELECTRONICS · IEC 60062 &amp; NETWORKS</p>
          <h2 id="resistor-calculator-heading">
            Decode resistor color bands or compute series &amp; parallel totals
          </h2>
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

      <div className="mode-picker" role="group" aria-label="Resistor calculation mode">
        <button
          type="button"
          className={`mode-picker__button${mode === "color" ? " is-active" : ""}`}
          aria-pressed={mode === "color"}
          onClick={() => setMode("color")}
        >
          Color Code Decoder (4/5/6-Band)
        </button>
        <button
          type="button"
          className={`mode-picker__button${mode === "network" ? " is-active" : ""}`}
          aria-pressed={mode === "network"}
          onClick={() => setMode("network")}
        >
          Series &amp; Parallel Resistance
        </button>
      </div>

      {mode === "color" ? (
        <div className="calculator-workbench">
          <div className="calculator-workbench__inputs">
            <div className="field" style={{ marginBottom: "1rem" }}>
              <label title="Choose 4-band, 5-band, or 6-band IEC 60062 resistor." htmlFor="res-bands">
                Band count
              </label>
              <span className="sr-only" id="res-bands-hint">
                Select 4-band, 5-band, or 6-band resistor color code format.
              </span>
              <div className="mode-picker" role="group" aria-label="Band count">
                {(["4", "5", "6"] as BandCount[]).map((count) => (
                  <button
                    key={count}
                    id={count === "4" ? "res-bands" : undefined}
                    type="button"
                    className={`mode-picker__button${
                      colorForm.bandCount === count ? " is-active" : ""
                    }`}
                    aria-pressed={colorForm.bandCount === count}
                    onClick={() => updateColor("bandCount", count)}
                  >
                    {count}-Band
                  </button>
                ))}
              </div>
            </div>

            <div className="input-grid">
              <div className="field">
                <label title="First significant digit (0–9)." htmlFor="res-band1">
                  1st Band (Digit)
                </label>
                <span className="sr-only" id="res-band1-hint">
                  Select color for first significant digit.
                </span>
                <select
                  id="res-band1"
                  value={colorForm.band1}
                  aria-describedby="res-band1-hint"
                  onChange={(e) => updateColor("band1", e.target.value as BandColor)}
                >
                  {SIGNIFICANT_DIGIT_COLORS.map((c) => (
                    <option key={c} value={c}>
                      {RESISTOR_COLORS[c].label} ({RESISTOR_COLORS[c].digit})
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label title="Second significant digit (0–9)." htmlFor="res-band2">
                  2nd Band (Digit)
                </label>
                <span className="sr-only" id="res-band2-hint">
                  Select color for second significant digit.
                </span>
                <select
                  id="res-band2"
                  value={colorForm.band2}
                  aria-describedby="res-band2-hint"
                  onChange={(e) => updateColor("band2", e.target.value as BandColor)}
                >
                  {SIGNIFICANT_DIGIT_COLORS.map((c) => (
                    <option key={c} value={c}>
                      {RESISTOR_COLORS[c].label} ({RESISTOR_COLORS[c].digit})
                    </option>
                  ))}
                </select>
              </div>

              {(colorForm.bandCount === "5" || colorForm.bandCount === "6") && (
                <div className="field">
                  <label title="Third significant digit (0–9)." htmlFor="res-band3">
                    3rd Band (Digit)
                  </label>
                  <span className="sr-only" id="res-band3-hint">
                    Select color for third significant digit.
                  </span>
                  <select
                    id="res-band3"
                    value={colorForm.band3}
                    aria-describedby="res-band3-hint"
                    onChange={(e) => updateColor("band3", e.target.value as BandColor)}
                  >
                    {SIGNIFICANT_DIGIT_COLORS.map((c) => (
                      <option key={c} value={c}>
                        {RESISTOR_COLORS[c].label} ({RESISTOR_COLORS[c].digit})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="field">
                <label title="Decimal multiplier band." htmlFor="res-multiplier">
                  Multiplier Band
                </label>
                <span className="sr-only" id="res-multiplier-hint">
                  Select color for the multiplier band.
                </span>
                <select
                  id="res-multiplier"
                  value={colorForm.multiplier}
                  aria-describedby="res-multiplier-hint"
                  onChange={(e) => updateColor("multiplier", e.target.value as BandColor)}
                >
                  {MULTIPLIER_COLORS.map((c) => (
                    <option key={c} value={c}>
                      {RESISTOR_COLORS[c].label} (×{RESISTOR_COLORS[c].multiplier})
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label title="Tolerance band (±%)." htmlFor="res-tolerance">
                  Tolerance Band
                </label>
                <span className="sr-only" id="res-tolerance-hint">
                  Select color for the tolerance band.
                </span>
                <select
                  id="res-tolerance"
                  value={colorForm.tolerance}
                  aria-describedby="res-tolerance-hint"
                  onChange={(e) => updateColor("tolerance", e.target.value as BandColor)}
                >
                  {TOLERANCE_COLORS.map((c) => (
                    <option key={c} value={c}>
                      {RESISTOR_COLORS[c].label} (±{RESISTOR_COLORS[c].tolerancePercent}%)
                    </option>
                  ))}
                </select>
              </div>

              {colorForm.bandCount === "6" && (
                <div className="field">
                  <label title="Temperature coefficient (ppm/K)." htmlFor="res-tcr">
                    6th Band (TCR)
                  </label>
                  <span className="sr-only" id="res-tcr-hint">
                    Select color for temperature coefficient in ppm per Kelvin.
                  </span>
                  <select
                    id="res-tcr"
                    value={colorForm.tempCoeff}
                    aria-describedby="res-tcr-hint"
                    onChange={(e) => updateColor("tempCoeff", e.target.value as BandColor)}
                  >
                    {TEMP_COEFF_COLORS.map((c) => (
                      <option key={c} value={c}>
                        {RESISTOR_COLORS[c].label} ({RESISTOR_COLORS[c].tempCoeffPpm} ppm/K)
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <div
              aria-label="Resistor band color preview"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                marginTop: "1rem",
                padding: "0.75rem 1rem",
                background: "#f3f4f6",
                borderRadius: "8px",
                border: "1px solid #d1d5db",
              }}
            >
              <span style={{ fontSize: "0.85rem", fontWeight: 600, marginRight: "0.5rem" }}>
                Bands:
              </span>
              {activeBands.map((band, idx) => (
                <span
                  key={`${band}-${idx}`}
                  title={RESISTOR_COLORS[band].label}
                  style={{
                    display: "inline-block",
                    width: "18px",
                    height: "32px",
                    borderRadius: "3px",
                    backgroundColor: RESISTOR_COLORS[band].hex,
                    border: "1px solid rgba(0,0,0,0.2)",
                  }}
                />
              ))}
            </div>
          </div>

          <div className="calculator-workbench__result">
            {colorCalc.ok ? (
              <>
                <div
                  className="answer-panel answer-panel--success"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <p className="answer-panel__label">NOMINAL RESISTANCE</p>
                  <p className="answer-panel__value">
                    {colorCalc.result.formattedOhms}{" "}
                    <span>±{colorCalc.result.tolerancePercent}%</span>
                  </p>
                  <p className="answer-panel__explanation">
                    Acceptable range: <strong>{colorCalc.result.formattedRange}</strong>
                    {colorCalc.result.tempCoeffPpm !== null
                      ? ` · TCR: ${colorCalc.result.tempCoeffPpm} ppm/K`
                      : ""}
                  </p>
                </div>

                <p className="formula-caption">
                  <span>Formula:</span>
                  {colorCalc.result.formulaSummary}
                </p>

                <div className="calculator-workbench__stats">
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Exact value</span>
                    <strong className="mortgage-stat__value">
                      {colorCalc.result.ohms.toLocaleString("en-US", { maximumFractionDigits: 4 })} Ω
                    </strong>
                    <span className="mortgage-stat__sub">IEC 60062 nominal</span>
                  </div>
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Tolerance</span>
                    <strong className="mortgage-stat__value">
                      ±{colorCalc.result.tolerancePercent}%
                    </strong>
                    <span className="mortgage-stat__sub">{colorCalc.result.formattedRange}</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="answer-panel" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__explanation">{colorCalc.error}</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="calculator-workbench">
          <div className="calculator-workbench__inputs">
            <div className="input-grid">
              <div className="field" style={{ gridColumn: "1 / -1" }}>
                <label
                  title="Enter 2 to 20 resistor values in ohms separated by commas or spaces."
                  htmlFor="res-network-values"
                >
                  Resistor values (Ω)
                </label>
                <span className="sr-only" id="res-network-values-hint">
                  Enter two or more positive resistor values in ohms separated by commas or spaces.
                </span>
                <div className={`number-input${!networkCalc.ok ? " has-error" : ""}`}>
                  <input
                    id="res-network-values"
                    type="text"
                    inputMode="decimal"
                    maxLength={256}
                    value={networkText}
                    aria-invalid={!networkCalc.ok ? true : undefined}
                    aria-describedby={`res-network-values-hint${
                      !networkCalc.ok ? " res-network-values-error" : ""
                    }`}
                    onChange={(e) => setNetworkText(e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    Ω
                  </span>
                </div>
                {!networkCalc.ok && (
                  <p className="field__error" id="res-network-values-error" role="alert">
                    {networkCalc.error}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="calculator-workbench__result">
            {networkCalc.ok ? (
              <>
                <div
                  className="answer-panel answer-panel--success"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <p className="answer-panel__label">EQUIVALENT RESISTANCE ({networkCalc.result.count} RESISTORS)</p>
                  <p className="answer-panel__value">
                    Parallel: {networkCalc.result.formattedParallel}{" "}
                    <span>· Series: {networkCalc.result.formattedSeries}</span>
                  </p>
                  <p className="answer-panel__explanation">
                    Parallel equivalent is always smaller than the smallest individual resistor;
                    series equivalent is the direct sum.
                  </p>
                </div>

                <p className="formula-caption">
                  <span>Formula:</span>
                  {networkCalc.result.formulaSummary}
                </p>

                <div className="calculator-workbench__stats">
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Series Total (R₁ + R₂ + …)</span>
                    <strong className="mortgage-stat__value">
                      {networkCalc.result.formattedSeries}
                    </strong>
                    <span className="mortgage-stat__sub">
                      {networkCalc.result.seriesOhms.toLocaleString("en-US", {
                        maximumFractionDigits: 4,
                      })}{" "}
                      Ω
                    </span>
                  </div>
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Parallel Total (1 / Σ(1/R))</span>
                    <strong className="mortgage-stat__value">
                      {networkCalc.result.formattedParallel}
                    </strong>
                    <span className="mortgage-stat__sub">
                      {networkCalc.result.parallelOhms.toLocaleString("en-US", {
                        maximumFractionDigits: 4,
                      })}{" "}
                      Ω
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <div className="answer-panel" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__explanation">{networkCalc.error}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
