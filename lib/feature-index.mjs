// Data behind the Feature Index (/docs/feature-index): every released feature,
// the release it shipped in, and the docs page or section that explains it.
// JSX-free, so the page, the Markdown export (scripts/llms/mdx-to-markdown.mjs)
// and the tests all read the same rows.
//
// Sources, per release:
//   - app/releases/<x.y.z>/features.json, written by the release automation
//     (omnigent-ai/omnigent .github/workflows/publish-changelog.yml) next to
//     each new release post. One entry per numbered `## N. Title` section of
//     the post: { title, docs, flag, prs }. `docs` is the section's "Learn
//     more" link, the same data the post links from.
//   - lib/feature-index-seed.json, for releases published before
//     features.json existed. Seeded from the docs restructure plan's map of
//     every release to its docs pages, and checked against the docs on main.
//     Entries are { title, docs, flag, section }: `section` is the post's `##`
//     heading the feature is announced under (without its "N. " number), or
//     null for a released feature the post doesn't name.
// A release has one source: features.json, or seed entries, never both.
//
// Keeping it current:
//   - A page or section moves: update its `docs` link here in the same PR.
//     `bun run lint:links` checks every link in both sources.
//   - Docs are written for a feature listed without docs: set its `docs`.
//   - `docs: null` lists the feature with "No docs yet" and its release post.
//
// Release flags (the plan's rule): a feature that is off by default appears
// only once a release post announces it. Its `flag` is the key of the release
// flag that keeps it off by default, shown next to the feature, and its docs
// say how to turn it on. Clear the flag once the feature is on by default.
// A feature
// that is off by default and not announced has no entry at all. The tests
// enforce this: an entry with a flag must come from a section of its post.

import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkMdx from "remark-mdx";
import remarkGfm from "remark-gfm";
import { collectHeadings } from "./heading-ids.mjs";

const VERSION_RE = /^\d+\.\d+\.\d+$/;
export const SEED_FILE = "lib/feature-index-seed.json";
export const featuresFile = (version) =>
  `app/releases/${version}/features.json`;

function compareVersionsDesc(a, b) {
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  for (let i = 0; i < 3; i += 1) {
    if (pa[i] !== pb[i]) return pb[i] - pa[i];
  }
  return 0;
}

const readJson = (root, rel) =>
  JSON.parse(readFileSync(path.join(root, rel), "utf8"));

// Release versions with a post, newest first.
export function releaseVersions(root = process.cwd()) {
  const dir = path.join(root, "app", "releases");
  return readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && VERSION_RE.test(e.name))
    .filter((e) => existsSync(path.join(dir, e.name, "page.mdx")))
    .map((e) => e.name)
    .sort(compareVersionsDesc);
}

// Every entry with where it came from, before docs labels are resolved.
export function featureIndexEntries(root = process.cwd()) {
  const seed = readJson(root, SEED_FILE);
  const seeded = new Map(seed.releases.map((r) => [r.version, r.features]));
  const entries = [];
  for (const version of releaseVersions(root)) {
    const file = featuresFile(version);
    const fromRelease = existsSync(path.join(root, file));
    const features = fromRelease
      ? readJson(root, file).features
      : (seeded.get(version) ?? []);
    for (const f of features) {
      entries.push({
        version,
        post: `/releases/${version}`,
        title: f.title,
        docs: f.docs ?? null,
        flag: f.flag ?? null,
        // features.json entries are the post's sections by construction.
        section: fromRelease ? f.title : (f.section ?? null),
        source: fromRelease ? file : SEED_FILE,
      });
    }
  }
  return entries;
}

// ---- docs labels: "Page title › Section heading" ----------------------------

const parser = unified().use(remarkParse).use(remarkMdx).use(remarkGfm);

function pageFile(root, route) {
  const dir = path.join(root, "app", ...route.split("/").filter(Boolean));
  const file = path.join(dir, "page.mdx");
  return existsSync(file) ? file : null;
}

function pageHeadings(root, route, cache) {
  if (!cache.has(route)) {
    const file = pageFile(root, route);
    cache.set(
      route,
      file
        ? collectHeadings(parser.parse(readFileSync(file, "utf8"))).headings
        : null,
    );
  }
  return cache.get(route);
}

function docsLabel(root, docs, cache) {
  const [route, id] = docs.split("#");
  const headings = pageHeadings(root, route, cache);
  const page = headings?.find((h) => h.depth === 1)?.text ?? route;
  if (!id) return page;
  const section = headings?.find((h) => h.id === id);
  if (!section || section.depth === 1) return page;
  return `${page} › ${section.text}`;
}

/**
 * The Feature Index rows, newest release first, each release in post order:
 * { version, post, title, docs, docsLabel, flag }. `docs` is null for a
 * feature with no docs yet.
 */
export function featureIndexRows(root = process.cwd()) {
  const cache = new Map();
  return featureIndexEntries(root).map(
    ({ version, post, title, docs, flag }) => ({
      version,
      post,
      title,
      docs,
      docsLabel: docs ? docsLabel(root, docs, cache) : null,
      flag,
    }),
  );
}
