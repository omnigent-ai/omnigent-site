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
    "session-titles": "/docs/workspace/working-with-sessions#session-titles",
    "export-a-session":
      "/docs/workspace/working-with-sessions#export-a-session",
    "mute-a-session": "/docs/workspace/working-with-sessions#mute-a-session",
    "pin-session-links":
      "/docs/workspace/working-with-sessions#pin-session-links",
    "sidebar-filter-menu":
      "/docs/workspace/working-with-sessions#sidebar-filter-menu",
    "profile-menu-and-settings":
      "/docs/workspace/working-with-sessions#profile-menu-and-settings",
    "back-and-forward":
      "/docs/workspace/working-with-sessions#back-and-forward",
    "session-management": "/docs/workspace/working-with-sessions",
    projects: "/docs/workspace/projects-and-worktrees#projects",
    "reordering-projects":
      "/docs/workspace/projects-and-worktrees#reordering-projects",
    "project-settings-and-defaults":
      "/docs/workspace/projects-and-worktrees#project-settings-and-defaults",
    "edit-project-text-files":
      "/docs/workspace/projects-and-worktrees#edit-project-text-files",
    "new-session-with-new":
      "/docs/workspace/projects-and-worktrees#new-session-with-new",
    "worktree-branches":
      "/docs/workspace/projects-and-worktrees#worktree-branches",
    canvas: "/docs/workspace/projects-and-worktrees#canvas",
    "mentioning-sessions-and-files":
      "/docs/workspace/composer#mentioning-sessions-and-files",
    "messages-from-other-sessions":
      "/docs/workspace/composer#messages-from-other-sessions",
    "multi-modal-input": "/docs/workspace/composer#multi-modal-input",
    "attach-archives-office-documents-databases-and-mp4-videos":
      "/docs/workspace/composer#attach-archives-office-documents-databases-and-mp4-videos",
    "images-in-agent-replies":
      "/docs/workspace/composer#images-in-agent-replies",
    "message-queue-and-steering":
      "/docs/workspace/composer#message-queue-and-steering",
    "interrupt-and-send": "/docs/workspace/composer#interrupt-and-send",
    "clear-the-conversation-with-clear":
      "/docs/workspace/composer#clear-the-conversation-with-clear",
    "set-a-goal-in-a-claude-code-session":
      "/docs/workspace/composer#set-a-goal-in-a-claude-code-session",
    "move-a-running-task-to-the-background":
      "/docs/workspace/composer#move-a-running-task-to-the-background",
    "see-what-fills-the-context-window":
      "/docs/workspace/composer#see-what-fills-the-context-window",
    "hide-unconfigured-harnesses":
      "/docs/workspace/models-and-permissions#hide-unconfigured-harnesses",
    "choose-which-entries-appear-in-agent-pickers":
      "/docs/workspace/models-and-permissions#choose-which-entries-appear-in-agent-pickers",
    "choose-the-launch-model":
      "/docs/workspace/models-and-permissions#choose-the-launch-model",
    "change-reasoning-effort-mid-session":
      "/docs/workspace/models-and-permissions#change-reasoning-effort-mid-session",
    "set-what-the-agent-can-do-without-asking":
      "/docs/workspace/models-and-permissions#set-what-the-agent-can-do-without-asking",
    "start-codex-in-plan-mode":
      "/docs/workspace/models-and-permissions#start-codex-in-plan-mode",
    "model-and-effort-in-a-side-chat":
      "/docs/workspace/side-chats#model-and-effort-in-a-side-chat",
    "slash-commands-in-a-side-chat":
      "/docs/workspace/side-chats#slash-commands-in-a-side-chat",
    "how-a-side-chat-is-created":
      "/docs/workspace/side-chats#how-a-side-chat-is-created",
    "side-chat-tabs": "/docs/workspace/side-chats#side-chat-tabs",
    "open-sub-agents-in-the-workspace-panel":
      "/docs/workspace/side-chats#open-sub-agents-in-the-workspace-panel",
    "side-chats-with-side-1": "/docs/workspace/side-chats#side-chats-with-side",
    "side-chats": "/docs/workspace/side-chats",
    "interrupted-runs": "/docs/workspace/inbox#interrupted-runs",
    inbox: "/docs/workspace/inbox",
    "reply-from-the-inbox": "/docs/workspace/inbox",
    "tracked-pull-requests":
      "/docs/workspace/pull-requests#tracked-pull-requests",
    "summary-tab": "/docs/workspace/pull-requests#summary-tab",
    "comments-tab": "/docs/workspace/pull-requests#comments-tab",
    "review-conversations":
      "/docs/workspace/pull-requests#review-conversations",
    "link-or-unlink-a-pr": "/docs/workspace/pull-requests#link-or-unlink-a-pr",
    "when-the-host-is-offline":
      "/docs/workspace/pull-requests#when-the-host-is-offline",
    "gitlab-merge-requests":
      "/docs/workspace/pull-requests#gitlab-merge-requests",
    github: "/docs/workspace/pull-requests",
    "file-editor": "/docs/workspace/files-and-diffs#file-editor",
    "code-viewer-and-diffs":
      "/docs/workspace/files-and-diffs#code-viewer-and-diffs",
    "attach-a-selection-to-the-agent":
      "/docs/workspace/files-and-diffs#attach-a-selection-to-the-agent",
    "open-in-vs-code-or-cursor":
      "/docs/workspace/files-and-diffs#open-in-vs-code-or-cursor",
    "data-files-as-tables":
      "/docs/workspace/files-and-diffs#data-files-as-tables",
    "3d-models": "/docs/workspace/files-and-diffs#3d-models",
    "open-chat-commands-in-a-shell":
      "/docs/workspace/files-and-diffs#open-chat-commands-in-a-shell",
    "inline-comments-and-addressing":
      "/docs/workspace/files-and-diffs#inline-comments-and-addressing",
    "commenting-in-markdown-preview":
      "/docs/workspace/files-and-diffs#commenting-in-markdown-preview",
    "platform-aware-modifiers":
      "/docs/workspace/keyboard-shortcuts#platform-aware-modifiers",
    "go-back-and-forward":
      "/docs/workspace/keyboard-shortcuts#go-back-and-forward",
    "find-a-session-by-name":
      "/docs/workspace/keyboard-shortcuts#find-a-session-by-name",
    "workspace-sidebar-and-tabs":
      "/docs/workspace/keyboard-shortcuts#workspace-sidebar-and-tabs",
    "other-global-shortcuts":
      "/docs/workspace/keyboard-shortcuts#other-global-shortcuts",
    "keyboard-shortcuts": "/docs/workspace/keyboard-shortcuts",
    "workspace-panel-default":
      "/docs/workspace/appearance#workspace-panel-default",
    "pin-workspace-tabs": "/docs/workspace/appearance#pin-workspace-tabs",
    "default-workspace-tab": "/docs/workspace/appearance#default-workspace-tab",
    "appearance-settings": "/docs/workspace/appearance#appearance-settings",
    appearance: "/docs/workspace/appearance",
    "choose-mcp-services-before-launch":
      "/docs/build/tools#choose-mcp-services-before-launch",
    "check-mcp-connections-with-mcp":
      "/docs/build/tools#check-mcp-connections-with-mcp",
    "enable-disable-and-reconnect-in-claude-native-sessions":
      "/docs/build/tools#enable-disable-and-reconnect-in-claude-native-sessions",
    "side-chats-with-side": "/docs/workspace/side-chats#side-chats-with-side",
    workflows: "/docs/automate/workflows",
    automations: "/docs/automate/automations",
    collaboration: "/docs/collaborate",
  },
  "/docs/interact/desktop": {
    "voice-dictation": "/docs/workspace/composer#voice-dictation",
    "preview-local-dev-servers":
      "/docs/workspace/built-in-browser-and-annotation#preview-local-dev-servers",
    "previews-from-trusted-remote-hosts":
      "/docs/workspace/built-in-browser-and-annotation#previews-from-trusted-remote-hosts",
    "annotate-and-draw":
      "/docs/workspace/built-in-browser-and-annotation#annotate-and-draw",
    "annotate-on-react-pages":
      "/docs/workspace/built-in-browser-and-annotation#annotate-on-react-pages",
    "open-chat-links-in-the-in-app-browser":
      "/docs/workspace/built-in-browser-and-annotation#open-chat-links-in-the-in-app-browser",
    "local-network-permission":
      "/docs/workspace/built-in-browser-and-annotation#local-network-permission",
    "embedded-browser": "/docs/workspace/built-in-browser-and-annotation",
    "keyboard-shortcuts":
      "/docs/workspace/keyboard-shortcuts#desktop-app-shortcuts",
    "go-back-and-forward":
      "/docs/workspace/keyboard-shortcuts#go-back-and-forward",
    "switch-recent-sessions":
      "/docs/workspace/keyboard-shortcuts#switch-recent-sessions",
    "open-a-new-browser-tab":
      "/docs/workspace/keyboard-shortcuts#open-a-new-browser-tab",
    "close-a-tab": "/docs/workspace/keyboard-shortcuts#close-a-tab",
    "preset-server-urls-via-mdm-macos":
      "/docs/deploy/managed-device-configuration#preset-server-urls-via-mdm-macos",
    "preference-domain":
      "/docs/deploy/managed-device-configuration#preference-domain",
    keys: "/docs/deploy/managed-device-configuration#keys",
    "display-names": "/docs/deploy/managed-device-configuration#display-names",
    "example-macos-managed-preferences":
      "/docs/deploy/managed-device-configuration#example-macos-managed-preferences",
    "what-users-see":
      "/docs/deploy/managed-device-configuration#what-users-see",
  },
  "/docs/interact/mobile": {
    "managed-configuration-org-preset-servers":
      "/docs/deploy/managed-device-configuration#managed-configuration-org-preset-servers",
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
  "/docs/workspace/built-in-browser-and-annotation": {
    "chrome-browser-tab": "/docs/workspace/chrome-browser-tab",
    "turn-on-the-chrome-browser-tab":
      "/docs/workspace/chrome-browser-tab#turn-on-the-chrome-browser-tab",
    "chrome-tabs-per-session":
      "/docs/workspace/chrome-browser-tab#chrome-tabs-per-session",
    "sign-the-browser-in-with-set-up-browser":
      "/docs/workspace/chrome-browser-tab#sign-the-browser-in-with-set-up-browser",
    "what-a-signed-in-browser-shares":
      "/docs/workspace/chrome-browser-tab#what-a-signed-in-browser-shares",
    "reset-browser": "/docs/workspace/chrome-browser-tab#reset-browser",
    "import-sign-ins-from-your-chrome":
      "/docs/workspace/chrome-browser-tab#import-sign-ins-from-your-chrome",
    "okta-verify-and-managed-chrome-profiles":
      "/docs/workspace/chrome-browser-tab#okta-verify-and-managed-chrome-profiles",
    "open-chat-links-in-the-chrome-browser-tab":
      "/docs/workspace/chrome-browser-tab#open-chat-links-in-the-chrome-browser-tab",
    "chrome-browser-tab-limits":
      "/docs/workspace/chrome-browser-tab#chrome-browser-tab-limits",
  },
  "/docs/collaborate": {
    fork: "/docs/multi-ai/fork-to-another-agent",
    "fork-onto-a-cloud-sandbox":
      "/docs/multi-ai/fork-to-another-agent#fork-onto-a-cloud-sandbox",
  },
  "/docs/collaborate/auth": {
    "session-sharing": "/docs/collaborate#session-sharing",
    "public-access": "/docs/collaborate#public-access",
    "maximum-public-permission": "/docs/collaborate#maximum-public-permission",
    "default-visibility-for-new-sessions":
      "/docs/collaborate#default-visibility-for-new-sessions",
  },
  "/docs/automate/automations": {
    "more-settings":
      "/docs/automate/automations#settings-in-the-automation-dialog",
  },
};

// The new address for `pathname` + `hash`, or null when that section has not
// moved.
export function sectionRedirectTarget(pathname, hash) {
  const id = decodeURIComponent((hash ?? "").replace(/^#/, ""));
  if (!id) return null;
  return sectionRedirects[pathname]?.[id] ?? null;
}
