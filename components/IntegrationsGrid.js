import Link from "next/link";
import { integrations } from "@/lib/integrations";
import styles from "./IntegrationsGrid.module.css";

function Tile({ item }) {
  const scale = item.logoScale ? `${item.logoScale * 100}%` : undefined;
  return (
    <li>
      <Link href={item.href} className={styles.tile}>
        {/* The plate stays light in dark mode: most vendor marks ship dark ink. */}
        <span className={styles.plate} aria-hidden="true">
          {item.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.logo}
              alt=""
              loading="lazy"
              style={scale ? { maxWidth: scale, maxHeight: scale } : undefined}
            />
          ) : (
            <span className={styles.monogram}>{item.name[0]}</span>
          )}
        </span>
        <span className={styles.name}>{item.name}</span>
      </Link>
    </li>
  );
}

// Homepage grid of the integrations Omnigent works with, best known first.
// Every tile is in the page (for search and no-JS readers). Collapsed, CSS
// shows the first FEATURED_ROWS full rows at the current column count;
// opening "See all" shows the rest.
export default function IntegrationsGrid() {
  return (
    <div className={styles.root}>
      <ul className={styles.grid}>
        {integrations.map((item) => (
          <Tile key={item.name} item={item} />
        ))}
      </ul>
      <details className={styles.more}>
        <summary className={styles.toggle}>
          <span className={styles.showMore}>See all {integrations.length}</span>
          <span className={styles.showLess}>See less</span>
        </summary>
      </details>
    </div>
  );
}
