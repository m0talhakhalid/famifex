import { contact } from "@/content/contact";
import type { Locale } from "@/i18n/config";

const findUs: Record<Locale, string> = {
  en: "Find us on",
  ru: "Мы на площадках",
};

/** Upwork, Fiverr and LinkedIn profile links. Renders nothing until at least one URL is set in contact.ts. */
export function Profiles({ lang, dark = false, className = "" }: { lang: Locale; dark?: boolean; className?: string }) {
  const items = [
    { label: "Upwork", href: contact.upwork },
    { label: "Fiverr", href: contact.fiverr },
    { label: "LinkedIn", href: contact.linkedin },
  ].filter((x) => x.href);
  if (!items.length) return null;
  return (
    <p className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.9375rem] ${className}`}>
      <span className={dark ? "text-band-muted" : "text-muted"}>{findUs[lang]}</span>
      {items.map((x) => (
        <a
          key={x.label}
          href={x.href}
          target="_blank"
          rel="noreferrer"
          className={`font-semibold underline-offset-4 hover:underline ${dark ? "text-white" : "text-link"}`}
        >
          {x.label}
        </a>
      ))}
    </p>
  );
}
