"use client";

import Link from "next/link";
import { ChannelButtons } from "@/components/ui/Channels";
import { useInquiryHref } from "@/components/layout/useInquiryHref";
import type { Locale } from "@/i18n/config";
import type { ClientDict as Dict } from "@/i18n/ui";

/** Fixed bottom bar on phones: the three channels plus the inquiry button, always one tap away. */
export function MobileActionBar({ lang, t }: { lang: Locale; t: Dict }) {
  const inquiry = useInquiryHref(lang);
  return (
    <aside
      aria-label={t.channels.rail}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-brand-deep pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="container-x flex h-16 items-center justify-between gap-3">
        <ChannelButtons lang={lang} t={t} variant="icon" className="flex items-center gap-1 [&_a]:h-11 [&_a]:w-11" />
        <Link
          href={inquiry}
          className="btn btn-accent h-11 px-5 text-[0.9375rem]"
        >
          {t.nav.inquiry}
        </Link>
      </div>
    </aside>
  );
}
