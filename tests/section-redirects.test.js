import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { discoverPages } from "../lib/routes";
import {
  sectionRedirects,
  sectionRedirectTarget,
} from "../lib/section-redirects";

const pages = new Map(discoverPages().map(({ route, file }) => [route, file]));

// Heading ids as the site assigns them: lower-case words joined by hyphens.
function headingIds(route) {
  const ids = new Set();
  let fence = false;
  for (const line of readFileSync(pages.get(route), "utf8").split("\n")) {
    if (line.startsWith("```")) fence = !fence;
    const match = !fence && line.match(/^#{1,6} (.+)$/);
    if (match) {
      ids.add(
        match[1]
          .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, "")
          .trim()
          .replace(/\s+/g, "-")
          .replace(/-+/g, "-"),
      );
    }
  }
  return ids;
}

const entries = Object.entries(sectionRedirects).flatMap(([from, ids]) =>
  Object.entries(ids).map(([id, to]) => ({ from, id, to })),
);

test("every moved section leaves its old page and lands on a real heading", () => {
  for (const { from, id, to } of entries) {
    expect(pages.has(from)).toBe(true);
    expect(headingIds(from).has(id)).toBe(false);
    const [route, fragment] = to.split("#");
    expect(pages.has(route)).toBe(true);
    if (fragment) expect(headingIds(route).has(fragment)).toBe(true);
  }
});

test("only a moved section on its old page redirects", () => {
  expect(sectionRedirectTarget("/docs/collaborate", "#fork")).toBe(
    "/docs/multi-ai/fork-to-another-agent",
  );
  expect(sectionRedirectTarget("/docs/collaborate", "#co-drive")).toBeNull();
  expect(sectionRedirectTarget("/docs/collaborate", "")).toBeNull();
  expect(sectionRedirectTarget("/docs/build/routing", "#fork")).toBeNull();
});
