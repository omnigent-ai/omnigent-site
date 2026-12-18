import { users } from "@/lib/users";
import styles from "./UsersStrip.module.css";

// "Used by" logo strip under the hero, as on mlflow.org.
export default function UsersStrip() {
  return (
    <div className={styles.strip}>
      <p id="users-label" className={styles.heading}>
        Used by teams at
      </p>
      <ul className={styles.list} aria-labelledby="users-label">
        {users.map((user) => (
          <li key={user.name} className={styles.item}>
            {user.logo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className={user.wordmark ? styles.wordmarkLogo : styles.logo}
                src={user.logo}
                alt=""
                height={user.wordmark ? 24 : 32}
              />
            )}
            {/* A wordmark logo already shows the name, so the text stays
                for screen readers only. */}
            <span
              className={user.wordmark ? "visually-hidden" : styles.wordmark}
            >
              {user.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
