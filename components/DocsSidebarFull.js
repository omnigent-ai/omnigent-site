"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { docsSections, sectionPages } from "@/lib/docs-navigation";
import { useDocsSidebar } from "./DocsSidebarContext";

const SCROLL_POSITION_KEY = "docs-sidebar-scroll-top";

function sectionHasPage(section, path) {
  return sectionPages(section).some((p) => p.href === path);
}

// Whether a parent row is the current page or holds it among its children.
function parentHasPage(parent, path) {
  return parent.href === path || parent.pages.some((p) => p.href === path);
}

// Each parent row with child pages, keyed by group and row index.
function parentRows() {
  return docsSections.flatMap((section, si) =>
    section.pages.flatMap((entry, pi) =>
      entry.pages ? [{ key: `${si}-${pi}`, parent: entry }] : [],
    ),
  );
}

export default function DocsSidebarFull() {
  const path = usePathname();
  const { open: drawerOpen, close: closeDrawer } = useDocsSidebar();
  const sidebarRef = useRef(null);

  // Docs and Quickstart have separate layouts. Restore the sidebar before
  // paint when navigation remounts it, without changing the article's scroll.
  useLayoutEffect(() => {
    try {
      sidebarRef.current.scrollTop = Number(
        sessionStorage.getItem(SCROLL_POSITION_KEY),
      );
    } catch {
      // Navigation still works when browser storage is unavailable.
    }
  }, []);

  function saveScrollPosition(event) {
    try {
      sessionStorage.setItem(
        SCROLL_POSITION_KEY,
        String(event.currentTarget.scrollTop),
      );
    } catch {
      // Storage may be disabled by browser settings.
    }
  }

  useEffect(() => {
    closeDrawer();
  }, [path, closeDrawer]);

  // A section marked `collapsed` starts closed, unless it holds the current
  // page. The route effect below opens it whenever you navigate into it.
  const [sectionOpen, setSectionOpen] = useState(() =>
    docsSections.reduce((acc, s, i) => {
      acc[i] = !s.collapsed || sectionHasPage(s, path);
      return acc;
    }, {}),
  );

  const [childrenOpen, setChildrenOpen] = useState(() =>
    parentRows().reduce((acc, { key, parent }) => {
      acc[key] = !parent.collapsed || parentHasPage(parent, path);
      return acc;
    }, {}),
  );

  // Open the group and parent row holding the active page on every route
  // change. The sidebar lives in the layout and never remounts, so the
  // useState initializers above only run on first mount. Without this,
  // navigating into a collapsed parent (from a search result, an in-content
  // link or prev/next) leaves it closed and hides where you are. It only
  // opens, never collapses.
  useEffect(() => {
    docsSections.forEach((s, si) => {
      if (sectionHasPage(s, path)) {
        setSectionOpen((o) => (o[si] ? o : { ...o, [si]: true }));
      }
    });
    parentRows().forEach(({ key, parent }) => {
      if (parentHasPage(parent, path)) {
        setChildrenOpen((o) => (o[key] ? o : { ...o, [key]: true }));
      }
    });
  }, [path]);

  function pageLink(p, style) {
    return (
      <Link
        href={p.href}
        className={path === p.href ? "active" : ""}
        style={style}
      >
        {p.label}
      </Link>
    );
  }

  // A row with child pages: the label opens the page, and the chevron only
  // shows or hides the children.
  function parentRow(parent, key) {
    const isOpen = childrenOpen[key];
    const listId = `docs-sidebar-children-${key}`;
    return (
      <li key={parent.href}>
        <span style={{ display: "flex", alignItems: "center" }}>
          {pageLink(parent, { flex: 1 })}
          <button
            type="button"
            onClick={() => setChildrenOpen((o) => ({ ...o, [key]: !o[key] }))}
            aria-expanded={isOpen}
            aria-controls={listId}
            aria-label={`${isOpen ? "Hide" : "Show"} ${parent.label} pages`}
            style={{
              background: "none",
              border: 0,
              color: "inherit",
              cursor: "pointer",
              padding: "0.25rem 0.5rem",
              fontSize: "0.5rem",
              opacity: 0.4,
              transition: "transform 0.15s",
              transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
            }}
          >
            ▶
          </button>
        </span>
        {/* Always rendered, so the chevron's aria-controls names an element
            that exists; `hidden` keeps it out of view and out of the
            accessibility tree while closed. */}
        <ul
          id={listId}
          hidden={!isOpen}
          style={{ paddingLeft: "0.6rem", marginBottom: "0.3rem" }}
        >
          {parent.pages.map((p) => (
            <li key={p.href}>{pageLink(p, { paddingLeft: "0.9rem" })}</li>
          ))}
        </ul>
      </li>
    );
  }

  return (
    <>
      {drawerOpen && (
        <div className="docs-sidebar-backdrop" onClick={closeDrawer} />
      )}
      <aside
        ref={sidebarRef}
        onScroll={saveScrollPosition}
        className={`docs-side ${drawerOpen ? "docs-side-open" : ""}`}
      >
        {docsSections.map((section, si) => {
          const isOpen = sectionOpen[si];

          return (
            <div key={section.title}>
              <h4
                onClick={() => setSectionOpen((o) => ({ ...o, [si]: !o[si] }))}
                style={{
                  cursor: "pointer",
                  userSelect: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                {section.title}
                <span
                  style={{
                    fontSize: "0.55rem",
                    opacity: 0.4,
                    transition: "transform 0.15s",
                    transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
                  }}
                >
                  ▶
                </span>
              </h4>

              {isOpen && (
                <ul>
                  {section.pages.map((entry, pi) =>
                    entry.pages ? (
                      parentRow(entry, `${si}-${pi}`)
                    ) : (
                      <li key={entry.href}>{pageLink(entry)}</li>
                    ),
                  )}
                </ul>
              )}
            </div>
          );
        })}
      </aside>
    </>
  );
}
