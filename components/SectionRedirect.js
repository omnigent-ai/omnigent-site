"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { sectionRedirectTarget } from "@/lib/section-redirects";

// Sends a link to a section that moved to another page (for example
// /docs/collaborate#fork) on to that section's new page.
export default function SectionRedirect() {
  const pathname = usePathname();

  useEffect(() => {
    function follow() {
      const target = sectionRedirectTarget(pathname, window.location.hash);
      if (target) window.location.replace(target);
    }
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [pathname]);

  return null;
}
