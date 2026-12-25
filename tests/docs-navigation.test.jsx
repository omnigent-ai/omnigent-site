import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { PathnameContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime";
import ReferenceLayout from "../app/reference/layout";
import PrevNextNav from "../components/PrevNextNav";
import DocsSidebarFull from "../components/DocsSidebarFull";
import { DocsSidebarProvider } from "../components/DocsSidebarContext";
import { docsPages, docsSections, sectionPages } from "../lib/docs-navigation";
import { discoverPages } from "../lib/routes";

function renderAt(path, children) {
  return renderToStaticMarkup(
    <AppRouterContext.Provider value={{}}>
      <PathnameContext.Provider value={path}>
        {children}
      </PathnameContext.Provider>
    </AppRouterContext.Provider>,
  );
}

function neighborLinks(html) {
  return {
    previous: html.match(/prev-next-link--prev" href="([^"]+)"/)?.[1],
    next: html.match(/prev-next-link--next" href="([^"]+)"/)?.[1],
  };
}

test("each pagination entry points to a distinct page", () => {
  const routes = new Set(discoverPages().map(({ route }) => route));
  const hrefs = docsPages.map(({ href }) => href);
  expect(new Set(hrefs).size).toBe(hrefs.length);
  expect(hrefs.filter((href) => !routes.has(href))).toEqual([]);
});

test("the footer follows sidebar order through nested pages and sections", () => {
  const sequences = [
    [
      "/docs/programmatic/github-actions",
      "/docs/use/builtin-agents",
      "/docs/multi-ai/nested-agents",
      "/docs/multi-ai/sub-agents",
      "/docs/multi-ai/agent-to-agent-sessions",
      "/docs/multi-ai/fork-to-another-agent",
      "/docs/build/routing",
      "/docs/use/custom-agents",
    ],
    [
      "/docs/build/harnesses/supported",
      "/docs/build/harnesses/claude-code",
      "/docs/build/harnesses/codex",
      "/docs/build/harnesses/antigravity",
      "/docs/build/harnesses/devin",
      "/docs/build/harnesses/genie-code",
      "/docs/build/harnesses/github-copilot",
      "/docs/build/harnesses/grok-build",
      "/docs/build/harnesses/hermes",
      "/docs/build/harnesses/jcode",
      "/docs/build/harnesses/kimi-code",
      "/docs/build/harnesses/opencode",
      "/docs/build/harnesses/pi",
      "/docs/build/harnesses/configuration",
      "/docs/build/harnesses/custom-acp-agents",
      "/docs/build/harnesses/community",
    ],
    [
      "/docs/build/tools",
      "/docs/build/builtin-tools",
      "/docs/workspace/working-with-sessions",
      "/docs/workspace/projects-and-worktrees",
      "/docs/workspace/composer",
      "/docs/workspace/models-and-permissions",
      "/docs/workspace/side-chats",
      "/docs/workspace/inbox",
      "/docs/workspace/pull-requests",
      "/docs/workspace/files-and-diffs",
      "/docs/workspace/built-in-browser-and-annotation",
      "/docs/workspace/chrome-browser-tab",
      "/docs/workspace/usage-and-cost",
      "/docs/workspace/keyboard-shortcuts",
      "/docs/workspace/appearance",
      "/docs/interact/web-ui",
    ],
    [
      "/docs/policies/custom",
      "/docs/omnibox",
      "/docs/reference/configuration/os-sandbox",
      "/docs/deploy/cloud-sandbox-host",
      "/docs/reference/configuration/cloud-sandbox",
      "/docs/reference/configuration/kubernetes",
      "/docs/deploy/sandbox-profiles",
      "/docs/deploy/community-sandbox-providers",
      "/docs/deploy/overview",
      "/docs/collaborate/auth",
    ],
    [
      "/docs/deploy/databricks-connect",
      "/docs/deploy/managed-device-configuration",
      "/docs/deploy/telemetry",
      "/docs/programmatic",
      "/reference",
    ],
  ];
  for (const paths of sequences) {
    for (const [index, path] of paths.slice(1, -1).entries()) {
      expect(neighborLinks(renderAt(path, <PrevNextNav />)), path).toEqual({
        previous: paths[index],
        next: paths[index + 2],
      });
    }
  }
});

test("the first and last docs pages expose only their actual neighbor", () => {
  expect(neighborLinks(renderAt("/docs", <PrevNextNav />))).toEqual({
    previous: undefined,
    next: "/quickstart/install",
  });
  expect(
    neighborLinks(renderAt("/quickstart/install", <PrevNextNav />)),
  ).toEqual({ previous: "/docs", next: "/docs/use/coding-agents" });
  expect(
    neighborLinks(
      renderAt("/docs/reference/configuration/routing", <PrevNextNav />),
    ),
  ).toEqual({ previous: "/docs/reference/configuration", next: undefined });
});

test("collapsed groups start closed unless they hold the current page", () => {
  const collapsed = docsSections.filter((s) => s.collapsed);
  expect(collapsed.map((s) => s.title)).toEqual(["Deploy", "Reference"]);

  const closed = renderAt(
    "/docs/build/tools",
    <DocsSidebarProvider>
      <DocsSidebarFull />
    </DocsSidebarProvider>,
  );
  expect(closed).toContain("Deploy");
  expect(closed).not.toContain('href="/docs/deploy/database"');
  expect(closed).not.toContain('href="/docs/reference/routing-api"');
  expect(closed).toContain('href="/docs/policies/custom"');

  const open = renderAt(
    "/docs/deploy/database",
    <DocsSidebarProvider>
      <DocsSidebarFull />
    </DocsSidebarProvider>,
  );
  expect(open).toContain('href="/docs/deploy/database"');
  expect(open).not.toContain('href="/docs/reference/routing-api"');
});

test("harness pages nest under Supported Harnesses, closed until visited", () => {
  const harnesses = docsSections.find((s) => s.title === "Agents & Harnesses");
  expect(harnesses.pages.map((entry) => entry.href)).toEqual([
    "/docs/use/custom-agents",
    "/docs/use/company-knowledge",
    "/docs/build/harnesses/supported",
    "/docs/build/harnesses/configuration",
    "/docs/build/harnesses/custom-acp-agents",
    "/docs/build/harnesses/community",
  ]);
  const supported = harnesses.pages[2];
  expect(supported.collapsed).toBe(true);
  expect(supported.pages.map((p) => p.label)).toEqual([
    "Claude Code",
    "Codex",
    "Antigravity",
    "Devin",
    "Genie Code",
    "GitHub Copilot",
    "Grok Build",
    "Hermes",
    "Jcode",
    "Kimi Code",
    "OpenCode",
    "Pi",
  ]);

  const sidebarAt = (path) =>
    renderAt(
      path,
      <DocsSidebarProvider>
        <DocsSidebarFull />
      </DocsSidebarProvider>,
    );
  // Closed: the parent is a link with a chevron, and its children are hidden.
  const closed = sidebarAt("/docs/build/harnesses/configuration");
  expect(closed).not.toContain("Harness Guides");
  expect(closed).toContain('href="/docs/build/harnesses/supported"');
  expect(closed).toContain('aria-expanded="false"');
  // The list is in the page but hidden, so aria-controls names a real element.
  const controls = closed.match(/aria-controls="([^"]+)"/)[1];
  const list = closed.match(new RegExp(`<ul[^>]*id="${controls}"[^>]*>`));
  expect(list).not.toBeNull();
  expect(list[0]).toContain("hidden");

  // Open on the parent page and on a child page, with the children between
  // Supported Harnesses and Configuration.
  for (const path of [
    "/docs/build/harnesses/supported",
    "/docs/build/harnesses/codex",
  ]) {
    const open = sidebarAt(path);
    expect(open).toContain('aria-expanded="true"');
    const openControls = open.match(/aria-controls="([^"]+)"/)[1];
    expect(open).toMatch(new RegExp(`<ul id="${openControls}" style=`));
    const order = [
      'href="/docs/build/harnesses/supported"',
      'href="/docs/build/harnesses/claude-code"',
      'href="/docs/build/harnesses/pi"',
      'href="/docs/build/harnesses/configuration"',
      'href="/docs/build/harnesses/custom-acp-agents"',
    ].map((needle) => open.indexOf(needle));
    expect(order.every((i) => i >= 0)).toBe(true);
    expect(order).toEqual([...order].sort((a, b) => a - b));
  }
});

test("sidebar rows are pages, not links to sections", () => {
  const hrefs = docsSections.flatMap((s) => sectionPages(s).map((p) => p.href));
  expect(hrefs.filter((href) => href.includes("#"))).toEqual([]);
});

test("the REST API layout lets readers continue in both directions", () => {
  const html = renderAt(
    "/reference",
    <ReferenceLayout>REST API content</ReferenceLayout>,
  );
  expect(neighborLinks(html)).toEqual({
    previous: "/docs/programmatic",
    next: "/docs/reference/routing-api",
  });
});
