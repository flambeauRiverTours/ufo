import { describe, expect, test } from "vitest";
import { isNonEmptyURL, isEmptyURL } from "../src";

describe("isEmptyURL", () => {
  test("returns true for empty string, '/', and whitespace-only strings", () => {
    expect(isEmptyURL("")).toBe(true);
    expect(isEmptyURL("/")).toBe(true);
    expect(isEmptyURL("   ")).toBe(true);
    expect(isEmptyURL("\t\n\r ")).toBe(true);
  });

  test("treats a missing url as empty", () => {
    expect(isEmptyURL(undefined as unknown as string)).toBe(true);
    expect(isNonEmptyURL(undefined as unknown as string)).toBe(false);
  });

  test("treats whitespace around a single slash as empty", () => {
    expect(isEmptyURL(" / ")).toBe(true);
    expect(isEmptyURL("\t/\n")).toBe(true);
  });

  test("returns false for other content", () => {
    expect(isEmptyURL("/a")).toBe(false);
    expect(isEmptyURL(" a ")).toBe(false);
    expect(isEmptyURL(" /a ")).toBe(false);
    expect(isEmptyURL("//")).toBe(false);
  });
});

describe("isNonEmptyURL", () => {
  test("returns the boolean opposite of isEmptyURL", () => {
    expect(isNonEmptyURL("")).toBe(false);
    expect(isNonEmptyURL("/")).toBe(false);
    expect(isNonEmptyURL("   ")).toBe(false);
    expect(isNonEmptyURL(" / ")).toBe(false);
    expect(isNonEmptyURL("/a")).toBe(true);
    expect(isNonEmptyURL(" a ")).toBe(true);
  });
});