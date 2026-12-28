"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { channelHref, mailtoHref } from "@/i18n/contact";
import { ChannelIcon } from "@/components/ui/Channels";

export type InquiryLabels = {
  type: string;
  typeInquiry: string;
  typeProposal: string;
  typeDemo: string;
  name: string;
  company: string;
  contact: string;
  details: string;
  country: string;
  service: string;
  servicePick: string;
  serviceNotSure: string;
  deadline: string;
  deadlineHint: string;
  cad: string;
  cadYes: string;
  cadNo: string;
  cadNa: string;
  format: string;
  formatPick: string;
  formatReport: string;
  formatDrawings: string;
  formatCode: string;
  formatPresentation: string;
  formatOther: string;
  message: string;
  messageHint: string;
  filesNote: string;
  consentBefore: string;
  consentLink: string;
  consentAfter: string;
  consentLine: string;
  privacyHref: string;
  submitEmail: string;
  submitWhatsapp: string;
  submitTelegram: string;
  note: string;
  notConfigured: string;
  fallbackPhone: string;
  fallbackContact: string;
  contactHref: string;
  phone: string;
  phoneHref: string;
  copyMessage: string;
  copied: string;
  subjectSep: string;
};

type Via = "email" | "whatsapp" | "telegram";
export type RequestType = "inquiry" | "proposal" | "demo";
const requestTypes: RequestType[] = ["inquiry", "proposal", "demo"];
const isRequestType = (v: string | null): v is RequestType => v !== null && (requestTypes as string[]).includes(v);

// Reads ?type= and ?service= from the URL without an effect. The server snapshot is empty, so hydration matches.
const noopSubscribe = () => () => {};
const readSearch = () => window.location.search;
const serverSearch = () => "";

export function InquiryForm({
  labels: l,
  services,
  defaultService,
  defaultType,
}: {
  labels: InquiryLabels;
  services: { slug: string; title: string }[];
  defaultService?: string;
  defaultType?: RequestType;
}) {
  const search = useSyncExternalStore(noopSubscribe, readSearch, serverSearch);
  const query = new URLSearchParams(search);
  const fromUrl = query.get("type");
  const [picked, setPicked] = useState<RequestType | null>(null);
  const type: RequestType = picked ?? (isRequestType(fromUrl) ? fromUrl : (defaultType ?? "inquiry"));
  const [pickedService, setPickedService] = useState<string | null>(null);
  const service = pickedService ?? services.find((s) => s.slug === query.get("service"))?.slug ?? defaultService ?? "";
  const [fallback, setFallback] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const typeLabel = (v: RequestType) => (v === "demo" ? l.typeDemo : v === "proposal" ? l.typeProposal : l.typeInquiry);
  const cadLabels: Record<string, string> = { yes: l.cadYes, no: l.cadNo, na: l.cadNa };
  const formats: [string, string][] = [
    ["drawings", l.formatDrawings],
    ["code", l.formatCode],
    ["report", l.formatReport],
    ["presentation", l.formatPresentation],
    ["other", l.formatOther],
  ];
  const formatLabels: Record<string, string> = Object.fromEntries(formats);

  function compose(form: HTMLFormElement) {
    const d = new FormData(form);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const serviceSlug = get("service");
    const serviceTitle = services.find((s) => s.slug === serviceSlug)?.title ?? l.serviceNotSure;
    const tl = typeLabel(type);
    const cad = cadLabels[get("cad")];
    const format = formatLabels[get("format")];
    const lines = [
      `${l.type}: ${tl}`,
      `${l.name}: ${get("name")}`,
      get("company") ? `${l.company}: ${get("company")}` : "",
      `${l.contact}: ${get("contact")}`,
      get("country") ? `${l.country}: ${get("country")}` : "",
      `${l.service}: ${serviceTitle}`,
      get("deadline") ? `${l.deadline}: ${get("deadline")}` : "",
      cad ? `${l.cad} ${cad}` : "",
      format ? `${l.format}: ${format}` : "",
      "",
      get("message"),
      "",
      get("consent") ? l.consentLine : "",
    ].filter((x, i, a) => x !== "" || (i > 0 && a[i - 1] !== ""));
    while (lines.length && lines[lines.length - 1] === "") lines.pop();
    return { subject: `${tl}${l.subjectSep}${get("name")}`, body: lines.join("\n") };
  }

  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const via = (submitter?.value ?? "whatsapp") as Via;
    const { subject, body } = compose(form);
    const full = `${subject}\n\n${body}`;
    let href: string | null = null;
    if (via === "email") href = mailtoHref(subject, body);
    if (via === "whatsapp") href = channelHref("whatsapp", full);
    if (via === "telegram") {
      href = channelHref("telegram");
      if (href) void navigator.clipboard?.writeText(full).catch(() => {});
    }
    if (!href) {
      setCopied(false);
      setFallback(full);
      return;
    }
    setFallback(null);
    window.open(href, via === "email" ? "_self" : "_blank", "noopener");
  }

  function copy() {
    if (!fallback || !navigator.clipboard) return;
    navigator.clipboard
      .writeText(fallback)
      .then(() => setCopied(true))
      .catch(() => setCopied(false));
  }

  const field =
    "field mt-2 block w-full px-4 py-3 text-[1rem] text-text outline-none";
  const label = "text-[0.9375rem] font-semibold text-text";
  const req = (
    <span className="text-accent-text" aria-hidden="true">
      *
    </span>
  );

  return (
    <form onSubmit={send} className="grid gap-6" noValidate={false}>
      <fieldset>
        <legend className={label}>{l.type}</legend>
        <div className="mt-3 inline-flex flex-wrap gap-1 rounded-lg border border-border-strong p-1">
          {requestTypes.map((v) => (
            <label
              key={v}
              className={`cursor-pointer rounded-md px-4 py-2 text-[0.9375rem] font-medium transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-link ${
                type === v ? "bg-brand text-white" : "text-text-2 hover:text-brand"
              }`}
            >
              <input type="radio" name="type" value={v} checked={type === v} onChange={() => setPicked(v)} className="sr-only" />
              {typeLabel(v)}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className={label}>
            {l.name} {req}
          </span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className={label}>
            {l.contact} {req}
          </span>
          <input name="contact" required className={field} />
        </label>
        <label className="block sm:col-span-2">
          <span className={label}>{l.service}</span>
          <select name="service" value={service} onChange={(e) => setPickedService(e.target.value)} className={field}>
            <option value="">{l.servicePick}</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className={label}>
          {l.message} {req}
        </span>
        <textarea name="message" required rows={6} placeholder={l.messageHint} aria-describedby="inquiry-files-note" className={field} />
        <span id="inquiry-files-note" className="mt-2 block text-[0.875rem] text-text-2">
          {l.filesNote}
        </span>
      </label>

      <details className="group rounded-lg border border-border-strong">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[1rem] font-semibold text-link [&::-webkit-details-marker]:hidden">
          {l.details}
          <svg viewBox="0 0 12 12" aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180">
            <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </summary>
        <div className="grid gap-6 px-5 pt-1 pb-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block">
              <span className={label}>{l.company}</span>
              <input name="company" autoComplete="organization" className={field} />
            </label>
            <label className="block">
              <span className={label}>{l.country}</span>
              <input name="country" autoComplete="country-name" className={field} />
            </label>
            <label className="block">
              <span className={label}>{l.deadline}</span>
              <input name="deadline" placeholder={l.deadlineHint} className={field} />
            </label>
            <label className="block">
              <span className={label}>{l.format}</span>
              <select name="format" defaultValue="" className={field}>
                <option value="">{l.formatPick}</option>
                {formats.map(([v, t]) => (
                  <option key={v} value={v}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <fieldset>
            <legend className={label}>{l.cad}</legend>
            <div className="mt-3 flex flex-wrap gap-x-7 gap-y-3">
              {(["yes", "no", "na"] as const).map((v) => (
                <label key={v} className="inline-flex cursor-pointer items-center gap-2.5 text-[0.9375rem] text-text">
                  <input type="radio" name="cad" value={v} className="h-[18px] w-[18px] accent-brand" />
                  {cadLabels[v]}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </details>

      <label className="flex items-start gap-3 text-[0.9375rem] text-text">
        <input type="checkbox" name="consent" value="yes" required className="mt-[0.2rem] h-[18px] w-[18px] shrink-0 accent-brand" />
        <span>
          {l.consentBefore}
          <Link href={l.privacyHref} target="_blank" className="font-medium text-link underline underline-offset-4 hover:no-underline">
            {l.consentLink}
          </Link>
          {l.consentAfter} {req}
        </span>
      </label>

      {fallback ? (
        <div role="alert" className="rounded-lg border border-border-strong bg-bg-alt px-5 py-4 text-[0.9375rem] text-text">
          <p>{l.notConfigured}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button
              type="button"
              onClick={copy}
              className="btn btn-line h-10 px-4"
            >
              {l.copyMessage}
            </button>
            <span>
              {l.fallbackPhone}:{" "}
              {l.phoneHref ? (
                <a href={l.phoneHref} className="font-medium text-link hover:underline hover:underline-offset-4">
                  {l.phone}
                </a>
              ) : (
                <span className="font-medium">{l.phone}</span>
              )}
            </span>
            <Link href={l.contactHref} className="font-medium text-link hover:underline hover:underline-offset-4">
              {l.fallbackContact}
            </Link>
          </div>
          <p aria-live="polite" className="mt-3 min-h-[1.25rem] text-[0.875rem] text-text-2">
            {copied ? l.copied : ""}
          </p>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-3">
        <button type="submit" value="whatsapp" className="btn btn-accent min-h-14 px-7">
          <ChannelIcon channel="whatsapp" className="h-[18px] w-[18px]" />
          {l.submitWhatsapp}
        </button>
        <button type="submit" value="telegram" className="btn btn-line min-h-14 px-7">
          <ChannelIcon channel="telegram" className="h-[18px] w-[18px]" />
          {l.submitTelegram}
        </button>
        <button type="submit" value="email" className="btn btn-line min-h-14 px-7">
          <ChannelIcon channel="email" className="h-[18px] w-[18px]" />
          {l.submitEmail}
        </button>
      </div>
      <p className="text-[0.875rem] text-muted">{l.note}</p>
    </form>
  );
}
