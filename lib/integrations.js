// Integrations shown in the homepage "Works with" grid, best known first: the
// first FEATURED_INTEGRATION_COUNT show by default and the rest sit behind
// "See more". Each tile links to the docs section for that integration.
//
// `logoBasis` records where a logo file came from:
//   - "on-site":    the file already shipped on omnigent.ai docs pages
//   - "official":   the owner's own published file (brand page, press kit,
//                   or official repository), unmodified apart from sizing
//   - "permission": supplied by the owner with written permission
//   - "icon-set":   no official file was reachable, so the mark comes from
//                   Simple Icons (CC0) or Lobe Icons (MIT)
// Entries without a logo render a monogram.
export const FEATURED_INTEGRATION_COUNT = 21;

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
  // Featured: the first three rows.
  {
    name: "Claude Code",
    href: `${HARNESS_SETUP}#claude-code`,
    ...logo("agents/claude-code.png", "on-site"),
  },
  {
    name: "Codex",
    href: `${HARNESS_SETUP}#codex`,
    ...logo("agents/codex.png", "on-site"),
  },
  {
    name: "OpenAI",
    href: `${MODELS}#api-key`,
    ...logo("providers/openai.png", "on-site"),
  },
  {
    name: "Anthropic",
    href: `${MODELS}#api-key`,
    ...logo("providers/anthropic.png", "on-site"),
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
    ...logo("gateways/databricks.png", "on-site"),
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
    ...logo("gateways/huggingface.png", "on-site"),
  },
  {
    name: "Mistral",
    href: `${MODELS}#api-key`,
    ...logo("providers/mistral.png", "on-site"),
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
    ...logo("gateways/ollama.png", "on-site"),
  },
  {
    name: "OpenRouter",
    href: `${MODELS}#api-key`,
    ...logo("providers/openrouter.png", "on-site"),
  },
  {
    name: "Modal",
    href: `${SANDBOXES}#modal`,
    ...logo("runners/modal.png", "on-site"),
  },
  {
    name: "Daytona",
    href: `${SANDBOXES}#daytona`,
    ...logo("runners/daytona.svg", "official"),
  },

  // Behind "See more".
  {
    name: "Google Search",
    href: `${TOOLS}#websearch`,
    ...logo("tools/google.svg", "icon-set"),
  },
  {
    name: "xAI",
    href: `${MODELS}#api-key`,
    ...logo("providers/xai.png", "on-site"),
  },
  {
    name: "DeepSeek",
    href: `${MODELS}#api-key`,
    ...logo("providers/deepseek.png", "on-site"),
  },
  {
    name: "Groq",
    href: `${MODELS}#api-key`,
    ...logo("providers/groq.png", "on-site"),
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
    ...logo("agents/pi.png", "on-site"),
  },
  {
    name: "OpenAI Agents SDK",
    href: `${HARNESSES}#harnesses`,
    ...logo("providers/openai.png", "on-site"),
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
    ...logo("providers/together.png", "on-site"),
  },
  {
    name: "Fireworks AI",
    href: `${MODELS}#api-key`,
    ...logo("providers/fireworks.png", "on-site"),
  },
  {
    name: "Azure OpenAI",
    href: `${MODELS}#gateway`,
    ...logo("gateways/azure.png", "on-site"),
  },
  {
    name: "LiteLLM",
    href: `${MODELS}#gateway`,
    ...logo("gateways/litellm.png", "on-site"),
  },
  {
    name: "Vercel AI Gateway",
    href: `${MODELS}#gateway`,
    ...logo("gateways/vercel.png", "on-site"),
  },
  {
    name: "Cloudflare AI Gateway",
    href: `${MODELS}#gateway`,
    ...logo("gateways/cloudflare.png", "on-site"),
  },
  {
    name: "MLflow AI Gateway",
    href: `${MODELS}#gateway`,
    ...logo("gateways/mlflow.png", "on-site"),
  },
  {
    name: "Portkey",
    href: `${MODELS}#gateway`,
    ...logo("gateways/portkey.png", "on-site"),
  },
  {
    name: "Helicone",
    href: `${MODELS}#gateway`,
    ...logo("gateways/helicone.png", "on-site"),
  },
  {
    name: "Kong AI Gateway",
    href: `${MODELS}#gateway`,
    ...logo("gateways/kong.png", "on-site"),
  },
  {
    name: "vLLM",
    href: `${MODELS}#gateway`,
    ...logo("gateways/vllm.png", "on-site"),
  },
  {
    name: "LM Studio",
    href: `${MODELS}#gateway`,
    ...logo("gateways/lmstudio.png", "on-site"),
  },
  {
    name: "LocalAI",
    href: `${MODELS}#gateway`,
    ...logo("gateways/localai.png", "on-site"),
  },
  {
    name: "GPT4All",
    href: `${MODELS}#gateway`,
    ...logo("gateways/gpt4all.png", "on-site"),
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
    ...logo("platforms/render.png", "on-site"),
  },
  {
    name: "Fly.io",
    href: `${DEPLOY}#cloud-platforms`,
    ...logo("platforms/flyio.svg", "on-site"),
  },
  {
    name: "Railway",
    href: `${DEPLOY}#cloud-platforms`,
    ...logo("platforms/railway.svg", "on-site"),
  },
  {
    name: "Hugging Face Spaces",
    href: `${DEPLOY}#cloud-platforms`,
    ...logo("platforms/hf-spaces.png", "on-site"),
  },
  {
    name: "Docker",
    href: `${DEPLOY}#docker-compose`,
    ...logo("observability/docker.svg", "on-site"),
  },
  {
    name: "PostgreSQL",
    href: `${DATABASE}#postgres-recommended`,
    ...logo("observability/postgresql.svg", "on-site"),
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
