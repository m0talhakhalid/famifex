import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { hasLocale, lp } from "@/i18n/config";
import { getTrust } from "@/content/trust";
import { getContent } from "@/i18n/content";
import { getDict } from "@/i18n/ui";
import { Experience, HomeHero, HowTeaser, IndustriesTeaser, ServicesOverview, WorkTeaser } from "@/components/sections/Home";
import { Faq } from "@/components/sections/Faq";
import { ContactBand } from "@/components/layout/Footer";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata(lang, "/", {
    title: `${site.name} | ${getDict(lang).meta.titleSuffix}`,
    description: getContent(lang).hero.sub,
    absoluteTitle: true,
  });
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const p = { lang, t: getDict(lang), c: getContent(lang) };
  return (
    <>
      <HomeHero {...p} />
      <ServicesOverview {...p} />
      <WorkTeaser {...p} />
      <HowTeaser {...p} />
      <IndustriesTeaser {...p} />
      <Experience {...p} />
      {/* Price, a small start, monthly work and what to do without a brief. The full list is on the "How we work" page. */}
      <Faq id="home-faq" title={p.t.home.faqTitle} items={getTrust(lang).faq.items.slice(1, 5)} more={{ href: lp(lang, "/how-we-work#faq"), label: p.t.home.faqLink }} lang={lang} schema={false} tone="alt" />
      <ContactBand {...p} />
    </>
  );
}
