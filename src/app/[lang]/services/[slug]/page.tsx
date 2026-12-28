import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata, serviceJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { art, film } from "@/content/nav";
import { hasFilm, serviceMeta, serviceSlugs, type ServiceSlug } from "@/content/site";
import { hasLocale, inquiryHref, locales, lp } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDict } from "@/i18n/ui";
import { PageHero } from "@/components/ui/PageHero";
import { Film } from "@/components/motion/Film";
import { Facts, Steps } from "@/components/sections/Home";
import { Button, TextLink } from "@/components/ui/Button";
import { CaseRow } from "@/components/ui/CaseCard";
import { ServiceLinks } from "@/components/ui/ServiceLinks";
import { ContactBand } from "@/components/layout/Footer";
import { Faq } from "@/components/sections/Faq";

export function generateStaticParams() {
  return locales.flatMap((lang) => serviceSlugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const s = getContent(lang).services.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMetadata(lang, `/services/${slug}`, { title: s.title, description: s.summary });
}

export default async function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const c = getContent(lang);
  const s = c.services.find((x) => x.slug === slug);
  if (!s) notFound();

  const meta = serviceMeta[s.slug as ServiceSlug];
  const work = meta.cases.map((x) => c.cases.find((y) => y.slug === x)!);
  const crumbs = [{ href: lp(lang, "/"), label: t.nav.home }, { href: lp(lang, "/services"), label: t.nav.services }, { label: s.title }];

  return (
    <>
      <JsonLd data={[serviceJsonLd(lang, s), breadcrumbJsonLd(crumbs, lp(lang, `/services/${s.slug}`))]} />
      <PageHero
        image={art(lang, meta.art)}
        media={hasFilm(s.slug) ? <Film {...film} label={t.common.film} play={t.common.filmPlay} pause={t.common.filmPause} sizes="(min-width:1024px) 500px, 100vw" priority /> : undefined}
        crumbLabel={t.nav.breadcrumb} crumbs={crumbs} title={s.title} lead={s.summary}>
        <div className="mt-9">
          <Button href={inquiryHref(lang, s.slug)} variant="light" size="lg">
            {t.service.discuss}
          </Button>
        </div>
      </PageHero>

      <section className="section deco-boll deco-low bg-white" aria-labelledby="overview-title">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="overview-title" className="h2 text-brand">
              {t.service.howWeHelp}
            </h2>
            <p className="lead mt-6 text-text-2">{s.intro}</p>
            <h3 className="h4 mt-10 text-text">{t.service.capabilitiesTitle}</h3>
            <ul className="mt-4 border-t border-border-strong">
              {s.capabilities.map((x) => (
                <li key={x} className="border-b border-border py-3.5 text-text">
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6 self-start lg:col-span-4 lg:col-start-9">
            <section className="rounded-xl bg-bg-alt p-7" aria-labelledby="deliv-title">
              <h3 id="deliv-title" className="h4 text-brand">
                {t.service.receive}
              </h3>
              <ul className="mt-4 space-y-3">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex gap-3 text-[1rem] text-text">
                    <svg viewBox="0 0 16 16" className="mt-1 h-4 w-4 shrink-0 text-link" aria-hidden="true">
                      <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                    {d}
                  </li>
                ))}
              </ul>
            </section>
            <section className="card p-7" aria-labelledby="tools-title">
              <h3 id="tools-title" className="h4 text-brand">
                {t.service.tools}
              </h3>
              <p className="mt-3 text-[1rem] text-text-2">{s.tools.join(", ")}</p>
            </section>
          </div>
        </div>
      </section>

      <section className="section deco-pot deco-low bg-bg-alt" aria-labelledby="steps-title">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="steps-title" className="h2 text-brand">
              {t.service.steps}
            </h2>
            <Steps items={s.steps} className="mt-6" />
          </div>
          <div className="card self-start p-7 lg:col-span-4 lg:col-start-9">
            <h3 className="h4 text-brand">{t.service.inputs}</h3>
            <Facts items={s.inputs} className="mt-4 space-y-2.5 text-[1rem] text-text-2" />
          </div>
        </div>
      </section>

      <section className="section deco-bread bg-white" aria-labelledby="work-title">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="work-title" className="h2 text-brand">
              {t.service.relatedTitle}
            </h2>
            <TextLink href={lp(lang, "/work")}>{t.service.allWork}</TextLink>
          </div>
          <CaseRow lang={lang} items={work} areas={c.areas} className="mt-10 md:grid-cols-3" />
        </div>
      </section>

      <Faq id="service-faq" title={t.service.faq} items={s.faq} lang={lang} tone="alt" />

      <section className="section deco-boll bg-white" aria-labelledby="other-title">
        <div className="container-x">
          <h2 id="other-title" className="h2 text-brand">
            {t.service.otherIn}
          </h2>
          <ServiceLinks lang={lang} items={c.services.filter((x) => x.slug !== s.slug)} className="mt-8" />
        </div>
      </section>

      <ContactBand lang={lang} t={t} c={c} service={s.slug} />
    </>
  );
}
