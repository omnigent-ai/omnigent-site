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
