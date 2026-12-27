import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { hasLocale, lp } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDict } from "@/i18n/ui";
import { PageHero } from "@/components/ui/PageHero";
import { Steps } from "@/components/sections/Home";
import { ContactBand } from "@/components/layout/Footer";
import { getTrust } from "@/content/trust";
import { PricingBlock, TrustBand } from "@/components/sections/TrustBlocks";
import { Faq } from "@/components/sections/Faq";

export async function generateMetadata({ params }: PageProps<"/[lang]/how-we-work">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getContent(lang);
  return pageMetadata(lang, "/how-we-work", { title: c.engagement.heading, description: c.engagement.body });
}

export default async function HowWeWorkPage({ params }: PageProps<"/[lang]/how-we-work">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const c = getContent(lang);
  const trust = getTrust(lang);

  return (
    <>
      <PageHero
        crumbLabel={t.nav.breadcrumb}
        crumbs={[{ href: lp(lang, "/"), label: t.nav.home }, { label: t.nav.howWeWork }]}
        title={c.engagement.heading}
        lead={c.engagement.body}
      />

      <section className="section deco-pot deco-left bg-white" aria-labelledby="process-title">
        <div className="container-x grid gap-x-14 gap-y-10 lg:grid-cols-12">
          <h2 id="process-title" className="h2 text-brand lg:col-span-4">
            {t.how.processTitle}
          </h2>
          <Steps items={c.process} className="lg:col-span-8" />
        </div>
      </section>

      <section className="section deco-boll bg-bg-alt">
        <div className="container-x">
          <h2 className="h2 text-brand">{t.how.modelsTitle}</h2>
          <div className="mt-9 grid gap-6 lg:grid-cols-3">
            {c.engagement.models.map((m) => (
              <div key={m.name} className="card p-7">
                <h3 className="h3 text-brand">{m.name}</h3>
                <p className="mt-3 text-text-2">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PricingBlock trust={trust} inquiryHref={`${lp(lang, "/inquiry")}?type=proposal`} />

      <TrustBand trust={trust} />

      <Faq id="faq" lang={lang} title={trust.faq.title} lead={trust.faq.lead} items={trust.faq.items} />

      <ContactBand lang={lang} t={t} c={c} />
    </>
  );
}
