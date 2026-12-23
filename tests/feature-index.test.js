import { expect, test } from "bun:test";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkMdx from "remark-mdx";
import remarkGfm from "remark-gfm";
import {
  SEED_FILE,
  featureIndexEntries,
  featureIndexRows,
  featuresFile,
  releaseVersions,
} from "../lib/feature-index.mjs";
import { collectHeadings } from "../lib/heading-ids.mjs";
import { convertMdx } from "../scripts/llms/mdx-to-markdown.mjs";
import { docsSections } from "../lib/docs-navigation";
import { productionSiteUrl } from "../lib/site";

const ROOT = process.cwd();
const seed = JSON.parse(readFileSync(path.join(ROOT, SEED_FILE), "utf8"));
const entries = featureIndexEntries();
const parser = unified().use(remarkParse).use(remarkMdx).use(remarkGfm);

// A release post's `##` headings, without their "N. " numbers.
function postSections(root, version) {
  const post = readFileSync(
    path.join(root, "app", "releases", version, "page.mdx"),
    "utf8",
  );
  return new Set(
    [...post.matchAll(/^##\s+(?:\d+\.\s+)?(.+?)\s*$/gm)].map((m) => m[1]),
  );
}

test("every seeded release has a post and no features.json", () => {
  const versions = new Set(releaseVersions());
  for (const { version } of seed.releases) {
    expect(versions.has(version)).toBe(true);
    // features.json replaces the seed for its release; keep one source.
    expect(existsSync(path.join(ROOT, featuresFile(version)))).toBe(false);
  }
  const seeded = seed.releases.map((r) => r.version);
  expect(new Set(seeded).size).toBe(seeded.length);
});

test("seed entries have the documented shape", () => {
  for (const { version, features } of seed.releases) {
    expect(Array.isArray(features)).toBe(true);
    const titles = features.map((f) => f.title);
    expect(new Set(titles).size).toBe(titles.length);
    for (const f of features) {
      const where = `${version} ${f.title}`;
      expect(Object.keys(f).sort(), where).toEqual(
        ["docs", "flag", "section", "title"].sort(),
      );
      expect(typeof f.title, where).toBe("string");
      expect(f.title.trim().length, where).toBeGreaterThan(0);
      expect(f.docs === null || /^\/\S+$/.test(f.docs), where).toBe(true);
      expect(f.flag === null || /^[a-z0-9_]+$/.test(f.flag), where).toBe(true);
      expect(f.section === null || typeof f.section === "string", where).toBe(
        true,
      );
    }
  }
});

test("each entry's section is a heading of its release post", () => {
  for (const e of entries) {
    if (e.section === null) continue;
    expect(postSections(ROOT, e.version).has(e.section), e.title).toBe(true);
  }
});

test("an off-by-default feature appears only when its post announces it", () => {
  for (const e of entries) {
    if (e.flag === null) continue;
    expect(e.section, `${e.version} ${e.title}`).not.toBeNull();
  }
});

test("every docs link is a docs page, and its section exists", () => {
  const pageIds = new Map();
  for (const e of entries) {
    if (e.docs === null) continue;
    const [route, id] = e.docs.split("#");
    const file = path.join(ROOT, "app", ...route.split("/"), "page.mdx");
    expect(existsSync(file), e.docs).toBe(true);
    if (!id) continue;
    if (!pageIds.has(file)) {
      const tree = parser.parse(readFileSync(file, "utf8"));
      pageIds.set(file, collectHeadings(tree).ids);
    }
    expect(pageIds.get(file).has(id), e.docs).toBe(true);
  }
});

test("rows come newest release first", () => {
  const order = releaseVersions();
  const seen = featureIndexRows().map((r) => order.indexOf(r.version));
  expect(seen).toEqual([...seen].sort((a, b) => a - b));
});

test("the sidebar lists the Feature Index under Get Started", () => {
  const getStarted = docsSections.find((s) => s.title === "Get Started");
  expect(getStarted.pages.some((p) => p.href === "/docs/feature-index")).toBe(
    true,
  );
});

test("the Markdown version lists every row", async () => {
  const file = path.join(ROOT, "app/docs/feature-index/page.mdx");
  const { markdown } = await convertMdx({
    source: readFileSync(file, "utf8"),
    file,
    siteUrl: productionSiteUrl,
  });
  expect(markdown).toContain("| Feature | Release | Docs |");
  const rows = featureIndexRows();
  const tableRows = markdown
    .split("\n")
    .filter((l) => l.startsWith("| ") && !l.startsWith("| Feature"))
    .filter((l) => !l.startsWith("| ---"));
  expect(tableRows.length).toBe(rows.length);
});

// A scratch site: one release with features.json, one seeded.
function scratchSite() {
  const root = mkdtempSync(path.join(tmpdir(), "feature-index-"));
  const post = (version, sections) => {
    const dir = path.join(root, "app", "releases", version);
    mkdirSync(dir, { recursive: true });
    writeFileSync(
      path.join(dir, "page.mdx"),
      `# v${version}\n\n${sections.map((s, i) => `## ${i + 1}. ${s}\n\nText.\n`).join("\n")}`,
    );
    return dir;
  };
  const docs = path.join(root, "app", "docs", "thing");
  mkdirSync(docs, { recursive: true });
  writeFileSync(path.join(docs, "page.mdx"), "# Thing\n\n## Turn it on\n");
  writeFileSync(
    path.join(post("2.0.0", ["New thing"]), "features.json"),
    JSON.stringify({
      version: "2.0.0",
      date: "2026-12-30",
      post: "/releases/2.0.0",
      features: [
        {
          title: "New thing",
          docs: "/docs/thing#turn-it-on",
          flag: "new_thing",
          prs: [1],
        },
      ],
    }),
  );
  post("1.0.0", ["Old thing"]);
  mkdirSync(path.join(root, "lib"));
  writeFileSync(
    path.join(root, SEED_FILE),
    JSON.stringify({
      releases: [
        {
          version: "1.0.0",
          features: [
            {
              title: "Old thing",
              docs: "/docs/thing",
              flag: null,
              section: "Old thing",
            },
          ],
        },
      ],
    }),
  );
  return root;
}

test("features.json feeds new releases and the seed older ones", () => {
  const root = scratchSite();
  expect(featureIndexRows(root)).toEqual([
    {
      version: "2.0.0",
      post: "/releases/2.0.0",
      title: "New thing",
      docs: "/docs/thing#turn-it-on",
      docsLabel: "Thing › Turn it on",
      flag: "new_thing",
    },
    {
      version: "1.0.0",
      post: "/releases/1.0.0",
      title: "Old thing",
      docs: "/docs/thing",
      docsLabel: "Thing",
      flag: null,
    },
  ]);
  const [fromRelease] = featureIndexEntries(root);
  expect(fromRelease.source).toBe(featuresFile("2.0.0"));
  expect(postSections(root, "2.0.0").has(fromRelease.section)).toBe(true);
});
