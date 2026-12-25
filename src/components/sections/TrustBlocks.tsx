import type { Trust } from "@/content/trust";
import { SectionHead } from "@/components/ui/PageHero";
import { Button, TextLink } from "@/components/ui/Button";

/** Pricing: what the price depends on, how a proposal is agreed, and the standing terms. */
export function PricingBlock({ trust, inquiryHref, id = "pricing" }: { trust: Trust; inquiryHref: string; id?: string }) {
  const p = trust.pricing;
  return (
    <section id={id} className="section scroll-mt-24 bg-white" aria-labelledby={`${id}-title`}>
      <div className="container-x">
        <SectionHead
          id={`${id}-title`}
          title={p.title}
          body={p.lead}
          action={
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href={inquiryHref}>{trust.cta.proposal}</Button>
              <TextLink href={inquiryHref}>{trust.cta.sendSpec}</TextLink>
            </div>
          }
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="h4 text-brand">{p.factorsTitle}</h3>
            <ul className="mt-5 border-t border-border">
              {p.factors.map((f) => (
                <li key={f} className="flex gap-3 border-b border-border py-4 text-text">
                  <span aria-hidden="true" className="dot" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h3 className="h4 text-brand">{p.stepsTitle}</h3>
            <ol className="mt-5 border-t border-border">
              {p.steps.map((s, i) => (
                <li key={s} className="grid grid-cols-[2.25rem_1fr] border-b border-border py-4">
                  <span className="h4 tabular text-accent-text">{i + 1}</span>
                  <span className="text-text">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <h3 className="h4 mt-16 text-brand">{p.termsTitle}</h3>
        <div className="mt-6 grid gap-x-8 gap-y-8 border-t border-border-strong pt-6 md:grid-cols-3">
          {p.terms.map((t) => (
            <div key={t.title}>
              <p className="font-semibold text-text">{t.title}</p>
              <p className="mt-1.5 text-[1rem] text-text-2">{t.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** NDA commitments as a compact card. */
export function NdaBlock({ trust, className = "" }: { trust: Trust; className?: string }) {
  const n = trust.nda;
  return (
    <div className={`card p-7 md:p-10 ${className}`}>
      <h3 className="h3 text-brand">{n.title}</h3>
      <ul className="mt-6 space-y-4">
        {n.points.map((pt) => (
          <li key={pt} className="flex gap-3 text-text-2">
            <span aria-hidden="true" className="dot" />
            {pt}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Working hours and time zones as a compact card. */
export function HoursBlock({ trust, className = "" }: { trust: Trust; className?: string }) {
  const h = trust.workingHours;
  return (
    <div className={`card p-7 md:p-10 ${className}`}>
      <h3 className="h3 text-brand">{h.title}</h3>
      <dl className="mt-6 border-t border-border">
        {h.rows.map((r) => (
          <div key={r.label} className="grid gap-1 border-b border-border py-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
            <dt className="text-[1rem] font-semibold text-text">{r.label}</dt>
            <dd className="text-[1rem] text-text-2">{r.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-[1rem] text-text-2">{h.note}</p>
    </div>
  );
}

/** NDA and working hours side by side on a tinted band. */
export function TrustBand({ trust, id = "trust" }: { trust: Trust; id?: string }) {
  return (
    <section id={id} className="section scroll-mt-24 bg-bg-alt" aria-label={`${trust.nda.title}. ${trust.workingHours.title}`}>
      <div className="container-x grid gap-6 lg:grid-cols-2">
        <NdaBlock trust={trust} />
        <HoursBlock trust={trust} />
      </div>
    </section>
  );
}
