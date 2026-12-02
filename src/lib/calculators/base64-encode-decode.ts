export type Base64Mode = "encode" | "decode";

export const MAX_BASE64_INPUT_LENGTH = 10_000;

export interface Base64Input {
  mode: Base64Mode;
  text: string;
  urlSafe: boolean;
}

export interface Base64Result {
  output: string;
  inputLength: number;
  outputLength: number;
  utf8ByteLength: number;
  variantLabel: string;
}

export type Base64Response =
  | { ok: true; result: Base64Result }
  | { ok: false; field: "text"; error: string };

function bytesToBase64(bytes: Uint8Array, urlSafe: boolean): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  const std = btoa(binary);
  if (!urlSafe) return std;
  return std.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function base64ToBytes(encoded: string): Uint8Array {
  const normalized = encoded.trim().replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(normalized)) {
    throw new Error("Invalid Base64 characters.");
  }
  const padRemainder = normalized.length % 4;
  if (padRemainder === 1) {
    throw new Error("Invalid Base64 length.");
  }
  const padded =
    padRemainder === 0 ? normalized : normalized + "=".repeat(4 - padRemainder);

  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function processBase64(input: Base64Input): Base64Response {
  if (input.text.length === 0) {
    return {
      ok: false,
      field: "text",
      error:
        input.mode === "encode"
          ? "Enter UTF-8 text to Base64-encode."
          : "Enter a Base64 string to decode.",
    };
  }
  if (input.text.length > MAX_BASE64_INPUT_LENGTH) {
    return {
      ok: false,
      field: "text",
      error: `Input exceeds the ${MAX_BASE64_INPUT_LENGTH.toLocaleString("en-US")}-character local safety limit.`,
    };
  }

  if (input.mode === "encode") {
    const encoder = new TextEncoder();
    const bytes = encoder.encode(input.text);
    const output = bytesToBase64(bytes, input.urlSafe);
    return {
      ok: true,
      result: {
        output,
        inputLength: input.text.length,
        outputLength: output.length,
        utf8ByteLength: bytes.length,
        variantLabel: input.urlSafe ? "RFC 4648 Base64URL (UTF-8)" : "RFC 4648 Standard Base64 (UTF-8)",
      },
    };
  }

  try {
    const bytes = base64ToBytes(input.text);
    const decoder = new TextDecoder("utf-8", { fatal: true });
    const output = decoder.decode(bytes);
    return {
      ok: true,
      result: {
        output,
        inputLength: input.text.length,
        outputLength: output.length,
        utf8ByteLength: bytes.length,
        variantLabel: "Decoded UTF-8 Text",
      },
    };
  } catch {
    return {
      ok: false,
      field: "text",
      error: "Input is not valid Base64-encoded UTF-8 text. Check for typos or missing characters.",
    };
  }
}
