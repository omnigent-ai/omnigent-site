import { expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import IntegrationsGrid from "../components/IntegrationsGrid";
import { gateways, providerKeys } from "../lib/docs-component-data";
import { FEATURED_ROWS, GRID_COLUMNS, integrations } from "../lib/integrations";

const root = join(import.meta.dir, "..");
const LOGO_BASES = ["existing", "official", "permission", "icon-set"];

// Same rule as components/HeadingAnchors.js, which assigns ids to h1-h3 only.
const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();

function docsPageSource(path) {
  for (const file of ["page.mdx", "page.js"]) {
    const full = join(root, "app", path, file);
    if (existsSync(full)) return readFileSync(full, "utf8");
  }
  return null;
}

test("every integration links to an existing docs page and heading", () => {
  for (const { name, href } of integrations) {
    const [path, anchor] = href.split("#");
    const source = docsPageSource(path);
    expect(source, `${name}: ${path}`).not.toBeNull();
    if (anchor) {
      const ids = [...source.matchAll(/^#{1,3} (.+)$/gm)].map((m) =>
        slugify(m[1].replace(/`/g, "")),
      );
      expect(ids, `${name}: #${anchor}`).toContain(anchor);
    }
  }
});

test("a logo is shown only with a recorded basis and an existing file", () => {
  for (const { name, logo, logoBasis } of integrations) {
    if (!logo) {
      expect(logoBasis, name).toBeUndefined();
      continue;
    }
    expect(LOGO_BASES, name).toContain(logoBasis);
    expect(existsSync(join(root, "public", logo)), `${name}: ${logo}`).toBe(
      true,
    );
  }
});

test("the grid renders one linked tile per integration", () => {
  const html = renderToStaticMarkup(<IntegrationsGrid />);
  for (const { name, href } of integrations) {
    expect(html).toContain(`href="${href}"`);
    expect(html).toContain(`>${name}</span>`);
  }
  expect(html.match(/<li>/g)).toHaveLength(integrations.length);
});

test("every tile renders in one list, with a See all toggle", () => {
  const html = renderToStaticMarkup(<IntegrationsGrid />);
  expect(html.match(/<ul/g)).toHaveLength(1);
  expect(html.match(/<li>/g)).toHaveLength(integrations.length);
  expect(html).toContain(`See all ${integrations.length}`);
  expect(new Set(integrations.map((i) => i.name)).size).toBe(
    integrations.length,
  );
});

// Top-level CSS blocks as [prelude, body], so a rule can be checked inside
// the media query it belongs to.
const topLevelBlocks = (css) => {
  const blocks = [];
  let depth = 0;
  let start = 0;
  let open = 0;
  const text = css.replace(/\/\*[\s\S]*?\*\//g, "");
  for (let i = 0; i < text.length; i++) {
    if (text[i] === "{") {
      if (depth === 0) open = i;
      depth++;
    } else if (text[i] === "}") {
      depth--;
      if (depth === 0) {
        blocks.push([text.slice(start, open).trim(), text.slice(open + 1, i)]);
        start = i + 1;
      }
    }
  }
  return blocks;
};

// The collapsed grid must be FEATURED_ROWS full rows at every width, so for
// each GRID_COLUMNS breakpoint the CSS must set that column count and hide
// every tile past FEATURED_ROWS rows.
test("CSS shows exactly FEATURED_ROWS full rows at each column count", () => {
  const css = readFileSync(
    join(root, "components/IntegrationsGrid.module.css"),
    "utf8",
  );
  const blocks = topLevelBlocks(css);
  const hidePast = (n) =>
    new RegExp(
      `:not\\(:has\\(\\.more\\[open\\]\\)\\) \\.grid > li:nth-child\\(n \\+ ${n + 1}\\) \\{\\s*display: none;`,
    );
  expect(css).not.toMatch(/auto-fill|auto-fit/);
  for (const { minWidth, columns } of GRID_COLUMNS) {
    const visible = FEATURED_ROWS * columns;
    if (minWidth === 0) {
      const grid = blocks.find(([prelude]) => prelude === ".grid");
      expect(grid[1]).toContain(`--cols: ${columns};`);
      expect(
        blocks.some(([prelude, body]) =>
          hidePast(visible).test(`${prelude} {${body}`),
        ),
        `hide past ${visible} by default`,
      ).toBe(true);
      continue;
    }
    const media = blocks
      .filter(([prelude]) => prelude === `@media (min-width: ${minWidth}px)`)
      .map(([, body]) => body)
      .join("\n");
    expect(media, `@media ${minWidth}px`).toMatch(
      new RegExp(`\\.grid \\{\\s*--cols: ${columns};`),
    );
    expect(media, `hide past ${visible} at ${minWidth}px`).toMatch(
      hidePast(visible),
    );
  }
  expect(integrations.length).toBeGreaterThanOrEqual(
    FEATURED_ROWS * GRID_COLUMNS.at(-1).columns,
  );
});

// Docs inventories the grid must cover. Names differ slightly between the docs
// and the tiles, so ALIASES maps a docs name to its tile.
const ALIASES = {
  Copilot: "GitHub Copilot",
  Kimi: "Kimi Code",
  OpenShell: "NVIDIA OpenShell",
  "HashiCorp Vault Transit": "HashiCorp Vault",
  "Postgres (recommended)": "PostgreSQL",
  "Databricks Unity AI Gateway": "Databricks",
  "TGI (Hugging Face)": "Hugging Face TGI",
  google: "Google Search",
};
const docs = (path) => docsPageSource(path);
const firstColumn = (section) =>
  [...section.matchAll(/^\| \**([^|*]+?)\** +\|/gm)]
    .map((m) => m[1].trim())
    .filter((name) => !/^(-+|Harness|Platform|Backend)$/.test(name));
const between = (text, start, end) =>
  text.slice(text.indexOf(start), end ? text.indexOf(end) : undefined);
const headings = (text, level) =>
  [...text.matchAll(new RegExp(`^${"#".repeat(level)} (.+)$`, "gm"))].map((m) =>
    m[1].trim(),
  );

test("every documented integration has a tile", () => {
  const harnessPage = docs("/docs/build/harnesses/supported");
  const documented = [
    ...firstColumn(between(harnessPage, "## Harnesses")),
    ...headings(docs("/docs/reference/configuration/cloud-sandbox"), 2).filter(
      (h) =>
        !/^(Common settings|Host token expiry|Git clone options|Default sandbox profile|Native harness bridge servers|Host configuration)$/.test(
          h,
        ),
    ),
    ...headings(docs("/docs/deploy/credential-store"), 2).filter(
      (h) => !/^(Choosing a backend|Reading and rotation)$/.test(h),
    ),
    ...headings(docs("/docs/deploy/database"), 2).filter(
      (h) => !/^(Comparison|First boot|Connection pool)$/.test(h),
    ),
    ...firstColumn(
      between(
        docs("/docs/deploy/overview"),
        "### Cloud platforms",
        "**Railway & Render.**",
      ),
    ),
    ...[
      ...between(
        docs("/docs/build/tools"),
        "### `web_search`",
        "#### Keenable",
      ).matchAll(/^\| `([a-z]+)` \|/gm),
    ].map((m) => m[1]),
    ...providerKeys.map((p) => p.name),
    ...gateways.map((g) => g.name),
  ];
  const tiles = new Set(integrations.map((i) => i.name.toLowerCase()));
  const missing = documented
    .map((name) => ALIASES[name] ?? name)
    .filter((name) => !tiles.has(name.toLowerCase()));
  expect(missing).toEqual([]);
});

test("logo SVGs are static artwork", () => {
  for (const { name, logo } of integrations) {
    if (!logo?.endsWith(".svg")) continue;
    const svg = readFileSync(join(root, "public", logo), "utf8");
    expect(svg, name).not.toMatch(
      /<script|<foreignObject|<image|\son[a-z]+=|href="(https?:|\/\/)/i,
    );
  }
});
