// SEO helpers: per-page metadata and schema.org JSON-LD.
// Facts come only from src/content.

import type { Metadata } from "next";
import { site } from "@/content/site";
import type { Service } from "@/content/types";
import { contact } from "@/content/contact";
import { brand } from "@/content/brand";
import { defaultLocale, localeNames, locales, lp, type Locale } from "@/i18n/config";
import { getContent } from "@/i18n/content";

/** Absolute URL for a site path such as "/ru/services". */
export const absUrl = (path: string): string => (path.startsWith("http") ? path : `${site.url}${path.startsWith("/") ? path : `/${path}`}`);

/** Absolute URL of a locale-less path ("/services/ai-machine-learning") in the given locale. */
export const localeUrl = (lang: Locale, path: string): string => absUrl(lp(lang, path));

const ORG_ID = `${site.url}/#organization`;

// The brand mark exists at public/brand/famifex-mark.svg. Fallback if it is ever removed: "/icon.svg".
const LOGO_PATH = "/brand/famifex-mark.svg";

const PHONE_PLACEHOLDER = "[BUSINESS NUMBER]";

/** Where the agency offers its services: Central Asia first, then the countries the team has worked with. */
const AREA_SERVED = ["Uzbekistan", "Kazakhstan", "Kyrgyzstan", "Tajikistan", "Turkmenistan", "Russia", "Pakistan", "United States", "Canada"].map((name) => ({
  "@type": "Country",
  name,
}));

type PageMetaInput = {
  title: string;
  description: string;
  /** Root-relative image. When omitted, the general sharing picture in the page's language is used. */
  image?: string;
  /** Use the title as-is, without the "| Famifex" template from the layout (for the home page). */
  absoluteTitle?: boolean;
};

/**
 * Metadata for one page in one locale.
 * `path` is locale-less, e.g. "/" or "/services/ai-machine-learning".
 */
export function pageMetadata(lang: Locale, path: string, { title, description, image, absoluteTitle }: PageMetaInput): Metadata {
  const url = localeUrl(lang, path);
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [localeNames[l].htmlLang, localeUrl(l, path)]));
  languages["x-default"] = localeUrl(defaultLocale, path);
  const fullTitle = absoluteTitle || title.includes(site.name) ? title : `${title} | ${site.name}`;
  const images = [{ url: absUrl(image ?? `/images/art/og-${lang}.png`) }];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title: fullTitle,
      description,
      locale: localeNames[lang].og,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => localeNames[l].og),
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: images.map((i) => i.url),
    },
  };
}

/* ------------------------------------------------------------------
   JSON-LD
   ------------------------------------------------------------------ */

type JsonLdObject = Record<string, unknown>;

function contactPoints(): JsonLdObject[] {
  const availableLanguage = ["Russian", "English"];
  const points: JsonLdObject[] = [];
  const base = { "@type": "ContactPoint", contactType: "customer service", availableLanguage };
  // Published only once the address is on the company domain: a personal one names a team member.
  if (contact.email.endsWith(`@${new URL(site.url).hostname.replace(/^www\./, "")}`)) points.push({ ...base, email: contact.email });
  if (site.phone && site.phone !== PHONE_PLACEHOLDER) points.push({ ...base, telephone: site.phone });
  if (contact.whatsapp) points.push({ ...base, url: `https://wa.me/${contact.whatsapp}` });
  if (contact.telegram) points.push({ ...base, url: `https://t.me/${contact.telegram}` });
  return points;
}

/** schema.org ProfessionalService (an Organization subtype) for the whole site. Render once, in the layout. */
export function organizationJsonLd(lang: Locale): JsonLdObject {
  const c = getContent(lang);
  const points = contactPoints();
  // TODO(owner): add real company profiles (LinkedIn page and similar) here once they exist.
  const sameAs: string[] = [];

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: brand.name,
    url: localeUrl(lang, "/"),
    logo: absUrl(LOGO_PATH),
    image: absUrl(LOGO_PATH),
    description: c.footerBlurb,
    slogan: c.tagline,
    knowsLanguage: ["ru", "en"],
    areaServed: AREA_SERVED,
    address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
    ...(points.length ? { contactPoint: points } : {}),
    ...(site.phone && site.phone !== PHONE_PLACEHOLDER ? { telephone: site.phone } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** schema.org Service for a service detail page. Pass the localized service from getContent(lang).services. */
export function serviceJsonLd(lang: Locale, service: Pick<Service, "slug" | "title" | "summary" | "intro" | "short">): JsonLdObject {
  const url = localeUrl(lang, `/services/${service.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.title,
    description: service.intro || service.summary,
    serviceType: service.title,
    url,
    provider: { "@type": "ProfessionalService", "@id": ORG_ID, name: brand.name, url: localeUrl(lang, "/") },
    areaServed: AREA_SERVED,
  };
}

/**
 * schema.org BreadcrumbList. Accepts the same `crumbs` array given to PageHero
 * (`href` is the locale-prefixed path from `lp`). The last crumb usually has no href;
 * pass `currentHref` to give it one.
 */
export function breadcrumbJsonLd(items: { label: string; href?: string }[], currentHref?: string): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => {
      const href = it.href ?? (i === items.length - 1 ? currentHref : undefined);
      return {
        "@type": "ListItem",
        position: i + 1,
        name: it.label,
        ...(href ? { item: absUrl(href) } : {}),
      };
    }),
  };
}
