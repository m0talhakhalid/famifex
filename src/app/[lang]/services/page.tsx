import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { art, serviceGroups } from "@/content/nav";
import { serviceMeta, type ServiceSlug } from "@/content/site";
import { hasLocale, inquiryHref, lp } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDict } from "@/i18n/ui";
import { PageHero, SectionHead } from "@/components/ui/PageHero";
import { Button, TextLink } from "@/components/ui/Button";
import { Facts } from "@/components/sections/Home";
import { ContactBand } from "@/components/layout/Footer";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata(lang, "/services", { title: getDict(lang).nav.services, description: getContent(lang).servicesIntro });
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const c = getContent(lang);
  const bySlug = Object.fromEntries(c.services.map((s) => [s.slug, s]));

  return (
    <>
      <PageHero crumbLabel={t.nav.breadcrumb} crumbs={[{ href: lp(lang, "/"), label: t.nav.home }, { label: t.nav.services }]} title={t.services.title} lead={c.servicesIntro} />

      {serviceGroups.map((g, gi) => (
        <section key={g.id} id={g.id} className={`section scroll-mt-20 ${gi % 2 ? "deco-pot bg-bg-alt" : "deco-boll bg-white"}`} aria-labelledby={`${g.id}-title`}>
          <div className="container-x">
            <h2 id={`${g.id}-title`} className="h2 text-brand">
              {t.groups[g.id]}
            </h2>
            <ul className="mt-9 grid gap-x-7 gap-y-10 md:grid-cols-3">
              {g.slugs.map((slug) => (
                <li key={slug}>
                  <Link href={lp(lang, `/services/${slug}`)} className="group block sm:grid sm:grid-cols-2 sm:items-center sm:gap-x-7 md:block">
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-xl">
                      <Image src={art(lang, serviceMeta[slug as ServiceSlug].art)} alt="" fill sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="object-cover" />
                    </span>
                    <span className="mt-5 block sm:mt-0 md:mt-5">
                      <span className="h3 block text-brand group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{bySlug[slug].title}</span>
                      <span className="mt-2 block text-text-2">{bySlug[slug].summary}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section id="start" className="section deco-bread scroll-mt-20 bg-white" aria-labelledby="start-title">
        <div className="container-x">
          <SectionHead id="start-title" title={t.services.startersTitle} body={t.services.startersLead} />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {c.starters.map((s) => (
              <li key={s.title} className="card flex flex-col p-7 md:p-8">
                <h3 className="h3 text-brand">{s.title}</h3>
                <p className="mt-2 text-text-2">{s.body}</p>
                <Facts items={s.includes} className="mt-5 mb-6 space-y-2.5 text-[1rem] text-text" />
                <div className="mt-auto flex flex-wrap items-center gap-x-7 gap-y-4">
                  <Button href={inquiryHref(lang, s.service)}>{t.services.starterCta}</Button>
                  <TextLink href={lp(lang, `/services/${s.service}`)}>{t.services.starterLink}</TextLink>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand lang={lang} t={t} c={c} />
    </>
  );
}
