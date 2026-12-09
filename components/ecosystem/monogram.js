// Distinct, quiet 2-character monograms for ecosystem entries that have no
// cleared brand mark yet (see docs/logo-licensing.md). Shared by the Config
// Explorer and the Spotlight index so an entry reads the same everywhere.
const MONOGRAMS = {
  Antigravity: "Ag",
  Devin: "Dv",
  Hermes: "Hm",
  "Kimi Code": "Ki",
  Kiro: "Kr",
  "Qwen Code": "Qw",
  Goose: "Gs",
  Jcode: "Jc",
  OpenClaw: "Cl",
  Blaxel: "Bx",
  "NVIDIA OpenShell": "Nv",
  Microsandbox: "Ms",
  Boxlite: "Bl",
  Gensee: "Gn",
  "AWS Lambda MicroVMs": "Lm",
  Nimble: "Nm",
  Hindsight: "Hs",
  Perplexity: "Px",
  "Google Search": "Gg",
  DuckDuckGo: "Dd",
  Keenable: "Kn",
  GitLab: "Gl",
  Slack: "Sl",
  Kubernetes: "K8",
  "AWS KMS": "Km",
  "HashiCorp Vault": "Vt",
};

export function monogramFor(name) {
  if (MONOGRAMS[name]) return MONOGRAMS[name];
  const words = name.trim().split(/\s+/);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return name.slice(0, 2);
}
