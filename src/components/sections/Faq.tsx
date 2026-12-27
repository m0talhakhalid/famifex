import type { FaqItem } from "@/content/trust";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionHead } from "@/components/ui/PageHero";
import { TextLink } from "@/components/ui/Button";

/**
 * Accessible FAQ accordion built on native <details>/<summary>: keyboard and screen-reader friendly,
 * works without JavaScript. Emits FAQPage structured data unless `schema` is false
 * (render the schema on one page only to avoid duplicate FAQ markup).
 */
export function Faq({
  id = "faq",
  title,
  lead,
  items,
  more,
  lang,
  schema = true,
  tone = "white",
}: {
  tone?: "white" | "alt";
  id?: string;
  title: string;
  lead?: string;
  items: FaqItem[];
  /** Link to the full list, when only some questions are shown. */
  more?: { href: string; label: string };
  lang: string;
  schema?: boolean;
}) {
  const titleId = `${id}-title`;
  return (
    <section id={id} className={`section deco-bowl deco-low scroll-mt-24 ${tone === "alt" ? "bg-bg-alt" : "bg-white"}`} aria-labelledby={titleId}>
      <div className="container-x">
        <SectionHead id={titleId} title={title} body={lead} />
        <div className="mt-10 max-w-[56rem] border-t border-border-strong">
          {items.map((f) => (
            <details key={f.q} className="group border-b border-border-strong/60">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left text-brand [&::-webkit-details-marker]:hidden">
                <span className="h4 hover:underline hover:decoration-1 hover:underline-offset-4">{f.q}</span>
                <svg viewBox="0 0 12 12" aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 transition-transform group-open:rotate-180">
                  <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </summary>
              <div className="max-w-[68ch] pr-10 pb-6 text-text-2">
                <p>{f.a}</p>
              </div>
            </details>
          ))}
        </div>
        {more ? (
          <TextLink href={more.href} className="mt-8">
            {more.label}
          </TextLink>
        ) : null}
      </div>
      {schema ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: lang,
            mainEntity: items.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      ) : null}
    </section>
  );
}
