import type { LegalSection } from "@/i18n/legal";

/** Numbered prose sections for the legal pages. */
export function LegalSections({ sections, children }: { sections: LegalSection[]; children?: (id: string) => React.ReactNode }) {
  return (
    <div className="divide-y divide-border border-t border-border">
      {sections.map((s) => (
        <section key={s.id} id={s.id} className="scroll-mt-28 py-9" aria-labelledby={`${s.id}-title`}>
          <h2 id={`${s.id}-title`} className="h3 text-brand">
            {s.title}
          </h2>
          {s.body.map((p) => (
            <p key={p} className="mt-4 max-w-[68ch] text-text-2">
              {p}
            </p>
          ))}
          {s.list ? (
            <ul className="mt-4 max-w-[68ch] space-y-2">
              {s.list.map((li) => (
                <li key={li} className="flex gap-3 text-text-2">
                  <span aria-hidden="true" className="dot" />
                  {li}
                </li>
              ))}
            </ul>
          ) : null}
          {s.after?.map((p) => (
            <p key={p} className="mt-4 max-w-[68ch] text-text-2">
              {p}
            </p>
          ))}
          {children ? children(s.id) : null}
        </section>
      ))}
    </div>
  );
}
