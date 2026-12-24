// Finds the prerendered HTML pages the Pagefind search index covers, and the
// URL each one serves. Used by scripts/build-search-index.mjs.

import { readdir, stat } from "node:fs/promises";
import path from "node:path";

// Route prefixes whose prerendered HTML should be searchable.
export const SEARCH_PREFIXES = ["docs", "quickstart"];

async function htmlFilesUnder(dir) {
  const out = [];
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return out; // prefix not present in this build
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...(await htmlFilesUnder(full)));
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      out.push(full);
    }
  }
  return out;
}

async function isFile(file) {
  try {
    return (await stat(file)).isFile();
  } catch {
    return false;
  }
}

// Each prefix's own page (for example /docs, the Introduction) prerenders to
// <prefix>.html beside the <prefix>/ directory, so check for it too.
export async function searchHtmlFiles(appDir, prefixes = SEARCH_PREFIXES) {
  const files = [];
  for (const p of prefixes) {
    const root = path.join(appDir, p + ".html");
    if (await isFile(root)) files.push(root);
    files.push(...(await htmlFilesUnder(path.join(appDir, p))));
  }
  return files;
}

// .next/server/app/docs/collaborate.html -> /docs/collaborate
// .next/server/app/docs.html -> /docs
export function fileToUrl(appDir, file) {
  const rel = path.relative(appDir, file).replace(/\\/g, "/");
  return "/" + rel.replace(/\.html$/, "").replace(/\/index$/, "");
}
