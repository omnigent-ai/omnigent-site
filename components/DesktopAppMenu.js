"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronDownIcon, MonitorIcon } from "@/components/icons";
import { DESKTOP_DOWNLOADS } from "@/components/links";

// The home page's Desktop App button: a menu with every desktop build. It's a
// <details>, so it opens without JavaScript; the script only closes it.
export default function DesktopAppMenu() {
  const rootRef = useRef(null);

  function close() {
    if (rootRef.current) rootRef.current.open = false;
  }

  function closeAndRestoreFocus() {
    if (!rootRef.current) return;
    rootRef.current.open = false;
    rootRef.current.querySelector("summary")?.focus();
  }

  useEffect(() => {
    const onPointerDown = (event) => {
      if (rootRef.current?.open && !rootRef.current.contains(event.target)) {
        close();
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape" && rootRef.current?.open) {
        event.preventDefault();
        closeAndRestoreFocus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function onBlur(event) {
    const next = event.relatedTarget;
    if (next && !rootRef.current?.contains(next)) close();
  }

  return (
    <details className="desktop-menu" ref={rootRef} onBlur={onBlur}>
      <summary className="btn">
        <MonitorIcon size={16} /> Desktop App
        <ChevronDownIcon size={14} />
      </summary>
      <div className="desktop-menu-panel">
        {DESKTOP_DOWNLOADS.map(({ label, href }) => (
          <a key={href} href={href} onClick={closeAndRestoreFocus}>
            {label}
          </a>
        ))}
        <Link href="/docs/interact/desktop" onClick={close}>
          Setup guide
        </Link>
      </div>
    </details>
  );
}
