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
              <img className={styles.logo} src={user.logo} alt="" height={32} />
            )}
            <span className={styles.wordmark}>{user.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
