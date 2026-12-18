import { expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import UsersStrip from "../components/UsersStrip";
import { users } from "../lib/users";

const root = join(import.meta.dir, "..");

test("the strip lists exactly the companies approved for omnigent.ai", () => {
  expect(users.map((u) => u.name)).toEqual([
    "Datadog",
    "TruGreen",
    "VaultSpeed",
    "TensorScale",
  ]);
});

test("every logo has a recorded basis, an existing file, and safe SVG", () => {
  for (const { name, logo, logoBasis } of users) {
    if (!logo) {
      expect(logoBasis, name).toBeUndefined();
      continue;
    }
    expect(
      ["official", "customer-story", "supplied", "icon-set"],
      name,
    ).toContain(logoBasis);
    const file = join(root, "public", logo);
    expect(existsSync(file), `${name}: ${logo}`).toBe(true);
    if (logo.endsWith(".svg")) {
      expect(readFileSync(file, "utf8"), name).not.toMatch(
        /<script|<foreignObject|<image|\son[a-z]+=|href="(https?:|\/\/)/i,
      );
    }
  }
});

test("every company is named in text, with or without a logo", () => {
  const html = renderToStaticMarkup(<UsersStrip />);
  for (const { name } of users)
    expect(html).toMatch(new RegExp(`>\\s*${name}\\s*</span>`));
  expect(html.match(/<li[ >]/g)).toHaveLength(users.length);
  expect(html).not.toContain("<h2");
});

test("all four companies show a logo", () => {
  const html = renderToStaticMarkup(<UsersStrip />);
  const items = html.split("<li").slice(1);
  const withLogo = users
    .filter((_, i) => items[i].includes("<img"))
    .map((u) => u.name);
  expect(withLogo).toEqual([
    "Datadog",
    "TruGreen",
    "VaultSpeed",
    "TensorScale",
  ]);
});
