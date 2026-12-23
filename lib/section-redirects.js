// Sections that moved to another page. A server redirect never sees the `#`
// part of a URL, so components/SectionRedirect.js follows these in the
// browser. Each key is the old page, then the old heading id; each value is
// the section's new address.
export const sectionRedirects = {
  "/docs/interact/web-ui": {
    "nested-agents": "/docs/multi-ai/nested-agents",
    "switching-nested-agents-from-the-session-title":
      "/docs/multi-ai/nested-agents#switching-nested-agents-from-the-session-title",
    "moving-sessions-into-and-out-of-a-nest":
      "/docs/multi-ai/nested-agents#moving-sessions-into-and-out-of-a-nest",
  },
  "/docs/build/tools": {
    "sub-agent-tools": "/docs/multi-ai/sub-agents",
    "inline-definition": "/docs/multi-ai/sub-agents#inline-definition",
    "external-directory": "/docs/multi-ai/sub-agents#external-directory",
  },
  "/docs/programmatic": {
    "let-an-agent-manage-other-sessions":
      "/docs/multi-ai/agent-to-agent-sessions#let-an-agent-manage-other-sessions",
    "start-a-session-on-a-connected-host":
      "/docs/multi-ai/agent-to-agent-sessions#start-a-session-on-a-connected-host",
    "let-an-agent-organize-sessions-and-projects":
      "/docs/multi-ai/agent-to-agent-sessions#let-an-agent-organize-sessions-and-projects",
    "use-bundled-skills-for-multi-agent-workflows":
      "/docs/multi-ai/agent-to-agent-sessions#use-bundled-skills-for-multi-agent-workflows",
  },
  "/docs/build/harnesses/configuration": {
    "claude-code": "/docs/build/harnesses/claude-code",
    "sandboxed-claude-sdk-sessions":
      "/docs/build/harnesses/claude-code#sandboxed-claude-sdk-sessions",
    "claude-code-configuration-edits-ask-first":
      "/docs/build/harnesses/claude-code#claude-code-configuration-edits-ask-first",
    "enterprise-managed-mcpjson":
      "/docs/build/harnesses/claude-code#enterprise-managed-mcpjson",
    codex: "/docs/build/harnesses/codex",
    "use-your-codex-configtoml-provider":
      "/docs/build/harnesses/codex#use-your-codex-configtoml-provider",
    "select-a-codex-profile-with-profile":
      "/docs/build/harnesses/codex#select-a-codex-profile-with-profile",
    "policy-hooks-cant-be-turned-off-by-project-config":
      "/docs/build/harnesses/codex#policy-hooks-cant-be-turned-off-by-project-config",
    antigravity: "/docs/build/harnesses/antigravity",
    "configure-native-agy-credentials":
      "/docs/build/harnesses/antigravity#configure-native-agy-credentials",
    "external-gemini-api-gateway":
      "/docs/build/harnesses/antigravity#external-gemini-api-gateway",
    databricks: "/docs/build/harnesses/antigravity#databricks",
    "verify-the-connection":
      "/docs/build/harnesses/antigravity#verify-the-connection",
    "upgrading-from-an-earlier-omnigent":
      "/docs/build/harnesses/antigravity#upgrading-from-an-earlier-omnigent",
    "mcp-servers": "/docs/build/harnesses/antigravity#mcp-servers",
    "workspace-trust-1": "/docs/build/harnesses/antigravity#workspace-trust",
    "messages-during-a-running-turn":
      "/docs/build/harnesses/antigravity#messages-during-a-running-turn",
    "permission-prompts":
      "/docs/build/harnesses/antigravity#permission-prompts",
    "session-token-on-a-shared-linux-host":
      "/docs/build/harnesses/antigravity#session-token-on-a-shared-linux-host",
    devin: "/docs/build/harnesses/devin",
    "model-and-effort": "/docs/build/harnesses/devin#model-and-effort",
    "launch-options": "/docs/build/harnesses/devin#launch-options",
    "workspace-trust": "/docs/build/harnesses/devin#workspace-trust",
    "genie-code": "/docs/build/harnesses/genie-code",
    "install-and-sign-in":
      "/docs/build/harnesses/genie-code#install-and-sign-in",
    "genie-060-and-later":
      "/docs/build/harnesses/genie-code#genie-060-and-later",
    "older-genie-releases":
      "/docs/build/harnesses/genie-code#older-genie-releases",
    "model-and-routing": "/docs/build/harnesses/genie-code#model-and-routing",
    approvals: "/docs/build/harnesses/genie-code#approvals",
    "binary-and-environment":
      "/docs/build/harnesses/genie-code#binary-and-environment",
    "github-copilot": "/docs/build/harnesses/github-copilot",
    authentication: "/docs/build/harnesses/github-copilot#authentication",
    "model-provider": "/docs/build/harnesses/github-copilot#model-provider",
    "github-enterprise-host":
      "/docs/build/harnesses/github-copilot#github-enterprise-host",
    "grok-build": "/docs/build/harnesses/grok-build",
    hermes: "/docs/build/harnesses/hermes",
    jcode: "/docs/build/harnesses/jcode",
    "kimi-code": "/docs/build/harnesses/kimi-code",
    "tool-call-policies": "/docs/build/harnesses/kimi-code#tool-call-policies",
    opencode: "/docs/build/harnesses/opencode",
    "supported-version": "/docs/build/harnesses/opencode#supported-version",
    "authentication-1": "/docs/build/harnesses/opencode#authentication",
    "amazon-bedrock": "/docs/build/harnesses/opencode#amazon-bedrock",
    "model-and-instructions":
      "/docs/build/harnesses/opencode#model-and-instructions",
    "approvals-and-policies":
      "/docs/build/harnesses/opencode#approvals-and-policies",
    "one-server-per-conversation":
      "/docs/build/harnesses/opencode#one-server-per-conversation",
    troubleshooting: "/docs/build/harnesses/opencode#troubleshooting",
    pi: "/docs/build/harnesses/pi",
    "project-trust-and-appendsystemmd":
      "/docs/build/harnesses/pi#project-trust-and-appendsystemmd",
    "tool-approvals-in-pi": "/docs/build/harnesses/pi#tool-approvals-in-pi",
    "curated-model-shortlist":
      "/docs/build/harnesses/pi#curated-model-shortlist",
    "keep-other-harnesses-credentials-out-of-pi":
      "/docs/build/harnesses/pi#keep-other-harnesses-credentials-out-of-pi",
    "mcp-servers-from-claude-code-codex-and-cursor":
      "/docs/build/harnesses/pi#mcp-servers-from-claude-code-codex-and-cursor",
    "custom-acp-agents": "/docs/build/harnesses/custom-acp-agents",
    "workspace-file-mentions":
      "/docs/build/harnesses/custom-acp-agents#workspace-file-mentions",
    "model-picker": "/docs/build/harnesses/custom-acp-agents#model-picker",
    "import-agents-from-openclaw":
      "/docs/build/harnesses/custom-acp-agents#import-agents-from-openclaw",
    "drive-the-openclaw-gateway":
      "/docs/build/harnesses/custom-acp-agents#drive-the-openclaw-gateway",
  },
  "/docs/collaborate": {
    fork: "/docs/multi-ai/fork-to-another-agent",
    "fork-onto-a-cloud-sandbox":
      "/docs/multi-ai/fork-to-another-agent#fork-onto-a-cloud-sandbox",
  },
};

// The new address for `pathname` + `hash`, or null when that section has not
// moved.
export function sectionRedirectTarget(pathname, hash) {
  const id = decodeURIComponent((hash ?? "").replace(/^#/, ""));
  if (!id) return null;
  return sectionRedirects[pathname]?.[id] ?? null;
}
