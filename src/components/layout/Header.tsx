"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Arrow } from "@/components/ui/Button";
import { ChannelButtons } from "@/components/ui/Channels";
import { useInquiryHref } from "@/components/layout/useInquiryHref";
import { mainNav, serviceGroups } from "@/content/nav";
import { localeNames, locales, lp, switchLocalePath, type Locale } from "@/i18n/config";
import type { ClientDict as Dict } from "@/i18n/ui";

export type NavService = { slug: string; title: string; summary: string };

const rememberLang = (l: Locale) => {
  document.cookie = `lang=${l}; path=/; max-age=31536000; samesite=lax`;
};

/** Russian and English side by side, always in view. Switching keeps the page and the place on it. */
function LangToggle({ lang, pathname, t }: { lang: Locale; pathname: string; t: Dict }) {
  return (
    <div role="group" aria-label={t.nav.language} className="flex rounded-lg bg-bg-alt p-1">
      {locales.map((l) => (
        <Link
          key={l}
          href={switchLocalePath(pathname, l)}
          hrefLang={localeNames[l].htmlLang}
          lang={localeNames[l].htmlLang}
          scroll={false}
          aria-label={`${localeNames[l].short}, ${localeNames[l].long}`}
          aria-current={l === lang ? "true" : undefined}
          onClick={() => rememberLang(l)}
          className={`flex h-9 min-w-11 items-center justify-center rounded-md px-2 text-[0.9375rem] font-semibold transition-colors ${
            l === lang ? "bg-brand text-white" : "text-text-2 hover:text-brand"
          }`}
        >
          {localeNames[l].short}
        </Link>
      ))}
    </div>
  );
}

export function Header({
  lang,
  t,
  services,
  phone,
}: {
  lang: Locale;
  t: Dict;
  services: NavService[];
  phone: string;
}) {
  const pathname = usePathname();
  const inquiry = useInquiryHref(lang);
  const [mega, setMega] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const headerRef = useRef<HTMLElement>(null);
  const megaButton = useRef<HTMLButtonElement>(null);
  const megaPanel = useRef<HTMLDivElement>(null);
  const focusFirst = useRef(false);
  const [drawerTop, setDrawerTop] = useState(112);

  const bySlug = Object.fromEntries(services.map((s) => [s.slug, s]));
  const nav = mainNav(t);

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMega(false);
    setDrawer(false);
  }
  useLayoutEffect(
    () => () => {
      setMega(false);
      setDrawer(false);
    },
    [],
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 44);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMega((open) => {
          if (open) megaButton.current?.focus();
          return false;
        });
        setDrawer(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Keyboard users land inside the mega menu when they open it.
  useEffect(() => {
    if (mega && focusFirst.current) {
      focusFirst.current = false;
      megaPanel.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    }
  }, [mega]);

  // While the drawer is open the page behind it is inert; closing returns focus to the toggle.
  const drawerToggle = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  useEffect(() => {
    document.documentElement.style.overflow = drawer ? "hidden" : "";
    document.querySelectorAll<HTMLElement>("main, footer, aside").forEach((el) => {
      el.inert = drawer;
    });
    if (wasOpen.current && !drawer) drawerToggle.current?.focus();
    wasOpen.current = drawer;
  }, [drawer]);

  const openTimer = useRef<number | undefined>(undefined);
  // Hover intent: a short delay so the menu does not open when the pointer only passes over it.
  const openMega = () => {
    window.clearTimeout(closeTimer.current);
    window.clearTimeout(openTimer.current);
    openTimer.current = window.setTimeout(() => setMega(true), 90);
  };
  const closeMegaSoon = () => {
    window.clearTimeout(openTimer.current);
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMega(false), 140);
  };

  const active = (href: string) => {
    const full = lp(lang, href);
    return pathname === full || pathname.startsWith(full + "/");
  };

  return (
    <header ref={headerRef} className="sticky -top-11 z-50">
      {/* Utility bar: contact channels. It scrolls away; the main bar with the language switch stays. */}
      <div
        className="on-dark bg-brand-deep text-[0.875rem] text-band-text-2"
      >
        <div className="container-x flex h-11 items-center justify-between gap-4">
          <span className="hidden truncate md:block">{t.utility.line}</span>
          <div className="flex w-full items-center justify-between gap-4 md:w-auto md:justify-end">
            <ChannelButtons lang={lang} t={t} variant="icon" className="flex items-center gap-1" />
            <span className="hidden text-band-text sm:inline">{phone}</span>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`relative border-b bg-white transition-[border-color] duration-200 ${
          scrolled || mega ? "border-border" : "border-transparent"
        }`}
        onMouseLeave={closeMegaSoon}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-6">
          <Link href={lp(lang, "/")} className="shrink-0">
            <Logo height={34} />
          </Link>

          <nav aria-label={t.nav.mainAria} className="hidden h-full items-stretch xl:flex">
            {nav.map((n) =>
              n.mega ? (
                <div key={n.href} className="flex items-stretch" onMouseEnter={openMega}>
                  <button
                    ref={megaButton}
                    type="button"
                    aria-expanded={mega}
                    aria-controls="mega-services"
                    onClick={(e) => {
                      // Keyboard activation (detail 0) moves focus into the menu once it opens.
                      focusFirst.current = e.detail === 0;
                      window.clearTimeout(openTimer.current);
                      setMega((v) => !v);
                    }}
                    className={`relative flex items-center gap-1.5 px-3.5 text-[1rem] font-medium ${
                      active(n.href) || mega ? "text-brand" : "text-text-2 hover:text-brand"
                    }`}
                  >
                    {n.label}
                    <svg viewBox="0 0 12 12" className={`h-3 w-3 transition-transform duration-200 ${mega ? "rotate-180" : ""}`} aria-hidden="true">
                      <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                    {active(n.href) ? <span aria-hidden="true" className="absolute inset-x-3.5 bottom-0 h-[3px] bg-accent" /> : null}
                  </button>
                </div>
              ) : (
                <Link
                  key={n.href}
                  href={lp(lang, n.href)}
                  onMouseEnter={closeMegaSoon}
                  aria-current={active(n.href) ? "page" : undefined}
                  className={`group relative flex items-center px-3.5 text-[1rem] font-medium transition-colors ${
                    active(n.href) ? "text-brand" : "text-text-2 hover:text-brand"
                  }`}
                >
                  {n.label}
                  {active(n.href) ? <span aria-hidden="true" className="absolute inset-x-3.5 bottom-0 h-[3px] bg-accent" /> : null}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3" onMouseEnter={closeMegaSoon}>
            <LangToggle lang={lang} pathname={pathname} t={t} />
            <Link
              href={inquiry}
              className="btn btn-accent hidden h-11 px-5 text-[0.9375rem] whitespace-nowrap md:inline-flex"
            >
              {t.nav.inquiry}
            </Link>
            <button
              ref={drawerToggle}
              type="button"
              className="-mr-2 flex h-11 w-11 items-center justify-center xl:hidden"
              aria-expanded={drawer}
              aria-controls="mobile-nav"
              onClick={() => {
                if (!drawer && headerRef.current) setDrawerTop(headerRef.current.getBoundingClientRect().bottom);
                setDrawer((o) => !o);
              }}
            >
              <span className="sr-only">{drawer ? t.nav.menuClose : t.nav.menuOpen}</span>
              <span className="relative block h-3.5 w-6">
                <span className={`absolute left-0 block h-[1.5px] w-6 bg-brand transition-transform duration-300 ${drawer ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute top-1.5 left-0 block h-[1.5px] w-6 bg-brand transition-opacity ${drawer ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 block h-[1.5px] w-6 bg-brand transition-transform duration-300 ${drawer ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>

        {/* Mega menu */}
        {mega ? (
            <div
              ref={megaPanel}
              onBlur={(e) => {
                const next = e.relatedTarget as Node | null;
                if (next && !megaPanel.current?.contains(next) && next !== megaButton.current) setMega(false);
              }}
              id="mega-services"
              onMouseEnter={openMega}
              className="menu-in absolute inset-x-0 top-full hidden border-t border-border bg-white shadow-[0_20px_40px_rgba(7,48,45,0.12)] xl:block"
            >
              <div className="container-x grid grid-cols-12 gap-x-10 py-9">
                {serviceGroups.map((g) => (
                  <div key={g.id} className="col-span-4">
                    <p className="font-semibold text-text">{t.groups[g.id]}</p>
                    <ul className="mt-3 border-t border-border">
                      {g.slugs.map((slug) => (
                        <li key={slug} className="border-b border-border">
                          <Link href={lp(lang, `/services/${slug}`)} className="flex items-center justify-between gap-4 py-3 text-[1rem] text-brand hover:underline hover:decoration-1 hover:underline-offset-4">
                            {bySlug[slug].title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="col-span-4 flex flex-col justify-between rounded-xl bg-bg-alt p-7">
                  <p className="h3 text-brand">{t.nav.megaPromoTitle}</p>
                  <Link href={inquiry} className="link-arrow mt-6">
                    <span>{t.nav.megaPromoLink}</span>
                    <Arrow />
                  </Link>
                </div>
              </div>
              <div className="border-t border-border">
                <div className="container-x flex h-12 items-center text-[0.875rem]">
                  <Link href={lp(lang, "/services")} className="link-arrow">
                    <span>{t.nav.allServices}</span>
                    <Arrow />
                  </Link>
                </div>
              </div>
            </div>
          ) : null}
      </div>

      {/* Mobile drawer */}
      <div id="mobile-nav" hidden={!drawer} style={{ top: drawerTop }} className="menu-in fixed inset-x-0 bottom-0 overflow-y-auto bg-white xl:hidden">
        <nav aria-label={t.nav.mobileAria} className="container-x pt-2 pb-10">
          <div className="border-b border-border">
            <p className="pt-5 pb-2 text-[0.9375rem] font-medium text-muted">{t.nav.services}</p>
            {serviceGroups.map((g) => (
              <div key={g.id} className="border-t border-border">
                <button
                  type="button"
                  aria-expanded={openGroup === g.id}
                  onClick={() => setOpenGroup((o) => (o === g.id ? null : g.id))}
                  className="flex w-full items-center justify-between py-4 text-left text-[1.0625rem] font-semibold text-brand"
                >
                  {t.groups[g.id]}
                  <svg viewBox="0 0 12 12" className={`h-3.5 w-3.5 transition-transform ${openGroup === g.id ? "rotate-180" : ""}`} aria-hidden="true">
                    <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </button>
                {openGroup === g.id ? (
                  <ul className="pb-4">
                    {g.slugs.map((slug) => (
                      <li key={slug}>
                        <Link href={lp(lang, `/services/${slug}`)} className="block py-2 text-text-2" onClick={() => setDrawer(false)}>
                          {bySlug[slug].title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
          {nav
            .filter((n) => !n.mega)
            .map((n) => (
              <Link
                key={n.href}
                href={lp(lang, n.href)}
                className="h4 block border-b border-border py-4 text-brand"
                onClick={() => setDrawer(false)}
              >
                {n.label}
              </Link>
            ))}
          <Link
            href={inquiry}
            onClick={() => setDrawer(false)}
            className="btn btn-accent mt-8 flex h-14"
          >
            {t.nav.inquiry}
          </Link>
          <div className="mt-8">
            <p className="text-[0.9375rem] text-muted">{phone}</p>
          </div>
        </nav>
      </div>
    </header>
  );
}
