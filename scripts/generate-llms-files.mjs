// Generates public/llms.txt, public/llms-full.txt, and a Markdown version of
// every docs page (public/<route>.md, so /docs/omnibox.md sits next to
// /docs/omnibox).
//
// Runs before `next build` (and `next dev`); the outputs are gitignored. See
// docs in the PR that introduced this for the storage decision.
//
// Inclusion rules (nothing here lists individual pages, so a new page.mdx is
// picked up automatically):
//   - every page in the docs sidebar (lib/docs-navigation.js), in sidebar
//     order and grouped by sidebar section, then any app/quickstart/** or
//     app/docs/** page.mdx the sidebar doesn't list
//   - every blog post from getBlogPosts() (lib/blog.js)
//   - every release from getReleases() (lib/releases.js)
//   - shared-data answers from lib/answers.js and their hub
//   - plus the homepage and FAQ summaries below (those pages are JSX, not MDX)
// llms.txt lists each docs page once, linking its .md version, with its
// description and its section names (H2 and H3); blog posts and releases are
// under "Optional". llms-full.txt contains the full text of everything.
//
// Output is deterministic: no timestamps, network, or LLM calls, and a stable
// sort. It fails (non-zero exit) only on real breakage: a missing source file
// or MDX that does not parse.

import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { getBlogPosts } from "../lib/blog.js";
import { getReleases } from "../lib/releases.js";
import { discoverPages } from "../lib/routes.js";
import { productionSiteUrl } from "../lib/site.js";
import { convertMdx } from "./llms/mdx-to-markdown.mjs";
import { answers, answerPath, answerMarkdown } from "../lib/answers.js";
import { docsSections } from "../lib/docs-navigation.js";

const SITE_URL = productionSiteUrl;

// Discovered docs pages the sidebar doesn't list go last, under this heading,
// so llms.txt and llms-full.txt still cover every page.
const UNLISTED_SECTION = "Other docs";
// Headings that say nothing about a page's content. They stay on the page and
// in its .md version but aren't listed as section names in llms.txt.
const GENERIC_SECTIONS = new Set(["next steps", "what's next", "related"]);
// Top-level folders whose MDX pages are docs (listed with section names and
// given a .md version).
const DOCS_ROOTS = ["/quickstart/", "/docs/"];
const RELEASES_LISTED_FIRST = 5; // newest releases get a description in llms.txt

const homepageSummary = `# Omnigent

Omnigent is a common layer over Claude Code, Codex, Pi, and custom agents. It lets teams swap or combine harnesses without rewriting agents, govern them with policies and secure sandboxes, and collaborate in real time on the same live session from terminal, web, desktop, mobile, or API interfaces.

Core capabilities:

- Built-in multi-AI agents, including Polly for coding orchestration and Debby for model debate.
- Custom agents written in YAML with configurable harnesses, models, prompts, skills, tools, and policies.
- Contextual policies for safety, spend caps, model routing, and risk-based escalation.
- Secure sandboxes for any agent: local OS sandboxing on Linux and macOS for filesystem, network, environment, and credential boundaries, or remote cloud sandbox hosts.
- Shared sessions, comments, forks, and multi-device collaboration.
- Deployable shared server with database, authentication, and cloud sandbox host options.`;

const faqSummary = `# FAQ

## What is Omnigent?

Omnigent is a framework that runs AI agents behind one interface. It wraps Claude Code, Codex, and Pi, plus custom agents written in YAML, and gives them a shared server and UI, with configurable sandboxing and policies.

## Which models can I use?

Bring your own API key, Claude or ChatGPT plan, OpenAI- or Anthropic-compatible gateway such as OpenRouter, LiteLLM, Ollama, Azure, or vLLM, or a Databricks workspace.

## How do I run my own agent?

Write a YAML file with a prompt and harness, then run \`omni run\` on it. See the custom agent guide.

## Is it safe to let an agent run on my machine?

Omnigent can run agents in a local OS sandbox or a remote [cloud sandbox](${absolute("/docs/deploy/cloud-sandbox-host")}). On Linux and macOS, the [OS sandbox](${absolute("/docs/omnibox")}) restricts filesystem and network access and brokers credentials without exposing them to the agent. Policies can also pause, block, or cap what an agent does.

## Do I need Databricks?

No. Omnigent is open source and runs on your own machine and models. Databricks is one supported model provider.

## Is it ready for production?

Teams use Omnigent for real work today. It also moves quickly: releases ship often and can include breaking changes, which recent release notes call out. Pin a version and read the release notes before you upgrade.`;

const compare = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

function absolute(href) {
  return new URL(href, `${SITE_URL}/`).toString();
}

function titleCase(segment) {
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

const isDocsRoute = (route) =>
  route === "/docs" || DOCS_ROOTS.some((root) => route.startsWith(root));

// Sidebar pages in sidebar order: each group's pages, then each subsection's
// overview page and its pages. Hash links (`/docs/page#section`) point into a
// page already listed, so they add nothing here.
function sidebarPages() {
  const out = [];
  for (const section of docsSections) {
    const entries = [
      ...(section.pages ?? []),
      ...(section.subsections ?? []).flatMap((sub) => [
        ...(sub.href ? [{ href: sub.href, label: sub.title }] : []),
        ...(sub.pages ?? []),
      ]),
    ];
    for (const { href, label } of entries) {
      if (href.includes("#")) continue;
      if (out.some((page) => page.href === href)) continue;
      out.push({ href, label, section: section.title });
    }
  }
  return out;
}

// Title and description from a JSX page's `export const metadata = {...}`,
// for sidebar pages that aren't MDX (the REST API reference).
function jsPageMeta(file) {
  const source = readFileSync(file, "utf8");
  const block = source.match(/export const metadata = \{([\s\S]*?)\n\};/);
  const field = (name) =>
    block?.[1].match(
      new RegExp(`\\b${name}:\\s*"((?:[^"\\\\]|\\\\.)*)"`),
    )?.[1] ?? null;
  return { title: field("title"), description: field("description") };
}

function truncate(text, max) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const sentence = cut.match(/^(.*[.!?])\s/s);
  return sentence && sentence[1].length > max / 2
    ? sentence[1]
    : `${cut.slice(0, cut.lastIndexOf(" "))}\u2026`;
}

async function loadPage({ href, file, fallbackTitle }) {
  if (!existsSync(file)) {
    throw new Error(`llms: ${href} has no source file at ${file}`);
  }
  const converted = await convertMdx({
    source: readFileSync(file, "utf8"),
    file,
    siteUrl: SITE_URL,
  });
  return {
    href,
    file,
    title: converted.title ?? converted.h1 ?? fallbackTitle,
    description: converted.description ?? converted.firstParagraph ?? "",
    h1: converted.h1,
    // H2 and H3 names, each once: a page that repeats a heading (one
    // "Authentication" per harness) lists it a single time.
    sections: [
      ...new Set(
        converted.headings
          .filter((h) => (h.depth === 2 || h.depth === 3) && !h.inDetails)
          .map((h) => h.text)
          .filter((text) => !GENERIC_SECTIONS.has(text.trim().toLowerCase())),
      ),
    ],
    markdown: converted.markdown,
    warnings: converted.warnings,
  };
}

/**
 * Builds both files in memory.
 * @returns {Promise<{ llmsTxt: string, llmsFullTxt: string, pages: object[] }>}
 */
export async function buildLlmsFiles() {
  // 1. Docs and quickstart: the sidebar's pages in sidebar order, then any
  // docs page.mdx it doesn't list.
  const files = new Map(
    discoverPages().map(({ route, file }) => [route, file]),
  );
  const entries = sidebarPages();
  const listed = new Set(entries.map(({ href }) => href));
  for (const [route, file] of files) {
    if (file.endsWith(".mdx") && isDocsRoute(route) && !listed.has(route)) {
      entries.push({ href: route, label: null, section: UNLISTED_SECTION });
    }
  }
  const docs = [];
  for (const { href, label, section } of entries) {
    const file = files.get(href);
    if (!file) throw new Error(`llms: sidebar link ${href} has no page`);
    if (!file.endsWith(".mdx")) {
      const meta = jsPageMeta(file);
      docs.push({
        href,
        file,
        title: label ?? meta.title,
        description: meta.description ?? "",
        h1: null,
        sections: [],
        markdown: null,
        warnings: [],
        kind: "page",
        section,
      });
      continue;
    }
    const page = await loadPage({
      href,
      file,
      fallbackTitle: label ?? titleCase(href.split("/").at(-1)),
    });
    docs.push({ ...page, kind: "docs", section });
  }

  // 2. Blog posts and releases from their existing discovery helpers.
  const blog = [];
  for (const post of [...getBlogPosts()].sort(
    (a, b) => compare(b.date ?? "", a.date ?? "") || compare(a.slug, b.slug),
  )) {
    const page = await loadPage({
      href: post.href,
      file: `app/blog/${post.slug}/page.mdx`,
      fallbackTitle: post.title,
    });
    blog.push({
      ...page,
      kind: "blog",
      date: post.date,
      category: post.category,
    });
  }
  const releases = [];
  for (const release of getReleases()) {
    const page = await loadPage({
      href: release.href,
      file: `app/releases/${release.version}/page.mdx`,
      fallbackTitle: `v${release.version}`,
    });
    releases.push({
      ...page,
      kind: "release",
      date: release.date,
      version: release.version,
    });
  }

  const answerPages = answers.map((answer) => ({
    href: answerPath(answer.id),
    title: answer.question,
    description: answer.summary,
    h1: answer.question,
    kind: "answer",
    markdown: answerMarkdown(answer, SITE_URL),
    warnings: [],
  }));
  const pages = [...docs, ...answerPages, ...blog, ...releases];
  const warnings = pages.flatMap((page) => page.warnings);
  for (const warning of warnings) console.warn(`llms: warning: ${warning}`);

  return {
    llmsTxt: buildLlmsTxt({ docs, blog, releases, answerPages }),
    llmsFullTxt: buildLlmsFullTxt({ docs, blog, releases, answerPages }),
    pages,
    warnings,
  };
}

function link(page, description = page.description, href = page.href) {
  const text = description
    ? `: ${description.replace(/\s+/g, " ").trim()}`
    : "";
  return `- [${page.title}](${absolute(href)})${text}`;
}

// The .md URL of a docs page, or the page itself when it has no Markdown
// version (a JSX page such as the REST API reference).
const markdownHref = (page) =>
  page.markdown === null ? page.href : `${page.href}.md`;

// One llms.txt line per docs page: its description, then its section names.
function docsLine(page) {
  const parts = [truncate(page.description, 220)];
  if (page.sections.length) {
    parts.push(`Sections: ${page.sections.join("; ")}.`);
  }
  return link(page, parts.filter(Boolean).join(" "), markdownHref(page));
}

function buildLlmsTxt({ docs, blog, releases, answerPages }) {
  const lines = [
    "# Omnigent",
    "",
    "> Omnigent is an open-source meta-harness for AI agents. It provides a common layer over Claude Code, Codex, Pi, and custom agents, with shared sessions, contextual policies, local and cloud sandboxing, model and credential configuration, real-time collaboration, and multiple interfaces.",
    "",
    "Use this file to find the most relevant Omnigent documentation for coding agents, custom agents, deployment, collaboration, policies, sandboxing, and end-user interfaces.",
    "",
    `For a single-file expanded context, use [llms-full.txt](${absolute("/llms-full.txt")}).`,
    "",
  ];

  let current = null;
  for (const page of docs) {
    if (page.section !== current) {
      if (current !== null) lines.push("");
      current = page.section;
      lines.push(`## ${current}`, "");
    }
    lines.push(docsLine(page));
  }
  lines.push("");

  lines.push(
    "## Answers",
    "",
    `- [Answers](${absolute("/answers")}): Browse question-led explanations and practical examples.`,
  );
  for (const page of answerPages) lines.push(link(page));
  lines.push("", "## Optional", "");
  lines.push(
    `- [Homepage](${absolute("/")}): Product overview and architecture.`,
    `- [FAQ](${absolute("/faq")}): Answers to common questions about Omnigent, models, custom agents, safety, Databricks, and production readiness.`,
    `- [Feature notes](${absolute("/feature-notes")}): Short posts spotlighting individual Omnigent features.`,
  );
  lines.push("", "### Blog", "");
  for (const post of blog)
    lines.push(link(post, truncate(post.description, 220)));
  lines.push(
    "",
    `### Releases`,
    "",
    `Release notes for all ${releases.length} versions are in [llms-full.txt](${absolute("/llms-full.txt")}); the newest are summarized here.`,
    "",
  );
  releases.forEach((release, i) => {
    const date = release.date ? `Released ${release.date}. ` : "";
    const summary =
      i < RELEASES_LISTED_FIRST ? truncate(release.description, 160) : "";
    lines.push(
      `- [${release.title}](${absolute(release.href)}): ${`${date}${summary}`.trim()}`,
    );
  });
  lines.push(
    "",
    "### Other",
    "",
    "- [GitHub repository](https://github.com/omnigent-ai/omnigent-site): Website source code.",
    `- [Sitemap](${absolute("/sitemap.xml")}): Full public route index.`,
    "",
  );
  return lines.join("\n");
}

// The page's own Markdown, with a title when the MDX has no H1 of its own.
function pageMarkdown(page) {
  return page.h1 ? page.markdown : `# ${page.title}\n\n${page.markdown}`;
}

function fullEntry(page) {
  const body = [];
  if (!page.h1) {
    body.push(`# ${page.title}`);
    if (page.kind === "blog") {
      const byline = [page.date && `Published ${page.date}`, page.category]
        .filter(Boolean)
        .join(" \u00b7 ");
      if (byline) body.push(`_${byline}_`);
    }
  }
  body.push(page.markdown);
  return ["---", "", `## ${absolute(page.href)}`, "", body.join("\n\n"), ""];
}

function buildLlmsFullTxt({ docs, blog, releases, answerPages }) {
  const lines = [
    "# Omnigent Full Documentation",
    "",
    "> Expanded LLM context for Omnigent. This file contains the homepage summary and cleaned Markdown content for every quickstart, documentation, answer, blog, and release page listed in /llms.txt.",
    "",
    `Source: ${SITE_URL}`,
    "Generated from: https://github.com/omnigent-ai/omnigent-site",
    "",
    "---",
    "",
    `## ${absolute("/")}`,
    "",
    homepageSummary,
    "",
  ];
  for (const page of docs) {
    if (page.markdown !== null) lines.push(...fullEntry(page));
  }
  lines.push("---", "", `## ${absolute("/answers")}`, "", "# Answers", "");
  for (const page of answerPages) lines.push(link(page));
  lines.push("");
  for (const page of answerPages) lines.push(...fullEntry(page));
  lines.push("---", "", `## ${absolute("/faq")}`, "", faqSummary, "");
  for (const page of [...blog, ...releases]) lines.push(...fullEntry(page));
  return lines.join("\n");
}

// Removes .md files a previous run wrote, so a deleted or moved page doesn't
// keep a stale Markdown version. Only the docs roots are touched, and nothing
// else in public/ is a .md file.
function removeMarkdownPages(outDir) {
  for (const root of DOCS_ROOTS) {
    const dir = path.join(outDir, root);
    if (!existsSync(dir)) continue;
    for (const entry of readdirSync(dir, { recursive: true })) {
      if (entry.endsWith(".md")) rmSync(path.join(dir, entry));
    }
  }
}

export async function writeLlmsFiles(outDir = "public") {
  const { llmsTxt, llmsFullTxt, pages } = await buildLlmsFiles();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(path.join(outDir, "llms.txt"), llmsTxt);
  writeFileSync(path.join(outDir, "llms-full.txt"), llmsFullTxt);
  removeMarkdownPages(outDir);
  const markdownPages = pages.filter(
    (page) => page.kind === "docs" && page.markdown !== null,
  );
  for (const page of markdownPages) {
    const file = path.join(outDir, `${page.href}.md`);
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, `${pageMarkdown(page)}\n`);
  }
  return { llmsTxt, llmsFullTxt, pages, markdownPages };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  try {
    const { llmsTxt, llmsFullTxt, pages, markdownPages } =
      await writeLlmsFiles();
    console.log(
      `llms: wrote public/llms.txt (${llmsTxt.length} bytes), public/llms-full.txt (${llmsFullTxt.length} bytes) and ${markdownPages.length} .md pages from ${pages.length} pages`,
    );
  } catch (error) {
    console.error(`llms: ${error.message}`);
    process.exit(1);
  }
}
