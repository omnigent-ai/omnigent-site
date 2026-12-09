import Link from "next/link";
import styles from "./shared.module.css";

// Draft-only bar for comparing the three /ecosystem layouts side by side.
// /ecosystem defaults to B; remove this bar and the /ecosystem/v1..v3 routes
// once a direction is final.
const VARIANTS = [
  { id: "v1", label: "A · Logo wall", href: "/ecosystem/v1" },
  { id: "v2", label: "B · Spotlight + index", href: "/ecosystem" },
  { id: "v3", label: "C · Config explorer", href: "/ecosystem/v3" },
];

export default function VariantSwitcher({ current }) {
  return (
    <nav className={styles.switcher} aria-label="Draft variants">
      <span className={styles.switcherLabel}>Draft</span>
      {VARIANTS.map((v) => (
        <Link
          key={v.id}
          href={v.href}
          className={styles.switcherLink}
          aria-current={v.id === current ? "page" : undefined}
        >
          {v.label}
        </Link>
      ))}
    </nav>
  );
}
