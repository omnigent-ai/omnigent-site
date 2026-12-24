// The URL of a docs page's Markdown version. scripts/generate-llms-files.mjs
// writes one to public/<route>.md for every MDX page under /docs and
// /quickstart, so /docs/omnibox has /docs/omnibox.md. Returns null for any
// other route.
export function markdownUrlFor(pathname) {
  if (typeof pathname !== "string") return null;
  const route = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (route === "/docs" || /^\/(docs|quickstart)\/./.test(route)) {
    return `${route}.md`;
  }
  return null;
}
