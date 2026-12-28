"use client";

import { usePathname } from "next/navigation";
import { inquiryHref, type Locale } from "@/i18n/config";

/** Link to the form. On a service page it carries that service, so the visitor does not pick it again. */
export function useInquiryHref(lang: Locale): string {
  return inquiryHref(lang, usePathname().match(/^\/[a-z]{2}\/services\/([a-z-]+)$/)?.[1]);
}
