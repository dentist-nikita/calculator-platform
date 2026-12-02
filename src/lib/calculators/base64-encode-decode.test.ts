import { describe, expect, it } from "vitest";
import { MAX_BASE64_INPUT_LENGTH, processBase64 } from "./base64-encode-decode";

describe("base64-encode-decode", () => {
  it("encodes and decodes ASCII and UTF-8 emoji text losslessly", () => {
    const sample = "Hello, world! ⚡ Café";
    const encoded = processBase64({ mode: "encode", text: sample, urlSafe: false });
    expect(encoded.ok).toBe(true);
    if (!encoded.ok) return;
    expect(encoded.result.output).toBe("SGVsbG8sIHdvcmxkISDimqEgQ2Fmw6k=");

    const decoded = processBase64({
      mode: "decode",
      text: encoded.result.output,
      urlSafe: false,
    });
    expect(decoded.ok).toBe(true);
    if (!decoded.ok) return;
    expect(decoded.result.output).toBe(sample);
  });

  it("supports Base64URL encoding and decoding without padding", () => {
    const encoded = processBase64({ mode: "encode", text: "subjects?_d", urlSafe: true });
    expect(encoded.ok).toBe(true);
    if (!encoded.ok) return;
    expect(encoded.result.output).not.toContain("+");
    expect(encoded.result.output).not.toContain("/");
    expect(encoded.result.output).not.toContain("=");

    const decoded = processBase64({
      mode: "decode",
      text: encoded.result.output,
      urlSafe: true,
    });
    expect(decoded.ok).toBe(true);
    if (!decoded.ok) return;
    expect(decoded.result.output).toBe("subjects?_d");
  });

  it("rejects empty input, oversized input, and invalid Base64", () => {
    expect(processBase64({ mode: "encode", text: "", urlSafe: false }).ok).toBe(false);
    expect(
      processBase64({
        mode: "encode",
        text: "a".repeat(MAX_BASE64_INPUT_LENGTH + 1),
        urlSafe: false,
      }).ok
    ).toBe(false);
    expect(processBase64({ mode: "decode", text: "!!!not-base64!!!", urlSafe: false }).ok).toBe(
      false
    );
  });
});
