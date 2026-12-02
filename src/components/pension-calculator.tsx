"use client";

import { useMemo, useState } from "react";
import {
  calculatePension,
  formatCurrency,
  type PensionField,
  type PensionInput,
  type PensionMode,
} from "@/lib/calculators/pension-calculator";

const INITIAL_INPUT: PensionInput = {
  mode: "lump-sum",
  investmentReturn: "5",
  colaRate: "3.5",
  lifeExpectancy: "85",
  retirementAge: "65",
  lumpSumAmount: "800000",
  monthlyPension: "5000",
  spouseAgeAtRetirement: "62",
  spouseLifeExpectancy: "82",
  singleLifePension: "5000",
  jointSurvivorPension: "3000",
  survivorBenefitPercent: "100",
  earlyRetirementAge: "60",
  earlyMonthlyPension: "2500",
  laterRetirementAge: "65",
  laterMonthlyPension: "3800",
};

export function PensionCalculator() {
  const [form, setForm] = useState<PensionInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculatePension(form), [form]);

  function updateField<K extends PensionField>(key: K, value: PensionInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: PensionField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="pension-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">DEFINED-BENEFIT PENSION DECISIONS</p>
          <h2 id="pension-heading">Compare lump sum, joint-and-survivor, and retirement timing</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge"><span aria-hidden="true">●</span> Calculated on this device</span>
          <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_INPUT)}>
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="Pension comparison mode">
        {(
          [
            { id: "lump-sum", label: "Lump sum vs. monthly" },
            { id: "joint-survivor", label: "Single-life vs. joint" },
            { id: "work-longer", label: "Retire early vs. work longer" },
          ] as { id: PensionMode; label: string }[]
        ).map((mode) => (
          <button
            key={mode.id}
            type="button"
            className={`mode-picker__button${form.mode === mode.id ? " is-active" : ""}`}
            aria-pressed={form.mode === mode.id}
            onClick={() => updateField("mode", mode.id)}
          >
            {mode.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {form.mode === "lump-sum" && (
              <>
                <div className="field">
                  <label title="Age when pension payments or lump-sum drawdown begin (40 to 90)." htmlFor="pn-retirementAge">
                    Retirement Age
                  </label>
                  <span className="sr-only" id="pn-retirementAge-hint">
                    Age when pension payments or lump-sum drawdown begin (40 to 90).
                  </span>
                  <div className={`number-input${fieldError("retirementAge") ? " has-error" : ""}`}>
                    <input
                      id="pn-retirementAge"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.retirementAge}
                      aria-describedby={`pn-retirementAge-hint${fieldError("retirementAge") ? " pn-retirementAge-error" : ""}`}
                      aria-invalid={fieldError("retirementAge") ? true : undefined}
                      onChange={(e) => updateField("retirementAge", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">yr</span>
                  </div>
                  {fieldError("retirementAge") && (
                    <p className="field__error" id="pn-retirementAge-error" role="alert">
                      {fieldError("retirementAge")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="One-time lump sum payout offered instead of monthly payments." htmlFor="pn-lumpSumAmount">
                    Lump Sum Payout ($)
                  </label>
                  <span className="sr-only" id="pn-lumpSumAmount-hint">
                    One-time lump sum payout offered instead of monthly payments.
                  </span>
                  <div className={`number-input${fieldError("lumpSumAmount") ? " has-error" : ""}`}>
                    <input
                      id="pn-lumpSumAmount"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.lumpSumAmount}
                      aria-describedby={`pn-lumpSumAmount-hint${fieldError("lumpSumAmount") ? " pn-lumpSumAmount-error" : ""}`}
                      aria-invalid={fieldError("lumpSumAmount") ? true : undefined}
                      onChange={(e) => updateField("lumpSumAmount", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$</span>
                  </div>
                  {fieldError("lumpSumAmount") && (
                    <p className="field__error" id="pn-lumpSumAmount-error" role="alert">
                      {fieldError("lumpSumAmount")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Starting monthly pension benefit ($1 to $1,000,000)." htmlFor="pn-monthlyPension">
                    Monthly Pension ($/mo)
                  </label>
                  <span className="sr-only" id="pn-monthlyPension-hint">
                    Starting monthly pension benefit ($1 to $1,000,000).
                  </span>
                  <div className={`number-input${fieldError("monthlyPension") ? " has-error" : ""}`}>
                    <input
                      id="pn-monthlyPension"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.monthlyPension}
                      aria-describedby={`pn-monthlyPension-hint${fieldError("monthlyPension") ? " pn-monthlyPension-error" : ""}`}
                      aria-invalid={fieldError("monthlyPension") ? true : undefined}
                      onChange={(e) => updateField("monthlyPension", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$/mo</span>
                  </div>
                  {fieldError("monthlyPension") && (
                    <p className="field__error" id="pn-monthlyPension-error" role="alert">
                      {fieldError("monthlyPension")}
                    </p>
                  )}
                </div>
              </>
            )}

            {form.mode === "joint-survivor" && (
              <>
                <div className="field">
                  <label title="Your age at retirement (40 to 90)." htmlFor="pn-retirementAge">
                    Your Retirement Age
                  </label>
                  <span className="sr-only" id="pn-retirementAge-hint">
                    Your age at retirement (40 to 90).
                  </span>
                  <div className={`number-input${fieldError("retirementAge") ? " has-error" : ""}`}>
                    <input
                      id="pn-retirementAge"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.retirementAge}
                      aria-describedby={`pn-retirementAge-hint${fieldError("retirementAge") ? " pn-retirementAge-error" : ""}`}
                      aria-invalid={fieldError("retirementAge") ? true : undefined}
                      onChange={(e) => updateField("retirementAge", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">yr</span>
                  </div>
                  {fieldError("retirementAge") && (
                    <p className="field__error" id="pn-retirementAge-error" role="alert">
                      {fieldError("retirementAge")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Spouse's age when your pension starts (25 to 95)." htmlFor="pn-spouseAgeAtRetirement">
                    Spouse Age at Retirement
                  </label>
                  <span className="sr-only" id="pn-spouseAgeAtRetirement-hint">
                    Spouse&apos;s age when your pension starts (25 to 95).
                  </span>
                  <div className={`number-input${fieldError("spouseAgeAtRetirement") ? " has-error" : ""}`}>
                    <input
                      id="pn-spouseAgeAtRetirement"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.spouseAgeAtRetirement}
                      aria-describedby={`pn-spouseAgeAtRetirement-hint${fieldError("spouseAgeAtRetirement") ? " pn-spouseAgeAtRetirement-error" : ""}`}
                      aria-invalid={fieldError("spouseAgeAtRetirement") ? true : undefined}
                      onChange={(e) => updateField("spouseAgeAtRetirement", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">yr</span>
                  </div>
                  {fieldError("spouseAgeAtRetirement") && (
                    <p className="field__error" id="pn-spouseAgeAtRetirement-error" role="alert">
                      {fieldError("spouseAgeAtRetirement")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Spouse's expected life expectancy (40 to 115)." htmlFor="pn-spouseLifeExpectancy">
                    Spouse Life Expectancy
                  </label>
                  <span className="sr-only" id="pn-spouseLifeExpectancy-hint">
                    Spouse&apos;s expected life expectancy (40 to 115).
                  </span>
                  <div className={`number-input${fieldError("spouseLifeExpectancy") ? " has-error" : ""}`}>
                    <input
                      id="pn-spouseLifeExpectancy"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.spouseLifeExpectancy}
                      aria-describedby={`pn-spouseLifeExpectancy-hint${fieldError("spouseLifeExpectancy") ? " pn-spouseLifeExpectancy-error" : ""}`}
                      aria-invalid={fieldError("spouseLifeExpectancy") ? true : undefined}
                      onChange={(e) => updateField("spouseLifeExpectancy", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">yr</span>
                  </div>
                  {fieldError("spouseLifeExpectancy") && (
                    <p className="field__error" id="pn-spouseLifeExpectancy-error" role="alert">
                      {fieldError("spouseLifeExpectancy")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Monthly payout under the single-life option ($/mo)." htmlFor="pn-singleLifePension">
                    Single-Life Pension ($/mo)
                  </label>
                  <span className="sr-only" id="pn-singleLifePension-hint">
                    Monthly payout under the single-life option.
                  </span>
                  <div className={`number-input${fieldError("singleLifePension") ? " has-error" : ""}`}>
                    <input
                      id="pn-singleLifePension"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.singleLifePension}
                      aria-describedby={`pn-singleLifePension-hint${fieldError("singleLifePension") ? " pn-singleLifePension-error" : ""}`}
                      aria-invalid={fieldError("singleLifePension") ? true : undefined}
                      onChange={(e) => updateField("singleLifePension", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$/mo</span>
                  </div>
                  {fieldError("singleLifePension") && (
                    <p className="field__error" id="pn-singleLifePension-error" role="alert">
                      {fieldError("singleLifePension")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Monthly payout under the joint-and-survivor option ($/mo)." htmlFor="pn-jointSurvivorPension">
                    Joint &amp; Survivor ($/mo)
                  </label>
                  <span className="sr-only" id="pn-jointSurvivorPension-hint">
                    Monthly payout under the joint-and-survivor option.
                  </span>
                  <div className={`number-input${fieldError("jointSurvivorPension") ? " has-error" : ""}`}>
                    <input
                      id="pn-jointSurvivorPension"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.jointSurvivorPension}
                      aria-describedby={`pn-jointSurvivorPension-hint${fieldError("jointSurvivorPension") ? " pn-jointSurvivorPension-error" : ""}`}
                      aria-invalid={fieldError("jointSurvivorPension") ? true : undefined}
                      onChange={(e) => updateField("jointSurvivorPension", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$/mo</span>
                  </div>
                  {fieldError("jointSurvivorPension") && (
                    <p className="field__error" id="pn-jointSurvivorPension-error" role="alert">
                      {fieldError("jointSurvivorPension")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Percentage of joint benefit paid to surviving spouse (0% to 100%)." htmlFor="pn-survivorBenefitPercent">
                    Survivor Benefit (%)
                  </label>
                  <span className="sr-only" id="pn-survivorBenefitPercent-hint">
                    Percentage of joint benefit paid to surviving spouse (0% to 100%).
                  </span>
                  <div className={`number-input${fieldError("survivorBenefitPercent") ? " has-error" : ""}`}>
                    <input
                      id="pn-survivorBenefitPercent"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.survivorBenefitPercent}
                      aria-describedby={`pn-survivorBenefitPercent-hint${fieldError("survivorBenefitPercent") ? " pn-survivorBenefitPercent-error" : ""}`}
                      aria-invalid={fieldError("survivorBenefitPercent") ? true : undefined}
                      onChange={(e) => updateField("survivorBenefitPercent", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">%</span>
                  </div>
                  {fieldError("survivorBenefitPercent") && (
                    <p className="field__error" id="pn-survivorBenefitPercent-error" role="alert">
                      {fieldError("survivorBenefitPercent")}
                    </p>
                  )}
                </div>
              </>
            )}

            {form.mode === "work-longer" && (
              <>
                <div className="field">
                  <label title="Earlier retirement age (40 to 85)." htmlFor="pn-earlyRetirementAge">
                    Early Retirement Age
                  </label>
                  <span className="sr-only" id="pn-earlyRetirementAge-hint">
                    Earlier retirement age (40 to 85).
                  </span>
                  <div className={`number-input${fieldError("earlyRetirementAge") ? " has-error" : ""}`}>
                    <input
                      id="pn-earlyRetirementAge"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.earlyRetirementAge}
                      aria-describedby={`pn-earlyRetirementAge-hint${fieldError("earlyRetirementAge") ? " pn-earlyRetirementAge-error" : ""}`}
                      aria-invalid={fieldError("earlyRetirementAge") ? true : undefined}
                      onChange={(e) => updateField("earlyRetirementAge", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">yr</span>
                  </div>
                  {fieldError("earlyRetirementAge") && (
                    <p className="field__error" id="pn-earlyRetirementAge-error" role="alert">
                      {fieldError("earlyRetirementAge")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Monthly pension if you retire early ($/mo)." htmlFor="pn-earlyMonthlyPension">
                    Early Pension ($/mo)
                  </label>
                  <span className="sr-only" id="pn-earlyMonthlyPension-hint">
                    Monthly pension if you retire early.
                  </span>
                  <div className={`number-input${fieldError("earlyMonthlyPension") ? " has-error" : ""}`}>
                    <input
                      id="pn-earlyMonthlyPension"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.earlyMonthlyPension}
                      aria-describedby={`pn-earlyMonthlyPension-hint${fieldError("earlyMonthlyPension") ? " pn-earlyMonthlyPension-error" : ""}`}
                      aria-invalid={fieldError("earlyMonthlyPension") ? true : undefined}
                      onChange={(e) => updateField("earlyMonthlyPension", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$/mo</span>
                  </div>
                  {fieldError("earlyMonthlyPension") && (
                    <p className="field__error" id="pn-earlyMonthlyPension-error" role="alert">
                      {fieldError("earlyMonthlyPension")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Later retirement age (41 to 90)." htmlFor="pn-laterRetirementAge">
                    Later Retirement Age
                  </label>
                  <span className="sr-only" id="pn-laterRetirementAge-hint">
                    Later retirement age (41 to 90).
                  </span>
                  <div className={`number-input${fieldError("laterRetirementAge") ? " has-error" : ""}`}>
                    <input
                      id="pn-laterRetirementAge"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.laterRetirementAge}
                      aria-describedby={`pn-laterRetirementAge-hint${fieldError("laterRetirementAge") ? " pn-laterRetirementAge-error" : ""}`}
                      aria-invalid={fieldError("laterRetirementAge") ? true : undefined}
                      onChange={(e) => updateField("laterRetirementAge", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">yr</span>
                  </div>
                  {fieldError("laterRetirementAge") && (
                    <p className="field__error" id="pn-laterRetirementAge-error" role="alert">
                      {fieldError("laterRetirementAge")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Monthly pension if you work longer ($/mo)." htmlFor="pn-laterMonthlyPension">
                    Later Pension ($/mo)
                  </label>
                  <span className="sr-only" id="pn-laterMonthlyPension-hint">
                    Monthly pension if you work longer.
                  </span>
                  <div className={`number-input${fieldError("laterMonthlyPension") ? " has-error" : ""}`}>
                    <input
                      id="pn-laterMonthlyPension"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.laterMonthlyPension}
                      aria-describedby={`pn-laterMonthlyPension-hint${fieldError("laterMonthlyPension") ? " pn-laterMonthlyPension-error" : ""}`}
                      aria-invalid={fieldError("laterMonthlyPension") ? true : undefined}
                      onChange={(e) => updateField("laterMonthlyPension", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$/mo</span>
                  </div>
                  {fieldError("laterMonthlyPension") && (
                    <p className="field__error" id="pn-laterMonthlyPension-error" role="alert">
                      {fieldError("laterMonthlyPension")}
                    </p>
                  )}
                </div>
              </>
            )}

            <div className="field">
              <label title="Your expected life expectancy in years (50 to 115)." htmlFor="pn-lifeExpectancy">
                Your Life Expectancy
              </label>
              <span className="sr-only" id="pn-lifeExpectancy-hint">
                Your expected life expectancy in years (50 to 115).
              </span>
              <div className={`number-input${fieldError("lifeExpectancy") ? " has-error" : ""}`}>
                <input
                  id="pn-lifeExpectancy"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.lifeExpectancy}
                  aria-describedby={`pn-lifeExpectancy-hint${fieldError("lifeExpectancy") ? " pn-lifeExpectancy-error" : ""}`}
                  aria-invalid={fieldError("lifeExpectancy") ? true : undefined}
                  onChange={(e) => updateField("lifeExpectancy", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("lifeExpectancy") && (
                <p className="field__error" id="pn-lifeExpectancy-error" role="alert">
                  {fieldError("lifeExpectancy")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Expected annual investment return / discount rate (0% to 25%)." htmlFor="pn-investmentReturn">
                Investment Return (%)
              </label>
              <span className="sr-only" id="pn-investmentReturn-hint">
                Expected annual investment return or discount rate (0% to 25%).
              </span>
              <div className={`number-input${fieldError("investmentReturn") ? " has-error" : ""}`}>
                <input
                  id="pn-investmentReturn"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.investmentReturn}
                  aria-describedby={`pn-investmentReturn-hint${fieldError("investmentReturn") ? " pn-investmentReturn-error" : ""}`}
                  aria-invalid={fieldError("investmentReturn") ? true : undefined}
                  onChange={(e) => updateField("investmentReturn", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("investmentReturn") && (
                <p className="field__error" id="pn-investmentReturn-error" role="alert">
                  {fieldError("investmentReturn")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Annual cost-of-living adjustment applied to pension payouts (0% to 15%)." htmlFor="pn-colaRate">
                Annual COLA (%)
              </label>
              <span className="sr-only" id="pn-colaRate-hint">
                Annual cost-of-living adjustment applied to pension payouts (0% to 15%).
              </span>
              <div className={`number-input${fieldError("colaRate") ? " has-error" : ""}`}>
                <input
                  id="pn-colaRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.colaRate}
                  aria-describedby={`pn-colaRate-hint${fieldError("colaRate") ? " pn-colaRate-error" : ""}`}
                  aria-invalid={fieldError("colaRate") ? true : undefined}
                  onChange={(e) => updateField("colaRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("colaRate") && (
                <p className="field__error" id="pn-colaRate-error" role="alert">
                  {fieldError("colaRate")}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">HIGHER PRESENT VALUE OPTION</p>
                <p className="answer-panel__value">{res.recommendedOption}</p>
                {res.mode === "lump-sum" && (
                  <p className="answer-panel__explanation">
                    Monthly pension PV is {formatCurrency(res.pensionPresentValue)} vs.{" "}
                    {formatCurrency(res.lumpSumAmount)} lump sum (difference:{" "}
                    {formatCurrency(Math.abs(res.pvDifference))}).
                  </p>
                )}
                {res.mode === "joint-survivor" && (
                  <p className="answer-panel__explanation">
                    Single-life PV is {formatCurrency(res.singleLifePV)} vs.{" "}
                    {formatCurrency(res.jointSurvivorPV)} joint-and-survivor over{" "}
                    {res.totalHouseholdYears.toFixed(0)} household years.
                  </p>
                )}
                {res.mode === "work-longer" && (
                  <p className="answer-panel__explanation">
                    Early retirement PV is {formatCurrency(res.earlyPV)} vs.{" "}
                    {formatCurrency(res.laterPV)} working longer (difference:{" "}
                    {formatCurrency(Math.abs(res.pvDifference))}).
                  </p>
                )}
              </div>
              <p className="formula-caption">
                <span>Formula</span> PV = Σ [P_t ÷ (1 + r_m)^t] · COLA escalated annually
              </p>

              <div className="calculator-workbench__stats">
                {res.mode === "lump-sum" && (
                  <>
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Pension Present Value</span>
                      <strong className="mortgage-stat__value">{formatCurrency(res.pensionPresentValue)}</strong>
                      <span className="mortgage-stat__sub">
                        Total nominal payouts: {formatCurrency(res.totalNominalPension)}
                      </span>
                    </div>
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Lump Sum Depletion Age</span>
                      <strong className="mortgage-stat__value">
                        {res.breakEvenAge !== null ? `Age ${res.breakEvenAge.toFixed(1)}` : "Age 115+"}
                      </strong>
                      <span className="mortgage-stat__sub">
                        When matching the COLA-adjusted pension
                      </span>
                    </div>
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Equivalent Monthly Draw</span>
                      <strong className="mortgage-stat__value">
                        {formatCurrency(res.equivalentMonthlyFromLumpSum)}/mo
                      </strong>
                      <span className="mortgage-stat__sub">Level payout from lump sum</span>
                    </div>
                  </>
                )}

                {res.mode === "joint-survivor" && (
                  <>
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Single-Life PV</span>
                      <strong className="mortgage-stat__value">{formatCurrency(res.singleLifePV)}</strong>
                      <span className="mortgage-stat__sub">
                        Nominal total: {formatCurrency(res.singleLifeNominal)}
                      </span>
                    </div>
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Joint &amp; Survivor PV</span>
                      <strong className="mortgage-stat__value">{formatCurrency(res.jointSurvivorPV)}</strong>
                      <span className="mortgage-stat__sub">
                        Nominal total: {formatCurrency(res.jointSurvivorNominal)}
                      </span>
                    </div>
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">PV Difference</span>
                      <strong className="mortgage-stat__value">
                        {formatCurrency(Math.abs(res.pvDifference))}
                      </strong>
                      <span className="mortgage-stat__sub">In favor of {res.recommendedOption}</span>
                    </div>
                  </>
                )}

                {res.mode === "work-longer" && (
                  <>
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Retire Early PV</span>
                      <strong className="mortgage-stat__value">{formatCurrency(res.earlyPV)}</strong>
                      <span className="mortgage-stat__sub">
                        Nominal total: {formatCurrency(res.earlyNominal)}
                      </span>
                    </div>
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Work Longer PV</span>
                      <strong className="mortgage-stat__value">{formatCurrency(res.laterPV)}</strong>
                      <span className="mortgage-stat__sub">
                        Nominal total: {formatCurrency(res.laterNominal)}
                      </span>
                    </div>
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Break-Even Age (PV)</span>
                      <strong className="mortgage-stat__value">
                        {res.breakEvenAgePV !== null ? `Age ${res.breakEvenAgePV.toFixed(1)}` : "Beyond horizon"}
                      </strong>
                      <span className="mortgage-stat__sub">
                        Nominal break-even:{" "}
                        {res.breakEvenAgeNominal !== null
                          ? `Age ${res.breakEvenAgeNominal.toFixed(1)}`
                          : "Beyond horizon"}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid pension details to compare."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
