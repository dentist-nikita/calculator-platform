"use client";

import { useMemo, useState } from "react";
import {
  calculateMulch,
  type MulchAreaMode,
  type MulchAreaUnit,
  type MulchDepthUnit,
  type MulchField,
  type MulchInput,
  type MulchLengthUnit,
  type MulchPriceUnit,
} from "@/lib/calculators/mulch-calculator";

const INITIAL_INPUT: MulchInput = {
  mode: "area",
  totalArea: "324",
  totalAreaUnit: "sqft",
  length: "27",
  lengthUnit: "ft",
  width: "12",
  widthUnit: "ft",
  depth: "3",
  depthUnit: "in",
  bagSizeCuFt: "2",
  unitPrice: "",
  priceUnit: "perCuYd",
};

export function MulchCalculator() {
  const [form, setForm] = useState<MulchInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateMulch(form), [form]);

  function updateField<K extends keyof MulchInput>(key: K, value: MulchInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: MulchField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;
  const nf = new Intl.NumberFormat("en-US");
  const decNf = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const usdNf = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="mulch-calc-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HOUSING &amp; BUILDING · LANDSCAPE COVERAGE</p>
          <h2 id="mulch-calc-heading">Calculate mulch cubic yards &amp; bags</h2>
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

      <div className="mode-picker" role="group" aria-label="Area input mode">
        {(
          [
            ["area", "Total Area"],
            ["dimensions", "Length × Width"],
          ] as [MulchAreaMode, string][]
        ).map(([modeKey, label]) => (
          <button
            key={modeKey}
            type="button"
            className={`mode-picker__button${form.mode === modeKey ? " is-active" : ""}`}
            aria-pressed={form.mode === modeKey}
            onClick={() => updateField("mode", modeKey)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {form.mode === "area" ? (
              <div className="field">
                <label title="Total landscape bed area to cover." htmlFor="mc-totalArea">
                  Area to Cover
                </label>
                <span className="sr-only" id="mc-totalArea-hint">
                  Total area to mulch in square feet, square meters, square yards, or acres.
                </span>
                <div className={`number-input${fieldError("totalArea") ? " has-error" : ""}`}>
                  <input
                    id="mc-totalArea"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.totalArea}
                    aria-describedby={`mc-totalArea-hint${fieldError("totalArea") ? " mc-totalArea-err" : ""}`}
                    aria-invalid={fieldError("totalArea") ? true : undefined}
                    onChange={(e) => updateField("totalArea", e.target.value)}
                  />
                  <select
                    aria-label="Area unit"
                    value={form.totalAreaUnit}
                    onChange={(e) => updateField("totalAreaUnit", e.target.value as MulchAreaUnit)}
                  >
                    <option value="sqft">sq ft</option>
                    <option value="sqm">sq m</option>
                    <option value="sqyd">sq yd</option>
                    <option value="acres">acres</option>
                  </select>
                </div>
                {fieldError("totalArea") && (
                  <p className="field__error" id="mc-totalArea-err" role="alert">
                    {fieldError("totalArea")}
                  </p>
                )}
              </div>
            ) : (
              <>
                <div className="field">
                  <label title="Bed length." htmlFor="mc-length">
                    Length
                  </label>
                  <span className="sr-only" id="mc-length-hint">
                    Length of the bed.
                  </span>
                  <div className={`number-input${fieldError("length") ? " has-error" : ""}`}>
                    <input
                      id="mc-length"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.length}
                      aria-describedby={`mc-length-hint${fieldError("length") ? " mc-length-err" : ""}`}
                      aria-invalid={fieldError("length") ? true : undefined}
                      onChange={(e) => updateField("length", e.target.value)}
                    />
                    <select
                      aria-label="Length unit"
                      value={form.lengthUnit}
                      onChange={(e) => updateField("lengthUnit", e.target.value as MulchLengthUnit)}
                    >
                      <option value="ft">ft</option>
                      <option value="yd">yd</option>
                      <option value="in">in</option>
                      <option value="m">m</option>
                      <option value="cm">cm</option>
                    </select>
                  </div>
                  {fieldError("length") && (
                    <p className="field__error" id="mc-length-err" role="alert">
                      {fieldError("length")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Bed width." htmlFor="mc-width">
                    Width
                  </label>
                  <span className="sr-only" id="mc-width-hint">
                    Width of the bed.
                  </span>
                  <div className={`number-input${fieldError("width") ? " has-error" : ""}`}>
                    <input
                      id="mc-width"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.width}
                      aria-describedby={`mc-width-hint${fieldError("width") ? " mc-width-err" : ""}`}
                      aria-invalid={fieldError("width") ? true : undefined}
                      onChange={(e) => updateField("width", e.target.value)}
                    />
                    <select
                      aria-label="Width unit"
                      value={form.widthUnit}
                      onChange={(e) => updateField("widthUnit", e.target.value as MulchLengthUnit)}
                    >
                      <option value="ft">ft</option>
                      <option value="yd">yd</option>
                      <option value="in">in</option>
                      <option value="m">m</option>
                      <option value="cm">cm</option>
                    </select>
                  </div>
                  {fieldError("width") && (
                    <p className="field__error" id="mc-width-err" role="alert">
                      {fieldError("width")}
                    </p>
                  )}
                </div>
              </>
            )}

            <div className="field">
              <label title="Recommended mulch depth is 2 to 4 inches." htmlFor="mc-depth">
                Mulch Depth
              </label>
              <span className="sr-only" id="mc-depth-hint">
                Desired mulch depth in inches, centimeters, feet, or meters.
              </span>
              <div className={`number-input${fieldError("depth") ? " has-error" : ""}`}>
                <input
                  id="mc-depth"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.depth}
                  aria-describedby={`mc-depth-hint${fieldError("depth") ? " mc-depth-err" : ""}`}
                  aria-invalid={fieldError("depth") ? true : undefined}
                  onChange={(e) => updateField("depth", e.target.value)}
                />
                <select
                  aria-label="Depth unit"
                  value={form.depthUnit}
                  onChange={(e) => updateField("depthUnit", e.target.value as MulchDepthUnit)}
                >
                  <option value="in">in</option>
                  <option value="cm">cm</option>
                  <option value="ft">ft</option>
                  <option value="m">m</option>
                </select>
              </div>
              {fieldError("depth") && (
                <p className="field__error" id="mc-depth-err" role="alert">
                  {fieldError("depth")}
                </p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Optional bag size &amp; cost estimate</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                <div className="field">
                  <label title="Standard US mulch bags are 2 cu ft (13.5 bags per cubic yard)." htmlFor="mc-bagSize">
                    Bag Size (cu ft)
                  </label>
                  <span className="sr-only" id="mc-bagSize-hint">
                    Volume per mulch bag in cubic feet, default 2.
                  </span>
                  <div className={`number-input${fieldError("bagSizeCuFt") ? " has-error" : ""}`}>
                    <input
                      id="mc-bagSize"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.bagSizeCuFt}
                      aria-describedby={`mc-bagSize-hint${fieldError("bagSizeCuFt") ? " mc-bagSize-err" : ""}`}
                      aria-invalid={fieldError("bagSizeCuFt") ? true : undefined}
                      onChange={(e) => updateField("bagSizeCuFt", e.target.value)}
                    />
                    <span className="number-input__suffix">cu ft</span>
                  </div>
                  {fieldError("bagSizeCuFt") && (
                    <p className="field__error" id="mc-bagSize-err" role="alert">
                      {fieldError("bagSizeCuFt")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Optional bulk or bagged mulch price." htmlFor="mc-unitPrice">
                    Price (optional)
                  </label>
                  <span className="sr-only" id="mc-unitPrice-hint">
                    Optional price in USD per cubic yard or per bag.
                  </span>
                  <div className={`number-input${fieldError("unitPrice") ? " has-error" : ""}`}>
                    <input
                      id="mc-unitPrice"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      placeholder="40.00"
                      value={form.unitPrice}
                      aria-describedby={`mc-unitPrice-hint${fieldError("unitPrice") ? " mc-unitPrice-err" : ""}`}
                      aria-invalid={fieldError("unitPrice") ? true : undefined}
                      onChange={(e) => updateField("unitPrice", e.target.value)}
                    />
                    <select
                      aria-label="Price unit"
                      value={form.priceUnit}
                      onChange={(e) => updateField("priceUnit", e.target.value as MulchPriceUnit)}
                    >
                      <option value="perCuYd">/ cu yd</option>
                      <option value="perBag">/ bag</option>
                    </select>
                  </div>
                  {fieldError("unitPrice") && (
                    <p className="field__error" id="mc-unitPrice-err" role="alert">
                      {fieldError("unitPrice")}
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
                <p className="answer-panel__label">MULCH VOLUME NEEDED</p>
                <p className="answer-panel__value">
                  {decNf.format(res.volumeCuYd)} <span>cu yd</span>
                </p>
                <p className="answer-panel__explanation">
                  Equals <strong>{decNf.format(res.volumeCuFt)} cu ft</strong> or{" "}
                  <strong>{nf.format(res.bagsNeeded)} bags</strong>
                  {res.estimatedCost !== null ? ` · Est. cost: ${usdNf.format(res.estimatedCost)}` : "."}
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula</span> Cubic Yards = (Area sq ft × Depth ft) ÷ 27
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Bags Needed</span>
                  <strong className="mortgage-stat__value">{nf.format(res.bagsNeeded)}</strong>
                  <span className="mortgage-stat__sub">{form.bagSizeCuFt || "2"} cu ft/bag</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Metric Volume</span>
                  <strong className="mortgage-stat__value">{decNf.format(res.volumeCuM)} m³</strong>
                  <span className="mortgage-stat__sub">{nf.format(Math.round(res.volumeLiters))} liters</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : ""}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
