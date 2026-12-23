import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkMdx from "remark-mdx";
import remarkGfm from "remark-gfm";
import { collectHeadings } from "../lib/heading-ids.mjs";
import { discoverPages } from "../lib/routes";
import {
  sectionRedirects,
  sectionRedirectTarget,
} from "../lib/section-redirects";

const pages = new Map(discoverPages().map(({ route, file }) => [route, file]));

const parser = unified().use(remarkParse).use(remarkMdx).use(remarkGfm);

// Heading ids as the site assigns them, repeated headings' -1 suffixes included.
const headingIds = (route) =>
  new Set(
    collectHeadings(parser.parse(readFileSync(pages.get(route), "utf8"))).ids,
  );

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
  expect(
    sectionRedirectTarget("/docs/automate/automations", "#more-settings"),
  ).toBe("/docs/automate/automations#settings-in-the-automation-dialog");
  expect(sectionRedirectTarget("/docs/collaborate", "")).toBeNull();
  expect(sectionRedirectTarget("/docs/build/routing", "#fork")).toBeNull();
  expect(sectionRedirectTarget("/docs/interact/web-ui", "#inbox")).toBe(
    "/docs/workspace/inbox",
  );
  expect(
    sectionRedirectTarget("/docs/interact/web-ui", "#browser-first-mode"),
  ).toBeNull();
  expect(
    sectionRedirectTarget(
      "/docs/build/harnesses/configuration",
      "#authentication-1",
    ),
  ).toBe("/docs/build/harnesses/opencode#authentication");
  expect(
    sectionRedirectTarget(
      "/docs/interact/mobile",
      "#managed-configuration-org-preset-servers",
    ),
  ).toBe(
    "/docs/deploy/managed-device-configuration#managed-configuration-org-preset-servers",
  );
  expect(sectionRedirectTarget("/docs/interact/desktop", "#keys")).toBe(
    "/docs/deploy/managed-device-configuration#keys",
  );
  expect(
    sectionRedirectTarget("/docs/interact/mobile", "#deep-links"),
  ).toBeNull();
});
