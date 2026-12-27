import type { Metadata } from "next";
import { lang } from "next/root-params";
import { Button } from "@/components/ui/Button";
import { hasLocale, lp } from "@/i18n/config";
import { getDict } from "@/i18n/ui";

export const metadata: Metadata = { title: "404", robots: { index: false } };

export default async function NotFound() {
  const value = await lang();
  const l = hasLocale(value) ? value : "en";
  const x = getDict(l).notFound;
  return (
    <section className="section deco-bread bg-white">
      <div className="container-x max-w-[48rem]">
        <p className="eyebrow">{x.eyebrow}</p>
        <h1 className="h1 mt-2 text-brand">{x.title}</h1>
        <p className="lead mt-5 text-text-2">{x.body}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href={lp(l, "/services")}>{x.services}</Button>
          <Button href={lp(l, "/")} variant="secondary">
            {x.home}
          </Button>
        </div>
      </div>
    </section>
  );
}
