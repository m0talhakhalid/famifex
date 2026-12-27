import { NextResponse, type NextRequest } from "next/server";
import { caseSlugs, serviceSlugs } from "@/content/site";

const locales = ["ru", "en"];
const defaultLocale = "ru";

// Languages the site used to have. Their addresses lead to the same page in English.
const retiredLocales = /^\/(uk|de|pl|fr|es)(?=\/|$)/;

// Services and case studies that were renamed or folded into others. Anything not listed goes to the overview page.
const moved: Record<string, string> = {
  "services/workflow-automation": "services/ai-automation",
  "services/marketing-automation": "services/ai-automation",
  "services/ai-machine-learning": "services/ai-automation",
  "services/cloud-devops": "services/web-app-software",
  "services/research-data-writing": "services",
  "services/training-education": "services",
  "services/mechanical-design-simulation": "services",
  "services/product-development-dfm": "services",
  "services/energy-oil-gas": "services",
  "services/hardware-workplace-tech": "services",
  "work/dunning-automation": "work/payment-reminders",
  "work/xsm-market": "work",
  "work/agentic-osint": "work",
};
const known = { services: new Set<string>(serviceSlugs), work: new Set(caseSlugs) };

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();

  if (retiredLocales.test(pathname)) {
    url.pathname = pathname.replace(retiredLocales, "/en");
    return NextResponse.redirect(url, 308);
  }

  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) {
    const m = pathname.match(/^\/(ru|en)\/(services|work)\/([^/]+)\/?$/);
    if (!m) return;
    const [, lang, section, slug] = m;
    if (known[section as "services" | "work"].has(slug)) return;
    const to = moved[`${section}/${slug}`];
    // Unknown slugs are routed to the 404 route so they return a real 404 status.
    url.pathname = `/${lang}/${to ?? "404"}`;
    return to ? NextResponse.redirect(url, 308) : NextResponse.rewrite(url);
  }

  // Russian for everyone, unless this visitor has switched to English before.
  const saved = request.cookies.get("lang")?.value;
  const locale = saved && locales.includes(saved) ? saved : defaultLocale;
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  const res = NextResponse.redirect(url);
  res.headers.set("Vary", "Cookie");
  return res;
}

export const config = {
  // Skip Next internals, public files and metadata routes (anything with a file extension).
  matcher: ["/((?!_next|images|brand|downloads|.*\\..*).*)"],
};
