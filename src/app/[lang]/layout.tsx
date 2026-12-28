import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { onest } from "../fonts";
import "../globals.css";
import { site } from "@/content/site";
import { hasLocale, localeNames, locales } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { clientDict, getDict } from "@/i18n/ui";
import { Suspense } from "react";
import { ScrollManager } from "@/components/layout/ScrollManager";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ExceptOn } from "@/components/layout/ExceptOn";
import { WhatsAppButton } from "@/components/ui/Channels";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return { metadataBase: new URL(site.url) };
  const c = getContent(lang);
  const t = getDict(lang);
  const title = `${site.name} | ${t.meta.titleSuffix}`;
  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s | ${site.name}` },
    description: c.hero.sub,
    openGraph: { type: "website", siteName: site.name, title, description: c.hero.sub, locale: localeNames[lang].og },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  themeColor: "#0b4a45",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getContent(lang);
  const t = getDict(lang);

  return (
    <html lang={localeNames[lang].htmlLang} data-scroll-behavior="smooth" className={`${onest.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col pb-16 md:pb-0">
        <JsonLd data={organizationJsonLd(lang)} />
        <a
          href="#main"
          className="sr-only z-[100] bg-brand px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          {t.nav.skip}
        </a>
        <Suspense fallback={null}>
          <ScrollManager />
        </Suspense>
        <Suspense fallback={<div className="h-[116px] bg-white" aria-hidden="true" />}>
          <Header
            lang={lang}
            t={clientDict(t)}
            phone={site.phone}
            services={c.services.map((s) => ({ slug: s.slug, title: s.title, summary: s.summary }))}
          />
        </Suspense>
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer lang={lang} t={t} c={c} />
        <WhatsAppButton t={clientDict(t)} />
        <Suspense fallback={null}>
          {/* The form has its own send buttons, so the bar would only cover it. */}
          <ExceptOn path="/inquiry">
            <MobileActionBar lang={lang} t={clientDict(t)} />
          </ExceptOn>
        </Suspense>
      </body>
    </html>
  );
}
