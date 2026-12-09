// Config snippets for every /ecosystem entry: the single source of truth for
// the Config Explorer inspector (components/ecosystem/ConfigExplorer.js) and
// the generated agent reference (public/ecosystem.md, via
// scripts/generate-llms-files.mjs). Plain JS, no JSX, so Node scripts can
// import it.
//
// Every key, env var, and command below is taken from the docs page the entry
// links to (item.href). Placeholders use <angle-brackets>, and secrets use
// ${ENV_VAR} references. Keep the two in sync: if a docs page changes a value,
// change it here.

import { INTEGRATION_CATEGORIES, integrationsIn } from "./ecosystem.js";

// ---- line builders -------------------------------------------------------
// A preview is a list of typed lines. The Config Explorer renders them with
// syntax colours. `raw` (copy button and Markdown) is derived from the same
// lines so the two can never drift.
//   yaml  key: value            -> { indent, k, p: ": ", v }   (no v -> "key:")
//   yaml  - key: value          -> { indent, p: "- ", k, p2: ": ", v }
//   env   KEY=value             -> { k, p: "=", v }
//   shell command               -> { cmd }
//   comment                     -> { comment }
//   blank line                  -> { blank: true }
const key = (k, v, indent = 0) =>
  v === undefined ? { indent, k, p: ":" } : { indent, k, p: ": ", v };
const item = (k, v, indent) => ({ indent, p: "- ", k, p2: ": ", v });
const env = (k, v) => ({ k, p: "=", v });
const cmd = (text) => ({ cmd: text });
const note = (text) => ({ comment: `# ${text}` });
const blank = { blank: true };

export function lineText(line) {
  if (line.blank) return "";
  const pad = line.indent ? "  ".repeat(line.indent) : "";
  if (line.comment) return `${pad}${line.comment}`;
  if (line.cmd) return `${pad}${line.cmd}`;
  if (line.p2) return `${pad}${line.p}${line.k}${line.p2}${line.v ?? ""}`;
  return `${pad}${line.k}${line.p ?? ""}${line.v ?? ""}`;
}

// "yaml" | "sh" | null (comments and blanks belong to either).
export function lineKind(line) {
  if (line.blank || line.comment) return null;
  if (line.cmd || line.p === "=") return "sh";
  return "yaml";
}

function preview(surface, summary, lines) {
  return { surface, summary, lines, raw: lines.map(lineText).join("\n") };
}

const stripPrefix = (token, prefix) => token.replace(prefix, "");

// ---- per-category snippets -------------------------------------------------

function agentPreview(entry) {
  if (entry.name === "OpenClaw") {
    // /docs/build/harnesses/configuration#drive-the-openclaw-gateway
    return preview(
      "~/.omnigent/config.yaml",
      "Register the OpenClaw Gateway as an ACP agent (Omnigent's MCP relay off), then launch it by its acp: id.",
      [
        key("acp"),
        key("agents", undefined, 1),
        item("name", "OpenClaw", 2),
        key(
          "command",
          "openclaw acp --url <gateway-url> --token-file <token-file>",
          3,
        ),
        key("omnigent_mcp", "false", 3),
        blank,
        cmd("omni run --harness acp:openclaw"),
      ],
    );
  }
  const hint =
    entry.token === "copilot"
      ? "or: omni copilot"
      : `or: omni run --harness ${entry.token}`;
  return preview(
    "Agent YAML",
    entry.tier
      ? `${entry.tier} harness. Set the harness id in agent YAML or pass it on the CLI.`
      : "Set the harness id in agent YAML or pass it on the CLI.",
    [key("executor"), key("harness", entry.token, 1), blank, note(hint)],
  );
}

function modelPreview(entry) {
  if (entry.name === "Databricks") {
    // /docs/build/models#databricks
    return preview(
      "Agent YAML",
      "Route models through your Databricks workspace's Foundation Model API using a ~/.databrickscfg profile.",
      [
        key("executor"),
        key("harness", "claude-sdk", 1),
        key("model", "databricks-claude-sonnet-4-6", 1),
        key("auth", undefined, 1),
        key("type", "databricks", 2),
        key("profile", "<your-profile>", 2),
      ],
    );
  }
  if (entry.name === "Ollama") {
    // /docs/build/models#gateway (local provider + optional pricing)
    return preview(
      "~/.omnigent/config.yaml",
      "omni setup auto-detects a local Ollama server, or declare it as a local OpenAI-compatible provider.",
      [
        key("providers"),
        key("ollama-local", undefined, 1),
        key("kind", "local", 2),
        key("openai", undefined, 2),
        key("base_url", "http://localhost:11434/v1", 3),
        key("api_key", "ollama", 3),
      ],
    );
  }
  // /docs/build/models#api-key and #subscription
  const lines = [note(`Add your ${entry.name} key with the setup wizard`)];
  lines.push(cmd("omni setup"));
  if (entry.name === "Anthropic") {
    lines.push(note("or use a Claude Pro/Max plan:"), cmd("claude auth login"));
  }
  if (entry.name === "OpenAI") {
    lines.push(note("or use a ChatGPT Plus/Pro plan:"), cmd("codex login"));
  }
  lines.push(blank, key("executor"), key("model", "<model-id>", 1));
  return preview(
    "CLI + agent YAML",
    `Store ${entry.name} credentials with omni setup (${entry.setup}), then pick a model in agent YAML.`,
    lines,
  );
}

function sandboxPreview(entry) {
  // /docs/reference/configuration/cloud-sandbox#common-settings
  const provider = stripPrefix(entry.token, /^provider:\s*/);
  return preview(
    "Server config",
    `Set provider: ${provider} in the server's sandbox block (omni server --config). Each managed session gets its own remote host.`,
    [
      key("sandbox"),
      key("provider", provider, 1),
      key("server_url", "https://your-server.example.com", 1),
    ],
  );
}

const SEARCH_KEYS = {
  duckduckgo: "none",
  keenable: "optional",
};

function toolPreview(entry) {
  if (entry.name === "Nimble") {
    // /docs/build/tools#nimble-web-research-and-extraction
    return preview(
      "Agent YAML",
      "Install the nimble extra and enable Nimble's research agent under tools.builtins.",
      [
        note("pip install 'omnigent[nimble]'"),
        key("tools"),
        key("builtins", undefined, 1),
        item("name", "nimble_research", 2),
        key("api_key", "${NIMBLE_API_KEY}", 3),
      ],
    );
  }
  if (entry.name === "Hindsight") {
    // /docs/build/tools#hindsight-long-term-memory
    return preview(
      "Agent YAML",
      "Install the memory extra and enable Hindsight long-term memory (also hindsight_retain and hindsight_reflect).",
      [
        note("pip install 'omnigent[memory]'"),
        key("tools"),
        key("builtins", undefined, 1),
        item("name", "hindsight_recall", 2),
        key("api_key", "${HINDSIGHT_API_KEY}", 3),
      ],
    );
  }
  // /docs/build/tools#websearch
  const provider = stripPrefix(entry.token, /^search_provider:\s*/);
  const keyMode = SEARCH_KEYS[provider] ?? "required";
  const envName = `${provider.toUpperCase()}_API_KEY`;
  const lines = [
    key("tools"),
    key("builtins", undefined, 1),
    item("name", "web_search", 2),
    key("search_provider", provider, 3),
  ];
  if (keyMode === "required") lines.push(key("api_key", `\${${envName}}`, 3));
  if (provider === "google") lines.push(key("engine_id", "<engine-id>", 3));
  if (keyMode === "optional") {
    lines.push({
      indent: 3,
      comment: `# api_key: \${${envName}}   # optional: lifts rate limits`,
    });
  }
  const summary = {
    none: `Built-in web_search backed by ${entry.name}. Keyless, no api_key needed.`,
    optional: `Built-in web_search backed by ${entry.name}. Keyless by default; an api_key lifts rate limits.`,
    required: `Built-in web_search backed by ${entry.name}. Requires an api_key${provider === "google" ? " and engine_id" : ""}.`,
  }[keyMode];
  return preview("Agent YAML", summary, lines);
}

function workflowPreview(entry) {
  switch (entry.name) {
    case "GitHub":
      // /docs/deploy/github-connect
      return preview(
        "Server environment",
        "Wire a GitHub App so users can connect GitHub and their managed sandboxes run git and gh as them. Requires the credential store.",
        [
          env("OMNIGENT_GITHUB_APP_CLIENT_ID", "<client-id>"),
          env("OMNIGENT_GITHUB_APP_CLIENT_SECRET", "<client-secret>"),
          note("Users: Settings → Sandbox Integrations → Connect GitHub"),
        ],
      );
    case "GitLab":
      // /docs/interact/web-ui#gitlab-merge-requests
      return preview(
        "Execution host",
        "Merge requests appear in the session's Pull Requests tab, read with a glab login or a GitLab token.",
        [
          cmd("glab auth login --hostname gitlab.com"),
          note("or, without glab:"),
          env("GITLAB_TOKEN", "<token>"),
        ],
      );
    case "Azure DevOps":
      // /docs/interact/web-ui#github (read-only PRs); sign-in options from
      // /blog/github-pr-review-in-session
      return preview(
        "Execution host",
        "Pull requests appear read-only in the session's Pull Requests tab, read with Azure CLI sign-in or a PAT.",
        [
          cmd("az login"),
          note("or:"),
          env("AZURE_DEVOPS_EXT_PAT", "<personal-access-token>"),
        ],
      );
    case "Slack":
      // /docs/interact/slack#3-install-and-configure-the-bot
      return preview(
        "Slack bot environment",
        "Run the Socket Mode Slack bot against your Omnigent server with bot and app tokens.",
        [
          env("OMNIGENT_SLACK_BOT_TOKEN", "xoxb-..."),
          env("OMNIGENT_SLACK_APP_TOKEN", "xapp-..."),
          env("OMNIGENT_SERVER_URL", "https://your-server.example.com"),
        ],
      );
    default:
      return fallbackPreview(entry);
  }
}

function infrastructurePreview(entry) {
  switch (entry.name) {
    case "Kubernetes":
      // /docs/deploy/overview#kubernetes
      return preview(
        "Server config + kubectl",
        "Deploy the server with the kustomize manifests; the sandbox-runners overlay starts a runner Pod per managed session.",
        [
          cmd("kubectl apply -k deploy/kubernetes/overlays/sandbox-runners"),
          blank,
          key("sandbox"),
          key("provider", "kubernetes", 1),
        ],
      );
    case "Databricks":
      // /docs/deploy/overview#databricks
      return preview(
        "Databricks workspace",
        "Managed (recommended): Databricks runs the server for you. Self-managed: deploy to Databricks Apps from the repo.",
        [
          note("Managed: enable the Omnigent preview in workspace settings"),
          note("Self-managed: deploy/databricks/deploy.py (Databricks Apps,"),
          note("Lakebase, Unity Catalog Volumes). See the setup guide."),
        ],
      );
    case "Render":
      // /docs/deploy/overview#cloud-platforms
      return preview(
        "One-click deploy",
        "Render provisions the server and managed Postgres over HTTPS.",
        [
          note("Deploy:"),
          note(
            "https://render.com/deploy?repo=https://github.com/omnigent-ai/omnigent",
          ),
        ],
      );
    case "Fly.io":
      // /docs/deploy/overview#cloud-platforms
      return preview(
        "CLI",
        "Deploy with SQLite on a persistent volume; the repo's fly.toml pins a 1 GB machine.",
        [cmd("cd deploy/fly"), cmd("fly deploy")],
      );
    case "AWS KMS":
      // /docs/deploy/credential-store#aws-kms
      return preview(
        "Server environment",
        "Encrypt stored credentials with an AWS KMS key (requires the kms extra).",
        [
          note("pip install 'omnigent[kms]'"),
          env("OMNIGENT_CREDENTIAL_CIPHER", "kms"),
          env("OMNIGENT_CREDENTIAL_KMS_KEY_ID", "<key-id-or-alias>"),
        ],
      );
    case "HashiCorp Vault":
      // /docs/deploy/credential-store#hashicorp-vault-transit
      return preview(
        "Server environment",
        "Encrypt stored credentials with Vault Transit (requires the vault extra).",
        [
          note("pip install 'omnigent[vault]'"),
          env("OMNIGENT_CREDENTIAL_CIPHER", "vault"),
          env("OMNIGENT_CREDENTIAL_VAULT_KEY", "<transit-key>"),
          env("VAULT_ADDR", "https://vault.example.com"),
          env("VAULT_TOKEN", "<token>"),
        ],
      );
    default:
      return fallbackPreview(entry);
  }
}

function fallbackPreview(entry) {
  return preview("Docs", entry.setup ?? "See the setup guide.", [
    note(`${entry.name}: ${entry.setup ?? "see the setup guide"}`),
  ]);
}

const BUILDERS = {
  agents: agentPreview,
  models: modelPreview,
  sandboxes: sandboxPreview,
  tools: toolPreview,
  workflows: workflowPreview,
  infrastructure: infrastructurePreview,
};

/** @returns {{ surface: string, summary: string, lines: object[], raw: string }} */
export function buildConfigPreview(entry) {
  return (BUILDERS[entry.category] ?? fallbackPreview)(entry);
}

// ---- Markdown reference (public/ecosystem.md) ------------------------------

// Split a preview into fenced blocks: consecutive YAML lines become one
// ```yaml block and shell/env lines one ```sh block. Comments and blank lines
// join the block they sit in.
function fencedBlocks(lines) {
  const blocks = [];
  let current = null;
  for (const line of lines) {
    const kind = lineKind(line);
    // A typed line opens a new block unless the current one is the same kind
    // or still untyped (only comments so far), which it then claims.
    const fits =
      current &&
      (kind === null || current.kind === null || current.kind === kind);
    if (!fits) {
      current = { kind, lines: [] };
      blocks.push(current);
    } else if (current.kind === null) {
      current.kind = kind;
    }
    current.lines.push(lineText(line));
  }
  return blocks
    .map((b) => ({ ...b, lines: trimBlank(b.lines) }))
    .filter((b) => b.lines.length)
    .map((b) => `\`\`\`${b.kind ?? "sh"}\n${b.lines.join("\n")}\n\`\`\``);
}

function trimBlank(lines) {
  let start = 0;
  let end = lines.length;
  while (start < end && lines[start] === "") start++;
  while (end > start && lines[end - 1] === "") end--;
  return lines.slice(start, end);
}

/**
 * Builds the agent-readable ecosystem reference.
 * @param {string} siteUrl absolute origin used for docs links
 */
export function buildEcosystemMarkdown(siteUrl) {
  const abs = (href) => new URL(href, `${siteUrl}/`).toString();
  const total = INTEGRATION_CATEGORIES.reduce(
    (n, cat) => n + integrationsIn(cat.id).length,
    0,
  );
  const out = [
    "# Omnigent ecosystem",
    "",
    `> Every coding agent, model provider, sandbox, tool, workflow, and platform with built-in Omnigent support (${total} integrations), with the exact config that turns each one on and a link to its setup guide.`,
    "",
    `Human-readable page: ${abs("/ecosystem")}. Placeholders use \`<angle-brackets>\`; secrets use \`\${ENV_VAR}\` references. "Agent YAML" is an agent spec run with \`omni run\`; "Server config" is the file passed to \`omni server --config\`; user settings live in \`~/.omnigent/config.yaml\`.`,
    "",
    "## Contents",
    "",
    ...INTEGRATION_CATEGORIES.map(
      (cat) =>
        `- [${cat.label}](#${cat.label.toLowerCase().replace(/\s+/g, "-")}) (${integrationsIn(cat.id).length}): ${cat.short}`,
    ),
    "",
  ];
  for (const cat of INTEGRATION_CATEGORIES) {
    out.push(`## ${cat.label}`, "", `${cat.short}.`, "");
    for (const entry of integrationsIn(cat.id)) {
      const config = buildConfigPreview(entry);
      const meta = [
        entry.tier && `Support: ${entry.tier}`,
        entry.token && `Config value: \`${entry.token}\``,
        `Setup: ${config.surface}`,
        `Docs: ${abs(entry.href)}`,
      ].filter(Boolean);
      out.push(`### ${entry.name}`, "", config.summary, "");
      out.push(...meta.map((m) => `- ${m}`), "");
      out.push(...fencedBlocks(config.lines).flatMap((b) => [b, ""]));
    }
  }
  return out.join("\n");
}
