"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Leaves its children out on one page, given without the language: "/inquiry". */
export function ExceptOn({ path, children }: { path: string; children: ReactNode }) {
  return usePathname().replace(/^\/[a-z]{2}(?=\/|$)/, "") === path ? null : children;
}
