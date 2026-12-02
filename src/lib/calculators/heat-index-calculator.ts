export type TemperatureUnit = "F" | "C" | "K";
export type HeatIndexMode = "rh" | "dewpoint";
export type HeatIndexField = "temperature" | "relativeHumidity" | "dewPoint";

export interface HeatIndexInput {
  mode: HeatIndexMode;
  temperature: string;
  temperatureUnit: TemperatureUnit;
  relativeHumidity: string;
  dewPoint: string;
  dewPointUnit: TemperatureUnit;
}

export interface HeatIndexResult {
  heatIndexF: number;
  heatIndexC: number;
  heatIndexK: number;
  airTempF: number;
  airTempC: number;
  relativeHumidity: number;
  dewPointF: number;
  dewPointC: number;
  cautionLevel: string;
  guidance: string;
  formulaSummary: string;
}

export type HeatIndexCalculation =
  | { ok: true; result: HeatIndexResult }
  | { ok: false; field: HeatIndexField; error: string };

const NUMBER_RE = /^[+-]?(?:\d+\.?\d*|\.\d+)$/;
const MAGNUS_A = 17.625;
const MAGNUS_B = 243.04;

function parseBoundedNumber(
  raw: string,
  min: number,
  max: number,
  label: string
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: `Enter ${label}.` };
  }
  if (trimmed.length > 32 || !NUMBER_RE.test(trimmed)) {
    return { ok: false, error: `${label} must be a valid number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, error: `${label} must be finite.` };
  }
  if (value < min || value > max) {
    return { ok: false, error: `${label} must be between ${min} and ${max}.` };
  }
  return { ok: true, value };
}

function toFahrenheit(value: number, unit: TemperatureUnit): number {
  if (unit === "F") return value;
  if (unit === "C") return value * (9 / 5) + 32;
  return (value - 273.15) * (9 / 5) + 32;
}

function fahrenheitToCelsius(f: number): number {
  return (f - 32) * (5 / 9);
}

function celsiusToFahrenheit(c: number): number {
  return c * (9 / 5) + 32;
}

function classifyHeatRisk(hiF: number): { level: string; guidance: string } {
  if (hiF < 90) {
    return {
      level: "Caution",
      guidance: "Fatigue possible with prolonged exposure and/or physical activity.",
    };
  }
  if (hiF < 103) {
    return {
      level: "Extreme Caution",
      guidance: "Heat stroke, heat cramps, or heat exhaustion possible with prolonged exposure.",
    };
  }
  if (hiF < 125) {
    return {
      level: "Danger",
      guidance: "Heat cramps or heat exhaustion likely, and heat stroke possible with prolonged exposure.",
    };
  }
  return {
    level: "Extreme Danger",
    guidance: "Heat stroke highly likely; avoid strenuous outdoor activity.",
  };
}

/**
 * Computes NWS Rothfusz Heat Index (1990).
 * Valid for air temperature >= 80 °F (26.7 °C) and relative humidity >= 40%.
 */
export function calculateHeatIndex(input: HeatIndexInput): HeatIndexCalculation {
  const tempParsed = parseBoundedNumber(input.temperature, -50, 450, "air temperature");
  if (!tempParsed.ok) {
    return { ok: false, field: "temperature", error: tempParsed.error };
  }

  const airTempF = toFahrenheit(tempParsed.value, input.temperatureUnit);
  const airTempC = fahrenheitToCelsius(airTempF);

  if (airTempF < 80 || airTempF > 150) {
    return {
      ok: false,
      field: "temperature",
      error: "NWS Heat Index requires air temperature between 80 °F (26.7 °C) and 150 °F (65.6 °C).",
    };
  }

  let rh: number;
  let dewPointC: number;

  if (input.mode === "rh") {
    const rhParsed = parseBoundedNumber(input.relativeHumidity, 0, 100, "relative humidity");
    if (!rhParsed.ok) {
      return { ok: false, field: "relativeHumidity", error: rhParsed.error };
    }
    rh = rhParsed.value;
    if (rh < 40) {
      return {
        ok: false,
        field: "relativeHumidity",
        error: "NWS Rothfusz Heat Index is valid for relative humidity of at least 40%.",
      };
    }
    const gamma = Math.log(rh / 100) + (MAGNUS_A * airTempC) / (MAGNUS_B + airTempC);
    dewPointC = (MAGNUS_B * gamma) / (MAGNUS_A - gamma);
  } else {
    const dpParsed = parseBoundedNumber(input.dewPoint, -100, 400, "dew point temperature");
    if (!dpParsed.ok) {
      return { ok: false, field: "dewPoint", error: dpParsed.error };
    }
    const dpF = toFahrenheit(dpParsed.value, input.dewPointUnit);
    dewPointC = fahrenheitToCelsius(dpF);
    if (dewPointC > airTempC) {
      return {
        ok: false,
        field: "dewPoint",
        error: "Dew point temperature cannot exceed air temperature.",
      };
    }
    const es = Math.exp((MAGNUS_A * airTempC) / (MAGNUS_B + airTempC));
    const e = Math.exp((MAGNUS_A * dewPointC) / (MAGNUS_B + dewPointC));
    rh = (e / es) * 100;
    if (rh < 40) {
      return {
        ok: false,
        field: "dewPoint",
        error: `Computed relative humidity (${rh.toFixed(1)}%) is below 40%, outside the NWS Heat Index range.`,
      };
    }
  }

  const T = airTempF;
  const R = rh;
  let hiF =
    -42.379 +
    2.04901523 * T +
    10.14333127 * R -
    0.22475541 * T * R -
    0.00683783 * T * T -
    0.05481717 * R * R +
    0.00122874 * T * T * R +
    0.00085282 * T * R * R -
    0.00000199 * T * T * R * R;

  if (R > 85 && T >= 80 && T <= 87) {
    hiF += ((R - 85) / 10) * ((87 - T) / 5);
  }

  const hiC = fahrenheitToCelsius(hiF);
  const hiK = hiC + 273.15;
  const { level, guidance } = classifyHeatRisk(hiF);

  return {
    ok: true,
    result: {
      heatIndexF: hiF,
      heatIndexC: hiC,
      heatIndexK: hiK,
      airTempF,
      airTempC,
      relativeHumidity: rh,
      dewPointF: celsiusToFahrenheit(dewPointC),
      dewPointC,
      cautionLevel: level,
      guidance,
      formulaSummary: "NWS Rothfusz Regression (T ≥ 80 °F, RH ≥ 40%)",
    },
  };
}
