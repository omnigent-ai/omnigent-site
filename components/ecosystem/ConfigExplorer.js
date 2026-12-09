"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  INTEGRATIONS,
  INTEGRATION_CATEGORIES,
  integrationKey,
  integrationsIn,
} from "@/lib/ecosystem";
import { buildConfigPreview } from "@/lib/ecosystem-config";
import IntegrationLogo, { hasLogo } from "./IntegrationLogo";
import BringYourOwn from "./BringYourOwn";
import AgentReference from "./AgentReference";
import { monogramFor } from "./monogram";
import styles from "./ConfigExplorer.module.css";

const CATEGORY_IDS = INTEGRATION_CATEGORIES.map((cat) => cat.id);
const CATEGORY_MAP = Object.fromEntries(
  INTEGRATION_CATEGORIES.map((cat) => [cat.id, cat]),
);

const AGENT_TIERS = ["Fully supported", "Maintained", "Community", "Via ACP"];

function ItemMark({ item, size = 28 }) {
  if (hasLogo(item)) {
    return (
      <IntegrationLogo item={item} size={size} className={styles.logoPlate} />
    );
  }
  return (
    <span
      className={styles.monogram}
      style={{ "--mark": `${size}px` }}
      aria-hidden="true"
    >
      {monogramFor(item.name)}
    </span>
  );
}

// Developer-grade two-pane Config Explorer.
// Hairline layer bar + instant cross-category filter + grouped index rows on
// the left, paired with a sticky live configuration inspector on the right.
export default function ConfigExplorer() {
  const [activeCat, setActiveCat] = useState(CATEGORY_IDS[0]);
  const [query, setQuery] = useState("");
  const [selectedKey, setSelectedKey] = useState(() =>
    integrationKey(integrationsIn(CATEGORY_IDS[0])[0]),
  );
  const [copied, setCopied] = useState(false);

  const tabRefs = useRef({});
  const searchRef = useRef(null);
  const copyTimerRef = useRef(null);

  const trimmedQuery = query.trim().toLowerCase();
  const isSearching = trimmedQuery.length > 0;

  // Deep links: /ecosystem#sandboxes opens that layer and selects its first item.
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (CATEGORY_IDS.includes(id)) {
        setActiveCat(id);
        const first = integrationsIn(id)[0];
        if (first) setSelectedKey(integrationKey(first));
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  // Press "/" anywhere outside an input to focus the filter.
  useEffect(() => {
    const onGlobalKey = (e) => {
      if (
        e.key === "/" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const visibleItems = useMemo(() => {
    if (!isSearching) return integrationsIn(activeCat);
    return INTEGRATIONS.filter((item) => {
      const cat = CATEGORY_MAP[item.category];
      const hay = [
        item.name,
        item.token ?? "",
        item.setup ?? "",
        item.tier ?? "",
        cat?.label ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(trimmedQuery);
    });
  }, [activeCat, isSearching, trimmedQuery]);

  // Group rows cleanly: by category when searching, by support tier on Agents,
  // or a single crisp flat list on other layers.
  const groups = useMemo(() => {
    if (isSearching) {
      return INTEGRATION_CATEGORIES.map((cat) => ({
        id: cat.id,
        label: cat.label,
        items: visibleItems.filter((item) => item.category === cat.id),
      })).filter((g) => g.items.length > 0);
    }
    if (activeCat === "agents") {
      return AGENT_TIERS.map((tier) => ({
        id: tier,
        label: tier,
        items: visibleItems.filter((item) => item.tier === tier),
      })).filter((g) => g.items.length > 0);
    }
    return [{ id: activeCat, label: null, items: visibleItems }];
  }, [activeCat, isSearching, visibleItems]);

  const activeItem = useMemo(() => {
    const inVisible = visibleItems.find(
      (item) => integrationKey(item) === selectedKey,
    );
    return inVisible ?? visibleItems[0] ?? INTEGRATIONS[0];
  }, [selectedKey, visibleItems]);

  const activeCategory = CATEGORY_MAP[activeItem.category];
  const currentTabCategory = CATEGORY_MAP[activeCat];
  const preview = useMemo(() => buildConfigPreview(activeItem), [activeItem]);

  const selectCategory = (id, focus = false) => {
    setQuery("");
    setActiveCat(id);
    const first = integrationsIn(id)[0];
    if (first) setSelectedKey(integrationKey(first));
    setCopied(false);
    window.history.replaceState(null, "", `#${id}`);
    if (focus) tabRefs.current[id]?.focus();
  };

  const selectItem = (item) => {
    setSelectedKey(integrationKey(item));
    setCopied(false);
  };

  const onTabKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[
      e.key
    ];
    if (!step) return;
    e.preventDefault();
    const next =
      CATEGORY_IDS[
        (CATEGORY_IDS.indexOf(activeCat) + step + CATEGORY_IDS.length) %
          CATEGORY_IDS.length
      ];
    selectCategory(next, true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(preview.raw);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable; fail silently.
    }
  };

  return (
    <div className={`wrap-wide ${styles.page}`}>
      <header className={styles.masthead}>
        <div className={styles.mastheadCopy}>
          <p className={styles.eyebrow}>
            {INTEGRATIONS.length} integrations · {INTEGRATION_CATEGORIES.length}{" "}
            layers
          </p>
          <h1>Ecosystem</h1>
          <p className={styles.lede}>
            Every harness, model, sandbox, tool, workflow, and deploy target
            Omnigent speaks natively—with the exact config that wires it up.
          </p>
          <AgentReference />
        </div>

        <div className={styles.searchBox}>
          <svg
            className={styles.searchIcon}
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            ref={searchRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Filter all ${INTEGRATIONS.length} integrations…`}
            aria-label="Filter integrations"
            className={styles.searchInput}
          />
          {isSearching ? (
            <button
              type="button"
              className={styles.searchClear}
              onClick={() => {
                setQuery("");
                searchRef.current?.focus();
              }}
              aria-label="Clear filter"
            >
              Clear
            </button>
          ) : (
            <kbd className={styles.searchKey} aria-hidden="true">
              /
            </kbd>
          )}
        </div>
      </header>

      <div
        className={styles.tabBar}
        role="tablist"
        aria-label="Integration layers"
        onKeyDown={onTabKeyDown}
      >
        {INTEGRATION_CATEGORIES.map((cat) => {
          const selected = !isSearching && cat.id === activeCat;
          return (
            <button
              key={cat.id}
              ref={(el) => (tabRefs.current[cat.id] = el)}
              type="button"
              role="tab"
              id={`tab-${cat.id}`}
              aria-selected={selected}
              aria-controls="explorer-panel"
              tabIndex={
                selected || (isSearching && cat.id === activeCat) ? 0 : -1
              }
              className={styles.tab}
              onClick={() => selectCategory(cat.id)}
            >
              <span>{cat.label}</span>
              <span className={styles.tabCount}>
                {integrationsIn(cat.id).length}
              </span>
            </button>
          );
        })}
      </div>

      <section
        id="explorer-panel"
        role="tabpanel"
        aria-labelledby={isSearching ? undefined : `tab-${activeCat}`}
        className={styles.workspace}
      >
        <div className={styles.indexPane}>
          <div className={styles.indexMeta}>
            {isSearching ? (
              <span>
                {visibleItems.length}{" "}
                {visibleItems.length === 1 ? "match" : "matches"} for{" "}
                <strong>&ldquo;{query.trim()}&rdquo;</strong>
              </span>
            ) : (
              <span>{currentTabCategory.short}</span>
            )}
            <span className={styles.indexHint}>Select to inspect config</span>
          </div>

          {visibleItems.length === 0 ? (
            <div className={styles.empty}>
              <p>
                No built-in integration matches &ldquo;{query.trim()}&rdquo;.
              </p>
              <p className={styles.emptySub}>
                Omnigent also works with any custom{" "}
                <Link href="/docs/build/harnesses/configuration#custom-acp-agents">
                  ACP agent
                </Link>
                , <Link href="/docs/build/tools#mcp-servers">MCP server</Link>,
                or{" "}
                <Link href="/docs/build/models#gateway">
                  OpenAI-compatible gateway
                </Link>
                .
              </p>
            </div>
          ) : (
            <div className={styles.groups}>
              {groups.map((group) => (
                <div key={group.id} className={styles.group}>
                  {group.label ? (
                    <div className={styles.groupHeader}>
                      <span>{group.label}</span>
                      <span className={styles.groupCount}>
                        {group.items.length}
                      </span>
                    </div>
                  ) : null}

                  <ul
                    className={styles.rows}
                    role="listbox"
                    aria-label={group.label ?? currentTabCategory.label}
                  >
                    {group.items.map((item) => {
                      const key = integrationKey(item);
                      const isSelected = key === integrationKey(activeItem);
                      return (
                        <li key={key} className={styles.rowWrap}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            className={`${styles.row} ${isSelected ? styles.rowActive : ""}`}
                            onClick={() => selectItem(item)}
                          >
                            <ItemMark item={item} size={28} />
                            <span className={styles.rowName}>{item.name}</span>
                            <span className={styles.rowValue}>
                              {item.token ? (
                                <code className={styles.rowToken}>
                                  {item.token}
                                </code>
                              ) : (
                                <span className={styles.rowSetup}>
                                  {item.setup}
                                </span>
                              )}
                            </span>
                          </button>
                          <Link
                            href={item.href}
                            className={styles.rowDocLink}
                            aria-label={`${item.name} documentation`}
                            title="Open setup docs"
                          >
                            <span aria-hidden="true">↗</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        {visibleItems.length > 0 ? (
          <aside
            className={styles.inspector}
            aria-label={`Configuration for ${activeItem.name}`}
          >
            <div className={styles.inspectorCard}>
              <div className={styles.inspectorHead}>
                <ItemMark item={activeItem} size={40} />
                <div className={styles.inspectorTitleGroup}>
                  <p className={styles.inspectorMeta}>
                    <span>{activeCategory.label}</span>
                    {activeItem.tier ? (
                      <>
                        <span className={styles.metaDot} aria-hidden="true">
                          ·
                        </span>
                        <span className={styles.metaTier}>
                          {activeItem.tier}
                        </span>
                      </>
                    ) : null}
                  </p>
                  <h2 className={styles.inspectorTitle}>{activeItem.name}</h2>
                </div>
              </div>

              <p className={styles.inspectorDesc}>{preview.summary}</p>

              <div className={styles.codeFrame}>
                <div className={styles.codeBar}>
                  <span className={styles.codeSurface}>{preview.surface}</span>
                  <button
                    type="button"
                    className={styles.copyBtn}
                    onClick={handleCopy}
                    aria-live="polite"
                  >
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
                <pre className={styles.codeBody}>
                  <code>
                    {preview.lines.map((line, i) => {
                      if (line.blank) {
                        return (
                          <span key={i} className={styles.codeLine}>
                            {"\n"}
                          </span>
                        );
                      }
                      const pad = line.indent ? "  ".repeat(line.indent) : "";
                      if (line.comment) {
                        return (
                          <span
                            key={i}
                            className={`${styles.codeLine} ${styles.tokComment}`}
                          >
                            {pad}
                            {line.comment}
                            {"\n"}
                          </span>
                        );
                      }
                      if (line.cmd) {
                        return (
                          <span key={i} className={styles.codeLine}>
                            <span className={styles.tokPrompt}>$ </span>
                            <span className={styles.tokVal}>{line.cmd}</span>
                            {"\n"}
                          </span>
                        );
                      }
                      return (
                        <span key={i} className={styles.codeLine}>
                          {pad}
                          {line.p && !line.p2 ? (
                            <>
                              <span className={styles.tokKey}>{line.k}</span>
                              <span className={styles.tokPunct}>{line.p}</span>
                              {line.v ? (
                                <span className={styles.tokVal}>{line.v}</span>
                              ) : null}
                            </>
                          ) : (
                            <>
                              <span className={styles.tokPunct}>{line.p}</span>
                              <span className={styles.tokKey}>{line.k}</span>
                              <span className={styles.tokPunct}>{line.p2}</span>
                              <span className={styles.tokVal}>{line.v}</span>
                            </>
                          )}
                          {"\n"}
                        </span>
                      );
                    })}
                  </code>
                </pre>
              </div>

              <div className={styles.inspectorFoot}>
                {activeItem.token ? (
                  <div className={styles.keyPair}>
                    <span className={styles.keyLabel}>Config value</span>
                    <code className={styles.keyCode}>{activeItem.token}</code>
                  </div>
                ) : (
                  <div className={styles.keyPair}>
                    <span className={styles.keyLabel}>Setup</span>
                    <span className={styles.keyText}>{activeItem.setup}</span>
                  </div>
                )}

                <Link href={activeItem.href} className={styles.docsCta}>
                  <span>Read setup docs</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </aside>
        ) : null}
      </section>

      <div className={styles.footer}>
        <BringYourOwn align="left" />
      </div>
    </div>
  );
}
