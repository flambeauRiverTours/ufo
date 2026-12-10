import { describe, expect, test } from "vitest";
import {
  cleanDoubleSlashes,
  collapseDoubleSlashes,
} from "../src/utils";

describe("collapseDoubleSlashes", () => {
  const tests = {
    "//foo//bar//": "/foo/bar/",
    "http://foo.com//": "http://foo.com/",
    "http://foo.com/bar//foo/": "http://foo.com/bar/foo/",
    "http://example.com/analyze//http://localhost:3000//":
      "http://example.com/analyze/http://localhost:3000/",
  };

  for (const input in tests) {
    test(`collapses slashes: ${input}`, () => {
      expect(collapseDoubleSlashes(input)).toBe(tests[input]);
    });
  }

  test("no input", () => {
    expect(collapseDoubleSlashes()).toBe("");
  });

  test("cleanDoubleSlashes is the same function object as collapseDoubleSlashes", () => {
    expect(cleanDoubleSlashes).toBe(collapseDoubleSlashes);
  });
});