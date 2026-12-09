import { GitHubIcon } from "@/components/icons";
import styles from "./shared.module.css";

// Simple stroke glyphs per category, used by variants that prefer an icon
// over a typographic fallback when an entry has no approved logo yet.
const GLYPHS = {
  agents: <path d="M4 7l5 5-5 5M12 18h8" />,
  models: (
    <path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4zM18 16l.8 2.2L21 19l-2.2.8L18 22l-.8-2.2L15 19l2.2-.8z" />
  ),
  sandboxes: (
    <path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4zM4 7.4l8 4.6 8-4.6M12 12v9.2" />
  ),
  tools: (
    <path d="M10.5 4a6.5 6.5 0 104.6 11.1L20 20M10.5 4a6.5 6.5 0 010 13" />
  ),
  workflows: (
    <path d="M6 3v12M6 21a3 3 0 100-6 3 3 0 000 6zM18 9a3 3 0 100-6 3 3 0 000 6zM18 9a9 9 0 01-9 9" />
  ),
  infrastructure: <path d="M4 5h16v5H4zM4 14h16v5H4zM8 7.5h.01M8 16.5h.01" />,
};

export function CategoryGlyph({ category, size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {GLYPHS[category]}
    </svg>
  );
}

export const hasLogo = (item) => Boolean(item.logo || item.icon);

// A logo on a light "app icon" plate. The plate stays light in dark mode on
// purpose: most vendor marks ship dark ink or an opaque white background.
//   size:     px edge of the plate
//   fallback: "wordmark" (the name, set as type) or "glyph" (category icon)
//             for entries without a logo
export default function IntegrationLogo({
  item,
  size = 64,
  fallback = "glyph",
  className = "",
}) {
  const style = { "--plate": `${size}px` };

  if (item.logo) {
    return (
      <span
        className={`${styles.plate} ${className}`}
        style={style}
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.logo} alt="" loading="lazy" />
      </span>
    );
  }

  if (item.icon === "github") {
    return (
      <span
        className={`${styles.plate} ${styles.plateInk} ${className}`}
        style={style}
        aria-hidden="true"
      >
        <GitHubIcon size={Math.round(size * 0.52)} />
      </span>
    );
  }

  if (fallback === "wordmark") {
    return (
      <span
        className={`${styles.wordmark} ${className}`}
        style={style}
        aria-hidden="true"
      >
        {item.name}
      </span>
    );
  }

  return (
    <span
      className={`${styles.plate} ${styles.plateGlyph} ${className}`}
      style={style}
      aria-hidden="true"
    >
      <CategoryGlyph category={item.category} size={Math.round(size * 0.42)} />
    </span>
  );
}
