// Builds the Pagefind search index from the statically prerendered docs HTML.
//
// Runs after `next build`. The site is server-rendered on Vercel (the
// redirects/rewrites in next.config.mjs rule out a full static export), but all
// docs and quickstart routes are prerendered to HTML under .next/server/app, so
// we feed those files to Pagefind's Node indexing API and write the resulting
// index into public/pagefind, where it is served as a static asset.
//
// Only the article content is indexed: the docs/quickstart layouts mark their
// <article> with data-pagefind-body, so nav, sidebar, and search UI are skipped.

import { readFile } from "node:fs/promises";
import path from "node:path";
import * as pagefind from "pagefind";
import { fileToUrl, searchHtmlFiles } from "../lib/search-files.mjs";

const APP_DIR = path.join(".next", "server", "app");
const OUTPUT_DIR = path.join("public", "pagefind");

async function main() {
  const files = await searchHtmlFiles(APP_DIR);

  if (files.length === 0) {
    console.error(
      "search index: no prerendered HTML found under " +
        APP_DIR +
        " — run `next build` first.",
    );
    process.exit(1);
  }

  const { index } = await pagefind.createIndex();

  for (const file of files) {
    const content = await readFile(file, "utf8");
    await index.addHTMLFile({ url: fileToUrl(APP_DIR, file), content });
  }

  await index.writeFiles({ outputPath: OUTPUT_DIR });
  await pagefind.close();

  console.log(`search index: indexed ${files.length} pages -> ${OUTPUT_DIR}`);
}

main().catch((err) => {
  console.error("search index: failed", err);
  process.exit(1);
});
