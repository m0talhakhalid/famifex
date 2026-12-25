import type { Content } from "@/content/types";
import { en } from "@/content/data.en";
import { ru } from "@/content/data.ru";
import type { Locale } from "./config";

const bundles: Record<Locale, Content> = { ru, en };

/** All page content for a locale. Facts are identical in both languages; only the wording differs. */
export const getContent = (lang: Locale): Content => bundles[lang];
