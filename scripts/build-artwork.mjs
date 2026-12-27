#!/usr/bin/env node
/*
 * Draws every illustration on the site, once in Russian and once in English.
 *
 *     node scripts/build-artwork.mjs            (all pictures)
 *     node scripts/build-artwork.mjs hero smm   (only these)
 *
 * Output: public/images/art/<name>-<lang>.webp, og-<lang>.png for link previews,
 * and the background shapes in public/images/pattern (name them with: pattern).
 * Words live in scripts/artwork/text.mjs, drawings in scripts/artwork/pictures.mjs.
 *
 * Needs Playwright with Chromium (npm i --no-save playwright), Python with Pillow for WebP,
 * and the Onest font file. Set ONEST_TTF to its path, or leave it out if Onest is installed.
 */
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { css, og, pictures } from "./artwork/pictures.mjs";
import { motifs, weaves } from "./artwork/parts.mjs";
import { text } from "./artwork/text.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { chromium } = createRequire(import.meta.url)("playwright");
const OUT = path.join(ROOT, "public/images/art");
const TMP = fs.mkdtempSync(path.join(process.env.TMPDIR || "/tmp", "artwork-"));
fs.mkdirSync(OUT, { recursive: true });

const face = process.env.ONEST_TTF ? `@font-face{font-family:Onest;src:url(${pathToFileURL(process.env.ONEST_TTF)});font-weight:100 900}` : "";
const only = process.argv.slice(2);
const want = (n) => !only.length || only.includes(n);

if (want("pattern")) {
  const dir = path.join(ROOT, "public/images/pattern");
  fs.mkdirSync(dir, { recursive: true });
  for (const [name, draw] of Object.entries({ ...motifs, ...weaves })) fs.writeFileSync(path.join(dir, `${name}.svg`), draw());
}

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 2 });
const shoot = async (html, w, h, png, scale) => {
  const file = path.join(TMP, "p.html");
  fs.writeFileSync(file, `<!doctype html><meta charset="utf-8"><style>${face}${css}</style><div class="pic" style="width:${w}px;height:${h}px;zoom:${scale}">${html}</div>`);
  await page.goto(pathToFileURL(file).href);
  await page.evaluate(() => document.fonts.ready);
  await page.locator(".pic").screenshot({ path: png });
};

for (const [lang, t] of Object.entries(text)) {
  for (const [name, p] of Object.entries(pictures)) {
    if (!want(name)) continue;
    const png = path.join(TMP, `${name}-${lang}.png`);
    await page.setViewportSize({ width: p.w, height: p.h });
    await shoot(`<div style="position:absolute;inset:0;background:${p.bg}"></div>${p.draw(t)}`, p.w, p.h, png, 1);
    execFileSync("python3", ["-I", "-c", "import sys\nfrom PIL import Image\nImage.open(sys.argv[1]).convert('RGB').save(sys.argv[2],'WEBP',quality=88,method=6)", png, path.join(OUT, `${name}-${lang}.webp`)]);
  }
  if (want("og")) {
    const png = path.join(ROOT, `public/images/art/og-${lang}.png`);
    await page.setViewportSize({ width: 1200, height: 630 });
    await shoot(og(t, pathToFileURL(path.join(ROOT, "public/brand/famifex-logo-white.svg")).href), 1200, 630, png, 1);
    execFileSync("python3", ["-I", "-c", "import sys\nfrom PIL import Image\nImage.open(sys.argv[1]).convert('RGB').resize((1200,630),Image.LANCZOS).save(sys.argv[1],optimize=True)", png]);
  }
}
await browser.close();
fs.rmSync(TMP, { recursive: true, force: true });
