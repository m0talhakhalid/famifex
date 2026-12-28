import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, lp } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDict } from "@/i18n/ui";
import { PageHero } from "@/components/ui/PageHero";
import { Unbroken } from "@/components/ui/Button";
import { ContactBand } from "@/components/layout/Footer";

export async function generateMetadata({ params }: PageProps<"/[lang]/industries">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDict(lang);
  return pageMetadata(lang, "/industries", { title: t.industries.title, description: t.industries.lead });
}

export default async function IndustriesPage({ params }: PageProps<"/[lang]/industries">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const c = getContent(lang);
  const bySlug = Object.fromEntries(c.services.map((s) => [s.slug, s]));

  return (
    <>
      <PageHero
        crumbLabel={t.nav.breadcrumb}
        crumbs={[{ href: lp(lang, "/"), label: t.nav.home }, { label: t.nav.industries }]}
        title={t.industries.title}
        lead={t.industries.lead}
      />
      <section className="section deco-pot bg-white">
        <div className="container-x">
          <div className="border-t border-border-strong">
            {c.industries.map((ind, i) => (
              <article key={ind.name} id={`industry-${i + 1}`} className="grid scroll-mt-28 gap-x-14 gap-y-4 border-b border-border py-10 lg:grid-cols-12">
                <h2 className="h3 text-brand lg:col-span-4">
                  <Unbroken>{ind.name}</Unbroken>
                </h2>
                <div className="lg:col-span-8">
                  <p className="lead text-text">{ind.body}</p>
                  <p className="mt-6 font-semibold text-text">{t.industries.servicesUsed}</p>
                  <ul className="mt-2 flex flex-wrap gap-x-7">
                    {ind.services.map((slug) => (
                      <li key={slug}>
                        <Link href={lp(lang, `/services/${slug}`)} className="inline-block py-2 text-link underline decoration-border-strong decoration-1 underline-offset-4 hover:decoration-current">
                          {bySlug[slug]?.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactBand lang={lang} t={t} c={c} />
    </>
  );
}
