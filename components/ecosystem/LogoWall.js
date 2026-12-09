import Link from "next/link";
import {
  INTEGRATION_CATEGORIES,
  integrationKey,
  integrationsIn,
} from "@/lib/ecosystem";
import IntegrationLogo, { hasLogo } from "./IntegrationLogo";
import BringYourOwn from "./BringYourOwn";
import styles from "./LogoWall.module.css";

// Variant A: a logo wall. Every integration is a large tile that links straight
// to its setup section; categories are plain headings with jump links. No copy
// beyond names.
export default function LogoWall() {
  return (
    <div className={`wrap-wide ${styles.page}`}>
      <header className={styles.header}>
        <h1>Ecosystem</h1>
        <p className={styles.lede}>
          What Omnigent works with out of the box. Each tile opens its setup
          guide.
        </p>
        <nav className={styles.jump} aria-label="Integration categories">
          {INTEGRATION_CATEGORIES.map((cat) => (
            <a key={cat.id} href={`#${cat.id}`} className={styles.jumpLink}>
              {cat.label}
              <span className={styles.count}>
                {integrationsIn(cat.id).length}
              </span>
            </a>
          ))}
        </nav>
      </header>

      {INTEGRATION_CATEGORIES.map((cat) => (
        <section
          key={cat.id}
          id={cat.id}
          className={styles.category}
          aria-labelledby={`${cat.id}-title`}
        >
          <h2 id={`${cat.id}-title`} className={styles.categoryTitle}>
            {cat.label}
          </h2>
          <ul className={styles.grid}>
            {integrationsIn(cat.id).map((item) => (
              <li key={integrationKey(item)}>
                <Link href={item.href} className={styles.tile}>
                  <span className={styles.logoArea}>
                    <IntegrationLogo
                      item={item}
                      size={72}
                      fallback="wordmark"
                    />
                  </span>
                  <span
                    className={hasLogo(item) ? styles.name : "visually-hidden"}
                  >
                    {item.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div className={styles.footer}>
        <BringYourOwn />
      </div>
    </div>
  );
}
