import type { MetadataRoute } from "next";
import { caseSlugs, serviceSlugs, site } from "@/content/site";
import { defaultLocale, locales } from "@/i18n/config";

const paths = ["", "/services", "/industries", "/how-we-work", "/work", "/about", "/contact", "/inquiry", "/privacy", "/legal", ...serviceSlugs.map((s) => `/services/${s}`), ...caseSlugs.map((s) => `/work/${s}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((p) =>
    locales.map((lang) => ({
      url: `${site.url}/${lang}${p}`,
      alternates: { languages: { ...Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}${p}`])), "x-default": `${site.url}/${defaultLocale}${p}` } },
    })),
  );
}
