import Image from "next/image";
import Link from "next/link";
import { art, film, leadServices } from "@/content/nav";
import { hasFilm, serviceMeta, type ServiceSlug } from "@/content/site";
import type { Content } from "@/content/types";
import { lp, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/ui";
import { soft } from "@/lib/soft";
import { AssembleMark } from "@/components/motion/AssembleMark";
import { Film } from "@/components/motion/Film";
import { Button, TextLink } from "@/components/ui/Button";
import { CaseRow } from "@/components/ui/CaseCard";
import { Profiles } from "@/components/ui/Profiles";
import { ServiceLinks } from "@/components/ui/ServiceLinks";

type P = { lang: Locale; t: Dict; c: Content };

/* ---------------- Hero ---------------- */

export function HomeHero({ lang, t, c }: P) {
  return (
    <section className="on-dark weave trim bg-brand text-band-text">
      <div className="container-x grid gap-12 pt-12 pb-14 md:pt-16 md:pb-20 lg:grid-cols-12 lg:items-center lg:gap-14">
        <div className="lg:col-span-6">
          <h1 className="h1 text-pretty">{soft(c.hero.headline)}</h1>
          <p className="lead mt-6 max-w-[46ch] text-band-text-2">{c.hero.sub}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href={lp(lang, "/inquiry")} variant="light" size="lg">
              {c.hero.primaryCta}
            </Button>
            <Button href={lp(lang, "/work")} variant="outline-light" size="lg">
              {c.hero.secondaryCta}
            </Button>
          </div>
          <Profiles lang={lang} dark className="mt-6" />
        </div>
        <div className="relative aspect-square overflow-hidden rounded-xl lg:col-span-6">
          <Image src={art(lang, "hero")} alt={t.home.heroAlt} fill preload loading="eager" sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}

function Head({ id, title, lead, href, link }: { id: string; title: string; lead?: string; href: string; link: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
      <div className="max-w-[46rem]">
        <h2 id={id} className="h2 text-brand">
          {title}
        </h2>
        {lead ? <p className="lead mt-4 text-text-2">{lead}</p> : null}
      </div>
      <TextLink href={href}>{link}</TextLink>
    </div>
  );
}

/* ---------------- Services: four shown large, the rest as a list ---------------- */

export function ServicesOverview({ lang, t, c }: P) {
  const lead = leadServices.map((slug) => c.services.find((s) => s.slug === slug)!);
  const rest = c.services.filter((s) => !leadServices.includes(s.slug));
  return (
    <section className="section deco-boll bg-white" aria-labelledby="services-title">
      <div className="container-x">
        <Head id="services-title" title={t.home.servicesTitle} lead={c.servicesIntro} href={lp(lang, "/services")} link={t.nav.allServices} />
        <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {lead.map((s) => {
            const words = (
              <>
                <span className="h3 mt-5 block text-brand group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{s.title}</span>
                <span className="mt-2 block max-w-[54ch] text-text-2">{s.summary}</span>
              </>
            );
            const href = lp(lang, `/services/${s.slug}`);
            // The film has its own button, so its link is stretched over the tile instead of wrapping it.
            return hasFilm(s.slug) ? (
              <li key={s.slug} className="group relative">
                <Film {...film} label={t.common.film} play={t.common.filmPlay} pause={t.common.filmPause} sizes="(min-width:640px) 600px, 100vw" />
                <Link href={href} className="block after:absolute after:inset-0">
                  {words}
                </Link>
              </li>
            ) : (
              <li key={s.slug}>
                <Link href={href} className="group block">
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-bg-alt">
                    <Image src={art(lang, serviceMeta[s.slug as ServiceSlug].art)} alt="" fill sizes="(min-width:640px) 600px, 100vw" className="object-cover" />
                  </span>
                  {words}
                </Link>
              </li>
            );
          })}
        </ul>
        <ServiceLinks lang={lang} items={rest} className="mt-14" />
      </div>
    </section>
  );
}

/* ---------------- Selected work ---------------- */

export function WorkTeaser({ lang, t, c }: P) {
  return (
    <section className="section deco-bowl bg-bg-alt" aria-labelledby="work-title">
      <div className="container-x">
        <Head id="work-title" title={t.home.workTitle} href={lp(lang, "/work")} link={t.home.workLink} />
        <CaseRow lang={lang} items={c.cases.slice(0, 6)} areas={c.areas} className="mt-10 md:grid-cols-2 lg:grid-cols-3" />
        <p className="mt-10 max-w-[78ch] text-[0.9375rem] text-text-2">{t.common.pictureNote}</p>
      </div>
    </section>
  );
}

/* ---------------- How we work: four steps, all readable at once ---------------- */

export function HowTeaser({ lang, t, c }: P) {
  return (
    <section className="section deco-pot deco-left bg-white" aria-labelledby="how-title">
      <div className="container-x grid gap-x-14 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <AssembleMark className="h-20 w-20 md:h-28 md:w-28" />
          <h2 id="how-title" className="h2 mt-8 text-brand">
            {t.home.howTitle}
          </h2>
          <TextLink href={lp(lang, "/how-we-work")} className="mt-5">
            {t.home.howLink}
          </TextLink>
        </div>
        <Steps items={c.process} className="lg:col-span-8" />
      </div>
    </section>
  );
}

/** A numbered sequence. Used wherever the order of the steps matters. */
export function Steps({ items, className = "" }: { items: { name: string; body: string }[]; className?: string }) {
  return (
    <ol className={`border-t border-border-strong ${className}`}>
      {items.map((s, i) => (
        <li key={s.name} className="grid grid-cols-[2.25rem_1fr] gap-x-3 border-b border-border py-6 md:grid-cols-[3.5rem_1fr]">
          <span className="h4 tabular text-accent-text">{i + 1}</span>
          <div>
            <h3 className="h4 text-text">{s.name}</h3>
            <p className="mt-1.5 max-w-[62ch] text-text-2">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ---------------- Who we help, and what the company has done ---------------- */

export function IndustriesTeaser({ lang, t, c }: P) {
  const bySlug = Object.fromEntries(c.services.map((s) => [s.slug, s]));
  return (
    <section className="section deco-bread bg-bg-alt" aria-labelledby="ind-title">
      <div className="container-x">
        <Head id="ind-title" title={t.home.industriesTitle} href={lp(lang, "/industries")} link={t.home.industriesLink} />
        <ul className="mt-10 grid gap-x-10 border-t border-border-strong md:grid-cols-2">
          {c.industries.map((ind, i) => (
            <li key={ind.name} className="border-b border-border-strong/60">
              <Link href={lp(lang, `/industries#industry-${i + 1}`)} className="group block h-full py-6">
                <span className="h4 block text-brand group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{ind.name}</span>
                <span className="mt-1.5 block text-[1rem] text-text-2">{ind.services.map((x) => bySlug[x].short).join(", ")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Experience({ lang, t, c }: P) {
  return (
    <section className="section deco-boll deco-low bg-white" aria-labelledby="facts-title">
      <div className="container-x grid gap-x-14 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="facts-title" className="h2 text-brand">
            {t.home.factsTitle}
          </h2>
          <TextLink href={lp(lang, "/about")} className="mt-5">
            {t.home.factsLink}
          </TextLink>
        </div>
        <Facts items={c.facts} className="lead space-y-4 text-text lg:col-span-8" />
      </div>
    </section>
  );
}

export function Facts({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={className}>
      {items.map((m) => (
        <li key={m} className="flex gap-4">
          <span aria-hidden="true" className="dot" />
          {m}
        </li>
      ))}
    </ul>
  );
}
