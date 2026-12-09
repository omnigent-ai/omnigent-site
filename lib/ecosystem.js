// Plain data behind /ecosystem (and public/ecosystem.md). JSX-free so scripts can reuse it.
//
// Inclusion bar: an entry is listed only when ALL of these hold.
//   1. It is a named third-party product or OSS project, not an Omnigent
//      client (desktop, mobile, VS Code) and not an open protocol or standard
//      (MCP, ACP, OIDC, OpenAI-compatible APIs; those are linked once in the
//      "bring your own" line instead).
//   2. Omnigent has product-specific support for it: a built-in harness id, a
//      provider / backend / trigger value, or a dedicated deploy target. Working
//      only because it speaks a generic standard does not count.
//   3. The docs have a setup section we can link straight to.
//   4. Users configure it directly. Local OS primitives the runner uses under
//      the hood (Seatbelt, bubblewrap, gVisor, tmux, OpenSSH) and items that
//      only appear inside policies are excluded.
//
// Fields:
//   logo     — a local asset in public/logos. Only marks whose owners publish
//              terms that permit this use are added; see docs/logo-licensing.md
//              for every audited mark, its source, and its usage conditions.
//              `icon: "github"` renders the shared GitHub mark. Entries without
//              either render the page's typographic fallback.
//   token    — the exact value you set (harness id, provider key, env var).
//   setup    — plain-language setup hint when there is no single token.
//   tier     — harness support level from /docs/build/harnesses/supported.
//   featured — shown in the spotlight row of variant B.
//   tagline  — short line for featured cards only.

export const INTEGRATION_CATEGORIES = [
  { id: "agents", label: "Agents", short: "Coding agents and harnesses" },
  {
    id: "models",
    label: "Model providers",
    short: "Cloud APIs, gateways, and local inference",
  },
  { id: "sandboxes", label: "Sandboxes", short: "Managed cloud sandboxes" },
  { id: "tools", label: "Tools", short: "Built-in search, research, memory" },
  {
    id: "workflows",
    label: "Workflows",
    short: "Code hosts and chat",
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    short: "Hosting, databases, and key management",
  },
];

const HARNESS_CONFIG = "/docs/build/harnesses/configuration";
const HARNESS_TABLE = "/docs/build/harnesses/supported#harnesses";
const CLOUD_SANDBOX = "/docs/reference/configuration/cloud-sandbox";

export const INTEGRATIONS = [
  // ---- Agents ----
  {
    name: "Claude Code",
    category: "agents",
    href: `${HARNESS_CONFIG}#claude-code`,
    logo: "/logos/agents/claude-code.png",
    token: "claude-sdk",
    tier: "Fully supported",
    featured: true,
    tagline: "Direct or native TUI",
  },
  {
    name: "Codex",
    category: "agents",
    href: `${HARNESS_CONFIG}#codex`,
    logo: "/logos/agents/codex.png",
    token: "codex",
    tier: "Fully supported",
    featured: true,
    tagline: "Uses your config.toml providers",
  },
  {
    name: "OpenAI Agents SDK",
    category: "agents",
    href: HARNESS_TABLE,
    logo: "/logos/providers/openai.png",
    token: "openai-agents",
    tier: "Fully supported",
  },
  {
    name: "GitHub Copilot",
    category: "agents",
    href: `${HARNESS_CONFIG}#github-copilot`,
    icon: "github",
    token: "copilot",
    tier: "Maintained",
  },
  {
    name: "Cursor",
    category: "agents",
    href: HARNESS_TABLE,
    logo: "/logos/agents/cursor.svg",
    token: "cursor",
    tier: "Maintained",
  },
  {
    name: "OpenCode",
    category: "agents",
    href: `${HARNESS_CONFIG}#opencode`,
    logo: "/logos/agents/opencode.svg",
    token: "opencode-native",
    tier: "Maintained",
  },
  {
    name: "Pi",
    category: "agents",
    href: `${HARNESS_CONFIG}#pi`,
    logo: "/logos/agents/pi.png",
    token: "pi",
    tier: "Maintained",
  },
  {
    name: "Antigravity",
    category: "agents",
    href: `${HARNESS_CONFIG}#antigravity`,
    token: "antigravity",
    tier: "Community",
  },
  {
    name: "Devin",
    category: "agents",
    href: `${HARNESS_CONFIG}#devin`,
    token: "devin-native",
    tier: "Community",
  },
  {
    name: "Hermes",
    category: "agents",
    href: `${HARNESS_CONFIG}#hermes`,
    token: "hermes",
    tier: "Community",
  },
  {
    name: "Kimi Code",
    category: "agents",
    href: `${HARNESS_CONFIG}#kimi-code`,
    token: "kimi",
    tier: "Community",
  },
  {
    name: "Kiro",
    category: "agents",
    href: HARNESS_TABLE,
    token: "kiro-native",
    tier: "Community",
  },
  {
    name: "Qwen Code",
    category: "agents",
    href: HARNESS_TABLE,
    token: "qwen",
    tier: "Community",
  },
  {
    name: "Goose",
    category: "agents",
    href: "/docs/build/harnesses/supported#harnesses-supported-via-acp",
    token: "goose",
    tier: "Via ACP",
  },
  {
    name: "Grok Build",
    category: "agents",
    href: `${HARNESS_CONFIG}#grok-build`,
    logo: "/logos/providers/xai.png",
    token: "grok",
    tier: "Via ACP",
  },
  {
    name: "Jcode",
    category: "agents",
    href: `${HARNESS_CONFIG}#jcode`,
    token: "jcode",
    tier: "Via ACP",
  },
  {
    name: "OpenClaw",
    category: "agents",
    href: `${HARNESS_CONFIG}#import-agents-from-openclaw`,
    token: "acp:openclaw",
    tier: "Via ACP",
  },

  // ---- Models ----
  {
    name: "Anthropic",
    category: "models",
    href: "/docs/build/models#api-key",
    logo: "/logos/providers/anthropic.png",
    setup: "API key or Claude subscription",
  },
  {
    name: "OpenAI",
    category: "models",
    href: "/docs/build/models#api-key",
    logo: "/logos/providers/openai.png",
    setup: "API key or ChatGPT subscription",
  },
  {
    name: "Databricks",
    category: "models",
    href: "/docs/build/models#databricks",
    logo: "/logos/gateways/databricks.png",
    token: "auth.type: databricks",
  },
  {
    name: "OpenRouter",
    category: "models",
    href: "/docs/build/models#api-key",
    logo: "/logos/providers/openrouter.png",
    setup: "API key",
  },
  {
    name: "Groq",
    category: "models",
    href: "/docs/build/models#api-key",
    logo: "/logos/providers/groq.png",
    setup: "API key",
  },
  {
    name: "DeepSeek",
    category: "models",
    href: "/docs/build/models#api-key",
    logo: "/logos/providers/deepseek.png",
    setup: "API key",
  },
  {
    name: "xAI",
    category: "models",
    href: "/docs/build/models#api-key",
    logo: "/logos/providers/xai.png",
    setup: "API key",
  },
  {
    name: "Mistral",
    category: "models",
    href: "/docs/build/models#api-key",
    logo: "/logos/providers/mistral.png",
    setup: "API key",
  },
  {
    name: "Together AI",
    category: "models",
    href: "/docs/build/models#api-key",
    logo: "/logos/providers/together.png",
    setup: "API key",
  },
  {
    name: "Fireworks AI",
    category: "models",
    href: "/docs/build/models#api-key",
    logo: "/logos/providers/fireworks.png",
    setup: "API key",
  },
  {
    name: "Ollama",
    category: "models",
    href: "/docs/build/models#gateway",
    logo: "/logos/gateways/ollama.png",
    token: "localhost:11434/v1",
  },

  // ---- Sandboxes ----
  {
    name: "Databricks",
    category: "sandboxes",
    href: `${CLOUD_SANDBOX}#databricks`,
    logo: "/logos/gateways/databricks.png",
    token: "provider: databricks",
  },
  {
    name: "Modal",
    category: "sandboxes",
    href: `${CLOUD_SANDBOX}#modal`,
    logo: "/logos/runners/modal.png",
    token: "provider: modal",
    featured: true,
    tagline: "Host image plus Modal secrets",
  },
  {
    name: "Daytona",
    category: "sandboxes",
    href: `${CLOUD_SANDBOX}#daytona`,
    logo: "/logos/runners/daytona.svg",
    token: "provider: daytona",
    featured: true,
    tagline: "Resumes sandboxes in place",
  },
  {
    name: "Islo",
    category: "sandboxes",
    href: `${CLOUD_SANDBOX}#islo`,
    logo: "/logos/runners/islo.svg",
    token: "provider: islo",
    featured: true,
    tagline: "Pauses idle hosts, resumes on message",
  },
  {
    name: "Blaxel",
    category: "sandboxes",
    href: `${CLOUD_SANDBOX}#blaxel`,
    token: "provider: blaxel",
  },
  {
    name: "NVIDIA OpenShell",
    category: "sandboxes",
    href: `${CLOUD_SANDBOX}#openshell`,
    token: "provider: openshell",
  },
  {
    name: "Microsandbox",
    category: "sandboxes",
    href: `${CLOUD_SANDBOX}#microsandbox`,
    token: "provider: microsandbox",
  },
  {
    name: "Boxlite",
    category: "sandboxes",
    href: `${CLOUD_SANDBOX}#boxlite`,
    token: "provider: boxlite",
  },
  {
    name: "Gensee",
    category: "sandboxes",
    href: `${CLOUD_SANDBOX}#gensee`,
    token: "provider: gensee",
  },
  {
    name: "AWS Lambda MicroVMs",
    category: "sandboxes",
    href: `${CLOUD_SANDBOX}#aws-lambda-microvms`,
    token: "provider: lambda_microvm",
  },

  // ---- Tools ----
  {
    name: "Nimble",
    category: "tools",
    href: "/docs/build/tools#nimble-web-research-and-extraction",
    token: "nimble_research",
  },
  {
    name: "Hindsight",
    category: "tools",
    href: "/docs/build/tools#hindsight-long-term-memory",
    token: "hindsight_recall",
  },
  {
    name: "Tavily",
    category: "tools",
    href: "/docs/build/tools#websearch",
    logo: "/logos/tools/tavily.svg",
    token: "search_provider: tavily",
  },
  {
    name: "Perplexity",
    category: "tools",
    href: "/docs/build/tools#websearch",
    token: "search_provider: perplexity",
  },
  {
    name: "Google Search",
    category: "tools",
    href: "/docs/build/tools#websearch",
    token: "search_provider: google",
  },
  {
    name: "DuckDuckGo",
    category: "tools",
    href: "/docs/build/tools#websearch",
    token: "search_provider: duckduckgo",
  },
  {
    name: "Keenable",
    category: "tools",
    href: "/docs/build/tools#websearch",
    token: "search_provider: keenable",
  },

  // ---- Workflows ----
  {
    name: "GitHub",
    category: "workflows",
    href: "/docs/deploy/github-connect",
    icon: "github",
    setup: "Per-user connect and PR tab",
  },
  {
    name: "GitLab",
    category: "workflows",
    href: "/docs/interact/web-ui#gitlab-merge-requests",
    setup: "Merge requests in session",
  },
  {
    name: "Azure DevOps",
    category: "workflows",
    href: "/docs/interact/web-ui#github",
    logo: "/logos/gateways/azure.png",
    setup: "Pull requests in session",
  },
  {
    name: "Slack",
    category: "workflows",
    href: "/docs/interact/slack",
    token: "OMNIGENT_SLACK_BOT_TOKEN",
  },

  // ---- Infrastructure ----
  {
    name: "Kubernetes",
    category: "infrastructure",
    href: "/docs/deploy/overview#kubernetes",
    token: "provider: kubernetes",
  },
  {
    name: "Databricks",
    category: "infrastructure",
    href: "/docs/deploy/overview#databricks",
    logo: "/logos/gateways/databricks.png",
    setup: "Managed service or Databricks Apps",
    featured: true,
    tagline: "Models, sandboxes, and hosting",
  },
  {
    name: "Render",
    category: "infrastructure",
    href: "/docs/deploy/overview#cloud-platforms",
    logo: "/logos/platforms/render.png",
    setup: "One-click deploy",
  },
  {
    name: "Fly.io",
    category: "infrastructure",
    href: "/docs/deploy/overview#cloud-platforms",
    logo: "/logos/platforms/flyio.svg",
    token: "fly deploy",
  },
  {
    name: "AWS KMS",
    category: "infrastructure",
    href: "/docs/deploy/credential-store#aws-kms",
    token: "OMNIGENT_CREDENTIAL_CIPHER=kms",
  },
  {
    name: "HashiCorp Vault",
    category: "infrastructure",
    href: "/docs/deploy/credential-store#hashicorp-vault-transit",
    token: "OMNIGENT_CREDENTIAL_CIPHER=vault",
  },
];

// Open standards and plugin points: linked once in a "bring your own" line
// rather than listed as vendor integrations.
export const BRING_YOUR_OWN = [
  {
    label: "ACP agents",
    href: "/docs/build/harnesses/configuration#custom-acp-agents",
  },
  { label: "MCP servers", href: "/docs/build/tools#mcp-servers" },
  { label: "OpenAI-compatible gateways", href: "/docs/build/models#gateway" },
  { label: "OIDC sign-in", href: "/docs/collaborate/auth#single-sign-on-oidc" },
  {
    label: "Webhook triggers",
    href: "/docs/interact/web-ui#trigger-templates",
  },
  { label: "Harness plugins", href: "/docs/build/harnesses/community" },
  {
    label: "Sandbox plugins",
    href: "/docs/deploy/community-sandbox-providers",
  },
];

export const integrationsIn = (categoryId) =>
  INTEGRATIONS.filter((item) => item.category === categoryId);

export const integrationKey = (item) => `${item.category}-${item.name}`;
