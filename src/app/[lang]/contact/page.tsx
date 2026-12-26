import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { contact } from "@/content/contact";
import { site } from "@/content/site";
import { hasLocale, lp } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDict } from "@/i18n/ui";
import { PageHero } from "@/components/ui/PageHero";
import { Button, TextLink } from "@/components/ui/Button";
import { ChannelButtons } from "@/components/ui/Channels";
import { Profiles } from "@/components/ui/Profiles";
import { Steps } from "@/components/sections/Home";
import { getTrust } from "@/content/trust";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata(lang, "/contact", { title: getDict(lang).nav.contact, description: getContent(lang).contact.body });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const c = getContent(lang);
  const trust = getTrust(lang);

  return (
    <>
      <PageHero
        crumbLabel={t.nav.breadcrumb}
        crumbs={[{ href: lp(lang, "/"), label: t.nav.home }, { label: t.nav.contact }]}
        title={c.contact.heading}
        lead={c.contact.body}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href={lp(lang, "/inquiry")} variant="light" size="lg">
            {t.nav.inquiry}
          </Button>
          <ChannelButtons lang={lang} t={t} variant="pill" className="flex flex-wrap gap-3" />
        </div>
      </PageHero>

      <section className="section bg-white" aria-label={t.contactPage.getInTouch}>
        <div className="container-x grid gap-x-14 gap-y-12 lg:grid-cols-12">
          <div className="card self-start p-7 md:p-8 lg:col-span-5">
            <h2 className="h3 text-brand">{t.contactPage.channelsTitle}</h2>
            <ChannelButtons lang={lang} t={t} variant="block" className="mt-6 grid gap-3" />
            <Profiles lang={lang} className="mt-5" />
            <dl className="mt-8 space-y-6 border-t border-border pt-6">
              <div>
                <dt className="text-[0.9375rem] text-text-2">{t.contactPage.telephone}</dt>
                <dd className="h3 mt-1 text-brand">{site.phoneHref ? <a href={site.phoneHref}>{site.phone}</a> : site.phone}</dd>
              </div>
              {contact.email ? (
                <div>
                  <dt className="text-[0.9375rem] text-text-2">{t.channels.email}</dt>
                  <dd className="h3 mt-1 text-brand">
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="text-[0.9375rem] text-text-2">{trust.contact.hoursLabel}</dt>
                <dd className="mt-1 font-medium text-text">{trust.contact.hoursValue}</dd>
              </div>
              <div>
                <dt className="text-[0.9375rem] text-text-2">{trust.contact.replyLabel}</dt>
                <dd className="mt-1 font-medium text-text">{trust.contact.replyValue}</dd>
              </div>
            </dl>
            <p className="mt-8 border-t border-border pt-6 text-[0.9375rem] text-text-2">{c.contact.note}</p>
            <p className="mt-4 text-[0.9375rem] text-text-2">{trust.contact.nda}</p>
            <TextLink href={`${lp(lang, "/how-we-work")}#faq`} className="mt-5 text-[0.9375rem]">
              {trust.contact.faqLink}
            </TextLink>
          </div>

          <div className="lg:col-span-7">
            <h2 className="h2 text-brand">{t.contactPage.beforeTitle}</h2>
            <ul className="mt-6 border-t border-border-strong">
              {t.contactPage.brief.map((b) => (
                <li key={b} className="flex gap-4 border-b border-border py-4 text-text">
                  <span aria-hidden="true" className="dot" />
                  {b}
                </li>
              ))}
            </ul>
            <h2 className="h2 mt-14 text-brand">{t.contactPage.next}</h2>
            <Steps items={c.process} className="mt-5" />
          </div>
        </div>
      </section>
    </>
  );
}
