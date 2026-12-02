import { describe, expect, it } from "vitest";
import { MAX_URL_INPUT_LENGTH, processUrlCodec } from "./url-encode-decode";

describe("url-encode-decode", () => {
  it("encodes and decodes special characters using encodeURIComponent", () => {
    const raw = "hello world & café=100%";
    const encoded = processUrlCodec({ mode: "encode", text: raw, plusForSpace: false });
    expect(encoded.ok).toBe(true);
    if (!encoded.ok) return;
    expect(encoded.result.output).toBe("hello%20world%20%26%20caf%C3%A9%3D100%25");

    const decoded = processUrlCodec({
      mode: "decode",
      text: encoded.result.output,
      plusForSpace: false,
    });
    expect(decoded.ok).toBe(true);
    if (!decoded.ok) return;
    expect(decoded.result.output).toBe(raw);
  });

  it("supports + for spaces in form-urlencoded mode", () => {
    const encoded = processUrlCodec({ mode: "encode", text: "a b c", plusForSpace: true });
    expect(encoded.ok).toBe(true);
    if (!encoded.ok) return;
    expect(encoded.result.output).toBe("a+b+c");

    const decoded = processUrlCodec({ mode: "decode", text: "a+b+c", plusForSpace: true });
    expect(decoded.ok).toBe(true);
    if (!decoded.ok) return;
    expect(decoded.result.output).toBe("a b c");
  });

  it("rejects empty, oversized, and malformed percent sequences", () => {
    expect(processUrlCodec({ mode: "encode", text: "", plusForSpace: false }).ok).toBe(false);
    expect(
      processUrlCodec({
        mode: "encode",
        text: "x".repeat(MAX_URL_INPUT_LENGTH + 1),
        plusForSpace: false,
      }).ok
    ).toBe(false);
    expect(processUrlCodec({ mode: "decode", text: "%E0%A4%A", plusForSpace: false }).ok).toBe(
      false
    );
  });
});
