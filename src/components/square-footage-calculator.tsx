"use client";

import { useMemo, useState } from "react";
import {
  AREA_UNIT_LABELS,
  calculateSquareFootage,
  type AreaLengthUnit,
  type SquareFootageField,
  type SquareFootageInput,
  type SquareFootageMode,
} from "@/lib/calculators/square-footage-calculator";

const INITIAL_INPUT: SquareFootageInput = {
  mode: "rectangle",
  rectLength: "20",
  rectLengthUnit: "feet",
  rectWidth: "15",
  rectWidthUnit: "feet",
  rectQuantity: "1",
  circleDiameter: "12",
  circleDiameterUnit: "feet",
  circleQuantity: "1",
  triBase: "16",
  triBaseUnit: "feet",
  triHeight: "10",
  triHeightUnit: "feet",
  triQuantity: "1",
  rooms: [
    {
      id: "room-1",
      name: "Living Room",
      length: "20",
      lengthUnit: "feet",
      width: "15",
      widthUnit: "feet",
      quantity: "1",
    },
    {
      id: "room-2",
      name: "Kitchen",
      length: "14",
      lengthUnit: "feet",
      width: "12",
      widthUnit: "feet",
      quantity: "1",
    },
  ],
  pricePerSqFt: "",
};

const UNIT_OPTIONS: AreaLengthUnit[] = ["feet", "inches", "yards", "meters"];

function formatNumber(val: number, decimals = 2): string {
  return val.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function SquareFootageCalculator() {
  const [form, setForm] = useState<SquareFootageInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateSquareFootage(form), [form]);

  function updateField<K extends keyof SquareFootageInput>(key: K, value: SquareFootageInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: SquareFootageField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function updateRoom(
    index: number,
    patch: Partial<SquareFootageInput["rooms"][number]>,
  ) {
    setForm((prev) => ({
      ...prev,
      rooms: prev.rooms.map((room, idx) => (idx === index ? { ...room, ...patch } : room)),
    }));
  }

  function addRoom() {
    if (form.rooms.length >= 12) return;
    const nextIdx = form.rooms.length + 1;
    setForm((prev) => ({
      ...prev,
      rooms: [
        ...prev.rooms,
        {
          id: `room-${Date.now()}`,
          name: `Area ${nextIdx}`,
          length: "10",
          lengthUnit: "feet",
          width: "10",
          widthUnit: "feet",
          quantity: "1",
        },
      ],
    }));
  }

  function removeRoom(index: number) {
    if (form.rooms.length <= 1) return;
    setForm((prev) => ({
      ...prev,
      rooms: prev.rooms.filter((_, idx) => idx !== index),
    }));
  }

  function renderDimensionField(
    id: string,
    label: string,
    tooltip: string,
    valueKey: SquareFootageField & keyof SquareFootageInput,
    unitKey: keyof SquareFootageInput,
  ) {
    const err = fieldError(valueKey);
    const unitValue = form[unitKey] as AreaLengthUnit;
    return (
      <div className="field">
        <label title={tooltip} htmlFor={id}>
          {label}
        </label>
        <span className="sr-only" id={`${id}-hint`}>
          {tooltip}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <input
            id={id}
            type="text"
            inputMode="decimal"
            maxLength={32}
            value={form[valueKey] as string}
            aria-invalid={err ? true : undefined}
            aria-describedby={`${id}-hint${err ? ` ${id}-error` : ""}`}
            onChange={(e) =>
              updateField(valueKey, e.target.value as SquareFootageInput[typeof valueKey])
            }
          />
          <select
            aria-label={`${label} unit`}
            value={unitValue}
            onChange={(e) =>
              updateField(unitKey, e.target.value as SquareFootageInput[typeof unitKey])
            }
            style={{
              height: "100%",
              border: 0,
              borderLeft: "1px solid #dce4de",
              background: "transparent",
              padding: "0 8px",
              fontSize: "13px",
              color: "#536159",
              cursor: "pointer",
            }}
          >
            {UNIT_OPTIONS.map((u) => (
              <option key={u} value={u}>
                {AREA_UNIT_LABELS[u]}
              </option>
            ))}
          </select>
        </div>
        {err && (
          <p className="field__error" id={`${id}-error`} role="alert">
            {err}
          </p>
        )}
      </div>
    );
  }

  function renderQuantityField(
    id: string,
    tooltip: string,
    valueKey: SquareFootageField & keyof SquareFootageInput,
  ) {
    const err = fieldError(valueKey);
    return (
      <div className="field">
        <label title={tooltip} htmlFor={id}>
          Quantity
        </label>
        <span className="sr-only" id={`${id}-hint`}>
          {tooltip}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <input
            id={id}
            type="text"
            inputMode="numeric"
            maxLength={32}
            value={form[valueKey] as string}
            aria-invalid={err ? true : undefined}
            aria-describedby={`${id}-hint${err ? ` ${id}-error` : ""}`}
            onChange={(e) =>
              updateField(valueKey, e.target.value as SquareFootageInput[typeof valueKey])
            }
          />
          <span className="number-input__suffix" aria-hidden="true">
            areas
          </span>
        </div>
        {err && (
          <p className="field__error" id={`${id}-error`} role="alert">
            {err}
          </p>
        )}
      </div>
    );
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="sqft-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HOUSING &amp; BUILDING · AREA MEASUREMENT</p>
          <h2 id="sqft-calculator-heading">Select area shape &amp; dimensions</h2>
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

      <div className="mode-picker" role="group" aria-label="Area shape mode">
        {(
          [
            { id: "rectangle", label: "Rectangle" },
            { id: "circle", label: "Circle" },
            { id: "triangle", label: "Triangle" },
            { id: "multi-room", label: "Multi-Room / Area" },
          ] as Array<{ id: SquareFootageMode; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.mode === item.id ? " is-active" : ""}`}
            aria-pressed={form.mode === item.id}
            onClick={() => updateField("mode", item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          {form.mode === "rectangle" && (
            <div className="input-grid">
              {renderDimensionField(
                "sqft-rect-len",
                "Length",
                "Length of the rectangular area (0–1,000,000).",
                "rectLength",
                "rectLengthUnit",
              )}
              {renderDimensionField(
                "sqft-rect-wid",
                "Width",
                "Width of the rectangular area (0–1,000,000).",
                "rectWidth",
                "rectWidthUnit",
              )}
              {renderQuantityField(
                "sqft-rect-qty",
                "Number of identical rectangular areas (1–1,000).",
                "rectQuantity",
              )}
            </div>
          )}

          {form.mode === "circle" && (
            <div className="input-grid">
              {renderDimensionField(
                "sqft-circle-diam",
                "Diameter",
                "Full width across the center of the circle (0–1,000,000).",
                "circleDiameter",
                "circleDiameterUnit",
              )}
              {renderQuantityField(
                "sqft-circle-qty",
                "Number of identical circular areas (1–1,000).",
                "circleQuantity",
              )}
            </div>
          )}

          {form.mode === "triangle" && (
            <div className="input-grid">
              {renderDimensionField(
                "sqft-tri-base",
                "Base",
                "Base length of the triangle (0–1,000,000).",
                "triBase",
                "triBaseUnit",
              )}
              {renderDimensionField(
                "sqft-tri-height",
                "Height",
                "Perpendicular height from base to peak (0–1,000,000).",
                "triHeight",
                "triHeightUnit",
              )}
              {renderQuantityField(
                "sqft-tri-qty",
                "Number of identical triangular areas (1–1,000).",
                "triQuantity",
              )}
            </div>
          )}

          {form.mode === "multi-room" && (
            <div style={{ display: "grid", gap: "14px" }}>
              {form.rooms.map((room, index) => {
                const lenErr = fieldError(`room-${index}-length`);
                const widErr = fieldError(`room-${index}-width`);
                const qtyErr = fieldError(`room-${index}-quantity`);
                return (
                  <div
                    key={room.id}
                    style={{
                      border: "1px solid #dce4de",
                      borderRadius: "10px",
                      padding: "12px",
                      display: "grid",
                      gap: "10px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px",
                      }}
                    >
                      <div className="field" style={{ flex: 1 }}>
                        <label
                          title="Optional label for this room or area."
                          htmlFor={`room-${index}-name`}
                        >
                          Room / Area {index + 1} Name
                        </label>
                        <span className="sr-only" id={`room-${index}-name-hint`}>
                          Optional label for this room or area.
                        </span>
                        <div className="number-input">
                          <input
                            id={`room-${index}-name`}
                            type="text"
                            maxLength={32}
                            value={room.name}
                            aria-describedby={`room-${index}-name-hint`}
                            onChange={(e) => updateRoom(index, { name: e.target.value })}
                          />
                        </div>
                      </div>
                      {form.rooms.length > 1 && (
                        <button
                          type="button"
                          className="reset-btn"
                          onClick={() => removeRoom(index)}
                          style={{ marginTop: "20px" }}
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <div className="input-grid">
                      <div className="field">
                        <label
                          title="Length of this room or area (0–1,000,000)."
                          htmlFor={`room-${index}-len`}
                        >
                          Length
                        </label>
                        <span className="sr-only" id={`room-${index}-len-hint`}>
                          Length of this room or area (0–1,000,000).
                        </span>
                        <div className={`number-input${lenErr ? " has-error" : ""}`}>
                          <input
                            id={`room-${index}-len`}
                            type="text"
                            inputMode="decimal"
                            maxLength={32}
                            value={room.length}
                            aria-invalid={lenErr ? true : undefined}
                            aria-describedby={`room-${index}-len-hint${
                              lenErr ? ` room-${index}-len-error` : ""
                            }`}
                            onChange={(e) => updateRoom(index, { length: e.target.value })}
                          />
                          <select
                            aria-label={`Room ${index + 1} length unit`}
                            value={room.lengthUnit}
                            onChange={(e) =>
                              updateRoom(index, { lengthUnit: e.target.value as AreaLengthUnit })
                            }
                            style={{
                              height: "100%",
                              border: 0,
                              borderLeft: "1px solid #dce4de",
                              background: "transparent",
                              padding: "0 8px",
                              fontSize: "13px",
                              color: "#536159",
                              cursor: "pointer",
                            }}
                          >
                            {UNIT_OPTIONS.map((u) => (
                              <option key={u} value={u}>
                                {AREA_UNIT_LABELS[u]}
                              </option>
                            ))}
                          </select>
                        </div>
                        {lenErr && (
                          <p className="field__error" id={`room-${index}-len-error`} role="alert">
                            {lenErr}
                          </p>
                        )}
                      </div>

                      <div className="field">
                        <label
                          title="Width of this room or area (0–1,000,000)."
                          htmlFor={`room-${index}-wid`}
                        >
                          Width
                        </label>
                        <span className="sr-only" id={`room-${index}-wid-hint`}>
                          Width of this room or area (0–1,000,000).
                        </span>
                        <div className={`number-input${widErr ? " has-error" : ""}`}>
                          <input
                            id={`room-${index}-wid`}
                            type="text"
                            inputMode="decimal"
                            maxLength={32}
                            value={room.width}
                            aria-invalid={widErr ? true : undefined}
                            aria-describedby={`room-${index}-wid-hint${
                              widErr ? ` room-${index}-wid-error` : ""
                            }`}
                            onChange={(e) => updateRoom(index, { width: e.target.value })}
                          />
                          <select
                            aria-label={`Room ${index + 1} width unit`}
                            value={room.widthUnit}
                            onChange={(e) =>
                              updateRoom(index, { widthUnit: e.target.value as AreaLengthUnit })
                            }
                            style={{
                              height: "100%",
                              border: 0,
                              borderLeft: "1px solid #dce4de",
                              background: "transparent",
                              padding: "0 8px",
                              fontSize: "13px",
                              color: "#536159",
                              cursor: "pointer",
                            }}
                          >
                            {UNIT_OPTIONS.map((u) => (
                              <option key={u} value={u}>
                                {AREA_UNIT_LABELS[u]}
                              </option>
                            ))}
                          </select>
                        </div>
                        {widErr && (
                          <p className="field__error" id={`room-${index}-wid-error`} role="alert">
                            {widErr}
                          </p>
                        )}
                      </div>

                      <div className="field">
                        <label
                          title="Number of identical rooms or areas (1–1,000)."
                          htmlFor={`room-${index}-qty`}
                        >
                          Quantity
                        </label>
                        <span className="sr-only" id={`room-${index}-qty-hint`}>
                          Number of identical rooms or areas (1–1,000).
                        </span>
                        <div className={`number-input${qtyErr ? " has-error" : ""}`}>
                          <input
                            id={`room-${index}-qty`}
                            type="text"
                            inputMode="numeric"
                            maxLength={32}
                            value={room.quantity}
                            aria-invalid={qtyErr ? true : undefined}
                            aria-describedby={`room-${index}-qty-hint${
                              qtyErr ? ` room-${index}-qty-error` : ""
                            }`}
                            onChange={(e) => updateRoom(index, { quantity: e.target.value })}
                          />
                          <span className="number-input__suffix" aria-hidden="true">
                            ×
                          </span>
                        </div>
                        {qtyErr && (
                          <p className="field__error" id={`room-${index}-qty-error`} role="alert">
                            {qtyErr}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {form.rooms.length < 12 && (
                <div>
                  <button type="button" className="reset-btn" onClick={addRoom}>
                    + Add another room / area
                  </button>
                </div>
              )}
            </div>
          )}

          <details className="mortgage-disclosure">
            <summary>
              Optional cost estimate{" "}
              {form.pricePerSqFt.trim() ? `($${form.pricePerSqFt.trim()}/sq ft)` : "(price per sq ft)"}
            </summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                <div className="field">
                  <label
                    title="Optional material or installation price per square foot ($0–$100,000)."
                    htmlFor="sqft-price"
                  >
                    Price per sq ft ($)
                  </label>
                  <span className="sr-only" id="sqft-price-hint">
                    Optional material or installation price per square foot ($0–$100,000).
                  </span>
                  <div className={`number-input${fieldError("pricePerSqFt") ? " has-error" : ""}`}>
                    <input
                      id="sqft-price"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      placeholder="e.g. 4.50"
                      value={form.pricePerSqFt}
                      aria-invalid={fieldError("pricePerSqFt") ? true : undefined}
                      aria-describedby={`sqft-price-hint${
                        fieldError("pricePerSqFt") ? " sqft-price-error" : ""
                      }`}
                      onChange={(e) => updateField("pricePerSqFt", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      $/ft²
                    </span>
                  </div>
                  {fieldError("pricePerSqFt") && (
                    <p className="field__error" id="sqft-price-error" role="alert">
                      {fieldError("pricePerSqFt")}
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
                <p className="answer-panel__label">TOTAL AREA ({res.modeLabel.toUpperCase()})</p>
                <p className="answer-panel__value">
                  {formatNumber(res.areaSqFt, 2)} <span>sq ft</span>
                </p>
                <p className="answer-panel__explanation">
                  {res.totalCost !== null
                    ? `Estimated cost at $${formatNumber(res.pricePerSqFt ?? 0, 2)}/sq ft: $${formatNumber(res.totalCost, 2)}.`
                    : `Equivalent to ${formatNumber(res.areaSqYd, 2)} sq yd or ${formatNumber(res.areaSqM, 2)} sq m.`}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula:</span>
                {res.equationSummary}
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Square Yards</span>
                  <strong className="mortgage-stat__value">
                    {formatNumber(res.areaSqYd, 2)} yd²
                  </strong>
                  <span className="mortgage-stat__sub">1 yd² = 9 ft²</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Square Meters</span>
                  <strong className="mortgage-stat__value">
                    {formatNumber(res.areaSqM, 2)} m²
                  </strong>
                  <span className="mortgage-stat__sub">1 ft² = 0.0929 m²</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Acres</span>
                  <strong className="mortgage-stat__value">
                    {formatNumber(res.areaAcres, 4)} ac
                  </strong>
                  <span className="mortgage-stat__sub">1 acre = 43,560 ft²</span>
                </div>
                {res.totalCost !== null && (
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Estimated Cost</span>
                    <strong className="mortgage-stat__value">
                      ${formatNumber(res.totalCost, 2)}
                    </strong>
                    <span className="mortgage-stat__sub">
                      @ ${formatNumber(res.pricePerSqFt ?? 0, 2)} / ft²
                    </span>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter valid dimensions to calculate square footage."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && res.roomBreakdown.length > 0 && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Room-by-room area breakdown</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Room / Area</th>
                    <th scope="col">Quantity</th>
                    <th scope="col">Square Feet</th>
                    <th scope="col">Square Meters</th>
                    {res.totalCost !== null && <th scope="col">Estimated Cost</th>}
                  </tr>
                </thead>
                <tbody>
                  {res.roomBreakdown.map((item) => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>{item.quantity}</td>
                      <td>{formatNumber(item.areaSqFt, 2)} ft²</td>
                      <td>{formatNumber(item.areaSqM, 2)} m²</td>
                      {res.totalCost !== null && (
                        <td>${formatNumber(item.cost ?? 0, 2)}</td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
