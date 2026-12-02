export type TemperatureUnit = "F" | "C" | "K";
export type WindSpeedUnit = "mph" | "kmh" | "ms" | "knots";

export type WindChillField = "temperature" | "windSpeed";

export interface WindChillInput {
  temperature: string;
  temperatureUnit: TemperatureUnit;
  windSpeed: string;
  windSpeedUnit: WindSpeedUnit;
}

export interface WindChillResult {
  windChillF: number;
  windChillC: number;
  windChillK: number;
  airTempF: number;
  airTempC: number;
  windSpeedMph: number;
  windSpeedKmh: number;
  frostbiteRisk: string;
  guidance: string;
  formulaSummary: string;
}

export type WindChillCalculation =
  | { ok: true; result: WindChillResult }
  | { ok: false; field: WindChillField; error: string };

const NUMBER_RE = /^[+-]?(?:\d+\.?\d*|\.\d+)$/;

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

export function toFahrenheit(value: number, unit: TemperatureUnit): number {
  if (unit === "F") return value;
  if (unit === "C") return value * (9 / 5) + 32;
  return (value - 273.15) * (9 / 5) + 32;
}

export function fahrenheitToCelsius(f: number): number {
  return (f - 32) * (5 / 9);
}

export function toMph(value: number, unit: WindSpeedUnit): number {
  if (unit === "mph") return value;
  if (unit === "kmh") return value / 1.609344;
  if (unit === "ms") return value * 2.2369362920544;
  return value * 1.1507794480235;
}

function classifyFrostbiteRisk(windChillF: number): { risk: string; guidance: string } {
  if (windChillF > 0) {
    return {
      risk: "Low frostbite risk",
      guidance: "Dress in warm, wind-resistant layers for prolonged outdoor activity.",
    };
  }
  if (windChillF >= -18) {
    return {
      risk: "Caution — frostbite possible",
      guidance: "Cover exposed skin and limit prolonged exposure in windy conditions.",
    };
  }
  if (windChillF >= -34) {
    return {
      risk: "High risk — frostbite in ~30 minutes",
      guidance: "Exposed skin can develop frostbite within 30 minutes; wear insulated gloves and face protection.",
    };
  }
  if (windChillF >= -54) {
    return {
      risk: "Very high risk — frostbite in ~10 minutes",
      guidance: "Exposed skin can freeze in 10 minutes; minimize outdoor exposure.",
    };
  }
  return {
    risk: "Extreme danger — frostbite in ≤5 minutes",
    guidance: "Life-threatening cold; avoid unnecessary outdoor exposure.",
  };
}

/**
 * Computes NWS Wind Chill Temperature Index (2001 formula).
 * Valid only for air temperature <= 50 °F (10 °C) and wind speed >= 3 mph (4.8 km/h).
 */
export function calculateWindChill(input: WindChillInput): WindChillCalculation {
  const tempParsed = parseBoundedNumber(input.temperature, -150, 400, "air temperature");
  if (!tempParsed.ok) {
    return { ok: false, field: "temperature", error: tempParsed.error };
  }

  const windParsed = parseBoundedNumber(input.windSpeed, 0, 300, "wind speed");
  if (!windParsed.ok) {
    return { ok: false, field: "windSpeed", error: windParsed.error };
  }

  const airTempF = toFahrenheit(tempParsed.value, input.temperatureUnit);
  const airTempC = fahrenheitToCelsius(airTempF);
  const windSpeedMph = toMph(windParsed.value, input.windSpeedUnit);
  const windSpeedKmh = windSpeedMph * 1.609344;

  if (airTempF < -150 || airTempF > 50) {
    return {
      ok: false,
      field: "temperature",
      error: "NWS Wind Chill is only defined for air temperatures at or below 50 °F (10 °C).",
    };
  }

  if (windSpeedMph < 3) {
    return {
      ok: false,
      field: "windSpeed",
      error: "NWS Wind Chill is only defined for wind speeds of at least 3 mph (4.8 km/h).",
    };
  }

  const v016 = Math.pow(windSpeedMph, 0.16);
  const windChillF = 35.74 + 0.6215 * airTempF - 35.75 * v016 + 0.4275 * airTempF * v016;
  const windChillC = fahrenheitToCelsius(windChillF);
  const windChillK = windChillC + 273.15;
  const { risk, guidance } = classifyFrostbiteRisk(windChillF);

  return {
    ok: true,
    result: {
      windChillF,
      windChillC,
      windChillK,
      airTempF,
      airTempC,
      windSpeedMph,
      windSpeedKmh,
      frostbiteRisk: risk,
      guidance,
      formulaSummary: "T_wc = 35.74 + 0.6215·T − 35.75·V^0.16 + 0.4275·T·V^0.16",
    },
  };
}
