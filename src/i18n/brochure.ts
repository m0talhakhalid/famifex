import type { Locale } from "./config";

/** The company brochure, one PDF per language. */
const labels: Record<Locale, string> = {
  ru: "Презентация компании (PDF)",
  en: "Company brochure (PDF)",
};

export const brochure = (lang: Locale) => ({
  href: `/downloads/famifex-capabilities-${lang}.pdf`,
  label: labels[lang],
});
