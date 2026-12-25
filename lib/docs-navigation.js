// Docs sidebar groups and rows, in display order. Every row is a page. A row
// with `pages` is a parent page whose child pages nest under it. A group or
// parent with `collapsed: true` starts closed unless it holds the current page.
export const docsSections = [
  {
    title: "Get Started",
    pages: [
      { href: "/docs", label: "Introduction" },
      { href: "/quickstart/install", label: "Install" },
      { href: "/docs/use/coding-agents", label: "Run a Coding Agent" },
      { href: "/quickstart/coding-agent", label: "Tutorial: Coding Agent" },
      { href: "/quickstart/polly", label: "Tutorial: Polly (Multi-AI Coding)" },
      { href: "/quickstart/collaborate", label: "Tutorial: Collaborate" },
      { href: "/quickstart/policies", label: "Tutorial: Contextual Policies" },
      { href: "/releases", label: "Release Notes" },
      { href: "/docs/feature-index", label: "Feature Index" },
    ],
  },
  {
    title: "Software Factory",
    pages: [
      { href: "/docs/automate", label: "Overview" },
      { href: "/docs/automate/workflows", label: "Workflows" },
      { href: "/docs/automate/automations", label: "Automations" },
      { href: "/docs/automate/triggers", label: "Triggers" },
      { href: "/docs/automate/automation-api", label: "Tools & API" },
      { href: "/docs/programmatic/github-actions", label: "GitHub Actions" },
    ],
  },
  {
    title: "Multi-AI",
    pages: [
      { href: "/docs/use/builtin-agents", label: "Built-in Multi-AI Agents" },
      { href: "/docs/multi-ai/nested-agents", label: "Nested Agents" },
      { href: "/docs/multi-ai/sub-agents", label: "Sub-agents" },
      {
        href: "/docs/multi-ai/agent-to-agent-sessions",
        label: "Agent-to-Agent Sessions",
      },
      {
        href: "/docs/multi-ai/fork-to-another-agent",
        label: "Fork to Another Agent",
      },
      { href: "/docs/build/routing", label: "Smart Routing" },
    ],
  },
  {
    title: "Agents & Harnesses",
    pages: [
      { href: "/docs/use/custom-agents", label: "Custom Agents" },
      { href: "/docs/use/company-knowledge", label: "Company Knowledge" },
      {
        href: "/docs/build/harnesses/supported",
        label: "Supported Harnesses",
        collapsed: true,
        pages: [
          { href: "/docs/build/harnesses/claude-code", label: "Claude Code" },
          { href: "/docs/build/harnesses/codex", label: "Codex" },
          { href: "/docs/build/harnesses/antigravity", label: "Antigravity" },
          { href: "/docs/build/harnesses/devin", label: "Devin" },
          { href: "/docs/build/harnesses/genie-code", label: "Genie Code" },
          {
            href: "/docs/build/harnesses/github-copilot",
            label: "GitHub Copilot",
          },
          { href: "/docs/build/harnesses/grok-build", label: "Grok Build" },
          { href: "/docs/build/harnesses/hermes", label: "Hermes" },
          { href: "/docs/build/harnesses/jcode", label: "Jcode" },
          { href: "/docs/build/harnesses/kimi-code", label: "Kimi Code" },
          { href: "/docs/build/harnesses/opencode", label: "OpenCode" },
          { href: "/docs/build/harnesses/pi", label: "Pi" },
        ],
      },
      { href: "/docs/build/harnesses/configuration", label: "Configuration" },
      {
        href: "/docs/build/harnesses/custom-acp-agents",
        label: "Custom ACP Agents",
      },
      { href: "/docs/build/harnesses/community", label: "Community Harnesses" },
    ],
  },
  {
    title: "Models, Skills & Tools",
    pages: [
      { href: "/docs/build/models", label: "Models & Credentials" },
      { href: "/docs/build/prompts", label: "Prompts & Skills" },
      { href: "/docs/build/tools", label: "MCP & Tools" },
      { href: "/docs/build/builtin-tools", label: "Built-in Tools" },
    ],
  },
  {
    title: "Sessions & Workspace",
    pages: [
      {
        href: "/docs/workspace/working-with-sessions",
        label: "Working with Sessions",
      },
      {
        href: "/docs/workspace/projects-and-worktrees",
        label: "Projects & Worktrees",
      },
      { href: "/docs/workspace/composer", label: "Composer" },
      {
        href: "/docs/workspace/models-and-permissions",
        label: "Models & Permissions",
      },
      { href: "/docs/workspace/side-chats", label: "Side Chats" },
      { href: "/docs/workspace/inbox", label: "Inbox" },
      { href: "/docs/workspace/pull-requests", label: "Pull Requests" },
      { href: "/docs/workspace/files-and-diffs", label: "Files & Diffs" },
      {
        href: "/docs/workspace/built-in-browser-and-annotation",
        label: "Built-in Browser & Annotation",
      },
      {
        href: "/docs/workspace/chrome-browser-tab",
        label: "Chrome Browser Tab",
      },
      { href: "/docs/workspace/usage-and-cost", label: "Usage & Cost" },
      {
        href: "/docs/workspace/keyboard-shortcuts",
        label: "Keyboard Shortcuts",
      },
      { href: "/docs/workspace/appearance", label: "Appearance" },
    ],
  },
  {
    title: "Interfaces & Collaboration",
    pages: [
      { href: "/docs/interact/web-ui", label: "Web UI" },
      { href: "/docs/interact/terminal", label: "Terminal" },
      { href: "/docs/interact/desktop", label: "Desktop App" },
      { href: "/docs/interact/mobile", label: "Mobile" },
      { href: "/docs/interact/slack", label: "Slack" },
      { href: "/docs/collaborate", label: "Share a Session" },
    ],
  },
  {
    title: "Contextual Policies",
    pages: [
      { href: "/docs/policies/overview", label: "Overview" },
      { href: "/docs/policies/builtin", label: "Built-in Policies" },
      { href: "/docs/policies/custom", label: "Custom Policies" },
    ],
  },
  {
    title: "Sandboxes",
    pages: [
      { href: "/docs/omnibox", label: "Omnibox" },
      {
        href: "/docs/reference/configuration/os-sandbox",
        label: "Omnibox Settings",
      },
      { href: "/docs/deploy/cloud-sandbox-host", label: "Cloud Sandboxes" },
      {
        href: "/docs/reference/configuration/cloud-sandbox",
        label: "Cloud Sandbox Settings",
      },
      {
        href: "/docs/reference/configuration/kubernetes",
        label: "Kubernetes Sandbox Settings",
      },
      { href: "/docs/deploy/sandbox-profiles", label: "Sandbox Profiles" },
      {
        href: "/docs/deploy/community-sandbox-providers",
        label: "Community Sandbox Providers",
      },
    ],
  },
  {
    title: "Deploy",
    collapsed: true,
    pages: [
      { href: "/docs/deploy/overview", label: "Shared Server" },
      { href: "/docs/collaborate/auth", label: "Auth & SSO" },
      { href: "/docs/deploy/database", label: "Database" },
      { href: "/docs/deploy/credential-store", label: "Credential Store" },
      { href: "/docs/deploy/branding", label: "Branding" },
      { href: "/docs/deploy/github-connect", label: "Connect GitHub" },
      {
        href: "/docs/deploy/community-git-providers",
        label: "Community Git Providers",
      },
      { href: "/docs/deploy/databricks-connect", label: "Connect Databricks" },
      {
        href: "/docs/deploy/managed-device-configuration",
        label: "Managed Device Configuration",
      },
      { href: "/docs/deploy/telemetry", label: "Usage Telemetry" },
    ],
  },
  {
    title: "Reference",
    collapsed: true,
    pages: [
      { href: "/docs/programmatic", label: "Programmatic Usage" },
      { href: "/reference", label: "REST API" },
      { href: "/docs/reference/routing-api", label: "Routing Provider API" },
      { href: "/docs/reference/configuration", label: "Server Settings" },
      {
        href: "/docs/reference/configuration/routing",
        label: "Smart Routing Configuration",
      },
    ],
  },
];

// A group's pages in sidebar order: each row, then its child pages.
export function sectionPages({ pages }) {
  return pages.flatMap(({ href, label, pages: children }) => [
    { href, label },
    ...(children ?? []),
  ]);
}

export const docsPages = docsSections.flatMap((section) =>
  sectionPages(section)
    .filter(({ href }) => !href.includes("#"))
    .map((page) => ({ ...page, section: section.title })),
);
