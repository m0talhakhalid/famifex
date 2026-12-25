import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/ui";
import { art } from "./nav";
import { caseMeta } from "./site";

const notes = { real: "pictureReal", login: "pictureLogin" } as const satisfies Record<string, keyof Dict["common"]>;

/** Picture of a case study: a real screenshot (shot) or a prepared picture (art). Pictures that show a real product also get a line saying so. */
export function casePicture(lang: Locale, slug: string) {
  const m = caseMeta[slug];
  return m.shot
    ? { src: `/images/work/${m.shot}.webp`, position: m.position, note: notes.real }
    : { src: art(lang, m.art!), position: undefined, note: m.note ? notes[m.note] : undefined };
}
