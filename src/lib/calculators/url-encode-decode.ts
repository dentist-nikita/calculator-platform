export type UrlCodecMode = "encode" | "decode";

export const MAX_URL_INPUT_LENGTH = 10_000;

export interface UrlCodecInput {
  mode: UrlCodecMode;
  text: string;
  plusForSpace: boolean;
}

export interface UrlCodecResult {
  output: string;
  inputLength: number;
  outputLength: number;
  standardLabel: string;
}

export type UrlCodecResponse =
  | { ok: true; result: UrlCodecResult }
  | { ok: false; field: "text"; error: string };

export function processUrlCodec(input: UrlCodecInput): UrlCodecResponse {
  if (input.text.length === 0) {
    return {
      ok: false,
      field: "text",
      error:
        input.mode === "encode"
          ? "Enter text or a query parameter value to URL-encode."
          : "Enter a percent-encoded URL string to decode.",
    };
  }
  if (input.text.length > MAX_URL_INPUT_LENGTH) {
    return {
      ok: false,
      field: "text",
      error: `Input exceeds the ${MAX_URL_INPUT_LENGTH.toLocaleString("en-US")}-character local safety limit.`,
    };
  }

  if (input.mode === "encode") {
    const encoded = encodeURIComponent(input.text);
    const output = input.plusForSpace ? encoded.replace(/%20/g, "+") : encoded;
    return {
      ok: true,
      result: {
        output,
        inputLength: input.text.length,
        outputLength: output.length,
        standardLabel: input.plusForSpace
          ? "application/x-www-form-urlencoded (+ for space)"
          : "RFC 3986 encodeURIComponent (%20 for space)",
      },
    };
  }

  try {
    const prepared = input.plusForSpace ? input.text.replace(/\+/g, "%20") : input.text;
    const output = decodeURIComponent(prepared);
    return {
      ok: true,
      result: {
        output,
        inputLength: input.text.length,
        outputLength: output.length,
        standardLabel: "Decoded URI Component (UTF-8)",
      },
    };
  } catch {
    return {
      ok: false,
      field: "text",
      error: "Malformed percent-encoding (e.g., an incomplete % sequence). Check your input.",
    };
  }
}
