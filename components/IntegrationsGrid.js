import Link from "next/link";
import { integrations } from "@/lib/integrations";
import styles from "./IntegrationsGrid.module.css";

// Homepage grid of the agents, models, sandboxes, and tools Omnigent works
// with. Each tile links to the docs page for that integration.
export default function IntegrationsGrid() {
  return (
    <ul className={styles.grid}>
      {integrations.map((item) => (
        <li key={item.name}>
          <Link href={item.href} className={styles.tile}>
            {/* The plate stays light in dark mode: most vendor marks ship dark ink. */}
            <span className={styles.plate} aria-hidden="true">
              {item.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.logo}
                  alt=""
                  loading="lazy"
                  style={
                    item.logoScale
                      ? {
                          maxWidth: `${item.logoScale * 100}%`,
                          maxHeight: `${item.logoScale * 100}%`,
                        }
                      : undefined
                  }
                />
              ) : (
                <span className={styles.monogram}>{item.name[0]}</span>
              )}
            </span>
            <span className={styles.name}>{item.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
