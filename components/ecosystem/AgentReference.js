"use client";

import { useState } from "react";
import styles from "./shared.module.css";

// The machine-readable ecosystem reference, generated into public/ by
// scripts/generate-llms-files.mjs from the same catalog and config snippets
// this page renders.
export const ECOSYSTEM_MD_HREF = "/ecosystem.md";

// A quiet, developer-native pointer to /ecosystem.md: open it, or copy the
// whole file to paste into a coding agent.
export default function AgentReference({ className = "" }) {
  const [state, setState] = useState("idle"); // idle | copied | failed

  const copy = async () => {
    try {
      const res = await fetch(ECOSYSTEM_MD_HREF);
      if (!res.ok) throw new Error(String(res.status));
      await navigator.clipboard.writeText(await res.text());
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2000);
  };

  return (
    <p className={`${styles.agentRef} ${className}`}>
      <span className={styles.agentRefLabel}>For agents:</span>
      <a href="/ecosystem.md" className={styles.agentRefLink}>
        ecosystem.md
      </a>
      <button
        type="button"
        className={styles.agentRefCopy}
        onClick={copy}
        aria-live="polite"
      >
        {state === "copied"
          ? "Copied"
          : state === "failed"
            ? "Copy failed"
            : "Copy for agent"}
      </button>
    </p>
  );
}
