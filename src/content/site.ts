// Facts that are the same in every language.
import { brand } from "./brand";
import type { Area, CaseKind } from "./types";

export const site = {
  // The business name is set in ./brand.ts.
  name: brand.name,
  // TODO(owner): replace with the shared business number before going live.
  phone: "+7 968 584-94-38",
  phoneHref: "tel:+79685849438",
  // Messaging channels (WhatsApp, Telegram, email) are set in src/content/contact.ts.
  year: 2026,
  url: "https://famifex.com",
};

/** Picture and related case studies of each service, in menu order. `film` shows the short film instead of the picture where there is room for it. Pictures are made by scripts/build-artwork.mjs. */
export const serviceMeta = {
  "social-media-marketing": { art: "smm", cases: ["creatives-by-country", "b2b-campaigns", "outreach-funnel"] },
  "digital-marketing": { art: "ads", cases: ["b2b-campaigns", "creatives-by-country", "website-design"] },
  "sales-operations": { art: "email", cases: ["outreach-funnel", "customer-segmentation", "payment-reminders"] },
  "motion-video": { art: "video", film: true, cases: ["creatives-by-country", "website-design", "b2b-campaigns"] },
  "ai-automation": { art: "ai-automation", cases: ["document-assistant", "customer-segmentation", "nexium-resume-tailor"] },
  "web-app-software": { art: "web", cases: ["anoosh-qms", "website-design", "nexium-resume-tailor"] },
} as const satisfies Record<string, { art: string; film?: boolean; cases: string[] }>;
export type ServiceSlug = keyof typeof serviceMeta;
export const hasFilm = (slug: string) => "film" in serviceMeta[slug as ServiceSlug];

type CaseMeta = {
  area: Area;
  kind: CaseKind;
  /** A drawn picture, or a real screenshot of the running product. */
  art?: string;
  shot?: string;
  position?: string;
  /** What the line under a drawn picture says. Leave out for no line. */
  note?: "real" | "login";
  live?: string;
  services: ServiceSlug[];
};

/** Case studies in the order they are shown. The home page takes the first six. */
export const caseMeta: Record<string, CaseMeta> = {
  "b2b-campaigns": { area: "marketing", kind: "company", art: "b2b", services: ["digital-marketing", "social-media-marketing"] },
  "customer-segmentation": { area: "automation", kind: "internal", art: "journey", services: ["ai-automation", "sales-operations"] },
  "nexium-resume-tailor": { area: "automation", kind: "own", art: "nexium", note: "real", live: "https://resume-tailor-nine.vercel.app", services: ["ai-automation", "web-app-software"] },
  "creatives-by-country": { area: "marketing", kind: "company", art: "countries", services: ["social-media-marketing", "digital-marketing"] },
  "outreach-funnel": { area: "marketing", kind: "internal", art: "funnel", services: ["sales-operations", "ai-automation"] },
  "anoosh-qms": { area: "web", kind: "client", art: "anoosh", note: "login", live: "https://anoosh.vercel.app/", services: ["web-app-software"] },
  "document-assistant": { area: "automation", kind: "own", art: "ai", services: ["ai-automation"] },
  "payment-reminders": { area: "automation", kind: "internal", art: "reminders", services: ["ai-automation", "sales-operations"] },
  "website-design": { area: "web", kind: "company", art: "web", services: ["web-app-software", "digital-marketing"] },
};
export const caseSlugs = Object.keys(caseMeta);
export const serviceSlugs = Object.keys(serviceMeta) as ServiceSlug[];
