import { afterAll, beforeAll, expect, test } from "bun:test";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileToUrl, searchHtmlFiles } from "../lib/search-files.mjs";

let appDir;

beforeAll(async () => {
  appDir = await mkdtemp(path.join(tmpdir(), "search-files-"));
  const files = [
    "docs.html",
    "docs/collaborate.html",
    "docs/build/harnesses/index.html",
    "docs/build/harnesses/supported.html",
    "quickstart/install.html",
    "blog/some-post.html",
    "docs.rsc",
  ];
  for (const f of files) {
    await mkdir(path.dirname(path.join(appDir, f)), { recursive: true });
    await writeFile(path.join(appDir, f), "<html></html>");
  }
});

afterAll(async () => {
  await rm(appDir, { recursive: true, force: true });
});

test("the search index covers each prefix's root page, including /docs", async () => {
  const urls = (await searchHtmlFiles(appDir))
    .map((f) => fileToUrl(appDir, f))
    .sort();
  expect(urls).toEqual([
    "/docs",
    "/docs/build/harnesses",
    "/docs/build/harnesses/supported",
    "/docs/collaborate",
    "/quickstart/install",
  ]);
});
