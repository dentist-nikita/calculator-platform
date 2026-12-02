export type ConversionCategory = "length" | "weight" | "temperature" | "area" | "volume";

export interface UnitDefinition {
  id: string;
  label: string;
  symbol: string;
  /** Factor to convert 1 unit -> category base unit (unused for temperature). */
  toBase: number;
}

export interface ConversionInput {
  category: ConversionCategory;
  fromUnit: string;
  toUnit: string;
  value: string;
}

export interface ConversionTableRow {
  id: string;
  label: string;
  symbol: string;
  value: number;
}

export interface ConversionResult {
  category: ConversionCategory;
  inputValue: number;
  fromUnit: UnitDefinition;
  toUnit: UnitDefinition;
  convertedValue: number;
  formulaNote: string;
  allUnits: ConversionTableRow[];
}

export type ConversionEvaluation =
  | { ok: true; result: ConversionResult }
  | { ok: false; field: "value" | "fromUnit" | "toUnit"; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_ABS_VALUE = 1e15;

export const CONVERSION_UNITS: Record<ConversionCategory, UnitDefinition[]> = {
  length: [
    { id: "m", label: "Meter", symbol: "m", toBase: 1 },
    { id: "km", label: "Kilometer", symbol: "km", toBase: 1000 },
    { id: "cm", label: "Centimeter", symbol: "cm", toBase: 0.01 },
    { id: "mm", label: "Millimeter", symbol: "mm", toBase: 0.001 },
    { id: "um", label: "Micrometer", symbol: "μm", toBase: 1e-6 },
    { id: "mi", label: "Mile", symbol: "mi", toBase: 1609.344 },
    { id: "yd", label: "Yard", symbol: "yd", toBase: 0.9144 },
    { id: "ft", label: "Foot", symbol: "ft", toBase: 0.3048 },
    { id: "in", label: "Inch", symbol: "in", toBase: 0.0254 },
    { id: "nmi", label: "Nautical Mile", symbol: "nmi", toBase: 1852 },
  ],
  weight: [
    { id: "kg", label: "Kilogram", symbol: "kg", toBase: 1 },
    { id: "g", label: "Gram", symbol: "g", toBase: 0.001 },
    { id: "mg", label: "Milligram", symbol: "mg", toBase: 1e-6 },
    { id: "t", label: "Metric Ton", symbol: "t", toBase: 1000 },
    { id: "lb", label: "Pound", symbol: "lb", toBase: 0.45359237 },
    { id: "oz", label: "Ounce", symbol: "oz", toBase: 0.028349523125 },
    { id: "st", label: "Stone", symbol: "st", toBase: 6.35029318 },
    { id: "ton_us", label: "US Short Ton", symbol: "ton", toBase: 907.18474 },
  ],
  temperature: [
    { id: "C", label: "Celsius", symbol: "°C", toBase: 1 },
    { id: "F", label: "Fahrenheit", symbol: "°F", toBase: 1 },
    { id: "K", label: "Kelvin", symbol: "K", toBase: 1 },
  ],
  area: [
    { id: "m2", label: "Square Meter", symbol: "m²", toBase: 1 },
    { id: "km2", label: "Square Kilometer", symbol: "km²", toBase: 1e6 },
    { id: "cm2", label: "Square Centimeter", symbol: "cm²", toBase: 1e-4 },
    { id: "ha", label: "Hectare", symbol: "ha", toBase: 1e4 },
    { id: "ft2", label: "Square Foot", symbol: "ft²", toBase: 0.09290304 },
    { id: "yd2", label: "Square Yard", symbol: "yd²", toBase: 0.83612736 },
    { id: "in2", label: "Square Inch", symbol: "in²", toBase: 0.00064516 },
    { id: "mi2", label: "Square Mile", symbol: "mi²", toBase: 2589988.110336 },
    { id: "acre", label: "Acre", symbol: "ac", toBase: 4046.8564224 },
  ],
  volume: [
    { id: "L", label: "Liter", symbol: "L", toBase: 0.001 },
    { id: "mL", label: "Milliliter", symbol: "mL", toBase: 1e-6 },
    { id: "m3", label: "Cubic Meter", symbol: "m³", toBase: 1 },
    { id: "cm3", label: "Cubic Centimeter", symbol: "cm³", toBase: 1e-6 },
    { id: "gal_us", label: "US Gallon", symbol: "gal", toBase: 0.003785411784 },
    { id: "qt_us", label: "US Quart", symbol: "qt", toBase: 0.000946352946 },
    { id: "pt_us", label: "US Pint", symbol: "pt", toBase: 0.000473176473 },
    { id: "cup_us", label: "US Cup", symbol: "cup", toBase: 0.0002365882365 },
    { id: "floz_us", label: "US Fluid Ounce", symbol: "fl oz", toBase: 0.0000295735295625 },
    { id: "ft3", label: "Cubic Foot", symbol: "ft³", toBase: 0.028316846592 },
    { id: "in3", label: "Cubic Inch", symbol: "in³", toBase: 0.000016387064 },
  ],
};

function toKelvin(value: number, unit: string): number {
  if (unit === "C") return value + 273.15;
  if (unit === "F") return ((value - 32) * 5) / 9 + 273.15;
  return value;
}

function fromKelvin(kelvin: number, unit: string): number {
  if (unit === "C") return kelvin - 273.15;
  if (unit === "F") return ((kelvin - 273.15) * 9) / 5 + 32;
  return kelvin;
}

export function calculateConversion(input: ConversionInput): ConversionEvaluation {
  const units = CONVERSION_UNITS[input.category];
  const fromDef = units.find((u) => u.id === input.fromUnit);
  if (!fromDef) {
    return { ok: false, field: "fromUnit", error: "Select a valid source unit." };
  }
  const toDef = units.find((u) => u.id === input.toUnit);
  if (!toDef) {
    return { ok: false, field: "toUnit", error: "Select a valid target unit." };
  }

  const trimmed = input.value.trim();
  if (!trimmed) {
    return { ok: false, field: "value", error: "Enter a value to convert." };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return {
      ok: false,
      field: "value",
      error: `Value must be at most ${MAX_INPUT_LENGTH} characters.`,
    };
  }
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(trimmed)) {
    return { ok: false, field: "value", error: "Value must be a valid number." };
  }
  const num = Number(trimmed);
  if (!Number.isFinite(num) || Math.abs(num) > MAX_ABS_VALUE) {
    return {
      ok: false,
      field: "value",
      error: `Value must be a finite number within ±${MAX_ABS_VALUE.toExponential(0)}.`,
    };
  }

  if (input.category === "temperature") {
    const kelvin = toKelvin(num, fromDef.id);
    if (kelvin < 0) {
      return {
        ok: false,
        field: "value",
        error: "Temperature cannot be below absolute zero (0 K / -273.15 °C / -459.67 °F).",
      };
    }
    const convertedValue = fromKelvin(kelvin, toDef.id);
    const allUnits: ConversionTableRow[] = units.map((u) => ({
      id: u.id,
      label: u.label,
      symbol: u.symbol,
      value: fromKelvin(kelvin, u.id),
    }));
    return {
      ok: true,
      result: {
        category: input.category,
        inputValue: num,
        fromUnit: fromDef,
        toUnit: toDef,
        convertedValue,
        formulaNote: "Exact ITS-90 / BIPM scale conversion via Kelvin (0 °C = 273.15 K)",
        allUnits,
      },
    };
  }

  if (num < 0) {
    return {
      ok: false,
      field: "value",
      error: `${input.category} measurements cannot be negative.`,
    };
  }

  const baseValue = num * fromDef.toBase;
  const convertedValue = baseValue / toDef.toBase;
  const factor = fromDef.toBase / toDef.toBase;

  const allUnits: ConversionTableRow[] = units.map((u) => ({
    id: u.id,
    label: u.label,
    symbol: u.symbol,
    value: baseValue / u.toBase,
  }));

  return {
    ok: true,
    result: {
      category: input.category,
      inputValue: num,
      fromUnit: fromDef,
      toUnit: toDef,
      convertedValue,
      formulaNote: `1 ${fromDef.symbol} = ${Number(factor.toPrecision(8))} ${toDef.symbol}`,
      allUnits,
    },
  };
}
