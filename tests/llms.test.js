import { expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { buildLlmsFiles } from "../scripts/generate-llms-files.mjs";
import {
  convertMdx,
  MdxConversionError,
} from "../scripts/llms/mdx-to-markdown.mjs";
import { discoverPages } from "../lib/routes";
import { getBlogPosts } from "../lib/blog";
import { getReleases } from "../lib/releases";
import { productionSiteUrl } from "../lib/site";
import { answers, answerPath } from "../lib/answers";
import { docsSections, docsPages } from "../lib/docs-navigation";
import { DESKTOP_DOWNLOADS } from "../components/links";

const { llmsTxt, llmsFullTxt, pages, warnings } = await buildLlmsFiles();

// Everything outside fenced code blocks (``` or longer fences).
function proseOnly(text) {
  const out = [];
  let fence = null;
  for (const line of text.split("\n")) {
    const match = line.match(/^\s*(`{3,})/);
    if (fence) {
      if (match && match[1].length >= fence.length) fence = null;
    } else if (match) {
      fence = match[1];
    } else {
      out.push(line);
    }
  }
  return out.join("\n");
}

const docRoutes = discoverPages()
  .filter(
    ({ route, file }) =>
      file.endsWith(".mdx") &&
      (route.startsWith("/quickstart/") || route.startsWith("/docs/")),
  )
  .map(({ route }) => route);

test("every quickstart and docs page is discovered without a hand-kept list", () => {
  expect(docRoutes.length).toBeGreaterThan(40);
  for (const route of docRoutes) {
    expect(llmsTxt).toContain(`](${productionSiteUrl}${route}.md)`);
    expect(llmsFullTxt).toContain(`\n## ${productionSiteUrl}${route}\n`);
  }
});

// The docs part of llms.txt: everything before the Answers group.
const docsPart = llmsTxt.slice(0, llmsTxt.indexOf("\n## Answers\n"));

test("llms.txt groups docs pages by sidebar section, in sidebar order", () => {
  const groups = [...docsPart.matchAll(/^## (.+)$/gm)].map(
    ([, title]) => title,
  );
  expect(groups).toEqual(docsSections.map(({ title }) => title));
  const linked = [...docsPart.matchAll(/^- \[[^\]]+\]\(([^)]+)\)/gm)].map(
    ([, url]) => url.slice(productionSiteUrl.length).replace(/\.md$/, ""),
  );
  expect(linked).toEqual(docsPages.map(({ href }) => href));
});

test("each docs line carries the page's section names", () => {
  const webUi = docsPart
    .split("\n")
    .find((line) =>
      line.includes(`(${productionSiteUrl}/docs/interact/web-ui.md)`),
    );
  expect(webUi).toBeDefined();
  expect(webUi).toContain("Browser-first mode");
  // H2s and H3s, so features documented as a section are findable by name.
  const shortcuts = docsPart
    .split("\n")
    .find((line) =>
      line.includes(
        `(${productionSiteUrl}/docs/workspace/keyboard-shortcuts.md)`,
      ),
    );
  for (const name of ["Platform-aware modifiers", "Switch recent sessions"]) {
    expect(shortcuts).toContain(name);
  }
  // A section moved to its own page is listed on that page's line.
  const nested = docsPart
    .split("\n")
    .find((line) =>
      line.includes(`(${productionSiteUrl}/docs/multi-ai/nested-agents.md)`),
    );
  expect(nested).toContain("Nested Agents");
  expect(nested).toContain("Switching nested agents from the session title");
  expect(webUi).not.toContain("Nested agents");
  for (const name of ["Canvas", "Inbox", "Side chats"]) {
    expect(webUi).not.toContain(name);
  }
  expect(webUi).toMatch(/ Sections: [^\n]+\.$/);
  const names = webUi.split(" Sections: ")[1].slice(0, -1).split("; ");
  expect(new Set(names).size).toBe(names.length);
});

test("generic headings like Next steps aren't listed as section names", () => {
  const sectionLists = docsPart
    .split("\n")
    .filter((line) => line.includes(" Sections: "))
    .map((line) => line.split(" Sections: ")[1].slice(0, -1).split("; "));
  for (const names of sectionLists) {
    for (const generic of ["Next steps", "What's next", "Related"]) {
      expect(names).not.toContain(generic);
    }
  }
  const harnesses = docsPart
    .split("\n")
    .find((line) =>
      line.includes(`(${productionSiteUrl}/docs/build/harnesses.md)`),
    );
  expect(harnesses).toBeDefined();
  expect(harnesses).not.toContain("Sections:");
});

test("a sidebar page that isn't MDX keeps its HTML link and description", () => {
  expect(docsPart).toContain(
    `- [REST API](${productionSiteUrl}/reference): REST API reference for the Omnigent server`,
  );
});

test("blog posts and releases are in llms-full.txt, with releases summarized in llms.txt", () => {
  for (const post of getBlogPosts()) {
    expect(llmsTxt).toContain(`](${productionSiteUrl}${post.href})`);
    expect(llmsFullTxt).toContain(`\n## ${productionSiteUrl}${post.href}\n`);
  }
  for (const release of getReleases()) {
    expect(llmsTxt).toContain(`](${productionSiteUrl}${release.href})`);
    expect(llmsFullTxt).toContain(`\n## ${productionSiteUrl}${release.href}\n`);
  }
  const nonMdxSidebarPages = docsPages.filter(
    ({ href }) => !docRoutes.includes(href),
  );
  expect(pages.length).toBe(
    docRoutes.length +
      nonMdxSidebarPages.length +
      answers.length +
      getBlogPosts().length +
      getReleases().length,
  );
});

test("release summaries use the shared descriptions, including acceptable fallbacks", () => {
  for (const release of getReleases()) {
    const page = pages.find((page) => page.href === release.href);
    expect(page.description).toBe(release.description);
  }
  for (const release of getReleases().slice(0, 5)) {
    const line = llmsTxt
      .split("\n")
      .find((line) => line.includes(`](${productionSiteUrl}${release.href})`));
    expect(line).toContain(release.description.slice(0, 60));
  }
});

test("llms.txt stays short while llms-full.txt carries the full text", () => {
  // Every docs line carries its description and section names, so the index
  // grows with the docs. 80,000 characters (about 20,000 tokens) leaves room
  // for several releases; past that, split llms.txt by section instead of
  // trimming descriptions or section names.
  expect(llmsTxt.length).toBeLessThan(80_000);
  expect(llmsFullTxt.length).toBeGreaterThan(llmsTxt.length * 10);
});

test("current content converts with no unmapped components", () => {
  expect(warnings).toEqual([]);
});

test("code keeps <placeholder> text intact", () => {
  expect(llmsFullTxt).toContain('omni login "<server-url>"');
  expect(llmsFullTxt).toContain('"client_id=<client-id>"');
  // Inline code too, not only fences.
  const source = readFileSync("app/docs/programmatic/page.mdx", "utf8");
  for (const placeholder of ["<server-url>", "<username>", "<host-name>"]) {
    expect(source).toContain(placeholder);
    expect(llmsFullTxt).toContain(placeholder);
  }
});

test("no import/export lines, JSX comments, or JSX tags leak outside code", () => {
  const prose = proseOnly(llmsFullTxt);
  // MDX statements, not prose that happens to wrap onto "import path:".
  expect(prose).not.toMatch(/^import\s+[\w{*"'].*(\sfrom\s|["'];?$)/m);
  expect(prose).not.toMatch(/^export\s+(const|default|function|let|var|\{)/m);
  expect(prose).not.toContain("{/*");
  expect(prose).not.toContain("*/}");
  expect(prose).not.toMatch(/\bpageMeta\(/);
  expect(prose).not.toMatch(/\bexport const meta\b/);
  // Inline code may legitimately contain placeholders like `<NAME>`.
  const withoutInlineCode = prose.replace(/`[^`\n]*`/g, "");
  expect(withoutInlineCode).not.toMatch(
    /<\/?(div|span|table|thead|tbody|tr|td|th|details|summary|figure|video|img|[A-Z][A-Za-z]+)[\s>/]/,
  );
  expect(prose).not.toContain("style={{");
  expect(prose).not.toContain("className=");
});

test("blog posts get a heading and no export const meta block", () => {
  const entry = llmsFullTxt
    .split("\n---\n")
    .find((section) =>
      section.includes(`## ${productionSiteUrl}/blog/omnigent-policies\n`),
    );
  expect(entry).toBeDefined();
  expect(entry).toContain(
    "# Allow, ask, deny: contextual policies in Omnigent",
  );
  expect(entry).not.toContain("heroArt");
});

test("component data is expanded from source rather than dropped", () => {
  expect(llmsFullTxt).toContain(
    "curl -fsSL https://omnigent.ai/install.sh | sh",
  );
  expect(llmsFullTxt).toContain("| Provider | Key source |");
  expect(llmsFullTxt).toContain("```mermaid\nsequenceDiagram");
});

test("output is identical across two runs, including separate processes", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "llms-"));
  // A .md left by an earlier run for a page that no longer exists.
  mkdirSync(path.join(dir, "docs", "gone"), { recursive: true });
  writeFileSync(path.join(dir, "docs", "gone", "page.md"), "stale");
  const probe = `
    import { writeLlmsFiles } from "./scripts/generate-llms-files.mjs";
    await writeLlmsFiles(${JSON.stringify(dir)});
  `;
  const result = spawnSync(process.execPath, ["--eval", probe], {
    cwd: new URL("../", import.meta.url),
    encoding: "utf8",
  });
  expect(result.status, result.stderr).toBe(0);
  expect(readFileSync(path.join(dir, "llms.txt"), "utf8")).toBe(llmsTxt);
  expect(readFileSync(path.join(dir, "llms-full.txt"), "utf8")).toBe(
    llmsFullTxt,
  );
  for (const route of docRoutes) {
    const md = readFileSync(path.join(dir, `${route}.md`), "utf8");
    expect(md).toMatch(/^# \S/);
    expect(md.endsWith("\n")).toBe(true);
  }
  expect(existsSync(path.join(dir, "docs", "gone", "page.md"))).toBe(false);
});

test("a page's .md version is the same Markdown llms-full.txt carries", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "llms-md-"));
  const probe = `
    import { writeLlmsFiles } from "./scripts/generate-llms-files.mjs";
    await writeLlmsFiles(${JSON.stringify(dir)});
  `;
  const result = spawnSync(process.execPath, ["--eval", probe], {
    cwd: new URL("../", import.meta.url),
    encoding: "utf8",
  });
  expect(result.status, result.stderr).toBe(0);
  const md = readFileSync(path.join(dir, "docs", "omnibox.md"), "utf8");
  const entry = llmsFullTxt
    .split("\n---\n")
    .find((section) =>
      section.includes(`## ${productionSiteUrl}/docs/omnibox\n`),
    );
  expect(entry).toContain(md.trimEnd());
});

test("every link is absolute and uses the production site URL", () => {
  const prose = proseOnly(llmsTxt) + "\n" + proseOnly(llmsFullTxt);
  // Markdown links/images with a root-relative or site-relative target.
  expect(prose).not.toMatch(/\]\((?!https?:|#|mailto:)[^)\s]*\)/);
  expect(prose).not.toMatch(/\]:\s+\/(?!\/)/);
  expect(llmsTxt).toContain(`(${productionSiteUrl}/llms-full.txt)`);
  expect(llmsTxt).toContain(`(${productionSiteUrl}/sitemap.xml)`);
  expect(llmsFullTxt).toContain(`Source: ${productionSiteUrl}`);
  for (const url of prose.match(
    /https?:\/\/[^\s)>\]]*omnigent\.ai[^\s)>\]]*/g,
  ) ?? []) {
    expect(url.startsWith(productionSiteUrl)).toBe(true);
  }
});

test("generated llms.txt links the Feature notes archive with production identity", () => {
  expect(llmsTxt).toContain(
    `- [Feature notes](${productionSiteUrl}/feature-notes): Short posts spotlighting individual Omnigent features.`,
  );
});

test("canonical answers have one full opener each", () => {
  expect(llmsTxt).toContain(`](${productionSiteUrl}/answers)`);
  expect(llmsFullTxt).toContain(`\n## ${productionSiteUrl}/answers\n`);
  for (const answer of answers) {
    const href = answerPath(answer.id);
    expect(llmsTxt).toContain(`](${productionSiteUrl}${href})`);
    expect(
      llmsFullTxt.split(`\n## ${productionSiteUrl}${href}\n`),
    ).toHaveLength(2);
    expect(llmsFullTxt.split(answer.answer)).toHaveLength(2);
  }
});

test("links whose href is a components/links.js constant keep their URL", async () => {
  const file = "app/docs/example/page.mdx";
  const convert = (source) =>
    convertMdx({ source, file, siteUrl: productionSiteUrl });
  const { markdown } = await convert(
    [
      'import { MACOS_DOWNLOAD_URL, GITHUB_URL } from "@/components/links";',
      'import { WINDOWS_DOWNLOAD_URL } from "../../../components/links";',
      "",
      "<p>",
      "  <a href={MACOS_DOWNLOAD_URL}>Mac</a> · <a href={GITHUB_URL}>GitHub</a>",
      '  · <a href={WINDOWS_DOWNLOAD_URL}>Windows</a> · <a href={"/docs"}>Docs</a>',
      "</p>",
    ].join("\n"),
  );
  expect(markdown).toContain(`[Mac](${productionSiteUrl}/download/mac)`);
  expect(markdown).toContain(
    "[GitHub](https://github.com/omnigent-ai/omnigent)",
  );
  expect(markdown).toContain(
    `[Windows](${productionSiteUrl}/download/windows)`,
  );
  expect(markdown).toContain(`[Docs](${productionSiteUrl}/docs)`);

  // The desktop page's Install table links every build.
  const desktop = pages.find(
    (p) => p.file === "app/docs/interact/desktop/page.mdx",
  );
  for (const build of [
    "mac",
    "mac-x64",
    "linux-deb",
    "linux-appimage",
    "windows",
  ]) {
    expect(desktop.markdown).toContain(
      `(${productionSiteUrl}/download/${build})`,
    );
  }

  // Any other href expression fails loudly instead of dropping the link.
  for (const source of [
    'import { url } from "@/lib/site";\n\n<a href={url}>x</a>',
    "<a href={MISSING_URL}>x</a>",
    'import { GITHUB_URL } from "@/components/links";\n\n<a href={`${GITHUB_URL}/issues`}>x</a>',
    'import { GITHUB_URL } from "@/components/links";\n\n<a href={GITHUB_URL + "/issues"}>x</a>',
  ]) {
    await expect(convert(source)).rejects.toThrow(MdxConversionError);
  }
});

test("Install and Desktop App offer every desktop build in their Markdown", () => {
  expect(DESKTOP_DOWNLOADS.map(({ href }) => href)).toEqual([
    "/download/mac",
    "/download/mac-x64",
    "/download/windows",
    "/download/linux-deb",
    "/download/linux-appimage",
  ]);
  for (const route of ["/quickstart/install", "/docs/interact/desktop"]) {
    const page = pages.find(({ href }) => href === route);
    expect(page).toBeDefined();
    for (const { label, href } of DESKTOP_DOWNLOADS) {
      expect(page.markdown).toContain(
        `[Download for ${label}](${productionSiteUrl}${href})`,
      );
    }
  }
});
