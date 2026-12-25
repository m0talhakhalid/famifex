import Link from "next/link";
import { channelHref, type Channel } from "@/i18n/contact";
import { lp, type Locale } from "@/i18n/config";
import type { ClientDict as Dict } from "@/i18n/ui";

export function ChannelIcon({ channel, className = "h-4 w-4" }: { channel: Channel; className?: string }) {
  if (channel === "whatsapp")
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M9 7.6c.3 0 .5 0 .7.5l.8 1.9c.1.2 0 .5-.1.6l-.6.7c-.1.2-.2.4 0 .6.6 1 1.4 1.8 2.4 2.4.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.9.9c.3.1.4.3.4.5 0 .9-.7 1.9-1.7 2-1 .2-2.5-.2-4.3-1.7-1.6-1.4-2.6-3-2.8-4.2-.2-1.4.6-2.6 1.4-2.8Z"
          fill="currentColor"
        />
      </svg>
    );
  if (channel === "telegram")
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d="M21.5 3.5 2.8 10.7c-.8.3-.8 1.4 0 1.7l4.6 1.6 1.8 5.6c.2.6 1 .8 1.5.3l2.6-2.5 4.7 3.5c.6.4 1.4.1 1.5-.6L22.6 4.6c.2-.8-.5-1.4-1.1-1.1Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="m7.4 14 10.3-6.6-7.4 7.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="2.5" y="5" width="19" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="m3 6.5 9 7 9-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

const order: Channel[] = ["whatsapp", "telegram", "email"];

/** Contact buttons that open WhatsApp, Telegram or Gmail directly. Unconfigured channels fall back to the inquiry page. */
export function ChannelButtons({
  lang,
  t,
  variant = "pill",
  className = "",
}: {
  lang: Locale;
  t: Dict;
  variant?: "pill" | "icon" | "block";
  className?: string;
}) {
  return (
    <ul className={className}>
      {order.map((c) => {
        const href = channelHref(c);
        const label = t.channels[c];
        const title = href ? label : `${label}. ${t.channels.notSet}`;
        const inner =
          variant === "icon" ? (
            <>
              <ChannelIcon channel={c} className="h-[18px] w-[18px]" />
              <span className="sr-only">{label}</span>
            </>
          ) : (
            <>
              <ChannelIcon channel={c} className="h-[18px] w-[18px]" />
              {label}
            </>
          );
        const cls = {
          pill: "btn btn-line-light h-14 px-5",
          icon: "btn h-9 w-9 text-white hover:bg-white/10",
          block: "btn btn-line h-14 w-full !justify-start bg-white px-5",
        }[variant];
        return (
          <li key={c}>
            {href ? (
              <a href={href} target="_blank" rel="noreferrer" className={cls} title={title}>
                {inner}
              </a>
            ) : (
              <Link href={lp(lang, "/inquiry")} className={cls} title={title}>
                {inner}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Fixed bottom bar on phones: the three channels plus the inquiry button, always one tap away. */
export function MobileActionBar({ lang, t }: { lang: Locale; t: Dict }) {
  return (
    <aside
      aria-label={t.channels.rail}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-brand-deep pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="container-x flex h-16 items-center justify-between gap-3">
        <ChannelButtons lang={lang} t={t} variant="icon" className="flex items-center gap-1 [&_a]:h-11 [&_a]:w-11" />
        <Link
          href={lp(lang, "/inquiry")}
          className="btn btn-accent h-11 px-5 text-[0.9375rem]"
        >
          {t.nav.inquiry}
        </Link>
      </div>
    </aside>
  );
}

/** One small WhatsApp button in the corner, tablet and desktop. The mobile bar covers phones. */
export function WhatsAppButton({ t }: { t: Dict }) {
  const href = channelHref("whatsapp");
  if (!href) return null;
  return (
    <aside aria-label={t.channels.rail} className="fixed right-6 bottom-6 z-40 hidden min-[1400px]:block">
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={t.channels.whatsapp}
        title={t.channels.whatsapp}
        className="flex h-13 w-13 items-center justify-center rounded-full bg-brand text-white shadow-[0_0_0_1px_rgb(255_255_255/0.3),0_8px_24px_rgba(7,48,45,0.22)] transition-colors hover:bg-brand-deep"
      >
        <ChannelIcon channel="whatsapp" className="h-6 w-6" />
      </a>
    </aside>
  );
}
