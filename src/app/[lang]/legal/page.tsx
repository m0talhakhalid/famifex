import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { brand } from "@/content/brand";
import { hasLocale, lp } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDict } from "@/i18n/ui";
import { getLegalDict } from "@/i18n/legal";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { LegalSections } from "@/components/ui/LegalSections";
import { JsonLd } from "@/components/seo/JsonLd";

// TODO(owner): fill in once the business is registered. Rows stay hidden while a value is empty.
// Do not enter anything that is not on an official registration document.
const REGISTRATION_NUMBER = "";
// TODO(owner): registered or postal address, if you want it published. Hidden while empty.
const REGISTERED_ADDRESS = "";

export async function generateMetadata({ params }: PageProps<"/[lang]/legal">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const l = getLegalDict(lang).legal;
  return pageMetadata(lang, "/legal", { title: l.title, description: l.lead });
}

export default async function LegalPage({ params }: PageProps<"/[lang]/legal">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const c = getContent(lang);
  const d = getLegalDict(lang);
  const l = d.legal;
  const crumbs = [{ href: lp(lang, "/"), label: t.nav.home }, { label: l.nav }];

  const facts: { label: string; value: React.ReactNode }[] = [
    { label: l.labels.name, value: brand.name },
    { label: l.labels.type, value: l.type },
    { label: l.labels.location, value: c.location },
    ...(REGISTRATION_NUMBER ? [{ label: l.labels.registration, value: REGISTRATION_NUMBER }] : []),
    ...(REGISTERED_ADDRESS ? [{ label: l.labels.address, value: REGISTERED_ADDRESS }] : []),
    {
      label: l.labels.website,
      value: (
        <a href={site.url} className="text-link hover:underline hover:underline-offset-4">
          {site.url.replace(/^https?:\/\//, "")}
        </a>
      ),
    },
    {
      label: l.labels.contact,
      value: (
        <Link href={lp(lang, "/contact")} className="text-link hover:underline hover:underline-offset-4">
          {l.contactLink}
        </Link>
      ),
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs, lp(lang, "/legal"))} />
      <PageHero crumbLabel={t.nav.breadcrumb} crumbs={crumbs} title={l.title} lead={l.lead} />

      <section className="section bg-white" aria-labelledby="facts-title">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 id="facts-title" className="h2 text-brand">
              {l.factsTitle}
            </h2>
            <dl className="mt-8 border-t border-border">
              {facts.map((f) => (
                <div key={f.label} className="grid gap-1 border-b border-border py-4 sm:grid-cols-3 sm:gap-6">
                  <dt className="text-[0.9375rem] font-semibold text-text">{f.label}</dt>
                  <dd className="text-text-2 sm:col-span-2">{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-12">
              <LegalSections sections={l.sections} />
            </div>

            <p className="border-t border-border pt-8">
              <Link href={lp(lang, "/privacy")} className="font-medium text-link hover:underline hover:underline-offset-4">
                {l.privacyLink}
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
