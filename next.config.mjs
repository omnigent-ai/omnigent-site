import createMDX from "@next/mdx";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import { remarkHeadingIds } from "./lib/heading-ids.mjs";

// scripts/generate-llms-files.mjs writes a Markdown version of every docs page
// to public/<route>.md. A docs redirect gets a matching .md redirect, so an
// agent holding an old .md URL lands on the new page's Markdown.
const isDocsPath = (href) =>
  href === "/docs" || /^\/(docs|quickstart)\//.test(href);
const withMarkdownRedirects = (redirects) => [
  ...redirects,
  ...redirects
    .filter(
      ({ source, destination }) =>
        isDocsPath(source) && isDocsPath(destination) && !source.includes(":"),
    )
    .map(({ source, destination, permanent }) => ({
      source: `${source}.md`,
      destination: `${destination.split("#")[0]}.md`,
      permanent,
    })),
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Allow .mdx files to be treated as pages alongside .js.
  pageExtensions: ["js", "jsx", "md", "mdx"],
  async redirects() {
    return withMarkdownRedirects([
      // /quickstart has no page of its own. Redirect here rather than with
      // redirect() in a page: a prerendered redirect() page answers 307 with
      // no Location header, which Search Console reports as a redirect error.
      {
        source: "/quickstart",
        destination: "/quickstart/install",
        permanent: false,
      },
      {
        source: "/docs/policies/os-sandbox",
        destination: "/docs/reference/configuration/os-sandbox",
        permanent: true,
      },
      {
        source: "/docs/deploy/cloud-sandbox",
        destination: "/docs/deploy/cloud-sandbox-host",
        permanent: true,
      },
      {
        source: "/docs/deploy/cloud-runner",
        destination: "/docs/deploy/cloud-sandbox-host",
        permanent: true,
      },
      {
        source: "/docs/build/harnesses",
        destination: "/docs/build/harnesses/supported",
        permanent: true,
      },
      {
        source: "/docs/collaborate/overview",
        destination: "/docs/collaborate",
        permanent: true,
      },
      {
        source: "/docs/build/scheduled-tasks",
        destination: "/docs/automate/automation-api",
        permanent: true,
      },
      // Polly and Debby are sections of Built-in Multi-AI Agents. Links to a
      // section that moved to another page are redirected in the browser by
      // lib/section-redirects.js, because a server redirect never sees `#`.
      {
        source: "/docs/use/builtin-agents/polly",
        destination: "/docs/use/builtin-agents#polly",
        permanent: true,
      },
      {
        source: "/docs/use/builtin-agents/debby",
        destination: "/docs/use/builtin-agents#debby",
        permanent: true,
      },
      {
        // No /download page yet. The desktop Install section lists every
        // platform's download.
        source: "/download",
        destination: "/docs/interact/desktop#install",
        permanent: false,
      },
      {
        source: "/download/mac",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.26.0-arm64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac/v0.26.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.26.0-arm64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac/v0.25.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.25.0-arm64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac/v0.24.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.24.0-arm64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac/v0.21.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.21.0-arm64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac/v0.18.1",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.18.1-arm64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac/v0.18.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.18.0-arm64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac/v0.17.2",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.17.2-arm64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac/v0.17.1",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.17.1-arm64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac/v0.17.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.17.0-arm64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac/v0.14.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.14.0-arm64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac/v0.13.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.13.0-arm64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac/v0.12.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.12.0-arm64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac/v0.10.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.10.0-arm64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac-x64",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.26.0-x64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac-x64/v0.26.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.26.0-x64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac-x64/v0.25.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.25.0-x64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac-x64/v0.24.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.24.0-x64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac-x64/v0.21.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.21.0-x64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac-x64/v0.18.1",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.18.1-x64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac-x64/v0.18.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.18.0-x64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac-x64/v0.17.2",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.17.2-x64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac-x64/v0.17.1",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.17.1-x64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac-x64/v0.17.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.17.0-x64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac-x64/v0.14.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.14.0-x64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac-x64/v0.13.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.13.0-x64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac-x64/v0.12.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.12.0-x64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac-x64/v0.10.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.10.0-x64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac/v0.9.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.9.0-arm64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac/v0.1.1",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.1.1-arm64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac/v0.3.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.3.0-arm64.dmg",
        permanent: false,
      },
      {
        source: "/download/mac/v0.5.0",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/Omnigent-0.5.0-arm64.dmg",
        permanent: false,
      },
      {
        source: "/download/windows",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/win/Omnigent%20Setup%200.26.0.exe",
        permanent: false,
      },
      {
        source: "/download/linux-deb",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/linux/omnigent-desktop-electron_0.26.0_amd64.deb",
        permanent: false,
      },
      {
        source: "/download/linux-appimage",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/linux/Omnigent-0.26.0.AppImage",
        permanent: false,
      },
      // Desktop auto-update feed. The manifests (latest-mac.yml /
      // latest-linux.yml / latest.yml) are served as static files from
      // public/_desktop/updates/; the binaries (~120 MB) live on the vercel
      // blob bucket and are 307-redirected here so electron-updater resolves
      // them relative to the omnigent.ai feed URL (keeps big binaries out of
      // the git repo / Next static dir).
      //
      // We redirect (not rewrite) because electron-updater issues multi-Range
      // requests for .blockmap-based delta downloads and resumable full
      // downloads; proxying that through an edge rewrite has historically
      // mangled the Range headers (returns the full body / 501 / wrong
      // content-type), so we point the client straight at the blob CDN, which
      // answers ranges natively. electron-updater's HttpExecutor follows up
      // to 10 redirects. `permanent: false` (307) so version-specific blob
      // URLs aren't cached long-term across releases.
      //
      // electron-updater fetches every artifact (and its .blockmap) by bare
      // filename from the feed base, so route each to its platform subdir by
      // the filename token. The .yml manifests don't match any of these, so
      // they fall through to the static files in public/.
      {
        source: "/_desktop/updates/:file(.*(?:mac\\.zip|\\.dmg).*)",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/mac/:file",
        permanent: false,
      },
      {
        source: "/_desktop/updates/:file(.*(?:\\.AppImage|\\.deb).*)",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/linux/:file",
        permanent: false,
      },
      {
        source: "/_desktop/updates/:file(.*\\.exe.*)",
        destination:
          "https://diksk5m140cfbma7.public.blob.vercel-storage.com/win/:file",
        permanent: false,
      },
    ]);
  },
  // Markdown versions of docs pages: served as UTF-8 Markdown, and kept out of
  // search indexes so the HTML page stays the one that ranks. Agents that
  // fetch the .md directly are unaffected.
  async headers() {
    return [
      {
        source: "/:page(docs|quickstart)/:rest*.md",
        headers: [
          { key: "Content-Type", value: "text/markdown; charset=utf-8" },
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/install.sh",
        destination:
          "https://raw.githubusercontent.com/omnigent-ai/omnigent/main/scripts/install_oss.sh",
      },
    ];
  },
};

const withMDX = createMDX({
  options: {
    // remarkHeadingIds puts heading ids in the server HTML, using the same
    // rule as check-links.mjs and llms.txt (lib/heading-ids.mjs).
    remarkPlugins: [remarkGfm, remarkHeadingIds],
    rehypePlugins: [[rehypePrettyCode, { theme: "github-dark" }]],
  },
});

export default withMDX(nextConfig);
