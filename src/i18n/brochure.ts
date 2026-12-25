import type { Locale } from "./config";

/** The agency brochure, one PDF per language. */
const labels: Record<Locale, string> = {
  ru: "Презентация агентства (PDF)",
  en: "Agency brochure (PDF)",
};

export const brochure = (lang: Locale) => ({
  href: `/downloads/famifex-capabilities-${lang}.pdf`,
  label: labels[lang],
});
