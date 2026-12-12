// Integrations shown in the homepage "Works with" grid. Each tile links to the
// docs page that explains how Omnigent uses that integration.
//
// Naming an integration needs no approval: it states what Omnigent works with.
// A vendor *logo* is shown only when one of these holds, recorded in `logoBasis`:
//   - "on-site":    the file already ships on omnigent.ai (docs pages)
//   - "published":  the owner's published brand terms allow a compatibility
//                   reference (audited 2026-12-08 on the feat/ecosystem-page branch)
//   - "permission": the owner gave written permission (tracked in the
//                   "Omnigent logo asks" sheet, Use of logo = Yes)
// Without a logo the tile renders the name as type, so an entry can be listed
// now and gain its logo once the file or permission arrives.
const HARNESSES = "/docs/build/harnesses/supported";
const MODELS = "/docs/build/models";
const SANDBOXES = "/docs/deploy/cloud-sandbox-host";
const TOOLS = "/docs/build/tools";

export const integrations = [
  {
    name: "Claude Code",
    href: HARNESSES,
    logo: "/logos/agents/claude-code.png",
    logoBasis: "on-site",
  },
  {
    name: "Codex",
    href: HARNESSES,
    logo: "/logos/agents/codex.png",
    logoBasis: "on-site",
  },
  {
    name: "Pi",
    href: HARNESSES,
    logo: "/logos/agents/pi.png",
    logoBasis: "on-site",
  },
  {
    name: "Cursor",
    href: HARNESSES,
    logo: "/logos/agents/cursor.svg",
    logoBasis: "published",
  },
  {
    name: "OpenCode",
    href: HARNESSES,
    logo: "/logos/agents/opencode.svg",
    logoBasis: "published",
    // OpenCode's brand terms ask for two strokes of clear space around the mark.
    logoScale: 0.5,
  },
  {
    name: "OpenAI Agents SDK",
    href: HARNESSES,
    logo: "/logos/providers/openai.png",
    logoBasis: "on-site",
  },
  { name: "Copilot", href: HARNESSES },
  { name: "Goose", href: HARNESSES },
  {
    name: "Anthropic",
    href: MODELS,
    logo: "/logos/providers/anthropic.png",
    logoBasis: "on-site",
  },
  {
    name: "OpenAI",
    href: MODELS,
    logo: "/logos/providers/openai.png",
    logoBasis: "on-site",
  },
  {
    name: "Databricks",
    href: MODELS,
    logo: "/logos/gateways/databricks.png",
    logoBasis: "on-site",
  },
  {
    name: "OpenRouter",
    href: MODELS,
    logo: "/logos/providers/openrouter.png",
    logoBasis: "on-site",
  },
  // Ollama asked how its logo would be used before agreeing; name only until
  // it confirms.
  { name: "Ollama", href: MODELS },
  {
    name: "Modal",
    href: SANDBOXES,
    logo: "/logos/runners/modal.png",
    logoBasis: "on-site",
  },
  {
    name: "Daytona",
    href: SANDBOXES,
    logo: "/logos/runners/daytona.svg",
    logoBasis: "permission",
  },
  {
    name: "Islo",
    href: SANDBOXES,
    logo: "/logos/runners/islo.svg",
    logoBasis: "permission",
  },
  // Keenable and Hindsight gave permission and sent logo files by email; the
  // files still need to be added to public/logos/tools/.
  { name: "Keenable", href: `${TOOLS}#websearch` },
  { name: "Hindsight", href: `${TOOLS}#hindsight-integration` },
  {
    name: "Tavily",
    href: `${TOOLS}#websearch`,
    logo: "/logos/tools/tavily.svg",
    logoBasis: "published",
  },
  { name: "Slack", href: "/docs/interact/slack" },
  { name: "GitHub Actions", href: "/docs/programmatic/github-actions" },
];
