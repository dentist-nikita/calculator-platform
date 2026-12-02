export type PowerInputUnit = "W" | "kW";

export interface AppliancePreset {
  id: string;
  label: string;
  watts: string;
  hoursPerDay: string;
}

export const APPLIANCE_PRESETS: AppliancePreset[] = [
  { id: "custom", label: "Custom wattage", watts: "1000", hoursPerDay: "4" },
  { id: "led-bulb", label: "LED light bulb (10 W)", watts: "10", hoursPerDay: "6" },
  { id: "refrigerator", label: "Refrigerator (avg. 150 W)", watts: "150", hoursPerDay: "24" },
  { id: "desktop-pc", label: "Desktop computer (250 W)", watts: "250", hoursPerDay: "8" },
  { id: "space-heater", label: "Space heater (1,500 W)", watts: "1500", hoursPerDay: "5" },
  { id: "central-ac", label: "Central A/C (3,500 W)", watts: "3500", hoursPerDay: "8" },
  { id: "ev-charger", label: "Level 2 EV charger (7,200 W)", watts: "7200", hoursPerDay: "3" },
];

export interface ElectricityInput {
  power: string;
  powerUnit: PowerInputUnit;
  hoursPerDay: string;
  ratePerKwh: string;
  daysPerMonth: string;
}

export type ElectricityField = "power" | "hoursPerDay" | "ratePerKwh" | "daysPerMonth";

export interface ElectricityResult {
  watts: number;
  dailyKwh: number;
  monthlyKwh: number;
  annualKwh: number;
  dailyCost: number;
  monthlyCost: number;
  annualCost: number;
  formulaSummary: string;
}

export type ElectricityResponse =
  | { ok: true; result: ElectricityResult }
  | { ok: false; field: ElectricityField; error: string };

function parseBoundedNumber(
  raw: string,
  label: string,
  min: number,
  max: number,
  allowZero = true
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 32) {
    return { ok: false, error: `Enter a valid number for ${label}.` };
  }
  if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(trimmed)) {
    return { ok: false, error: `Enter a valid number for ${label}.` };
  }
  const n = Number(trimmed);
  if (!Number.isFinite(n) || n < min || n > max || (!allowZero && n === 0)) {
    return {
      ok: false,
      error: `${label} must be between ${min} and ${max.toLocaleString("en-US")}.`,
    };
  }
  return { ok: true, value: n };
}

export function calculateElectricity(input: ElectricityInput): ElectricityResponse {
  const powerParsed = parseBoundedNumber(
    input.power,
    `Power (${input.powerUnit})`,
    0.001,
    1_000_000,
    false
  );
  if (!powerParsed.ok) {
    return { ok: false, field: "power", error: powerParsed.error };
  }

  const hoursParsed = parseBoundedNumber(input.hoursPerDay, "Hours per day", 0, 24, true);
  if (!hoursParsed.ok) {
    return { ok: false, field: "hoursPerDay", error: hoursParsed.error };
  }

  const rateParsed = parseBoundedNumber(input.ratePerKwh, "Electricity rate ($/kWh)", 0, 10, true);
  if (!rateParsed.ok) {
    return { ok: false, field: "ratePerKwh", error: rateParsed.error };
  }

  const daysParsed = parseBoundedNumber(input.daysPerMonth, "Days per month", 1, 31, false);
  if (!daysParsed.ok) {
    return { ok: false, field: "daysPerMonth", error: daysParsed.error };
  }

  const watts = input.powerUnit === "kW" ? powerParsed.value * 1000 : powerParsed.value;
  const kw = watts / 1000;
  const dailyKwh = kw * hoursParsed.value;
  const monthlyKwh = dailyKwh * daysParsed.value;
  const annualKwh = dailyKwh * 365;

  const dailyCost = dailyKwh * rateParsed.value;
  const monthlyCost = monthlyKwh * rateParsed.value;
  const annualCost = annualKwh * rateParsed.value;

  return {
    ok: true,
    result: {
      watts,
      dailyKwh,
      monthlyKwh,
      annualKwh,
      dailyCost,
      monthlyCost,
      annualCost,
      formulaSummary: `(${kw.toFixed(3)} kW × ${hoursParsed.value} hrs/day) = ${dailyKwh.toFixed(
        2
      )} kWh/day × $${rateParsed.value.toFixed(2)}/kWh`,
    },
  };
}
