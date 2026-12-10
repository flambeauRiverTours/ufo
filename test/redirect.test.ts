import { describe, expect, test } from "vitest";
import { safeRedirectTarget } from "../src/redirect";

describe("safeRedirectTarget", () => {
  const allowed = ["example.com"];

  describe("R2: accepted inputs returned unchanged", () => {
    test("returns a relative path with exactly one leading slash unchanged", () => {
      expect(safeRedirectTarget("/foo/bar", allowed)).toBe("/foo/bar");
      expect(safeRedirectTarget("/", allowed)).toBe("/");
    });

    test("returns an http or https URL with an allowed host unchanged", () => {
      expect(safeRedirectTarget("http://example.com/path", allowed)).toBe(
        "http://example.com/path",
      );
      expect(safeRedirectTarget("https://example.com", allowed)).toBe(
        "https://example.com",
      );
    });

    test("compares the host case-insensitively", () => {
      expect(safeRedirectTarget("http://EXAMPLE.com/x", allowed)).toBe(
        "http://EXAMPLE.com/x",
      );
      expect(safeRedirectTarget("https://eXample.COM/y", allowed)).toBe(
        "https://eXample.COM/y",
      );
    });

    test("matches the host against mixed-case allowed hosts case-insensitively", () => {
      expect(safeRedirectTarget("https://example.com/z", ["Example.COM"])).toBe(
        "https://example.com/z",
      );
      expect(
        safeRedirectTarget("https://example.com/z", ["EXAMPLE.com", "ok.org"]),
      ).toBe("https://example.com/z");
    });
  });

  describe("R3: rejected inputs throw RangeError containing the input", () => {
    const rejections: [string, string][] = [
      ["tab bypass", "/\t/evil.test"],
      ["crlf injection", "/a\r\nx"],
      ["backslash path", "/\\evil.test"],
      ["protocol-relative", "//evil.test"],
      ["disallowed https host", "https://evil.test"],
      ["disallowed http host", "http://other.org/path"],
      ["javascript protocol", "javascript:alert(1)"],
      ["data protocol", "data:text/html,<script>"],
      ["path without leading slash", "example.com/path"],
      ["empty input", ""],
      [
        "userinfo bypass: real host is evil.test",
        "https://example.com@evil.test",
      ],
      [
        "subdomain bypass: host is example.com.evil.test",
        "https://example.com.evil.test/x",
      ],
      [
        "host/path swap: host is evil.test",
        "http://evil.test/example.com",
      ],
    ];
    test.each(rejections)(
      "throws RangeError containing the input: %s",
      (_label, input) => {
        expect(() => safeRedirectTarget(input, allowed)).toThrow(RangeError);
        try {
          safeRedirectTarget(input, allowed);
        } catch (error_) {
          expect(error_).toBeInstanceOf(RangeError);
          expect((error_ as RangeError).message).toContain(input);
        }
      },
    );

    test("rejects control characters in the path, including the ends of the range", () => {
      const inputs = [
        "/a\u0000b",
        "/a\u001Fb",
        "/a\u007Fb",
        "https://example.com/a\u007F",
      ];
      for (const input of inputs) {
        expect(() => safeRedirectTarget(input, allowed)).toThrow(RangeError);
        try {
          safeRedirectTarget(input, allowed);
        } catch (error_) {
          expect(error_).toBeInstanceOf(RangeError);
          expect((error_ as RangeError).message).toContain(input);
        }
      }
    });

    test("rejects a backslash in an http(s) URL whose host is allowed", () => {
      const inputs = ["https://example.com\\@evil.test", "http://example.com/a\\b"];
      for (const input of inputs) {
        expect(() => safeRedirectTarget(input, allowed)).toThrow(RangeError);
        try {
          safeRedirectTarget(input, allowed);
        } catch (error_) {
          expect(error_).toBeInstanceOf(RangeError);
          expect((error_ as RangeError).message).toContain(input);
        }
      }
    });

    test("rejects a double-slash URL even when the host is allowed", () => {
      expect(() => safeRedirectTarget("//example.com", allowed)).toThrow(
        RangeError,
      );
    });

    test("rejects an empty allowedHosts list for absolute URLs", () => {
      expect(() =>
        safeRedirectTarget("http://example.com/x", []),
      ).toThrow(RangeError);
    });
  });
});