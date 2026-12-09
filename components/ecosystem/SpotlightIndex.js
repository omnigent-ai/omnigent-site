"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  INTEGRATION_CATEGORIES,
  INTEGRATIONS,
  integrationKey,
} from "@/lib/ecosystem";
import IntegrationLogo, { hasLogo } from "./IntegrationLogo";
import BringYourOwn from "./BringYourOwn";
import AgentReference from "./AgentReference";
import { monogramFor } from "./monogram";
import styles from "./SpotlightIndex.module.css";

const CATEGORY_LABEL = Object.fromEntries(
  INTEGRATION_CATEGORIES.map((cat) => [cat.id, cat.label]),
);
const FEATURED = INTEGRATIONS.filter((item) => item.featured);
const isAcp = (item) => item.tier === "Via ACP";

function RowMark({ item }) {
  if (hasLogo(item)) return <IntegrationLogo item={item} size={40} />;
  return (
    <span className={styles.monogram} aria-hidden="true">
      {monogramFor(item.name)}
    </span>
  );
}

function Row({ item }) {
  return (
    <li>
      <Link href={item.href} className={styles.row}>
        <RowMark item={item} />
        <span className={styles.rowText}>
          <span className={styles.rowName}>{item.name}</span>
          {item.token ? (
            <code className={styles.rowToken}>{item.token}</code>
          ) : (
            <span className={styles.rowSetup}>{item.setup}</span>
          )}
        </span>
        <span className="visually-hidden">
          {" "}
          ({CATEGORY_LABEL[item.category]}
          {isAcp(item) ? ", via ACP" : ""})
        </span>
      </Link>
    </li>
  );
}

// Variant B: two tiers. A short spotlight row of flagship integrations with big
// logos, then a dense, searchable index of everything grouped by category, each
// row showing the config value that turns it on.
export default function SpotlightIndex() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const groups = useMemo(
    () =>
      INTEGRATION_CATEGORIES.map((cat) => ({
        ...cat,
        items: INTEGRATIONS.filter(
          (item) =>
            item.category === cat.id &&
            (!q ||
              item.name.toLowerCase().includes(q) ||
              item.token?.toLowerCase().includes(q) ||
              cat.label.toLowerCase().includes(q)),
        ),
      })).filter((group) => group.items.length > 0),
    [q],
  );

  return (
    <div className={`wrap-wide ${styles.page}`}>
      <header className={styles.header}>
        <div>
          <h1>Ecosystem</h1>
          <p className={styles.lede}>
            {INTEGRATIONS.length} agents, model providers, sandboxes, and
            platforms that work with Omnigent.
          </p>
          <AgentReference />
        </div>
        <label className={styles.search}>
          <span className="visually-hidden">Filter the ecosystem</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            type="search"
            placeholder="Filter by name or config value"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </header>

      {!q && (
        <section aria-label="Featured integrations">
          <ul className={styles.spotlight}>
            {FEATURED.map((item) => (
              <li key={integrationKey(item)}>
                <Link href={item.href} className={styles.card}>
                  <IntegrationLogo item={item} size={72} />
                  <span className={styles.cardText}>
                    <span className={styles.cardName}>{item.name}</span>
                    <span className={styles.cardTagline}>{item.tagline}</span>
                  </span>
                  <span className={styles.cardArrow} aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className={styles.index} aria-label="All integrations">
        {groups.length === 0 ? (
          <p className={styles.empty}>Nothing matches “{query}”.</p>
        ) : (
          groups.map((group) => {
            const native = group.items.filter((item) => !isAcp(item));
            const acp = group.items.filter(isAcp);
            return (
              <div key={group.id} className={styles.group}>
                <h2 className={styles.groupTitle}>
                  {group.label}
                  <span className={styles.groupCount}>
                    {group.items.length}
                  </span>
                </h2>
                {native.length > 0 && (
                  <ul className={styles.rows}>
                    {native.map((item) => (
                      <Row key={integrationKey(item)} item={item} />
                    ))}
                  </ul>
                )}
                {acp.length > 0 && (
                  <>
                    <h3 className={styles.subTitle}>
                      Via ACP
                      <span className={styles.subNote}>
                        Agent Client Protocol
                      </span>
                    </h3>
                    <ul className={styles.rows}>
                      {acp.map((item) => (
                        <Row key={integrationKey(item)} item={item} />
                      ))}
                    </ul>
                  </>
                )}
              </div>
            );
          })
        )}
      </section>

      <div className={styles.footer}>
        <BringYourOwn align="left" />
      </div>
    </div>
  );
}
