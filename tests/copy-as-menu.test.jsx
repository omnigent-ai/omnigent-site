import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { buildLlmsFiles } from "../scripts/generate-llms-files.mjs";
import { markdownUrlFor } from "../lib/markdown-url";
import DocsTitle, { CopyAsMenu } from "../components/CopyAsMenu";
import { useMDXComponents } from "../mdx-components";

test("markdownUrlFor gives the .md URL of docs and quickstart routes only", () => {
  expect(markdownUrlFor("/docs")).toBe("/docs.md");
  expect(markdownUrlFor("/docs/omnibox")).toBe("/docs/omnibox.md");
  expect(markdownUrlFor("/docs/omnibox/")).toBe("/docs/omnibox.md");
  expect(markdownUrlFor("/quickstart/install")).toBe("/quickstart/install.md");
  for (const route of ["/", "/blog/launch", "/releases/0.27.0", "/docsx", ""]) {
    expect(markdownUrlFor(route)).toBeNull();
  }
  expect(markdownUrlFor(null)).toBeNull();
});

// The menu's link must point at a file the generator really writes, and pages
// the generator gives no Markdown version must get no menu link.
test("the menu links every docs page to the .md file the generator writes", async () => {
  const { pages } = await buildLlmsFiles();
  const markdownPages = pages.filter(
    (page) => page.kind === "docs" && page.markdown !== null,
  );
  expect(markdownPages.length).toBeGreaterThan(50);
  for (const page of markdownPages) {
    expect(markdownUrlFor(page.href)).toBe(`${page.href}.md`);
  }
  for (const page of pages.filter(({ kind }) =>
    ["blog", "release", "answer"].includes(kind),
  )) {
    expect(markdownUrlFor(page.href)).toBeNull();
  }
}, 60000);

test("the menu's View raw Markdown link is a real link in the server HTML", () => {
  const html = renderToStaticMarkup(
    <CopyAsMenu markdownHref="/docs/omnibox.md" />,
  );
  expect(html).toContain('href="/docs/omnibox.md"');
  expect(html).toMatch(/<a class="copy-as-item" href="\/docs\/omnibox\.md"/);
  expect(html).toContain("View raw Markdown");
  expect(html).toContain("Copy Markdown");
  // Collapsed by default, with the trigger pointing at the hidden panel.
  const controls = html.match(/aria-controls="([^"]+)"/)[1];
  expect(html).toContain('aria-expanded="false"');
  expect(html).toMatch(
    new RegExp(`<div id="${controls}" class="copy-as-panel" hidden=""`),
  );
  // Kept out of the search index, so page excerpts don't start with it.
  expect(html).toContain('data-pagefind-ignore="all"');
});

test("MDX pages render their h1 through the Copy as title", () => {
  expect(useMDXComponents({}).h1).toBe(DocsTitle);
});
