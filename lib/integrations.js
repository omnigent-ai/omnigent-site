// Integrations shown in the homepage "Works with" grid, best known first.
// Collapsed, the grid shows FEATURED_ROWS full rows at the column count for
// the screen width (GRID_COLUMNS, mirrored in IntegrationsGrid.module.css),
// so the best-known names lead on every device. Each tile links to the docs
// section for that integration.
//
// `logoBasis` records where a logo file came from:
//   - "existing":   the file was already in public/logos/ before this grid
//   - "official":   the owner's own published file (brand page, press kit,
//                   or official repository), unmodified apart from sizing
//   - "permission": supplied by the owner with written permission
//   - "icon-set":   no official file was reachable, so the mark comes from
//                   Simple Icons (CC0) or Lobe Icons (MIT)
// Entries without a logo render a monogram.
export const FEATURED_ROWS = 3;
export const GRID_COLUMNS = [
  { minWidth: 0, columns: 2 },
  { minWidth: 360, columns: 3 },
  { minWidth: 540, columns: 4 },
  { minWidth: 720, columns: 5 },
  { minWidth: 900, columns: 6 },
  { minWidth: 1080, columns: 7 },
];

const HARNESS_SETUP = "/docs/build/harnesses/configuration";
const HARNESSES = "/docs/build/harnesses/supported";
const MODELS = "/docs/build/models";
const SANDBOXES = "/docs/reference/configuration/cloud-sandbox";
const TOOLS = "/docs/build/tools";
const DEPLOY = "/docs/deploy/overview";
const DATABASE = "/docs/deploy/database";
const TRIGGERS = "/docs/interact/web-ui#trigger-type";

const logo = (path, logoBasis, extra = {}) => ({
  logo: `/logos/${path}`,
  logoBasis,
  ...extra,
});

export const integrations = [
  // The first 21: three full rows at seven columns, the widest layout.
  {
    name: "Claude Code",
    href: `${HARNESS_SETUP}#claude-code`,
    ...logo("agents/claude-code.png", "existing"),
  },
  {
    name: "Codex",
    href: `${HARNESS_SETUP}#codex`,
    ...logo("agents/codex.png", "existing"),
  },
  {
    name: "OpenAI",
    href: `${MODELS}#api-key`,
    ...logo("providers/openai.png", "existing"),
  },
  {
    name: "Anthropic",
    href: `${MODELS}#api-key`,
    ...logo("providers/anthropic.png", "existing"),
  },
  {
    name: "GitHub Copilot",
    href: `${HARNESS_SETUP}#github-copilot`,
    ...logo("agents/copilot.svg", "icon-set"),
  },
  {
    name: "Cursor",
    href: `${HARNESSES}#harnesses`,
    ...logo("agents/cursor.svg", "official"),
  },
  {
    name: "Antigravity",
    href: `${HARNESS_SETUP}#antigravity`,
    ...logo("agents/antigravity.svg", "official"),
  },
  {
    name: "Databricks",
    href: `${MODELS}#databricks`,
    ...logo("gateways/databricks.png", "existing"),
  },
  {
    name: "GitHub",
    href: "/docs/deploy/github-connect",
    ...logo("platforms/github.svg", "icon-set"),
  },
  {
    name: "Slack",
    href: "/docs/interact/slack",
    ...logo("platforms/slack.png", "official"),
  },
  {
    name: "AWS Lambda MicroVMs",
    href: `${SANDBOXES}#aws-lambda-microvms`,
    ...logo("runners/aws.svg", "icon-set"),
  },
  {
    name: "Kubernetes",
    href: `${DEPLOY}#kubernetes`,
    ...logo("platforms/kubernetes.svg", "official"),
  },
  {
    name: "Hugging Face TGI",
    href: `${MODELS}#gateway`,
    ...logo("gateways/huggingface.png", "existing"),
  },
  {
    name: "Mistral",
    href: `${MODELS}#api-key`,
    ...logo("providers/mistral.png", "existing"),
  },
  {
    name: "Grok Build",
    href: `${HARNESS_SETUP}#grok-build`,
    ...logo("agents/grok.svg", "icon-set"),
  },
  {
    name: "Devin",
    href: `${HARNESS_SETUP}#devin`,
    ...logo("agents/devin.svg", "official"),
  },
  {
    name: "Perplexity",
    href: `${TOOLS}#websearch`,
    ...logo("tools/perplexity.svg", "official"),
  },
  {
    name: "Ollama",
    href: `${MODELS}#gateway`,
    ...logo("gateways/ollama.png", "existing"),
  },
  {
    name: "OpenRouter",
    href: `${MODELS}#api-key`,
    ...logo("providers/openrouter.png", "existing"),
  },
  {
    name: "Modal",
    href: `${SANDBOXES}#modal`,
    ...logo("runners/modal.png", "existing"),
  },
  {
    name: "Daytona",
    href: `${SANDBOXES}#daytona`,
    ...logo("runners/daytona.svg", "official"),
  },

  // Behind "See all" at seven columns.
  {
    name: "Google Search",
    href: `${TOOLS}#websearch`,
    ...logo("tools/google.svg", "icon-set"),
  },
  {
    name: "xAI",
    href: `${MODELS}#api-key`,
    ...logo("providers/xai.png", "existing"),
  },
  {
    name: "DeepSeek",
    href: `${MODELS}#api-key`,
    ...logo("providers/deepseek.png", "existing"),
  },
  {
    name: "Groq",
    href: `${MODELS}#api-key`,
    ...logo("providers/groq.png", "existing"),
  },
  {
    name: "Kimi Code",
    href: `${HARNESS_SETUP}#kimi-code`,
    ...logo("agents/kimi.svg", "icon-set"),
  },
  {
    name: "Qwen Code",
    href: `${HARNESSES}#harnesses`,
    ...logo("agents/qwen.png", "official"),
  },
  {
    name: "Kiro",
    href: `${HARNESSES}#harnesses`,
    ...logo("agents/kiro.svg", "icon-set"),
  },
  {
    name: "OpenCode",
    href: `${HARNESS_SETUP}#opencode`,
    // OpenCode's brand terms ask for two strokes of clear space around the mark.
    ...logo("agents/opencode.svg", "official", { logoScale: 0.5 }),
  },
  {
    name: "Pi",
    href: `${HARNESS_SETUP}#pi`,
    ...logo("agents/pi.png", "existing"),
  },
  {
    name: "OpenAI Agents SDK",
    href: `${HARNESSES}#harnesses`,
    ...logo("providers/openai.png", "existing"),
  },
  {
    name: "Goose",
    href: `${HARNESSES}#harnesses-supported-via-acp`,
    ...logo("agents/goose.svg", "official"),
  },
  {
    name: "Hermes",
    href: `${HARNESS_SETUP}#hermes`,
    ...logo("agents/hermes.svg", "icon-set"),
  },
  {
    name: "OpenClaw",
    href: `${HARNESS_SETUP}#import-agents-from-openclaw`,
    ...logo("agents/openclaw.svg", "icon-set"),
  },
  { name: "Jcode", href: `${HARNESS_SETUP}#jcode` },
  {
    name: "Rovo Dev",
    href: `${HARNESSES}#harnesses`,
    ...logo("agents/rovo.svg", "icon-set"),
  },
  {
    name: "ZCode",
    href: `${HARNESSES}#harnesses`,
    ...logo("agents/zcode.svg", "icon-set"),
  },
  {
    name: "Amazon Bedrock",
    href: `${HARNESS_SETUP}#amazon-bedrock`,
    ...logo("providers/bedrock.svg", "icon-set"),
  },
  {
    name: "Jira",
    href: TRIGGERS,
    ...logo("platforms/jira.svg", "icon-set"),
  },
  {
    name: "Linear",
    href: TRIGGERS,
    ...logo("platforms/linear.svg", "icon-set"),
  },
  {
    name: "PagerDuty",
    href: TRIGGERS,
    ...logo("platforms/pagerduty.svg", "icon-set"),
  },
  { name: "VS Code", href: "/docs/interact/web-ui#open-in-vs-code-or-cursor" },
  {
    name: "GitLab",
    href: "/docs/interact/web-ui#gitlab-merge-requests",
    ...logo("platforms/gitlab.svg", "icon-set"),
  },
  {
    name: "GitHub Actions",
    href: "/docs/programmatic/github-actions",
    ...logo("platforms/github.svg", "icon-set"),
  },
  {
    name: "Together AI",
    href: `${MODELS}#api-key`,
    ...logo("providers/together.png", "existing"),
  },
  {
    name: "Fireworks AI",
    href: `${MODELS}#api-key`,
    ...logo("providers/fireworks.png", "existing"),
  },
  {
    name: "Azure OpenAI",
    href: `${MODELS}#gateway`,
    ...logo("gateways/azure.png", "existing"),
  },
  {
    name: "LiteLLM",
    href: `${MODELS}#gateway`,
    ...logo("gateways/litellm.png", "existing"),
  },
  {
    name: "Vercel AI Gateway",
    href: `${MODELS}#gateway`,
    ...logo("gateways/vercel.png", "existing"),
  },
  {
    name: "Cloudflare AI Gateway",
    href: `${MODELS}#gateway`,
    ...logo("gateways/cloudflare.png", "existing"),
  },
  {
    name: "MLflow AI Gateway",
    href: `${MODELS}#gateway`,
    ...logo("gateways/mlflow.png", "existing"),
  },
  {
    name: "Portkey",
    href: `${MODELS}#gateway`,
    ...logo("gateways/portkey.png", "existing"),
  },
  {
    name: "Helicone",
    href: `${MODELS}#gateway`,
    ...logo("gateways/helicone.png", "existing"),
  },
  {
    name: "Kong AI Gateway",
    href: `${MODELS}#gateway`,
    ...logo("gateways/kong.png", "existing"),
  },
  {
    name: "vLLM",
    href: `${MODELS}#gateway`,
    ...logo("gateways/vllm.png", "existing"),
  },
  {
    name: "LM Studio",
    href: `${MODELS}#gateway`,
    ...logo("gateways/lmstudio.png", "existing"),
  },
  {
    name: "LocalAI",
    href: `${MODELS}#gateway`,
    ...logo("gateways/localai.png", "existing"),
  },
  {
    name: "GPT4All",
    href: `${MODELS}#gateway`,
    ...logo("gateways/gpt4all.png", "existing"),
  },
  {
    name: "NVIDIA OpenShell",
    href: `${SANDBOXES}#openshell`,
    ...logo("runners/openshell.svg", "official"),
  },
  {
    name: "Islo",
    href: `${SANDBOXES}#islo`,
    ...logo("runners/islo.svg", "permission"),
  },
  {
    name: "Boxlite",
    href: `${SANDBOXES}#boxlite`,
    ...logo("runners/boxlite.svg", "official"),
  },
  { name: "Blaxel", href: `${SANDBOXES}#blaxel` },
  { name: "Microsandbox", href: `${SANDBOXES}#microsandbox` },
  { name: "Gensee", href: `${SANDBOXES}#gensee` },
  {
    name: "Tavily",
    href: `${TOOLS}#websearch`,
    ...logo("tools/tavily.svg", "official"),
  },
  {
    name: "DuckDuckGo",
    href: `${TOOLS}#websearch`,
    ...logo("tools/duckduckgo.svg", "official"),
  },
  {
    name: "Keenable",
    href: `${TOOLS}#websearch`,
    ...logo("tools/keenable.svg", "permission"),
  },
  { name: "Nimble", href: `${TOOLS}#nimble-web-research-and-extraction` },
  {
    name: "Hindsight",
    href: `${TOOLS}#hindsight-long-term-memory`,
    // The supplied file already includes its own white margin.
    ...logo("tools/hindsight.png", "permission", { logoScale: 1 }),
  },
  {
    name: "AWS KMS",
    href: "/docs/deploy/credential-store#aws-kms",
    ...logo("runners/aws.svg", "icon-set"),
  },
  {
    name: "HashiCorp Vault",
    href: "/docs/deploy/credential-store#hashicorp-vault-transit",
    ...logo("platforms/vault.svg", "icon-set"),
  },
  {
    name: "Render",
    href: `${DEPLOY}#cloud-platforms`,
    ...logo("platforms/render.png", "existing"),
  },
  {
    name: "Fly.io",
    href: `${DEPLOY}#cloud-platforms`,
    ...logo("platforms/flyio.svg", "existing"),
  },
  {
    name: "Railway",
    href: `${DEPLOY}#cloud-platforms`,
    ...logo("platforms/railway.svg", "existing"),
  },
  {
    name: "Hugging Face Spaces",
    href: `${DEPLOY}#cloud-platforms`,
    ...logo("platforms/hf-spaces.png", "existing"),
  },
  {
    name: "Docker",
    href: `${DEPLOY}#docker-compose`,
    ...logo("observability/docker.svg", "existing"),
  },
  {
    name: "PostgreSQL",
    href: `${DATABASE}#postgres-recommended`,
    ...logo("observability/postgresql.svg", "existing"),
  },
  {
    name: "CockroachDB",
    href: `${DATABASE}#cockroachdb`,
    ...logo("platforms/cockroachdb.svg", "icon-set"),
  },
  {
    name: "SQLite",
    href: `${DATABASE}#sqlite`,
    ...logo("platforms/sqlite.svg", "icon-set"),
  },
];
