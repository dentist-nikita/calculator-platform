"use client";

import { useMemo, useState } from "react";
import {
  calculateIpSubnet,
  type IpSubnetField,
  type IpSubnetInput,
  type MaskInputMode,
} from "@/lib/calculators/ip-subnet-calculator";

const INITIAL_INPUT: IpSubnetInput = {
  maskMode: "cidr",
  ipAddress: "192.168.1.42",
  cidrPrefix: "24",
  subnetMask: "255.255.255.0",
};

const CIDR_PRESETS = ["8", "16", "24", "30", "31", "32"];

export function IpSubnetCalculator() {
  const [form, setForm] = useState<IpSubnetInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateIpSubnet(form), [form]);

  function fieldError(key: IpSubnetField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function setMode(maskMode: MaskInputMode) {
    setForm((prev) => ({ ...prev, maskMode }));
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="ip-subnet-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">INTERNET · IPv4 &amp; CIDR SUBNETTING</p>
          <h2 id="ip-subnet-calculator-heading">Enter IPv4 address &amp; subnet mask</h2>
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

      <div className="mode-picker" role="tablist" aria-label="Subnet mask input mode">
        <button
          type="button"
          role="tab"
          aria-selected={form.maskMode === "cidr"}
          className={`mode-picker__button${form.maskMode === "cidr" ? " is-active" : ""}`}
          onClick={() => setMode("cidr")}
        >
          CIDR Prefix (/0–/32)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={form.maskMode === "mask"}
          className={`mode-picker__button${form.maskMode === "mask" ? " is-active" : ""}`}
          onClick={() => setMode("mask")}
        >
          Subnet Mask (Dotted)
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label
                htmlFor="subnet-ipAddress"
                title="Dotted-quad IPv4 address (e.g., 192.168.1.42)."
              >
                IPv4 Address
              </label>
              <span className="sr-only" id="subnet-ipAddress-hint">
                Enter 4 dot-separated octets from 0 to 255, such as 192.168.1.42.
              </span>
              <div className={`number-input${fieldError("ipAddress") ? " has-error" : ""}`}>
                <input
                  id="subnet-ipAddress"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.ipAddress}
                  aria-describedby={`subnet-ipAddress-hint${fieldError("ipAddress") ? " subnet-ipAddress-error" : ""}`}
                  aria-invalid={fieldError("ipAddress") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, ipAddress: e.target.value }))}
                />
              </div>
              {fieldError("ipAddress") && (
                <p className="field__error" id="subnet-ipAddress-error" role="alert">
                  {fieldError("ipAddress")}
                </p>
              )}
            </div>

            {form.maskMode === "cidr" ? (
              <div className="field">
                <div className="field__label-row">
                  <label
                    htmlFor="subnet-cidrPrefix"
                    title="CIDR prefix length from 0 to 32 (with or without leading /)."
                  >
                    CIDR Prefix
                  </label>
                  <div className="unit-toggle" role="group" aria-label="CIDR prefix presets">
                    {CIDR_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        className={`unit-toggle__btn${form.cidrPrefix.replace(/^\//, "").trim() === preset ? " is-active" : ""}`}
                        aria-pressed={form.cidrPrefix.replace(/^\//, "").trim() === preset}
                        onClick={() => setForm((prev) => ({ ...prev, cidrPrefix: preset }))}
                      >
                        /{preset}
                      </button>
                    ))}
                  </div>
                </div>
                <span className="sr-only" id="subnet-cidrPrefix-hint">
                  Enter a CIDR prefix from 0 to 32, such as 24 or /24.
                </span>
                <div className={`number-input${fieldError("cidrPrefix") ? " has-error" : ""}`}>
                  <input
                    id="subnet-cidrPrefix"
                    type="text"
                    inputMode="numeric"
                    maxLength={32}
                    value={form.cidrPrefix}
                    aria-describedby={`subnet-cidrPrefix-hint${fieldError("cidrPrefix") ? " subnet-cidrPrefix-error" : ""}`}
                    aria-invalid={fieldError("cidrPrefix") ? true : undefined}
                    onChange={(e) => setForm((prev) => ({ ...prev, cidrPrefix: e.target.value }))}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    bits
                  </span>
                </div>
                {fieldError("cidrPrefix") && (
                  <p className="field__error" id="subnet-cidrPrefix-error" role="alert">
                    {fieldError("cidrPrefix")}
                  </p>
                )}
              </div>
            ) : (
              <div className="field">
                <label
                  htmlFor="subnet-subnetMask"
                  title="Contiguous dotted-quad subnet mask (e.g., 255.255.255.0)."
                >
                  Subnet Mask
                </label>
                <span className="sr-only" id="subnet-subnetMask-hint">
                  Enter a contiguous dotted-quad IPv4 subnet mask such as 255.255.255.0.
                </span>
                <div className={`number-input${fieldError("subnetMask") ? " has-error" : ""}`}>
                  <input
                    id="subnet-subnetMask"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.subnetMask}
                    aria-describedby={`subnet-subnetMask-hint${fieldError("subnetMask") ? " subnet-subnetMask-error" : ""}`}
                    aria-invalid={fieldError("subnetMask") ? true : undefined}
                    onChange={(e) => setForm((prev) => ({ ...prev, subnetMask: e.target.value }))}
                  />
                </div>
                {fieldError("subnetMask") && (
                  <p className="field__error" id="subnet-subnetMask-error" role="alert">
                    {fieldError("subnetMask")}
                  </p>
                )}
              </div>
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
                <p className="answer-panel__label">NETWORK CIDR &amp; USABLE RANGE</p>
                <p className="answer-panel__value">
                  {res.networkAddress}/{res.cidrPrefix}
                </p>
                <p className="answer-panel__explanation">
                  Usable hosts: {res.usableFirst} – {res.usableLast} (
                  {res.usableHosts.toLocaleString("en-US")} usable /{" "}
                  {res.totalHosts.toLocaleString("en-US")} total).
                  {res.specialRoutingNote ? ` ${res.specialRoutingNote}` : ""}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> Network = IP &amp; Mask; Broadcast = Network | (~Mask)
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Subnet Mask</span>
                  <strong className="mortgage-stat__value">{res.subnetMask}</strong>
                  <span className="mortgage-stat__sub">/{res.cidrPrefix} prefix</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Wildcard Mask</span>
                  <strong className="mortgage-stat__value">{res.wildcardMask}</strong>
                  <span className="mortgage-stat__sub">Bitwise NOT of mask</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Broadcast Address</span>
                  <strong className="mortgage-stat__value">{res.broadcastAddress}</strong>
                  <span className="mortgage-stat__sub">Last address in block</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">IP Class &amp; Scope</span>
                  <strong className="mortgage-stat__value">{res.ipClass}</strong>
                  <span className="mortgage-stat__sub">{res.scopeNote}</span>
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

      {res && (
        <div className="table-scroll" style={{ marginTop: "1.25rem" }}>
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Dotted / Value</th>
                <th>Binary Representation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>IPv4 Address</td>
                <td>{res.ipAddress}</td>
                <td>
                  <code>{res.ipBinary}</code>
                </td>
              </tr>
              <tr>
                <td>Subnet Mask</td>
                <td>
                  {res.subnetMask} (/{res.cidrPrefix})
                </td>
                <td>
                  <code>{res.maskBinary}</code>
                </td>
              </tr>
              <tr>
                <td>Network Address</td>
                <td>{res.networkAddress}</td>
                <td>
                  <code>{res.networkBinary}</code>
                </td>
              </tr>
              <tr>
                <td>Usable Host Range</td>
                <td>
                  {res.usableFirst} – {res.usableLast}
                </td>
                <td>{res.usableHosts.toLocaleString("en-US")} usable hosts</td>
              </tr>
              <tr>
                <td>Broadcast Address</td>
                <td>{res.broadcastAddress}</td>
                <td>{res.totalHosts.toLocaleString("en-US")} total addresses</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
