// One heading-id rule for the whole site. The same function runs in four
// places, so a section link that works in one place works in all of them:
//   - next.config.mjs (remarkHeadingIds): ids in the server-rendered HTML
//   - scripts/check-links.mjs: verifies `/docs/page#section` links
//   - scripts/generate-llms-files.mjs: section names in llms.txt
//   - components/HeadingAnchors.js and TableOfContents.js: fallback for
//     headings that reach the browser without an id (JS pages)
//
// The slug rule is the one the client components used before ids were
// rendered on the server, so existing section links keep working. Repeated
// headings get -1, -2, ... suffixes (previously they shared one id, so only
// the first could be linked to).
//
// Works on the mdast tree from remark-parse + remark-mdx, and has no
// dependencies so it can run under plain Node.

export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export function createSlugger() {
  const used = new Set();
  return {
    reserve(id) {
      used.add(id);
    },
    slug(text) {
      const base = slugify(text);
      if (base === "") return "";
      let id = base;
      for (let n = 1; used.has(id); n++) id = `${base}-${n}`;
      used.add(id);
      return id;
    },
  };
}

const JSX_TYPES = new Set(["mdxJsxFlowElement", "mdxJsxTextElement"]);
const JSX_HEADING_RE = /^h([1-6])$/;

// The text a reader sees in a heading: text and inline code, through links,
// emphasis and JSX wrappers. Expressions and images contribute nothing.
export function headingText(node) {
  if (node.type === "text" || node.type === "inlineCode") return node.value;
  if (!node.children) return "";
  return node.children.map(headingText).join("");
}

function jsxAttr(node, name) {
  return node.attributes?.find(
    (a) => a.type === "mdxJsxAttribute" && a.name === name,
  );
}

function literalId(node) {
  const attr = jsxAttr(node, "id");
  return typeof attr?.value === "string" ? attr.value : null;
}

/**
 * Walk an MDX mdast tree in document order. Returns
 *   headings: [{ depth, text, id, inDetails, node }] for Markdown headings and
 *             JSX <h1>..<h6> elements
 *   ids:      every id the page renders from its own source (headings plus any
 *             JSX element with a literal id="..."), for link checking
 * Ids written in the source win and are reserved before any slug is made, so
 * a generated slug never collides with one.
 */
export function collectHeadings(tree) {
  const slugger = createSlugger();
  const explicit = [];
  const found = [];

  (function walk(node, inDetails) {
    const isJsx = JSX_TYPES.has(node.type);
    if (isJsx) {
      const id = literalId(node);
      if (id) explicit.push(id);
    }
    const jsxLevel = isJsx && JSX_HEADING_RE.exec(node.name ?? "");
    if (node.type === "heading" || jsxLevel) {
      found.push({
        node,
        depth: jsxLevel ? Number(jsxLevel[1]) : node.depth,
        text: headingText(node).replace(/\s+/g, " ").trim(),
        explicitId: isJsx ? literalId(node) : null,
        inDetails,
      });
      return; // headings don't nest
    }
    const details = inDetails || (isJsx && node.name === "details");
    for (const child of node.children ?? []) walk(child, details);
  })(tree, false);

  for (const id of explicit) slugger.reserve(id);
  const headings = found.map(({ explicitId, text, ...rest }) => ({
    ...rest,
    text,
    id: explicitId ?? slugger.slug(text),
  }));
  const ids = new Set([...explicit, ...headings.map((h) => h.id)]);
  ids.delete("");
  return { headings, ids };
}

/**
 * Remark plugin for @next/mdx: puts each heading's id in the rendered HTML.
 * Markdown headings get `data.hProperties.id`; JSX headings without an id get
 * an `id` attribute. Headings whose text has no slug characters get none.
 */
export function remarkHeadingIds() {
  return (tree) => {
    for (const { node, id } of collectHeadings(tree).headings) {
      if (!id) continue;
      if (node.type === "heading") {
        node.data ??= {};
        node.data.hProperties = { ...node.data.hProperties, id };
      } else if (!literalId(node)) {
        node.attributes = [
          ...(node.attributes ?? []),
          { type: "mdxJsxAttribute", name: "id", value: id },
        ];
      }
    }
  };
}
