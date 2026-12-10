import { decodePath } from "./encoding";

/**
 * Converts a URL path into a lowercase slug.
 *
 * Each segment is decoded with `decodePath`, lowercased, and every run of
 * characters other than `a-z` and `0-9` is collapsed into a single `-`.
 * Leading and trailing dashes are removed from each segment, and empty
 * segments are dropped. The result always starts with `/`.
 *
 * @param input - path to slugify
 * @returns slugified path
 */
export function slugifyPath(input: string): string {
  return (
    "/" +
    input
      .split("/")
      .map(segment =>
        decodePath(segment)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, ""),
      )
      .filter(Boolean)
      .join("/")
  );
}
