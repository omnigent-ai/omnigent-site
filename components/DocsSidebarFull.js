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

// Each collapsible set of pages inside a group, keyed by group and row index.
function pageSets() {
  return docsSections.flatMap((section, si) =>
    section.pages.flatMap((entry, pi) =>
      entry.href ? [] : [{ key: `${si}-${pi}`, set: entry }],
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

  const [setOpen, setSetOpen] = useState(() =>
    pageSets().reduce((acc, { key, set }) => {
      acc[key] = !set.collapsed || set.pages.some((p) => p.href === path);
      return acc;
    }, {}),
  );

  // Open the group and set holding the active page on every route change. The
  // sidebar lives in the layout and never remounts, so the useState
  // initializers above only run on first mount. Without this, navigating into a
  // collapsed set (from a search result, an in-content link or prev/next)
  // leaves it closed and hides where you are. It only opens, never collapses.
  useEffect(() => {
    docsSections.forEach((s, si) => {
      if (sectionHasPage(s, path)) {
        setSectionOpen((o) => (o[si] ? o : { ...o, [si]: true }));
      }
    });
    pageSets().forEach(({ key, set }) => {
      if (set.pages.some((p) => p.href === path)) {
        setSetOpen((o) => (o[key] ? o : { ...o, [key]: true }));
      }
    });
  }, [path]);

  function pageLink(p, style) {
    return (
      <li key={p.href}>
        <Link
          href={p.href}
          className={path === p.href ? "active" : ""}
          style={style}
        >
          {p.label}
        </Link>
      </li>
    );
  }

  function pageSet(set, key) {
    const isOpen = setOpen[key];
    const toggle = () => setSetOpen((o) => ({ ...o, [key]: !o[key] }));
    return (
      <li key={key} style={{ listStyle: "none" }}>
        <span
          onClick={toggle}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              toggle();
            }
          }}
          role="button"
          tabIndex={0}
          aria-expanded={isOpen}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            cursor: "pointer",
            padding: "0.25rem 0.6rem",
            borderRadius: "7px",
            fontSize: "0.9rem",
            color: "var(--fg-soft)",
          }}
        >
          {set.title}
          <span
            style={{
              fontSize: "0.5rem",
              opacity: 0.4,
              transition: "transform 0.15s",
              transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
            }}
          >
            ▶
          </span>
        </span>
        {isOpen && (
          <ul style={{ paddingLeft: "0.6rem", marginBottom: "0.3rem" }}>
            {set.pages.map((p) => pageLink(p, { paddingLeft: "0.9rem" }))}
          </ul>
        )}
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
                    entry.href
                      ? pageLink(entry)
                      : pageSet(entry, `${si}-${pi}`),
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
