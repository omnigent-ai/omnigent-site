"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { markdownUrlFor } from "@/lib/markdown-url";
import { ChevronDownIcon, CodeIcon, CopyIcon } from "@/components/icons";

const RESET_MS = 2000;

async function fetchMarkdown(href) {
  const response = await fetch(href);
  if (!response.ok) throw new Error(`${href}: HTTP ${response.status}`);
  return response.text();
}

// Safari allows a clipboard write only during the click itself, so where
// ClipboardItem exists it gets the pending text. Other browsers, or a browser
// that refuses a pending item, get the text once it has loaded.
//
// The page is fetched once. Its promise and the blob made from it are marked
// handled straight away: a browser can refuse the item without reading the
// blob, and a failed fetch must then reject only through the final await,
// which onCopy catches, not as an unhandled rejection.
export async function copyMarkdown(href) {
  const text = fetchMarkdown(href);
  text.catch(() => {});
  if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
    const blob = text.then((t) => new Blob([t], { type: "text/plain" }));
    blob.catch(() => {});
    try {
      await navigator.clipboard.write([
        new ClipboardItem({ "text/plain": blob }),
      ]);
      return;
    } catch {
      // Fall through to writeText.
    }
  }
  await navigator.clipboard.writeText(await text);
}

const STATUS_TEXT = {
  idle: "",
  copied: "Markdown copied",
  failed: "Couldn't copy the Markdown",
};
const COPY_LABEL = {
  idle: "Copy Markdown",
  copied: "Copied",
  failed: "Couldn't copy",
};

// The "Copy as" menu by a docs page's title: copy the page's Markdown, or
// open it. The panel is always in the HTML (hidden until opened), so its
// View raw Markdown link is there for agents that read the page source.
export function CopyAsMenu({ markdownHref }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("idle");
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), RESET_MS);
    return () => clearTimeout(timer);
  }, [status]);

  function onKeyDown(event) {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    }
  }

  // Close when focus moves to something outside the menu. A click that
  // doesn't move focus (Safari doesn't focus buttons on click) has no
  // relatedTarget and is handled by the pointerdown listener instead.
  function onBlur(event) {
    const next = event.relatedTarget;
    if (next && !rootRef.current?.contains(next)) setOpen(false);
  }

  async function onCopy() {
    try {
      await copyMarkdown(markdownHref);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div
      className="copy-as"
      ref={rootRef}
      onKeyDown={onKeyDown}
      onBlur={onBlur}
      data-pagefind-ignore="all"
    >
      <button
        ref={triggerRef}
        type="button"
        className="copy-as-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((wasOpen) => !wasOpen)}
      >
        Copy as<span className="visually-hidden"> Markdown</span>
        <ChevronDownIcon size={14} />
      </button>
      <div id={panelId} className="copy-as-panel" hidden={!open}>
        <button type="button" className="copy-as-item" onClick={onCopy}>
          <CopyIcon size={15} />
          {COPY_LABEL[status]}
        </button>
        <a className="copy-as-item" href={markdownHref} type="text/markdown">
          <CodeIcon size={15} />
          View raw Markdown
        </a>
      </div>
      <span className="visually-hidden" role="status">
        {STATUS_TEXT[status]}
      </span>
    </div>
  );
}

// The MDX h1 (mdx-components.js). On a page with a Markdown version it sits
// in a row with the Copy as menu; anywhere else it's a plain h1.
export default function DocsTitle(props) {
  const markdownHref = markdownUrlFor(usePathname());
  if (!markdownHref) return <h1 {...props} />;
  return (
    <div className="docs-title">
      <h1 {...props} />
      <CopyAsMenu markdownHref={markdownHref} />
    </div>
  );
}
