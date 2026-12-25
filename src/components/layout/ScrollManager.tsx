"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** Scroll management on navigation. Renders nothing. */
export function ScrollManager() {
  const pathname = usePathname();
  const fromHistory = useRef(false);
  const last = useRef<string | null>(null);

  // Back/forward should restore the previous position, so remember when a navigation came from history.
  useEffect(() => {
    const onPop = () => {
      fromHistory.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Every new page opens at the top (links in the footer included), unless the link targets a section.
  useEffect(() => {
    // The same page in the other language keeps its place.
    const page = pathname.replace(/^\/(ru|en)(?=\/|$)/, "");
    const before = last.current;
    last.current = page;
    if (before === null || before === page) {
      fromHistory.current = false;
      return;
    }
    if (fromHistory.current) {
      fromHistory.current = false;
    } else if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname]);

  return null;
}
