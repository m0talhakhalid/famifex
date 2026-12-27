import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, lp } from "@/i18n/config";
import { getDict } from "@/i18n/ui";
import { getLegalDict } from "@/i18n/legal";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { LegalSections } from "@/components/ui/LegalSections";
import { JsonLd } from "@/components/seo/JsonLd";

// TODO(owner): review this policy whenever the site changes how it handles data
// (new forms that post to a server, analytics, embedded third-party content, more cookies).

const VERCEL_PRIVACY_URL = "https://vercel.com/legal/privacy-policy";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const l = getLegalDict(lang).privacy;
  return pageMetadata(lang, "/privacy", { title: l.title, description: l.lead });
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const l = getLegalDict(lang).privacy;
  const crumbs = [{ href: lp(lang, "/"), label: t.nav.home }, { label: l.nav }];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs, lp(lang, "/privacy"))} />
      <PageHero crumbLabel={t.nav.breadcrumb} crumbs={crumbs} title={l.title} lead={l.lead} />

      <section className="section deco-boll bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-[0.9375rem] font-medium text-muted">{l.updated}</p>
            <div className="mt-6">
              <LegalSections sections={l.sections}>
                {(id) =>
                  id === "hosting" ? (
                    <p className="mt-4">
                      <a href={VERCEL_PRIVACY_URL} target="_blank" rel="noreferrer" className="font-medium text-link hover:underline hover:underline-offset-4">
                        {l.vercelPolicy}
                      </a>
                    </p>
                  ) : id === "contact" ? (
                    <p className="mt-4">
                      <Link href={lp(lang, "/contact")} className="font-medium text-link hover:underline hover:underline-offset-4">
                        {l.contactCta}
                      </Link>
                    </p>
                  ) : null
                }
              </LegalSections>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
