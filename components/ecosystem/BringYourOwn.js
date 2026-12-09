import Link from "next/link";
import { BRING_YOUR_OWN } from "@/lib/ecosystem";
import styles from "./shared.module.css";

// One line for the open standards and plugin points that are not vendor
// integrations but are how anything unlisted plugs in.
export default function BringYourOwn({ align = "center" }) {
  return (
    <p className={`${styles.byo} ${align === "left" ? styles.byoLeft : ""}`}>
      <span className={styles.byoLabel}>Not listed? Bring your own:</span>
      {BRING_YOUR_OWN.map((item, i) => (
        <span key={item.href}>
          <Link href={item.href}>{item.label}</Link>
          {i < BRING_YOUR_OWN.length - 1 ? (
            <span className={styles.byoSep} aria-hidden="true">
              ·
            </span>
          ) : null}
        </span>
      ))}
    </p>
  );
}
