import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { buildLlmsFiles } from "../scripts/generate-llms-files.mjs";
import { markdownUrlFor } from "../lib/markdown-url";
import DocsTitle, { CopyAsMenu, copyMarkdown } from "../components/CopyAsMenu";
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

// Runs fn with stubbed fetch, clipboard and ClipboardItem, and collects any
// unhandled rejections raised while it runs and shortly after.
async function withBrowserStubs({ fetchImpl, clipboard, clipboardItem }, fn) {
  const saved = {
    fetch: globalThis.fetch,
    ClipboardItem: globalThis.ClipboardItem,
    clipboard: Object.getOwnPropertyDescriptor(navigator, "clipboard"),
  };
  const unhandled = [];
  const onUnhandled = (reason) => unhandled.push(reason);
  process.on("unhandledRejection", onUnhandled);
  globalThis.fetch = fetchImpl;
  if (clipboardItem) globalThis.ClipboardItem = clipboardItem;
  else delete globalThis.ClipboardItem;
  Object.defineProperty(navigator, "clipboard", {
    value: clipboard,
    configurable: true,
  });
  try {
    const outcome = await fn().then(
      () => ({ ok: true }),
      (error) => ({ ok: false, error }),
    );
    await new Promise((resolve) => setTimeout(resolve, 50));
    return { outcome, unhandled };
  } finally {
    process.off("unhandledRejection", onUnhandled);
    globalThis.fetch = saved.fetch;
    if (saved.ClipboardItem) globalThis.ClipboardItem = saved.ClipboardItem;
    else delete globalThis.ClipboardItem;
    if (saved.clipboard) {
      Object.defineProperty(navigator, "clipboard", saved.clipboard);
    } else delete navigator.clipboard;
  }
}

const failAfterTick = () =>
  new Promise((_, reject) =>
    setTimeout(() => reject(new TypeError("Failed to fetch")), 5),
  );

test("a failed .md fetch while the clipboard refuses the item rejects only through the copy", async () => {
  const writes = [];
  const { outcome, unhandled } = await withBrowserStubs(
    {
      fetchImpl: failAfterTick,
      // A browser that refuses the pending item without reading its blob.
      clipboard: {
        write: () => Promise.reject(new Error("NotAllowedError")),
        writeText: (text) => writes.push(text),
      },
      clipboardItem: class {
        constructor(items) {
          this.items = items;
        }
      },
    },
    () => copyMarkdown("/docs/omnibox.md"),
  );
  expect(outcome.ok).toBe(false);
  expect(outcome.error.message).toBe("Failed to fetch");
  expect(writes).toEqual([]);
  expect(unhandled).toEqual([]);
});

test("a non-OK .md response rejects the copy on the writeText path", async () => {
  let fetches = 0;
  const { outcome, unhandled } = await withBrowserStubs(
    {
      fetchImpl: async () => {
        fetches += 1;
        return { ok: false, status: 404, text: async () => "" };
      },
      clipboard: { writeText: async () => {} },
    },
    () => copyMarkdown("/docs/missing.md"),
  );
  expect(outcome.ok).toBe(false);
  expect(outcome.error.message).toBe("/docs/missing.md: HTTP 404");
  expect(fetches).toBe(1);
  expect(unhandled).toEqual([]);
});

test("a refused item falls back to writeText without fetching the page twice", async () => {
  let fetches = 0;
  const writes = [];
  const { outcome, unhandled } = await withBrowserStubs(
    {
      fetchImpl: async () => {
        fetches += 1;
        return { ok: true, status: 200, text: async () => "# Omnibox\n" };
      },
      clipboard: {
        write: () => Promise.reject(new Error("NotAllowedError")),
        writeText: async (text) => writes.push(text),
      },
      clipboardItem: class {
        constructor(items) {
          this.items = items;
        }
      },
    },
    () => copyMarkdown("/docs/omnibox.md"),
  );
  expect(outcome.ok).toBe(true);
  expect(writes).toEqual(["# Omnibox\n"]);
  expect(fetches).toBe(1);
  expect(unhandled).toEqual([]);
});
