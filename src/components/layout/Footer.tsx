import Link from "next/link";
import { contact } from "@/content/contact";
import { site } from "@/content/site";
import type { Content } from "@/content/types";
import { serviceGroups } from "@/content/nav";
import { inquiryHref, lp, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/ui";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { ChannelButtons } from "@/components/ui/Channels";
import { getLegalDict } from "@/i18n/legal";
import { Profiles } from "@/components/ui/Profiles";
import { brochure } from "@/i18n/brochure";
import { Icon } from "@/components/ui/Icons";

/** `service` is the service the page is about: the form opens with it chosen. */
export function ContactBand({ lang, t, c, service }: { lang: Locale; t: Dict; c: Content; service?: string }) {
  return (
    <section className="on-dark weave bg-brand text-white" aria-labelledby="contact-band-title">
      <div className="container-x grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 id="contact-band-title" className="h1">
            {t.home.ctaTitle}
          </h2>
          <p className="lead mt-5 max-w-[52ch] text-band-text-2">{c.contact.body}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          <Button href={inquiryHref(lang, service)} variant="light" size="lg">
            {t.home.ctaButton}
          </Button>
          <ChannelButtons lang={lang} t={t} variant="pill" className="flex flex-wrap gap-3 lg:justify-end" />
        </div>
      </div>
    </section>
  );
}

export function Footer({ lang, t, c }: { lang: Locale; t: Dict; c: Content }) {
  const bySlug = Object.fromEntries(c.services.map((s) => [s.slug, s]));
  const company: [string, string][] = [
    ["/about", t.nav.about],
    ["/work", t.nav.work],
    ["/industries", t.nav.industries],
    ["/how-we-work", t.nav.howWeWork],
    ["/contact", t.nav.contact],
    ["/inquiry", t.nav.inquiry],
  ];
  const linkClass = "sweep inline-block py-2 text-band-text-2 hover:text-white";
  return (
    <footer className="on-dark bg-brand-deep text-band-text">
      <div aria-hidden="true" className="trim" />
      <div className="container-x py-14 text-[1rem] md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo dark height={36} />
            <p className="mt-6 max-w-[40ch] text-band-text-2">{c.footerBlurb}</p>
            <p className="mt-6">
              <span className="block">{site.phoneHref ? <a href={site.phoneHref} className="inline-block py-1.5">{site.phone}</a> : site.phone}</span>
              {contact.email ? (
                <a href={`mailto:${contact.email}`} className="block w-fit py-1.5">
                  {contact.email}
                </a>
              ) : null}
            </p>
            <Profiles lang={lang} dark className="mt-5" />
          </div>

          {serviceGroups.map((g) => (
            <nav key={g.id} aria-label={t.groups[g.id]} className="lg:col-span-3">
              <p className="font-semibold">{t.groups[g.id]}</p>
              <ul className="mt-2">
                {g.slugs.map((slug) => (
                  <li key={slug}>
                    <Link href={lp(lang, `/services/${slug}`)} className={linkClass}>
                      {bySlug[slug].short}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <nav aria-label={t.footer.company} className="lg:col-span-2">
            <p className="font-semibold">{t.footer.company}</p>
            <ul className="mt-2">
              {company.map(([href, label]) => (
                <li key={href}>
                  <Link href={lp(lang, href)} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-1 border-t border-band-border pt-7 text-[0.9375rem] text-band-text-2">
          <span className="md:mr-auto">
            © {site.name}. {t.footer.rights}
          </span>
          <a href={brochure(lang).href} download className="sweep inline-flex items-center gap-2 py-2 hover:text-white">
            <Icon name="download" className="h-[18px] w-[18px]" accentClassName="" />
            {brochure(lang).label}
          </a>
          <Link href={lp(lang, "/privacy")} className="sweep inline-block py-2 hover:text-white">
            {getLegalDict(lang).footer.privacy}
          </Link>
          <Link href={lp(lang, "/legal")} className="sweep inline-block py-2 hover:text-white">
            {getLegalDict(lang).footer.legal}
          </Link>
        </div>
      </div>
    </footer>
  );
}
