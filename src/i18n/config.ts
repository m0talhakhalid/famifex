/** Russian is the main language of the site; English is one click away in the header. */
export const locales = ["ru", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ru";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

export const localeNames: Record<Locale, { short: string; long: string; htmlLang: string; og: string }> = {
  ru: { short: "RU", long: "Русский", htmlLang: "ru", og: "ru_RU" },
  en: { short: "EN", long: "English", htmlLang: "en", og: "en_US" },
};

/** Prefix an internal path with the locale. `lp("ru", "/services")` -> "/ru/services". */
export function lp(lang: Locale, path: string): string {
  if (path.startsWith("http") || path.startsWith("mailto:") || path.startsWith("tel:")) return path;
  if (path.startsWith("#")) return path;
  if (path === "/" || path === "") return `/${lang}`;
  return `/${lang}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Link to the inquiry form, with a service already chosen when one is given. */
export const inquiryHref = (lang: Locale, service?: string): string => `${lp(lang, "/inquiry")}${service ? `?service=${service}` : ""}`;

/** Swap the locale segment of a pathname. */
export function switchLocalePath(pathname: string, to: Locale): string {
  const parts = pathname.split("/");
  if (parts.length > 1 && hasLocale(parts[1])) parts[1] = to;
  else parts.splice(1, 0, to);
  return parts.join("/") || `/${to}`;
}
