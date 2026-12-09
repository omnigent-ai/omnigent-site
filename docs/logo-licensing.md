# Third-party logos

Logos in `public/logos/` identify the products Omnigent works with, on pages such as
`/ecosystem` and the docs. Using them is a
nominative, compatibility reference ("works with X"), never a claim of
endorsement, sponsorship, or partnership.

**Rule for adding a mark:** add a vendor logo only when the owner publishes
terms that permit this use without a separate approval, or has given written
permission (recorded below with its date). Use the official file,
unmodified apart from resizing. Otherwise the entry stays text: `/ecosystem`
renders a typographic fallback, which is also the "plain text" form that the
stricter policies (AWS, Linux Foundation, GitLab, Google) explicitly allow.
Record every new mark, its source, and its conditions in this file.

Audit date: **2026-12-08**. Quotes marked † were re-read directly from the live
page; policies change, so re-check before updating assets.

## Added marks

| Integration | File                  | Source (verified 200)                                                                                                                                                                 | Size / format                                                                                         | Conditions and how this use complies                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ----------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cursor      | `agents/cursor.svg`   | Brand page https://cursor.com/brand → kit `cursor-brand-assets.zip` → `General Logos/Cube/SVG/CUBE_2D_LIGHT.svg`                                                                      | SVG, viewBox 466.73×532.09; ink `#26251e` (the "light background" variant)                            | Standard brand page; no third-party restriction published. Naming rule†: "Refer to us as Cursor. Not Cursor AI or Cursor Code." The catalog uses "Cursor". The standalone cube is used, not a lockup.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| OpenCode    | `agents/opencode.svg` | https://opencode.ai/brand/files/opencode-logo-transparent-light.svg (the page's "Variants → Default → Logo, light": "The logo to use almost everywhere")                              | SVG, 240×300 (fixed 4:5); ink `#1F1F1F`, inner shade at 20% opacity                                   | † "Use the light versions on light backgrounds" (our plate is always white). "The logo and the wordmark are separate, so use one or the other, never both together" (logo only). Trademarks: "Do not use them to suggest that Anomaly endorses or sponsors you." Integrations section: tools that work with OpenCode "can say so" and should use a badge or partner lockup. **Gotchas:** keep 2 strokes of clear space; minimum size is 16×20px. Measured on `/ecosystem/v3` (Config Explorer): the 28px row plate draws the mark at about 15×19px (just under the minimum) with about 1.2 strokes of side clearance; the 40px inspector draws about 22×28px (above the minimum) with about 1.6 strokes. Neither plate fully meets the 2-stroke rule; a per-item inset would be needed to meet the row minimum. |
| Tavily      | `tools/tavily.svg`    | https://www.tavily.com/logos/tavily-mark-black.svg (from https://www.tavily.com/brand)                                                                                                | SVG, 55×55; ink `#1F1E1E`                                                                             | † "Referential Use (Nominative Fair Use): Third parties may refer to Tavily assets to identify Tavily products or services (e.g. in compatibility statements), provided that: The use is necessary to identify the product or service; No suggestion of endorsement, sponsorship, or affiliation is made; Tavily brand assets are not used more prominently than necessary." Used unmodified and at the same size as every other mark. **Gotcha:** the page also says not to "combine Tavily assets with other brands without permission". A logo index is arguably not combining, but if in doubt ask support@tavily.com.                                                                                                                                                                                      |
| Daytona     | `runners/daytona.svg` | Glyph shown on https://www.daytona.io/brand (Framer CDN `framerusercontent.com/images/k2z1jCEWqymEd7reVoRseEVMFHU.svg`). The full kit is a Google Drive folder linked from that page. | SVG, 512×512, black glyph. `viewBox="0 0 512 512"` was added for reliable scaling; artwork unchanged. | † "Whether you're showcasing an integration or simply mentioning us in your article, we've put together some guidelines…" and "Use the Logotype whenever possible and the Glyph only in UI with limited space." The 28px/40px marks are limited-space UI, so the glyph is used. "To make any use of our marks in a way not covered by these guidelines, please contact us and include a visual mockup." Replaces the wide wordmark `runners/daytona.png`, which is kept because it is tracked on `main`. The repo `daytonaio/daytona` is archived and declares no license.                                                                                                                                                                                                                                      |
| Islo        | `runners/islo.svg`    | https://islo.dev/islo-mark.svg (the mark the site itself links)                                                                                                                       | SVG, viewBox `1.75 1.75 66.50 66.50` (256×256), single ink `#0E0A1F`; unmodified                      | **Written permission** from Incredibuild/Islo (2026-12-08). Islo publishes no brand or trademark policy of its own (its terms have no logo clause), so this permission authorises the use. Keep the mark unmodified; re-confirm with Islo if the use changes beyond the `/ecosystem` listing.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

## Dropped from the catalog

These audited entries were removed from `/ecosystem` on 2026-12-09, along with
GitHub Actions, PostgreSQL, Hugging Face Spaces, Docker, and Railway. Their audit is kept for reference if any return.

- **Jira (Atlassian).** https://www.atlassian.com/legal/trademark (rendered in
  headless Chrome) gives the explicit logo permission only under "For Our
  Partners and Vendors" ("if you are an authorized partner or vendor…"), then
  says †"All other usages of the Atlassian logos require the written approval
  of Atlassian." The public fair-use clause ("you may use the foregoing
  trademarks… without our written consent") doesn't clearly extend to logos,
  and requests go through a Trademark Usage Request form. Outreach:
  trademarks@atlassian.com.
- **Linear.** Kit: https://static.linear.app/design-assets/Linear-Brand-Assets.zip?v=3
  (https://linear.app/brand). †Don't "combine these graphics with any other
  graphics without written consent from Linear." Unclear; ask hello@linear.app.
- **PagerDuty.** Logo: https://cdn.pagerduty.com/wp-content/uploads/2022/11/PagerDuty-Green-logo.svg.
  Co-branding rules are on Brandfolder (https://brandguides.brandfolder.com/pagerduty)
  and weren't readable. Unclear.
- **CockroachDB.** No logo kit or policy found; "All rights reserved" only.
  Unclear.
- **SQLite.** No logo found. The code is public domain; the name and logo aren't
  addressed. Unclear.

## Borrowed parent-brand marks (not yet audited)

These entries reuse a parent company's existing mark because the product has no
local logo. Their owners' policies have **not** been audited yet:

| Entry          | Mark used                           | Note                                                                                                |
| -------------- | ----------------------------------- | --------------------------------------------------------------------------------------------------- |
| GitHub Copilot | GitHub mark (`components/icons.js`) | Copilot has its own mark. Check GitHub's logo policy before treating the GitHub mark as a stand-in. |
| Grok Build     | `providers/xai.png`                 | xAI mark standing in for the Grok Build product.                                                    |
| Azure DevOps   | `gateways/azure.png`                | Generic Azure mark, not the Azure DevOps product icon. Check Microsoft's trademark guidelines.      |

## Audited integrations without a logo

Every entry below currently renders as text (a monogram or the name) on `/ecosystem`.

### Permitted (open, nominative, or standard guidelines)

Cursor, OpenCode, and Tavily were added under their published terms, and Islo
under written permission (see above). Jira was reclassified as gated and then
dropped from the catalog.

### Restricted (written approval required for logo use)

| Integration         | Policy / source                                                                                         | Key restriction                                                                                                                                                                                                                                                                                                   | Outreach                                             |
| ------------------- | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| NVIDIA OpenShell    | https://www.nvidia.com/en-us/about-nvidia/legal-info/logo-brand-usage/                                  | † Logo "may not be used in any manner that isn't expressly authorized in writing by NVIDIA." Repo assets: `github.com/ai-openshell/openshell/docs/brand/assets/` (Apache-2.0 code; §6 grants no trademark rights).                                                                                                | NVIDIA brand team                                    |
| AWS Lambda MicroVMs | https://aws.amazon.com/trademark-guidelines/ · https://aws.amazon.com/architecture/icons/               | † Fair use "should be in plain text only (no logos)"; † icons are licensed "to create architecture diagrams."                                                                                                                                                                                                     | trademarks@amazon.com                                |
| AWS KMS             | Same as above                                                                                           | Same as above                                                                                                                                                                                                                                                                                                     | trademarks@amazon.com                                |
| Kiro (AWS)          | Same as above (kiro.dev links AWS legal; `kiro.dev/brand` returns 404)                                  | Same as above                                                                                                                                                                                                                                                                                                     | trademarks@amazon.com                                |
| Kimi Code           | https://kimi.ai/policies/logo-usage-terms                                                               | † "licensed solely for editorial, media, and non-commercial promotional uses"; no implied endorsement "without prior written consent."                                                                                                                                                                            | Contact via https://www.kimi.ai/resources/kimi-brand |
| Google Search       | https://partnermarketinghub.withgoogle.com/brands/google/branding-guidelines/how-to-show-googles-brand/ | Product icons: "request permission through our approval form" (Partner Marketing Hub login).                                                                                                                                                                                                                      | Partner Marketing Hub                                |
| Keenable            | https://keenable.ai/terms                                                                               | † No license to the marks "without our prior written permission in each instance."                                                                                                                                                                                                                                | Keenable (via site)                                  |
| GitLab              | https://handbook.gitlab.com/handbook/marketing/brand-experience/trademark-guidelines/                   | † "Requests to use the Logos in or on marketing materials (including websites…) … user interfaces for products, integrations, or deployments … will generally be refused." Name-only compatibility statements are allowed.                                                                                        | GitLab representative (partners only)                |
| Slack               | https://slack.com/media-kit · https://slack.com/terms-of-service/slack-brand                            | † Marks may be used "only in limited circumstances and as specified in these guidelines"; don't redistribute assets; other uses need a support request with a mockup.                                                                                                                                             | Slack support request                                |
| Kubernetes          | https://github.com/cncf/artwork (LICENSE.md) · https://www.linuxfoundation.org/legal/trademark-usage    | † "All artwork in this repo is made available under the Linux Foundation trademark usage guidelines" (not a CC license). Word-mark "compatible with Kubernetes" is fine; check with CNCF before using the logo on websites.                                                                                       | info@cncf.io · trademarks@linuxfoundation.org        |
| HashiCorp Vault     | https://www.hashicorp.com/trademark-policy                                                              | † Other logo uses "must be approved in writing." **Exception:** project graphic logos (e.g. the Vault triangle) may be used without permission, but "only to identify and hyperlink to main page of the specific HashiCorp project website." Our rows link to our docs, so this exception doesn't apply as built. | HashiCorp marketing                                  |

### Unclear (no published policy covering this use)

Logo files exist for most of these, but the owner publishes no rule that covers
a third-party integrations listing. Ask before adding.

| Integration  | Official logo found (verified 200)                                                                                            | Notes                                                                                                   |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Antigravity  | https://antigravity.google/assets/image/brand/antigravity-icon__full-color.svg (press page https://antigravity.google/press/) | Google-owned. The only public allowance is the "Open in Antigravity" button; brand standards are gated. |
| Devin        | https://devin.ai/assets/brand/logos/devin/Devin_Symbol.svg (https://devin.ai/brand)                                           | No usage text; black variants only. Cognition.                                                          |
| Hermes       | None found                                                                                                                    | Nous Research; repo app icons are not a confirmed brand mark.                                           |
| Qwen Code    | https://qwenlm.github.io/img/logo.png                                                                                         | Alibaba/Qwen; PNG only.                                                                                 |
| Goose        | https://raw.githubusercontent.com/aaif-goose/goose/main/documentation/static/img/logo.svg                                     | Repo moved to `aaif-goose`. Don't use the Block lockup.                                                 |
| Jcode        | None found                                                                                                                    | MIT project (jcode.sh).                                                                                 |
| OpenClaw     | https://openclaw.ai/brand/openclaw-horizontal-light-text.svg (and `-dark-text`)                                               | Wordmark only; press@openclaw.org.                                                                      |
| Blaxel       | None found                                                                                                                    | Joining Baseten; brand may change.                                                                      |
| Microsandbox | None found (repo banners only)                                                                                                | Super Rad Company; Apache-2.0.                                                                          |
| Boxlite      | https://raw.githubusercontent.com/boxlite-ai/boxlite/main/assets/logo/boxlite-icon.svg (and `-dark.svg`)                      | Repo has a logo README with colour guidance only.                                                       |
| Gensee       | https://www.gensee.ai/images/genseeai-horizontal-logo.png                                                                     | PNG wordmark only; terms claim the logos.                                                               |
| Nimble       | Black SVG linked from https://www.nimbleway.com/                                                                              | No brand page.                                                                                          |
| Hindsight    | https://hindsight.ai/hindsight-logo-horizontal.svg                                                                            | Vectorize AI.                                                                                           |
| Perplexity   | https://frontend-cdn.perplexity.ai/_agi_assets/marketing/hub/brand/logos/2026-10-08/perplexity-symbol-offblack.svg            | https://www.perplexity.ai/hub/brand; requests go through Slack.                                         |
| DuckDuckGo   | Kit: https://staticcdn.duckduckgo.com/press/DuckDuckGo-Brand-Logo.zip                                                         | The rules are in a PDF inside the kit that hasn't been read yet.                                        |

## Files not used on `/ecosystem`

Most predate this audit and were not re-audited; some are used by docs components
(`components/GatewayLogos.js`, `components/ProviderKeyTable.js`). The last five
belonged to entries dropped on 2026-12-09.

`agents/claude-sdk.png`, `agents/llama.png`, `agents/openai-agents.png`,
`agents/yaml.png`, `gateways/{cloudflare,gpt4all,helicone,huggingface,kong,litellm,lmstudio,localai,mlflow,openrouter,portkey,vercel,vllm}.png`,
`observability/{mlflow,opentelemetry}.svg`, `platforms/flyio.png`,
`platforms/railway.png`, `runners/daytona.png`, `observability/docker.svg`,
`observability/postgresql.svg`, `platforms/railway.svg`, and
`platforms/hf-spaces.png`.
