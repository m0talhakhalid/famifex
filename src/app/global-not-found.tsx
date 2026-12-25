import type { Metadata } from "next";
import Link from "next/link";
import { onest } from "./fonts";
import "./globals.css";
import { getDict } from "@/i18n/ui";
import { brand } from "@/content/brand";
import { site } from "@/content/site";


export const metadata: Metadata = { metadataBase: new URL(site.url), title: `${getDict("ru").notFound.eyebrow} | ${brand.name}` };

export default function GlobalNotFound() {
  const versions = [
    { lang: "ru" as const, x: getDict("ru").notFound },
    { lang: "en" as const, x: getDict("en").notFound },
  ];
  return (
    <html lang="ru" className={`${onest.variable} antialiased`}>
      <body className="min-h-dvh bg-white">
        <header className="bg-brand-deep">
          <div className="container-x flex h-16 items-center">
            <Link href="/" className="font-display text-[1.25rem] font-semibold text-white">
              {brand.name}
            </Link>
          </div>
        </header>
        <main className="section">
          <div className="container-x grid max-w-[64rem] gap-12 md:grid-cols-2">
            {versions.map(({ lang, x }) => (
              <div key={lang} lang={lang}>
                <p className="eyebrow">{x.eyebrow}</p>
                <h1 className="h2 mt-2 text-brand">{x.title}</h1>
                <p className="mt-5 text-text-2">{x.body}</p>
                <p className="mt-8 flex flex-wrap gap-5 font-semibold">
                  <Link className="text-link underline underline-offset-4" href={`/${lang}/services`}>
                    {x.services}
                  </Link>
                  <Link className="text-link underline underline-offset-4" href={`/${lang}`}>
                    {x.home}
                  </Link>
                </p>
              </div>
            ))}
          </div>
        </main>
      </body>
    </html>
  );
}
