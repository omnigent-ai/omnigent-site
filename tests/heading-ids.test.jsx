import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import { renderToStaticMarkup } from "react-dom/server";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkMdx from "remark-mdx";
import remarkGfm from "remark-gfm";
import {
  collectHeadings,
  remarkHeadingIds,
  slugify,
} from "../lib/heading-ids.mjs";
import { docsSections } from "../lib/docs-navigation";
import { discoverPages } from "../lib/routes";
import nextConfig from "../next.config.mjs";

const parser = unified().use(remarkParse).use(remarkMdx).use(remarkGfm);
const idsOf = (source) => collectHeadings(parser.parse(source)).ids;

async function render(source) {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkGfm, remarkHeadingIds],
  });
  return renderToStaticMarkup(<Content />);
}

test("slugs match the rule the client used before ids were server-rendered", () => {
  expect(slugify("Side chats with `/side`")).toBe("side-chats-with-side");
  expect(slugify("Models & Credentials")).toBe("models-credentials");
  expect(slugify("1. Start your coding agent")).toBe(
    "1-start-your-coding-agent",
  );
});

test("headings get ids in the server-rendered HTML", async () => {
  const html = await render(
    [
      "# Web UI",
      "## Side chats with `/side`",
      "### Nested agents",
      "## Side chats with `/side`",
      '<h3 id="custom-id">Custom</h3>',
      "<h3>JSX heading</h3>",
    ].join("\n\n"),
  );
  expect(html).toContain('<h1 id="web-ui">');
  expect(html).toContain('<h2 id="side-chats-with-side">');
  expect(html).toContain('<h3 id="nested-agents">');
  // A repeated heading gets its own id instead of sharing the first one's.
  expect(html).toContain('<h2 id="side-chats-with-side-1">');
  expect(html).toContain('<h3 id="custom-id">');
  expect(html).toContain('<h3 id="jsx-heading">');
});

test("an id written in the source is never reused by a generated slug", () => {
  const ids = idsOf('## Setup\n\n<h3 id="setup">Other</h3>\n');
  expect([...ids].sort()).toEqual(["setup", "setup-1"]);
});

test("next.config.mjs renders MDX with the heading-id plugin", () => {
  const source = readFileSync("next.config.mjs", "utf8");
  expect(source).toMatch(/remarkPlugins: \[[^\]]*\bremarkHeadingIds\b/);
});

test("every sidebar section link points at a heading on its page", () => {
  const files = new Map(
    discoverPages().map(({ route, file }) => [route, file]),
  );
  const links = docsSections.flatMap((section) =>
    [
      ...(section.pages ?? []),
      ...(section.subsections ?? []).flatMap((sub) => sub.pages ?? []),
    ].filter(({ href }) => href.includes("#")),
  );
  // The restructure makes every sidebar row a page, so today this list is
  // empty (tests/docs-navigation.test.jsx asserts that). The check stays in
  // case a section link comes back.
  for (const { href } of links) {
    const [route, id] = href.split("#");
    const ids = idsOf(readFileSync(files.get(route), "utf8"));
    expect(ids.has(id), href).toBe(true);
  }
});

test("each docs redirect has a matching .md redirect", async () => {
  const redirects = await nextConfig.redirects();
  const md = new Map(
    redirects
      .filter(({ source }) => source.endsWith(".md"))
      .map(({ source, destination }) => [source, destination]),
  );
  const docs = redirects.filter(
    ({ source, destination }) =>
      !source.endsWith(".md") &&
      /^\/(docs|quickstart)\//.test(source) &&
      /^\/(docs|quickstart)\//.test(destination),
  );
  expect(docs.length).toBeGreaterThan(0);
  for (const { source, destination } of docs) {
    expect(md.get(`${source}.md`)).toBe(`${destination.split("#")[0]}.md`);
  }
});
