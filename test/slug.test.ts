import { describe, expect, test } from "vitest";
import { slugifyPath } from "../src/slug";

describe("slugifyPath", () => {
  test("slugifies the given path example", () => {
    expect(slugifyPath("/Foo Bar//Baz%20Qux/")).toBe("/foo-bar/baz-qux");
  });

  test("empty input returns root slug", () => {
    expect(slugifyPath("")).toBe("/");
  });

  test("decodes segments before slugifying", () => {
    expect(slugifyPath("/a%20b%20c")).toBe("/a-b-c");
  });

  test("keeps digits within segments", () => {
    expect(slugifyPath("/Item 42")).toBe("/item-42");
  });

  test("converts underscores and other punctuation to dashes", () => {
    expect(slugifyPath("/a_b.c")).toBe("/a-b-c");
  });

  test("does not allow leading or trailing dashes per segment", () => {
    expect(slugifyPath("/_foo_bar_")).toBe("/foo-bar");
  });
});

describe("index re-exports", () => {
  test("slugifyPath is exported from the package index", async () => {
    const mod = await import("../src/index");
    expect(typeof mod.slugifyPath).toBe("function");
    expect(mod.slugifyPath("/Foo Bar/")).toBe("/foo-bar");
  });
});
