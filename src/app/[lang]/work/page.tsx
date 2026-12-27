import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { caseMeta } from "@/content/site";
import { hasLocale, lp } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDict } from "@/i18n/ui";
import { PageHero } from "@/components/ui/PageHero";
import { CaseCard } from "@/components/ui/CaseCard";
import { WorkIndex } from "@/components/sections/WorkIndex";
import { ContactBand } from "@/components/layout/Footer";

export async function generateMetadata({ params }: PageProps<"/[lang]/work">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata(lang, "/work", { title: getDict(lang).work.title, description: getContent(lang).workIntro });
}

export default async function WorkPage({ params }: PageProps<"/[lang]/work">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const c = getContent(lang);

  return (
    <>
      <PageHero crumbLabel={t.nav.breadcrumb} crumbs={[{ href: lp(lang, "/"), label: t.nav.home }, { label: t.nav.work }]} title={t.work.title} lead={c.workIntro} />

      <section className="section deco-bowl bg-white" aria-label={t.work.title}>
        <div className="container-x">
          <WorkIndex
            areas={c.areas}
            labels={{ all: t.work.all, filterLabel: t.work.filterLabel, moreTitle: t.work.moreTitle }}
            note={t.common.pictureNote}
            cases={c.cases.map((cs) => ({ id: cs.slug, area: caseMeta[cs.slug].area, node: <CaseCard lang={lang} cs={cs} areas={c.areas} /> }))}
            projects={c.projects.map((p) => ({
              id: p.id,
              area: p.area,
              node: (
                <div className="grid gap-x-10 gap-y-1 py-5 md:grid-cols-[20rem_1fr_9rem]">
                  <h3 className="h4 text-brand">{p.title}</h3>
                  <p className="text-[1rem] text-text-2">{p.description}</p>
                  <p className="text-[0.9375rem] text-text-2 md:text-right">{c.areas[p.area]}</p>
                </div>
              ),
            }))}
          />
        </div>
      </section>

      <ContactBand lang={lang} t={t} c={c} />
    </>
  );
}
