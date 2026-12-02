export type TemperatureUnit = "F" | "C" | "K";
export type DewPointMode = "dewpoint" | "humidity";
export type DewPointField = "temperature" | "relativeHumidity" | "dewPoint";

export interface DewPointInput {
  mode: DewPointMode;
  temperature: string;
  temperatureUnit: TemperatureUnit;
  relativeHumidity: string;
  dewPoint: string;
  dewPointUnit: TemperatureUnit;
}

export interface DewPointResult {
  dewPointF: number;
  dewPointC: number;
  dewPointK: number;
  airTempF: number;
  airTempC: number;
  relativeHumidity: number;
  saturationVaporPressureHpa: number;
  actualVaporPressureHpa: number;
  comfortBand: string;
  formulaSummary: string;
}

export type DewPointCalculation =
  | { ok: true; result: DewPointResult }
  | { ok: false; field: DewPointField; error: string };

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

function toCelsius(value: number, unit: TemperatureUnit): number {
  if (unit === "C") return value;
  if (unit === "F") return (value - 32) * (5 / 9);
  return value - 273.15;
}

function celsiusToFahrenheit(c: number): number {
  return c * (9 / 5) + 32;
}

function classifyComfort(dewPointF: number): string {
  if (dewPointF < 50) return "Dry & comfortable (< 50 °F)";
  if (dewPointF < 60) return "Pleasant / comfortable (50–59 °F)";
  if (dewPointF < 65) return "Slightly humid / sticky (60–64 °F)";
  if (dewPointF < 70) return "Humid / muggy (65–69 °F)";
  if (dewPointF < 75) return "Very humid / oppressive (70–74 °F)";
  return "Severely oppressive (≥ 75 °F)";
}

/**
 * Magnus-Tetens dew point calculation (Alduchov & Eskridge 1996 constants: a=17.625, b=243.04 °C).
 */
export function calculateDewPoint(input: DewPointInput): DewPointCalculation {
  const tempParsed = parseBoundedNumber(input.temperature, -150, 450, "air temperature");
  if (!tempParsed.ok) {
    return { ok: false, field: "temperature", error: tempParsed.error };
  }

  const airTempC = toCelsius(tempParsed.value, input.temperatureUnit);
  if (airTempC < -45 || airTempC > 60) {
    return {
      ok: false,
      field: "temperature",
      error: "Air temperature must be between −45 °C (−49 °F) and 60 °C (140 °F) for Magnus-Tetens accuracy.",
    };
  }

  const es = 6.1094 * Math.exp((MAGNUS_A * airTempC) / (MAGNUS_B + airTempC));
  let dewPointC: number;
  let relativeHumidity: number;

  if (input.mode === "dewpoint") {
    const rhParsed = parseBoundedNumber(input.relativeHumidity, 0.1, 100, "relative humidity");
    if (!rhParsed.ok) {
      return { ok: false, field: "relativeHumidity", error: rhParsed.error };
    }
    relativeHumidity = rhParsed.value;
    const gamma = Math.log(relativeHumidity / 100) + (MAGNUS_A * airTempC) / (MAGNUS_B + airTempC);
    dewPointC = (MAGNUS_B * gamma) / (MAGNUS_A - gamma);
  } else {
    const dpParsed = parseBoundedNumber(input.dewPoint, -150, 450, "dew point temperature");
    if (!dpParsed.ok) {
      return { ok: false, field: "dewPoint", error: dpParsed.error };
    }
    dewPointC = toCelsius(dpParsed.value, input.dewPointUnit);
    if (dewPointC < -80 || dewPointC > airTempC) {
      return {
        ok: false,
        field: "dewPoint",
        error: "Dew point must be between −80 °C and the air temperature.",
      };
    }
    const e = 6.1094 * Math.exp((MAGNUS_A * dewPointC) / (MAGNUS_B + dewPointC));
    relativeHumidity = Math.min(100, (e / es) * 100);
  }

  const dewPointF = celsiusToFahrenheit(dewPointC);
  const actualVaporPressureHpa = (relativeHumidity / 100) * es;

  return {
    ok: true,
    result: {
      dewPointF,
      dewPointC,
      dewPointK: dewPointC + 273.15,
      airTempF: celsiusToFahrenheit(airTempC),
      airTempC,
      relativeHumidity,
      saturationVaporPressureHpa: es,
      actualVaporPressureHpa,
      comfortBand: classifyComfort(dewPointF),
      formulaSummary: "Td = 243.04 · γ / (17.625 − γ), γ = ln(RH/100) + 17.625·T / (243.04 + T)",
    },
  };
}
