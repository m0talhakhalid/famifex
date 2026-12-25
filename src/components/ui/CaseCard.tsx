import Image from "next/image";
import Link from "next/link";
import type { CaseStudy, Content } from "@/content/types";
import { caseMeta } from "@/content/site";
import { casePicture } from "@/content/pictures";
import { lp, type Locale } from "@/i18n/config";
import { Unbroken } from "@/components/ui/Button";

/** One piece of work: picture, area, title and a line about it. */
export function CaseCard({ lang, cs, areas }: { lang: Locale; cs: CaseStudy; areas: Content["areas"] }) {
  const pic = casePicture(lang, cs.slug);
  return (
    <Link href={lp(lang, `/work/${cs.slug}`)} className="group flex h-full flex-col">
      <span className="relative block aspect-[4/3] overflow-hidden rounded-xl border border-border bg-bg-alt">
        <Image src={pic.src} alt="" fill sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="object-cover" style={{ objectPosition: pic.position }} />
      </span>
      <span className="mt-4 text-[0.9375rem] font-medium text-accent-text">{areas[caseMeta[cs.slug].area]}</span>
      <span className="h3 mt-1 block text-brand group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
        <Unbroken>{cs.title}</Unbroken>
      </span>
      <span className="mt-2 block text-[1rem] text-text-2">{cs.summary}</span>
    </Link>
  );
}

/** Several pieces of work: a grid from tablets up, a row to swipe through on phones. */
export function CaseRow({ lang, items, areas, className = "" }: { lang: Locale; items: CaseStudy[]; areas: Content["areas"]; className?: string }) {
  return (
    <ul className={`swipe md:grid md:gap-x-7 md:gap-y-12 ${className}`}>
      {items.map((cs) => (
        <li key={cs.slug}>
          <CaseCard lang={lang} cs={cs} areas={areas} />
        </li>
      ))}
    </ul>
  );
}
