import Link from "next/link";
import type { Service } from "@/content/types";
import { lp, type Locale } from "@/i18n/config";
import { Arrow } from "@/components/ui/Button";

/** Plain list of links to other services: title, one line of summary. */
export function ServiceLinks({ lang, items, className = "" }: { lang: Locale; items: Pick<Service, "slug" | "title" | "summary">[]; className?: string }) {
  return (
    <ul className={`border-t border-border-strong ${className}`}>
      {items.map((x) => (
        <li key={x.slug} className="border-b border-border-strong/60">
          <Link href={lp(lang, `/services/${x.slug}`)} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 py-5">
            <span>
              <span className="block font-semibold text-brand group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{x.title}</span>
              <span className="mt-1 block text-[1rem] text-text-2">{x.summary}</span>
            </span>
            <Arrow className="h-5 w-5 text-brand" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
