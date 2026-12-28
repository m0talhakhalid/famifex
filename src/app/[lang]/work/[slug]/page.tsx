import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { caseMeta, caseSlugs } from "@/content/site";
import { casePicture } from "@/content/pictures";
import { hasLocale, inquiryHref, locales, lp } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDict } from "@/i18n/ui";
import { PageHero } from "@/components/ui/PageHero";
import { Button, TextLink } from "@/components/ui/Button";
import { Facts } from "@/components/sections/Home";
import { CaseRow } from "@/components/ui/CaseCard";
import { ServiceLinks } from "@/components/ui/ServiceLinks";
import { ContactBand } from "@/components/layout/Footer";

export function generateStaticParams() {
  return locales.flatMap((lang) => caseSlugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const cs = getContent(lang).cases.find((x) => x.slug === slug);
  if (!cs) return {};
  return pageMetadata(lang, `/work/${slug}`, { title: cs.title, description: cs.summary });
}

export default async function CaseStudyPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getContent(lang);
  const cs = c.cases.find((x) => x.slug === slug);
  if (!cs) notFound();

  const t = getDict(lang);
  const meta = caseMeta[cs.slug];
  const pic = casePicture(lang, cs.slug);
  const at = c.cases.indexOf(cs);
  const more = [1, 2, 3].map((n) => c.cases[(at + n) % c.cases.length]);
  const crumbs = [{ href: lp(lang, "/"), label: t.nav.home }, { href: lp(lang, "/work"), label: t.nav.work }, { label: cs.title }];

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(crumbs, lp(lang, `/work/${cs.slug}`))]} />
      <PageHero image={pic.src} position={pic.position} note={pic.note ? t.common[pic.note] : undefined} crumbLabel={t.nav.breadcrumb} crumbs={crumbs} title={cs.title} lead={cs.summary}>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href={inquiryHref(lang, meta.services[0])} variant="light" size="lg">
            {t.service.discuss}
          </Button>
          {meta.live ? (
            <Button href={meta.live} variant="outline-light" size="lg">
              {t.common.viewLive}
            </Button>
          ) : null}
        </div>
      </PageHero>

      <section className="section deco-boll bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7">
            <div>
              <h2 className="h2 text-brand">{t.work.task}</h2>
              <p className="lead mt-5 text-text-2">{cs.task}</p>
            </div>
            <div>
              <h2 className="h2 text-brand">{t.work.done}</h2>
              <Facts items={cs.done} className="mt-5 space-y-3.5 text-text" />
            </div>
            <div>
              <h2 className="h2 text-brand">{t.work.result}</h2>
              <Facts items={cs.result} className="mt-5 space-y-3.5 text-text" />
            </div>
          </div>
          <dl className="space-y-5 self-start rounded-xl bg-bg-alt p-7 lg:col-span-4 lg:col-start-9">
            <div>
              <dt className="text-[0.9375rem] text-text-2">{t.work.type}</dt>
              <dd className="mt-1 font-semibold text-text">{t.work.kinds[meta.kind]}</dd>
            </div>
            <div className="border-t border-border-strong/60 pt-5">
              <dt className="text-[0.9375rem] text-text-2">{t.work.tools}</dt>
              <dd className="mt-1 text-text">{cs.tools.join(", ")}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section deco-pot bg-bg-alt" aria-labelledby="related-title">
        <div className="container-x">
          <h2 id="related-title" className="h2 text-brand">
            {t.work.services}
          </h2>
          <ServiceLinks lang={lang} items={meta.services.map((s) => c.services.find((x) => x.slug === s)!)} className="mt-8" />
        </div>
      </section>

      <section className="section deco-bread bg-white" aria-labelledby="more-title">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="more-title" className="h2 text-brand">
              {t.work.more}
            </h2>
            <TextLink href={lp(lang, "/work")}>{t.work.back}</TextLink>
          </div>
          <CaseRow lang={lang} items={more} areas={c.areas} className="mt-10 md:grid-cols-3" />
        </div>
      </section>

      <ContactBand lang={lang} t={t} c={c} service={meta.services[0]} />
    </>
  );
}
