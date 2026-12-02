"use client";

import { useMemo, useState } from "react";
import {
  calculateTile,
  type TileAreaMode,
  type TileAreaUnit,
  type TileField,
  type TileInput,
  type TileLengthUnit,
  type TilePriceUnit,
} from "@/lib/calculators/tile-calculator";

const INITIAL_INPUT: TileInput = {
  mode: "dimensions",
  tileLength: "12",
  tileLengthUnit: "in",
  tileWidth: "12",
  tileWidthUnit: "in",
  totalLength: "12",
  totalLengthUnit: "ft",
  totalWidth: "10",
  totalWidthUnit: "ft",
  totalArea: "120",
  totalAreaUnit: "sqft",
  groutGap: "0.125",
  groutGapUnit: "in",
  wastePct: "10",
  tilesPerBox: "12",
  unitPrice: "",
  priceUnit: "perBox",
};

export function TileCalculator() {
  const [form, setForm] = useState<TileInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateTile(form), [form]);

  function updateField<K extends keyof TileInput>(key: K, value: TileInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: TileField): string | undefined {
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
    <section className="calculator-card" id="calculator" aria-labelledby="tile-calc-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HOUSING &amp; BUILDING · FLOOR &amp; WALL TILING</p>
          <h2 id="tile-calc-heading">Calculate tiles, boxes &amp; waste</h2>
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
            ["dimensions", "Length × Width"],
            ["area", "Total Area"],
          ] as [TileAreaMode, string][]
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
            {form.mode === "dimensions" ? (
              <>
                <div className="field">
                  <label title="Length of the floor or wall to tile." htmlFor="tile-totalLength">
                    Area Length
                  </label>
                  <span className="sr-only" id="tile-totalLength-hint">
                    Length of the surface to cover.
                  </span>
                  <div className={`number-input${fieldError("totalLength") ? " has-error" : ""}`}>
                    <input
                      id="tile-totalLength"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.totalLength}
                      aria-describedby={`tile-totalLength-hint${fieldError("totalLength") ? " tile-totalLength-err" : ""}`}
                      aria-invalid={fieldError("totalLength") ? true : undefined}
                      onChange={(e) => updateField("totalLength", e.target.value)}
                    />
                    <select
                      aria-label="Area length unit"
                      value={form.totalLengthUnit}
                      onChange={(e) =>
                        updateField("totalLengthUnit", e.target.value as TileLengthUnit)
                      }
                    >
                      <option value="ft">ft</option>
                      <option value="in">in</option>
                      <option value="m">m</option>
                      <option value="cm">cm</option>
                      <option value="yd">yd</option>
                    </select>
                  </div>
                  {fieldError("totalLength") && (
                    <p className="field__error" id="tile-totalLength-err" role="alert">
                      {fieldError("totalLength")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Width of the floor or wall to tile." htmlFor="tile-totalWidth">
                    Area Width
                  </label>
                  <span className="sr-only" id="tile-totalWidth-hint">
                    Width of the surface to cover.
                  </span>
                  <div className={`number-input${fieldError("totalWidth") ? " has-error" : ""}`}>
                    <input
                      id="tile-totalWidth"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.totalWidth}
                      aria-describedby={`tile-totalWidth-hint${fieldError("totalWidth") ? " tile-totalWidth-err" : ""}`}
                      aria-invalid={fieldError("totalWidth") ? true : undefined}
                      onChange={(e) => updateField("totalWidth", e.target.value)}
                    />
                    <select
                      aria-label="Area width unit"
                      value={form.totalWidthUnit}
                      onChange={(e) =>
                        updateField("totalWidthUnit", e.target.value as TileLengthUnit)
                      }
                    >
                      <option value="ft">ft</option>
                      <option value="in">in</option>
                      <option value="m">m</option>
                      <option value="cm">cm</option>
                      <option value="yd">yd</option>
                    </select>
                  </div>
                  {fieldError("totalWidth") && (
                    <p className="field__error" id="tile-totalWidth-err" role="alert">
                      {fieldError("totalWidth")}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <div className="field">
                <label title="Total surface area to cover." htmlFor="tile-totalArea">
                  Area to Cover
                </label>
                <span className="sr-only" id="tile-totalArea-hint">
                  Total area to tile in square feet, square meters, or square yards.
                </span>
                <div className={`number-input${fieldError("totalArea") ? " has-error" : ""}`}>
                  <input
                    id="tile-totalArea"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.totalArea}
                    aria-describedby={`tile-totalArea-hint${fieldError("totalArea") ? " tile-totalArea-err" : ""}`}
                    aria-invalid={fieldError("totalArea") ? true : undefined}
                    onChange={(e) => updateField("totalArea", e.target.value)}
                  />
                  <select
                    aria-label="Total area unit"
                    value={form.totalAreaUnit}
                    onChange={(e) => updateField("totalAreaUnit", e.target.value as TileAreaUnit)}
                  >
                    <option value="sqft">sq ft</option>
                    <option value="sqm">sq m</option>
                    <option value="sqyd">sq yd</option>
                    <option value="sqin">sq in</option>
                  </select>
                </div>
                {fieldError("totalArea") && (
                  <p className="field__error" id="tile-totalArea-err" role="alert">
                    {fieldError("totalArea")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label title="Single tile length." htmlFor="tile-tileLength">
                Tile Length
              </label>
              <span className="sr-only" id="tile-tileLength-hint">
                Length of a single tile.
              </span>
              <div className={`number-input${fieldError("tileLength") ? " has-error" : ""}`}>
                <input
                  id="tile-tileLength"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.tileLength}
                  aria-describedby={`tile-tileLength-hint${fieldError("tileLength") ? " tile-tileLength-err" : ""}`}
                  aria-invalid={fieldError("tileLength") ? true : undefined}
                  onChange={(e) => updateField("tileLength", e.target.value)}
                />
                <select
                  aria-label="Tile length unit"
                  value={form.tileLengthUnit}
                  onChange={(e) => updateField("tileLengthUnit", e.target.value as TileLengthUnit)}
                >
                  <option value="in">in</option>
                  <option value="cm">cm</option>
                  <option value="ft">ft</option>
                  <option value="m">m</option>
                </select>
              </div>
              {fieldError("tileLength") && (
                <p className="field__error" id="tile-tileLength-err" role="alert">
                  {fieldError("tileLength")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Single tile width." htmlFor="tile-tileWidth">
                Tile Width
              </label>
              <span className="sr-only" id="tile-tileWidth-hint">
                Width of a single tile.
              </span>
              <div className={`number-input${fieldError("tileWidth") ? " has-error" : ""}`}>
                <input
                  id="tile-tileWidth"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.tileWidth}
                  aria-describedby={`tile-tileWidth-hint${fieldError("tileWidth") ? " tile-tileWidth-err" : ""}`}
                  aria-invalid={fieldError("tileWidth") ? true : undefined}
                  onChange={(e) => updateField("tileWidth", e.target.value)}
                />
                <select
                  aria-label="Tile width unit"
                  value={form.tileWidthUnit}
                  onChange={(e) => updateField("tileWidthUnit", e.target.value as TileLengthUnit)}
                >
                  <option value="in">in</option>
                  <option value="cm">cm</option>
                  <option value="ft">ft</option>
                  <option value="m">m</option>
                </select>
              </div>
              {fieldError("tileWidth") && (
                <p className="field__error" id="tile-tileWidth-err" role="alert">
                  {fieldError("tileWidth")}
                </p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Grout gap, waste factor, box size &amp; cost</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                <div className="field">
                  <label title="Spacing between tiles for grout (e.g. 0.125 in = 1/8 inch)." htmlFor="tile-groutGap">
                    Grout Gap
                  </label>
                  <span className="sr-only" id="tile-groutGap-hint">
                    Grout joint width between tiles.
                  </span>
                  <div className={`number-input${fieldError("groutGap") ? " has-error" : ""}`}>
                    <input
                      id="tile-groutGap"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.groutGap}
                      aria-describedby={`tile-groutGap-hint${fieldError("groutGap") ? " tile-groutGap-err" : ""}`}
                      aria-invalid={fieldError("groutGap") ? true : undefined}
                      onChange={(e) => updateField("groutGap", e.target.value)}
                    />
                    <select
                      aria-label="Grout gap unit"
                      value={form.groutGapUnit}
                      onChange={(e) => updateField("groutGapUnit", e.target.value as TileLengthUnit)}
                    >
                      <option value="in">in</option>
                      <option value="mm">mm</option>
                      <option value="cm">cm</option>
                    </select>
                  </div>
                  {fieldError("groutGap") && (
                    <p className="field__error" id="tile-groutGap-err" role="alert">
                      {fieldError("groutGap")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Extra tiles for cuts and breakage (10% standard, 15% diagonal)." htmlFor="tile-wastePct">
                    Waste Factor (%)
                  </label>
                  <span className="sr-only" id="tile-wastePct-hint">
                    Extra percentage of tiles for cuts and spares.
                  </span>
                  <div className={`number-input${fieldError("wastePct") ? " has-error" : ""}`}>
                    <input
                      id="tile-wastePct"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.wastePct}
                      aria-describedby={`tile-wastePct-hint${fieldError("wastePct") ? " tile-wastePct-err" : ""}`}
                      aria-invalid={fieldError("wastePct") ? true : undefined}
                      onChange={(e) => updateField("wastePct", e.target.value)}
                    />
                    <span className="number-input__suffix">%</span>
                  </div>
                  {fieldError("wastePct") && (
                    <p className="field__error" id="tile-wastePct-err" role="alert">
                      {fieldError("wastePct")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Number of tiles packaged in each box." htmlFor="tile-boxSize">
                    Tiles per Box (optional)
                  </label>
                  <span className="sr-only" id="tile-boxSize-hint">
                    Whole number of tiles per box.
                  </span>
                  <div className={`number-input${fieldError("tilesPerBox") ? " has-error" : ""}`}>
                    <input
                      id="tile-boxSize"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.tilesPerBox}
                      aria-describedby={`tile-boxSize-hint${fieldError("tilesPerBox") ? " tile-boxSize-err" : ""}`}
                      aria-invalid={fieldError("tilesPerBox") ? true : undefined}
                      onChange={(e) => updateField("tilesPerBox", e.target.value)}
                    />
                  </div>
                  {fieldError("tilesPerBox") && (
                    <p className="field__error" id="tile-boxSize-err" role="alert">
                      {fieldError("tilesPerBox")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Optional tile price for total cost estimate." htmlFor="tile-unitPrice">
                    Price (optional)
                  </label>
                  <span className="sr-only" id="tile-unitPrice-hint">
                    Optional price in USD per tile, per box, per square foot, or per square meter.
                  </span>
                  <div className={`number-input${fieldError("unitPrice") ? " has-error" : ""}`}>
                    <input
                      id="tile-unitPrice"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      placeholder="45.00"
                      value={form.unitPrice}
                      aria-describedby={`tile-unitPrice-hint${fieldError("unitPrice") ? " tile-unitPrice-err" : ""}`}
                      aria-invalid={fieldError("unitPrice") ? true : undefined}
                      onChange={(e) => updateField("unitPrice", e.target.value)}
                    />
                    <select
                      aria-label="Price unit"
                      value={form.priceUnit}
                      onChange={(e) => updateField("priceUnit", e.target.value as TilePriceUnit)}
                    >
                      <option value="perBox">/ box</option>
                      <option value="perTile">/ tile</option>
                      <option value="perSqFt">/ sq ft</option>
                      <option value="perSqM">/ sq m</option>
                    </select>
                  </div>
                  {fieldError("unitPrice") && (
                    <p className="field__error" id="tile-unitPrice-err" role="alert">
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
                <p className="answer-panel__label">TILES NEEDED (WITH WASTE)</p>
                <p className="answer-panel__value">
                  {nf.format(res.tilesWithWaste)} <span>tiles</span>
                </p>
                <p className="answer-panel__explanation">
                  Net tiles without waste: {nf.format(res.netTiles)}
                  {res.boxesNeeded !== null ? ` · Order ${nf.format(res.boxesNeeded)} boxes` : ""}
                  {res.estimatedCost !== null ? ` · Est. cost: ${usdNf.format(res.estimatedCost)}` : "."}
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula</span> Tiles = ⌈Area ÷ ((Tile L + Gap) × (Tile W + Gap)) × (1 + Waste)⌉
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Surface Area</span>
                  <strong className="mortgage-stat__value">{decNf.format(res.areaSqFt)}</strong>
                  <span className="mortgage-stat__sub">{decNf.format(res.areaSqM)} sq m</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Boxes Needed</span>
                  <strong className="mortgage-stat__value">
                    {res.boxesNeeded !== null ? nf.format(res.boxesNeeded) : "—"}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.boxesNeeded !== null ? "Rounded up to whole boxes" : "Enter box size"}
                  </span>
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
