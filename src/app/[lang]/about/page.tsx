import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import type { Discipline } from "@/content/types";
import { art } from "@/content/nav";
import { hasLocale, lp } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDict } from "@/i18n/ui";
import Image from "next/image";
import { PageHero, SectionHead } from "@/components/ui/PageHero";
import { ContactBand } from "@/components/layout/Footer";
import { Facts } from "@/components/sections/Home";
import { ToolsTable } from "@/components/sections/Tools";
import { brochure } from "@/i18n/brochure";
import { Icon } from "@/components/ui/Icons";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata(lang, "/about", { title: getDict(lang).nav.about, description: getContent(lang).about.body[0] });
}

/** One area of the company's services: what it does and the work it covers. No names, by design. */
function Area({ d }: { d: Discipline }) {
  return (
    <article id={d.slug} className="card scroll-mt-24 p-7 md:p-10" aria-labelledby={`${d.slug}-name`}>
      <div className="grid gap-x-14 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h3 id={`${d.slug}-name`} className="h3 text-brand">
            {d.name}
          </h3>
          <p className="mt-3 text-text-2">{d.intro}</p>
        </div>
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
          {d.groups.map((g) => (
            <section key={g.title}>
              <h4 className="font-semibold text-text">{g.title}</h4>
              <ul className="mt-3 border-t border-border-strong">
                {g.items.map((it) => (
                  <li key={it} className="border-b border-border py-3 text-[1rem] text-text-2">
                    {it}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const c = getContent(lang);

  return (
    <>
      <PageHero crumbLabel={t.nav.breadcrumb} crumbs={[{ href: lp(lang, "/"), label: t.nav.home }, { label: t.nav.about }]} title={c.about.heading} lead={c.about.body[0]}>
        <a href={brochure(lang).href} download className="btn btn-line-light mt-8 min-h-14 px-6">
          <Icon name="download" className="h-5 w-5" accentClassName="" />
          {brochure(lang).label}
        </a>
      </PageHero>

      <section className="section deco-boll deco-left bg-white" aria-labelledby="facts-title">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="lead text-text-2">{c.about.body[1]}</p>
            <h2 id="facts-title" className="h3 mt-10 text-brand">
              {t.about.facts}
            </h2>
            <Facts items={c.facts} className="mt-5 space-y-3 text-text" />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl lg:col-span-6">
            <Image src={art(lang, "inquiry")} alt={t.about.pictureAlt} fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section id="what-we-do" className="section deco-pot scroll-mt-16 bg-bg-alt" aria-labelledby="what-we-do-title">
        <div className="container-x">
          <SectionHead id="what-we-do-title" title={t.about.expertise} body={c.expertiseIntro} />
          <div className="mt-10 grid gap-6">
            {c.expertise.map((d) => (
              <Area key={d.slug} d={d} />
            ))}
          </div>
        </div>
      </section>

      <ToolsTable c={c} t={t} />

      <ContactBand lang={lang} t={t} c={c} />
    </>
  );
}
