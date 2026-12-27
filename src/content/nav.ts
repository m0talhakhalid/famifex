// Navigation structure. Labels come from the UI dictionary; this file only groups and orders.
import type { Dict } from "@/i18n/ui";
import type { Locale } from "@/i18n/config";

export type GroupId = "marketing" | "technology";

export const serviceGroups: { id: GroupId; slugs: string[] }[] = [
  { id: "marketing", slugs: ["social-media-marketing", "digital-marketing", "motion-video"] },
  { id: "technology", slugs: ["ai-automation", "sales-operations", "web-app-software"] },
];

/** The four services the company leads with, in the order the home page shows them. */
export const leadServices = ["social-media-marketing", "ai-automation", "digital-marketing", "motion-video"];

export const mainNav = (t: Pick<Dict, "nav">) =>
  [
    { href: "/services", label: t.nav.services, mega: true },
    { href: "/work", label: t.nav.work },
    { href: "/industries", label: t.nav.industries },
    { href: "/how-we-work", label: t.nav.howWeWork },
    { href: "/about", label: t.nav.about },
  ] as { href: string; label: string; mega?: boolean }[];

/** The short film about a tea table. It has no words, so one file serves both languages. Made by scripts/build-film.mjs. */
export const film = { src: "/video/tea-table.mp4", still: "/video/tea-table.webp", stillAt: 9.2 };

/** Artwork is drawn once per language because the pictures contain text. Made by scripts/artwork. */
export const art = (lang: Locale, name: string) => `/images/art/${name}-${lang}.webp`;
