import type { Content } from "@/content/types";
import type { Dict } from "@/i18n/ui";
import { SectionHead } from "@/components/ui/PageHero";

export function ToolsTable({ c, t }: { c: Content; t: Dict }) {
  return (
    <section className="section deco-bread bg-white" aria-labelledby="tools-title">
      <div className="container-x">
        <SectionHead id="tools-title" title={t.about.toolsTitle} />
        <dl className="mt-10 border-t border-border-strong">
          {c.tools.map((tool) => (
            <div key={tool.area} className="grid gap-x-10 gap-y-1 border-b border-border-strong/60 py-5 md:grid-cols-[18rem_1fr]">
              <dt className="font-semibold text-brand">{tool.area}</dt>
              <dd className="text-text-2">{tool.tools.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
