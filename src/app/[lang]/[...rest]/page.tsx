import { notFound } from "next/navigation";
import { locales } from "@/i18n/config";

// Unknown paths under /en or /ru render the localized 404 inside the full site layout.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang, rest: ["404"] }));
}

export default function CatchAll() {
  notFound();
}
