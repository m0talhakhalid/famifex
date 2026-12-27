import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { hasLocale, lp } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDict } from "@/i18n/ui";
import { PageHero } from "@/components/ui/PageHero";
import { ChannelButtons } from "@/components/ui/Channels";
import { InquiryForm } from "@/components/sections/InquiryForm";
import { getTrust } from "@/content/trust";
import { site } from "@/content/site";
import { art } from "@/content/nav";

export async function generateMetadata({ params }: PageProps<"/[lang]/inquiry">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDict(lang);
  return pageMetadata(lang, "/inquiry", { title: t.inquiry.title, description: t.inquiry.lead });
}

export default async function InquiryPage({ params }: PageProps<"/[lang]/inquiry">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const c = getContent(lang);
  const i = t.inquiry;
  const tr = getTrust(lang).inquiry;
  const sep = i.subject("", "");

  return (
    <>
      <PageHero
        image={art(lang, "inquiry")}
        slim
        crumbLabel={t.nav.breadcrumb}
        crumbs={[{ href: lp(lang, "/"), label: t.nav.home }, { label: t.nav.inquiry }]}
        title={i.title}
        lead={i.lead}
      />
      <section className="section deco-boll deco-left bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <InquiryForm
              services={c.services.map((s) => ({ slug: s.slug, title: s.title }))}
              labels={{
                type: i.type,
                typeInquiry: i.typeInquiry,
                typeProposal: tr.typeProposal,
                typeDemo: i.typeDemo,
                name: i.name,
                company: i.company,
                contact: i.contact,
                details: i.details,
                country: i.country,
                service: i.service,
                servicePick: i.servicePick,
                serviceNotSure: i.serviceNotSure,
                deadline: tr.deadline,
                deadlineHint: tr.deadlineHint,
                cad: tr.cad,
                cadYes: tr.cadYes,
                cadNo: tr.cadNo,
                cadNa: tr.cadNa,
                format: tr.format,
                formatPick: tr.formatPick,
                formatReport: tr.formatReport,
                formatDrawings: tr.formatDrawings,
                formatCode: tr.formatCode,
                formatPresentation: tr.formatPresentation,
                formatOther: tr.formatOther,
                message: i.message,
                messageHint: i.messageHint,
                filesNote: tr.filesNote,
                consentBefore: tr.consentBefore,
                consentLink: tr.consentLink,
                consentAfter: tr.consentAfter,
                consentLine: tr.consentLine,
                privacyHref: lp(lang, "/privacy"),
                submitEmail: tr.submitEmail,
                submitWhatsapp: i.submitWhatsapp,
                submitTelegram: i.submitTelegram,
                note: i.note,
                notConfigured: tr.notConfigured,
                fallbackPhone: tr.fallbackPhone,
                fallbackContact: tr.fallbackContact,
                contactHref: lp(lang, "/contact"),
                phone: site.phone,
                phoneHref: site.phoneHref,
                copyMessage: tr.copyMessage,
                copied: tr.copied,
                subjectSep: sep,
              }}
            />
          </div>
          <div className="self-start rounded-xl bg-bg-alt p-7 md:p-8 lg:col-span-4 lg:col-start-9">
            <h2 className="h4 text-brand">{i.sideTitle}</h2>
            <ChannelButtons lang={lang} t={t} variant="block" className="mt-6 grid gap-3" />
            <div className="mt-10 border-t border-border-strong/60 pt-6">
              <h3 className="font-semibold text-text">{tr.sideTitle}</h3>
              <ul className="mt-4 space-y-3 text-[1rem] text-text-2">
                <li className="flex gap-3">
                  <span aria-hidden="true" className="dot" />
                  {tr.replyNote}
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true" className="dot" />
                  {tr.ndaNote}
                </li>
              </ul>
            </div>
            <h3 className="mt-10 font-semibold text-text">{t.contactPage.next}</h3>
            <ol className="mt-5">
              {c.process.map((p, n) => (
                <li key={p.name} className="group relative grid grid-cols-[2rem_1fr] gap-4 pb-6 text-[1rem] last:pb-0">
                  {/* The line that leads to the next step. */}
                  <span aria-hidden="true" className="absolute top-10 bottom-2 left-4 w-px bg-border-strong group-last:hidden" />
                  {/* The number sits on the coral block of the logo. */}
                  <span className="flex h-8 w-8 items-center justify-center rounded-br-[0.875rem] bg-accent font-semibold text-text">{n + 1}</span>
                  <span className="pt-0.5">
                    <span className="block font-semibold text-text">{p.name}</span>
                    <span className="text-text-2">{p.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
