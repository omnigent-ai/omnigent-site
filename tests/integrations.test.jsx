import { expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import IntegrationsGrid from "../components/IntegrationsGrid";
import { FEATURED_INTEGRATION_COUNT, integrations } from "../lib/integrations";

const root = join(import.meta.dir, "..");
const LOGO_BASES = ["on-site", "official", "permission", "icon-set"];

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

test("only the featured rows show before See more", () => {
  const html = renderToStaticMarkup(<IntegrationsGrid />);
  const [visible, hidden] = html.split("<details");
  expect(visible.match(/<li>/g)).toHaveLength(FEATURED_INTEGRATION_COUNT);
  expect(hidden.match(/<li>/g)).toHaveLength(
    integrations.length - FEATURED_INTEGRATION_COUNT,
  );
  expect(new Set(integrations.map((i) => i.name)).size).toBe(
    integrations.length,
  );
});
