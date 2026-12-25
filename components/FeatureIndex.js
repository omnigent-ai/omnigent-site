import Link from "next/link";
import { featureIndexRows } from "@/lib/feature-index.mjs";

// The Feature Index table: built at build time from lib/feature-index.mjs, the
// same rows the page's Markdown version (/docs/feature-index.md) lists.

// Release-post titles keep their `code` spans.
function InlineCode({ text }) {
  return text
    .split(/(`[^`]+`)/)
    .map((part, i) =>
      part.startsWith("`") && part.endsWith("`") && part.length > 2 ? (
        <code key={i}>{part.slice(1, -1)}</code>
      ) : (
        part
      ),
    );
}

export default function FeatureIndex() {
  const rows = featureIndexRows();
  return (
    <table>
      <thead>
        <tr>
          <th>Feature</th>
          <th>Release</th>
          <th>Docs</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={`${row.version} ${row.title}`}>
            <td>
              <InlineCode text={row.title} />
              {row.flag ? (
                <>
                  {" "}
                  (off by default: <code>{row.flag}</code>)
                </>
              ) : null}
            </td>
            <td>
              <Link href={row.post}>{row.version}</Link>
            </td>
            <td>
              {row.docs ? (
                <Link href={row.docs}>{row.docsLabel}</Link>
              ) : (
                "No docs yet"
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
