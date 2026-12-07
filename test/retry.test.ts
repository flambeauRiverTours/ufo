import { describe, expect, test } from "vitest";
import { exponentialBackoff } from "../src/retry";

describe("exponentialBackoff", () => {
  test("returns baseMs doubled per attempt power", () => {
    expect(exponentialBackoff(1, 100, 10_000)).toBe(100);
    expect(exponentialBackoff(2, 100, 10_000)).toBe(200);
    expect(exponentialBackoff(3, 100, 10_000)).toBe(400);
    expect(exponentialBackoff(4, 250, 10_000)).toBe(2000);
  });

  test("clamps to maxMs", () => {
    expect(exponentialBackoff(10, 100, 500)).toBe(500);
    expect(exponentialBackoff(3, 1000, 500)).toBe(500);
    expect(exponentialBackoff(1, 500, 500)).toBe(500);
  });

  test("throws RangeError when attempt is less than 1", () => {
    expect(() => exponentialBackoff(0, 100, 10_000)).toThrow(RangeError);
    expect(() => exponentialBackoff(-1, 100, 10_000)).toThrow(RangeError);
    expect(() => exponentialBackoff(-5, 100, 10_000)).toThrow(RangeError);
  });

  test("throws RangeError when baseMs is negative", () => {
    expect(() => exponentialBackoff(1, -1, 10_000)).toThrow(RangeError);
  });

  test("computes exactly for small bases", () => {
    expect(exponentialBackoff(2, 50, 10_000)).toBe(100);
    expect(exponentialBackoff(3, 50, 10_000)).toBe(200);
  });

  test("accepts baseMs of 0 and returns 0", () => {
    expect(exponentialBackoff(5, 0, 1000)).toBe(0);
  });

  test("does not throw for negative attempt-like values other than < 1", () => {
    expect(exponentialBackoff(1, 0, 10_000)).toBe(0);
    expect(() => exponentialBackoff(1, -0.5, 10_000)).toThrow(RangeError);
  });

  test("does not clamp when result is below maxMs", () => {
    expect(exponentialBackoff(4, 10, 10_000)).toBe(80);
  });

  test("throws RangeError for attempt < 1 with large baseMs", () => {
    expect(() => exponentialBackoff(0, 1000, 5000)).toThrow(RangeError);
  });

  test("boundary cases with tiny and zero bases", () => {
    expect(exponentialBackoff(2, 50, 10_000)).toBe(100);
    expect(exponentialBackoff(3, 50, 10_000)).toBe(200);
    expect(exponentialBackoff(5, 0, 1000)).toBe(0);
    expect(exponentialBackoff(4, 10, 10_000)).toBe(80);
    expect(() => exponentialBackoff(0, 1000, 5000)).toThrow(RangeError);
  });
});