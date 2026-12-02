"use client";

import { useMemo, useState } from "react";
import {
  calculateBandwidth,
  type BandwidthField,
  type BandwidthInput,
  type BandwidthUnit,
  type DataSizeUnit,
  type UnitStandard,
} from "@/lib/calculators/bandwidth-calculator";

const INITIAL_INPUT: BandwidthInput = {
  unitStandard: "si",
  fileSize: "500",
  fileSizeUnit: "MB",
  bandwidth: "50",
  bandwidthUnit: "Mbps",
};

export function BandwidthCalculator() {
  const [form, setForm] = useState<BandwidthInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateBandwidth(form), [form]);

  function updateField<K extends keyof BandwidthInput>(key: K, value: BandwidthInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: BandwidthField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;
  const isIec = form.unitStandard === "iec";

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="bandwidth-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">INTERNET · TRANSFER TIME &amp; SI / IEC BANDWIDTH</p>
          <h2 id="bandwidth-calculator-heading">
            Estimate download/upload time and monthly transfer capacity
          </h2>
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

      <div className="mode-picker" role="group" aria-label="Data unit standard">
        {(
          [
            { id: "si", label: "Decimal SI (1 KB = 1,000 B)" },
            { id: "iec", label: "Binary IEC (1 KiB = 1,024 B)" },
          ] as Array<{ id: UnitStandard; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.unitStandard === item.id ? " is-active" : ""}`}
            aria-pressed={form.unitStandard === item.id}
            onClick={() => updateField("unitStandard", item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Total size of the file or payload to transfer." htmlFor="bw-size">
                File size
              </label>
              <span className="sr-only" id="bw-size-hint">
                Enter file size and select units (Bytes, KB/KiB, MB/MiB, GB/GiB, TB/TiB).
              </span>
              <div className={`number-input${fieldError("fileSize") ? " has-error" : ""}`}>
                <input
                  id="bw-size"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.fileSize}
                  aria-invalid={fieldError("fileSize") ? true : undefined}
                  aria-describedby={`bw-size-hint${
                    fieldError("fileSize") ? " bw-size-error" : ""
                  }`}
                  onChange={(e) => updateField("fileSize", e.target.value)}
                />
                <select
                  aria-label="File size unit"
                  value={form.fileSizeUnit}
                  onChange={(e) => updateField("fileSizeUnit", e.target.value as DataSizeUnit)}
                  style={{ border: "none", background: "transparent", paddingRight: "0.25rem" }}
                >
                  <option value="B">B</option>
                  <option value="KB">{isIec ? "KiB" : "KB"}</option>
                  <option value="MB">{isIec ? "MiB" : "MB"}</option>
                  <option value="GB">{isIec ? "GiB" : "GB"}</option>
                  <option value="TB">{isIec ? "TiB" : "TB"}</option>
                </select>
              </div>
              {fieldError("fileSize") && (
                <p className="field__error" id="bw-size-error" role="alert">
                  {fieldError("fileSize")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="Connection speed in megabits/sec (Mbps) or megabytes/sec (MB/s)."
                htmlFor="bw-speed"
              >
                Connection speed
              </label>
              <span className="sr-only" id="bw-speed-hint">
                Enter connection speed and choose Mbps, Gbps, kbps, or MB/s.
              </span>
              <div className={`number-input${fieldError("bandwidth") ? " has-error" : ""}`}>
                <input
                  id="bw-speed"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.bandwidth}
                  aria-invalid={fieldError("bandwidth") ? true : undefined}
                  aria-describedby={`bw-speed-hint${
                    fieldError("bandwidth") ? " bw-speed-error" : ""
                  }`}
                  onChange={(e) => updateField("bandwidth", e.target.value)}
                />
                <select
                  aria-label="Bandwidth unit"
                  value={form.bandwidthUnit}
                  onChange={(e) => updateField("bandwidthUnit", e.target.value as BandwidthUnit)}
                  style={{ border: "none", background: "transparent", paddingRight: "0.25rem" }}
                >
                  <option value="kbps">kbps</option>
                  <option value="Mbps">Mbps</option>
                  <option value="Gbps">Gbps</option>
                  <option value="MBps">MB/s</option>
                </select>
              </div>
              {fieldError("bandwidth") && (
                <p className="field__error" id="bw-speed-error" role="alert">
                  {fieldError("bandwidth")}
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
                <p className="answer-panel__label">ESTIMATED TRANSFER TIME</p>
                <p className="answer-panel__value">
                  {res.formattedDuration}{" "}
                  <span>· {res.megabytesPerSecondSI.toFixed(2)} MB/s</span>
                </p>
                <p className="answer-panel__explanation">
                  At <strong>{res.megabitsPerSecond.toFixed(2)} Mbps</strong> (
                  {res.mebibytesPerSecondIEC.toFixed(2)} MiB/s), continuous 30-day capacity is{" "}
                  <strong>{res.monthlyTransferTB.toFixed(2)} TB</strong> (
                  {res.monthlyTransferTiB.toFixed(2)} TiB).
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula:</span>
                {res.formulaSummary}
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Throughput (Mbps)</span>
                  <strong className="mortgage-stat__value">
                    {res.megabitsPerSecond.toFixed(2)} Mbps
                  </strong>
                  <span className="mortgage-stat__sub">1 byte = 8 bits</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Throughput (MB/s)</span>
                  <strong className="mortgage-stat__value">
                    {res.megabytesPerSecondSI.toFixed(2)} MB/s
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.mebibytesPerSecondIEC.toFixed(2)} MiB/s
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">30-day max transfer</span>
                  <strong className="mortgage-stat__value">
                    {res.monthlyTransferTB.toFixed(2)} TB
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.monthlyTransferTiB.toFixed(2)} TiB
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter valid positive file size and bandwidth values."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
