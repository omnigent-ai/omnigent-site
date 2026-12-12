import Link from "next/link";
import { FEATURED_INTEGRATION_COUNT, integrations } from "@/lib/integrations";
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

// Homepage grid of the integrations Omnigent works with. The best-known ones
// show first; <details> keeps the rest in the page (for search and no-JS
// readers) behind "See more".
export default function IntegrationsGrid() {
  const featured = integrations.slice(0, FEATURED_INTEGRATION_COUNT);
  const more = integrations.slice(FEATURED_INTEGRATION_COUNT);
  return (
    <>
      <ul className={styles.grid}>
        {featured.map((item) => (
          <Tile key={item.name} item={item} />
        ))}
      </ul>
      {more.length > 0 && (
        <details className={styles.more}>
          <summary className={styles.toggle}>
            <span className={styles.showMore}>See {more.length} more</span>
            <span className={styles.showLess}>See less</span>
          </summary>
          <ul className={styles.grid}>
            {more.map((item) => (
              <Tile key={item.name} item={item} />
            ))}
          </ul>
        </details>
      )}
    </>
  );
}
