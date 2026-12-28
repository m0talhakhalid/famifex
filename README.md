# Business-Capabilities

Website of Famifex, a company that provides marketing, video, AI and automation services to businesses in Central Asia. It presents six services and the work. Russian is the main language, English is one click away.

## Stack

- Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4
- No animation library. The only scroll-triggered motion is the logo in "How we work", which assembles once (`src/components/motion/AssembleMark.tsx`)
- Font: Onest, for both languages
- Pictures: drawn for this site by `scripts/build-artwork.mjs`, once per language, as SVG so they stay sharp at any size (`scripts/artwork/vector.mjs`). Only the link previews are PNG, because messengers do not show SVG. The tea shop in them is made up. The two files in `public/images/work` are real screenshots, which the script places in a browser window
- Palette: pine green, white, a light green tint and coral, tokens in `src/app/globals.css`. Text on coral is always dark; coral itself is not used as text on light backgrounds

## Develop

```bash
npm install
npm run dev
```

## Languages

Russian (`/ru`) and English (`/en`). The RU and EN switch stays in the header on every page and screen size.

- `src/proxy.ts` sends every new visitor to Russian. Choosing English is remembered in a cookie. Addresses in the five languages the site used to have lead to the English page.
- Page text: `src/content/data.ru.ts` and `src/content/data.en.ts`, same structure (`src/content/types.ts`), so a missing piece fails the build.
- Facts shared by both languages (pictures, order of work, live links, phone): `src/content/site.ts`.
- Menus, buttons and form labels: `src/i18n/ui.ts`. Questions, NDA and pricing: `src/content/trust.ts`. Privacy and legal: `src/i18n/legal.ts`.

## Changing the pictures

- To change a drawing or its words: `scripts/artwork/`, then `node scripts/build-artwork.mjs`.
- To change the short film: `scripts/artwork/film.mjs`, then `node scripts/build-film.mjs`.
- The pale shapes and ikat behind the pages are in `public/images/pattern` (`node scripts/build-artwork.mjs pattern`) and are placed with the `deco-*`, `weave` and `trim` classes in `src/app/globals.css`.
- To use a real banner or screenshot in a case study: put it in `public/images/work` and set `shot` instead of `art` for that case in `src/content/site.ts`. The caption saying the screenshot is real appears by itself.

## Settings to fill in before launch

- `src/content/brand.ts`: the business name, Famifex.
- `src/content/contact.ts`: the shared email, WhatsApp number and Telegram username. Until a value is set, its button opens the inquiry page instead of the app.
- `src/content/site.ts`: `site.phone` and `site.phoneHref` (shared business number) and `site.url` (production domain).
- Project links: only the two live applications are linked (`live` in `src/content/site.ts`). Repositories under personal accounts are left out because the address names a person.

## Writing rules

Famifex is always described as a company that provides services, never as a team, an agency, partners or people. No person is named on the site, in the brochures or in the page metadata. Education, employers, certificates and other personal background, location and working hours are left out too: the company is available at any time.

No em dashes, en dashes, arrows or decorative symbols in any copy, in any language. Every claim must be something the company has really done. Work is never attributed to a person, and each case says whether it was a client project, company experience, our own development or internal automation.

## Deploy

The repo is ready for Vercel: import it, keep the framework preset at Next.js and the defaults, and deploy. Every page is prerendered at build time in both languages.

## Brochure

`node scripts/build-brochure.mjs` rebuilds the Russian and English PDFs in `public/downloads` from the same text and pictures.
