import { describe, expect, test } from "vitest";
import { exponentialBackoff } from "../src/retry";

describe("exponentialBackoff extra", () => {
  test("handles attempt=1 and baseMs=0 exactly", () => {
    expect(exponentialBackoff(1, 0, 1000)).toBe(0);
    expect(exponentialBackoff(1, 1, 1000)).toBe(1);
  });

  test("clamps only when the computed delay exceeds maxMs", () => {
    expect(exponentialBackoff(3, 100, 400)).toBe(400);
    expect(exponentialBackoff(3, 100, 401)).toBe(400);
    expect(exponentialBackoff(2, 200, 1000)).toBe(400);
  });

  test("throws RangeError for invalid attempt or baseMs", () => {
    expect(() => exponentialBackoff(0, 100, 1000)).toThrow(RangeError);
    expect(() => exponentialBackoff(1, -0.1, 1000)).toThrow(RangeError);
  });
});