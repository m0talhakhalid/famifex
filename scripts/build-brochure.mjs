#!/usr/bin/env node
/*
 * Agency brochure (A4 PDF), once in Russian and once in English.
 *
 *     node scripts/build-brochure.mjs            (both languages)
 *     node scripts/build-brochure.mjs ru         (one language)
 *
 * Output: public/downloads/famifex-capabilities-ru.pdf and -en.pdf
 *
 * All text comes from the site: src/content/data.ru.ts, data.en.ts, trust.ts, contact.ts and
 * src/i18n/ui.ts. Pictures come from public/images. Edit those and run this again.
 * Contact details are printed only when they are set. The email address is printed only once it
 * is on the site's own domain, because a printed file is hard to correct later.
 *
 * Needs Node 20+, Google Chrome, and internet access on the first run (esbuild through npx and
 * the Onest font). Settings: CHROME_PATH, BROCHURE_CACHE, BROCHURE_KEEP_HTML=1.
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

/* ------------------------------------------------------------------ paths */

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = fs.existsSync(path.join(here, "..", "src", "content", "data.ru.ts"))
  ? path.resolve(here, "..")
  : process.env.FAMIFEX_ROOT || process.cwd();
const CACHE = process.env.BROCHURE_CACHE || path.join(os.tmpdir(), "famifex-brochure");
const OUT_DIR = path.join(ROOT, "public", "downloads");
const PUB = path.join(ROOT, "public");
const LANGS = process.argv.slice(2).filter((a) => a === "en" || a === "ru");
const langs = LANGS.length ? LANGS : ["ru", "en"];

fs.mkdirSync(CACHE, { recursive: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const CHROME = chromeCandidates.find((p) => fs.existsSync(p));
if (!CHROME) throw new Error("Chrome not found. Set CHROME_PATH.");

/* ------------------------------------------------------------------ fonts */

// Onest, the site font, with Cyrillic. Static instances from Google Fonts
// (the variable files in the google/fonts repo print as Type 3 fonts in Chrome).
const FONT_CSS =
  "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700";
async function ensureFonts() {
  const dir = path.join(CACHE, "fonts");
  fs.mkdirSync(dir, { recursive: true });
  const index = path.join(dir, "fonts.json");
  if (fs.existsSync(index)) {
    const faces = JSON.parse(fs.readFileSync(index, "utf8"));
    if (faces.every((f) => fs.existsSync(path.join(dir, f.file)))) return { dir, faces };
  }
  // An old user agent makes Google Fonts serve complete TTF files rather than WOFF2 subsets.
  const css = await (await fetch(FONT_CSS, { headers: { "User-Agent": "Mozilla/4.0" } })).text();
  const faces = [];
  for (const block of css.match(/@font-face\s*{[^}]+}/g) ?? []) {
    const family = /font-family:\s*'([^']+)'/.exec(block)?.[1];
    const weight = /font-weight:\s*(\d+)/.exec(block)?.[1];
    const url = /url\((https:[^)]+\.ttf)\)/.exec(block)?.[1];
    if (!family || !weight || !url) continue;
    const name = `${family.replace(/\s+/g, "")}-${weight}.ttf`;
    console.log(`Downloading ${family} ${weight}`);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Font download failed: ${url} (${res.status})`);
    fs.writeFileSync(path.join(dir, name), Buffer.from(await res.arrayBuffer()));
    faces.push({ family, weight, file: name });
  }
  if (faces.length < 4) throw new Error("Could not fetch the fonts from Google Fonts");
  fs.writeFileSync(index, JSON.stringify(faces, null, 2));
  return { dir, faces };
}

/* ------------------------------------------------------------------ pictures */

// Chrome stores WebP in a PDF without compression, so the pictures are turned into JPEG first.
function preparePictures(M) {
  const dir = path.join(CACHE, "pictures");
  fs.mkdirSync(dir, { recursive: true });
  const names = new Set(["art/hero", "art/time", ...Object.values(M.serviceMeta).map((s) => `art/${s.art}`)]);
  for (const m of Object.values(M.caseMeta)) names.add(m.shot ? `work/${m.shot}` : `art/${m.art}`);
  const files = [...names].flatMap((n) => (n.startsWith("art/") ? langs.map((l) => `${n}-${l}`) : [n]));
  const key = (n) => n.replace("/", "-");
  const todo = files.filter((n) => {
    const out = path.join(dir, `${key(n)}.jpg`);
    return !fs.existsSync(out) || fs.statSync(out).mtimeMs < fs.statSync(path.join(PUB, "images", `${n}.webp`)).mtimeMs;
  });
  if (todo.length) {
    const list = todo.map((n) => ({ name: key(n), src: file(`images/${n}.webp`) }));
    const html = path.join(dir, "convert.html");
    fs.writeFileSync(
      html,
      `<!doctype html><body><script>
      (async () => {
        for (const it of ${JSON.stringify(list)}) {
          const im = new Image();
          await new Promise((ok, no) => { im.onload = ok; im.onerror = () => no(new Error(it.src)); im.src = it.src; });
          const w = Math.min(1100, im.naturalWidth), h = Math.round(im.naturalHeight * w / im.naturalWidth);
          const c = document.createElement("canvas"); c.width = w; c.height = h;
          const g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(im, 0, 0, w, h);
          const pre = document.createElement("pre"); pre.dataset.name = it.name;
          pre.textContent = c.toDataURL("image/jpeg", 0.9); document.body.appendChild(pre);
        }
      })();
      </script></body>`,
    );
    const dom = runChrome(["--dump-dom", "--disable-web-security", pathToFileURL(html).href], { encoding: "utf8", maxBuffer: 1 << 28 }).stdout;
    for (const m of dom.matchAll(/<pre data-name="([^"]+)">data:image\/jpeg;base64,([^<]+)<\/pre>/g)) fs.writeFileSync(path.join(dir, `${m[1]}.jpg`), Buffer.from(m[2], "base64"));
    for (const n of todo) if (!fs.existsSync(path.join(dir, `${key(n)}.jpg`))) throw new Error(`Picture conversion failed: ${n}`);
  }
  return (n) => pathToFileURL(path.join(dir, `${key(n)}.jpg`)).href;
}

function runChrome(args, opts = {}) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "famifex-chrome-"));
  const r = spawnSync(
    CHROME,
    ["--headless=new", ...(process.getuid?.() === 0 ? ["--no-sandbox"] : []), "--disable-gpu", "--no-first-run", "--allow-file-access-from-files", `--user-data-dir=${profile}`, "--virtual-time-budget=20000", ...args],
    { stdio: "pipe", ...opts },
  );
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
  return r;
}

/* ------------------------------------------------------------------ content */

function loadContent() {
  const entry = path.join(CACHE, "entry.ts");
  const out = path.join(CACHE, "content.mjs");
  const src = (p) => JSON.stringify(path.join(ROOT, p).replace(/\\/g, "/"));
  fs.writeFileSync(
    entry,
    [
      `export { en } from ${src("src/content/data.en.ts")};`,
      `export { site, serviceMeta, caseMeta } from ${src("src/content/site.ts")};`,
      `export { ru } from ${src("src/content/data.ru.ts")};`,
      `export { getTrust } from ${src("src/content/trust.ts")};`,
      `export { contact } from ${src("src/content/contact.ts")};`,
      `export { serviceGroups as groups } from ${src("src/content/nav.ts")};`,
      `export { getDict } from ${src("src/i18n/ui.ts")};`,
    ].join("\n"),
  );
  const cmd = `npx --yes esbuild@0.24.2 "${entry}" --bundle --platform=node --format=esm --log-level=warning "--outfile=${out}"`;
  const r = spawnSync(cmd, { shell: true, stdio: "inherit", cwd: ROOT });
  if (r.status !== 0) throw new Error("esbuild failed to compile the content files");
  return import(pathToFileURL(out).href + `?t=${Date.now()}`);
}

/* ------------------------------------------------------------------ helpers */

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const file = (p) => pathToFileURL(path.join(PUB, p)).href;
const host = (url) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
const list = (items) => `<ul class="list">${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;

/* ------------------------------------------------------------------ pages */

function build(lang, M, fonts, pic) {
  const c = lang === "ru" ? M.ru : M.en;
  const { site, contact, serviceMeta, caseMeta } = M;
  const T = M.getTrust(lang);
  const t = M.getDict(lang);
  const art = (name) => pic(`art/${name}-${lang}`);
  const services = Object.fromEntries(c.services.map((s) => [s.slug, s]));
  const logo = file("brand/famifex-logo-white.svg");

  let n = 1;
  const page = (title, inner) => `<section class="page"><div class="body"><h2>${esc(title)}</h2>${inner}</div><footer><span>Famifex</span><span>${esc(host(site.url))}</span><span>${++n}</span></footer></section>`;

  const service = (s) => `<article class="service"><img src="${art(serviceMeta[s.slug].art)}" alt=""><div>
    <h3>${esc(s.title)}</h3><p>${esc(s.summary)}</p><h4>${esc(t.service.receive)}</h4>${list(s.deliverables)}</div></article>`;
  const work = (x) => {
    const m = caseMeta[x.slug];
    return `<article class="case"><div class="shot" style="background-image:url('${m.shot ? pic(`work/${m.shot}`) : art(m.art)}');background-position:${m.position ?? "50% 50%"}"></div>
    <span class="area">${esc(c.areas[m.area])}</span><h3>${esc(x.title)}</h3><p>${esc(x.summary)}</p><p class="kind">${esc(t.work.kinds[m.kind])}</p></article>`;
  };
  const steps = (items) => `<ol class="steps">${items.map((s, i) => `<li><b>${i + 1}</b><div><h3>${esc(s.name)}</h3><p>${esc(s.body)}</p></div></li>`).join("")}</ol>`;

  const ownEmail = contact.email.endsWith(`@${host(site.url).replace(/^www\./, "")}`) ? contact.email : "";
  const rows = [
    [t.channels.phone, site.phone],
    [t.channels.whatsapp, contact.whatsapp ? `+${contact.whatsapp}` : ""],
    [t.channels.telegram, contact.telegram ? (contact.telegram.startsWith("+") ? contact.telegram : `@${contact.telegram}`) : ""],
    [t.channels.email, ownEmail],
    [T.contact.hoursLabel, T.contact.hoursValue],
    [T.contact.replyLabel, T.contact.replyValue],
  ].filter(([, v]) => v);

  const pages = [
    `<section class="page cover"><img class="logo" src="${logo}" alt="Famifex"><div class="cover-text"><h1>${esc(c.hero.headline)}</h1><p>${esc(c.hero.sub)}</p></div><img class="cover-art" src="${art("hero")}" alt=""></section>`,
    page(c.about.heading, `<div class="intro">${c.about.body.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
      <div class="two"><div><h3>${esc(t.about.facts)}</h3>${list(c.facts)}</div><img class="round" src="${art("time")}" alt=""></div>
      <h3 class="gap">${esc(t.home.industriesTitle)}</h3><div class="inds">${c.industries.map((x) => `<div><h4>${esc(x.name)}</h4><p>${esc(x.body)}</p></div>`).join("")}</div>`),
    ...M.groups.map((g) => page(t.groups[g.id], g.slugs.map((s) => service(services[s])).join(""))),
    page(t.work.title, `<div class="cases">${c.cases.map(work).join("")}</div><p class="note">${esc(t.common.pictureNote)}</p>`),
    page(t.work.moreTitle, `<table>${c.projects.map((p) => `<tr><th>${esc(p.title)}</th><td>${esc(p.description)}</td><td class="r">${esc(c.areas[p.area])}</td></tr>`).join("")}</table>
      <h3 class="gap">${esc(t.about.toolsTitle)}</h3><table>${c.tools.map((x) => `<tr><th>${esc(x.area)}</th><td>${esc(x.tools.join(", "))}</td></tr>`).join("")}</table>`),
    page(t.home.howTitle, `<p class="lead">${esc(c.engagement.body)}</p>${steps(c.process)}
      <h3 class="gap">${esc(t.services.startersTitle)}</h3><div class="cards">${c.starters.map((s) => `<div class="card"><h4>${esc(s.title)}</h4><p>${esc(s.body)}</p>${list(s.includes)}</div>`).join("")}</div>
      <h3 class="gap">${esc(t.how.modelsTitle)}</h3><div class="models">${c.engagement.models.map((m) => `<div><h4>${esc(m.name)}</h4><p>${esc(m.body)}</p></div>`).join("")}</div>`),
    page(t.about.team, `<p class="lead">${esc(c.teamIntro)}</p>${c.team.map((d) => `<div class="area-row"><div><h3>${esc(d.name)}</h3><p>${esc(d.intro)}</p></div>${d.groups.map((g) => `<div><h4>${esc(g.title)}</h4>${list(g.items)}</div>`).join("")}</div>`).join("")}
      <h3 class="gap">${esc(t.about.credentialsTitle)}</h3><div class="creds">${c.credentials.map((x) => `<div><b>${esc(x.label)}</b><span>${esc(x.detail)}</span></div>`).join("")}</div>`),
    `<section class="page back"><img class="logo" src="${logo}" alt="Famifex"><div class="back-text"><h1>${esc(t.home.ctaTitle)}</h1><p>${esc(c.contact.body)}</p><dl>${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div><p class="rights">${esc(c.contact.note)}<br>© ${site.year} Famifex. ${esc(t.footer.rights)}</p></section>`,
  ];
  const faces = fonts.faces.map((f) => `@font-face{font-family:"${f.family}";font-weight:${f.weight};src:url("${pathToFileURL(path.join(fonts.dir, f.file)).href}")}`).join("");
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>Famifex. ${esc(c.tagline)}</title><style>${faces}${CSS}</style></head><body>${pages.join("")}</body></html>`;
}

const CSS = `
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
:root { --pine:#0B4A45; --deep:#07302d; --coral:#FF7D52; --ink:#14211f; --grey:#48605c; --line:#c9d8d4; --tint:#eef4f2; }
body { font: 400 9.4pt/1.45 "Onest", sans-serif; color: var(--ink); -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.page { position: relative; width: 210mm; height: 297mm; overflow: hidden; break-after: page; }
.page:last-child { break-after: auto; }
.body { padding: 17mm 17mm 0; }
footer { position: absolute; left: 17mm; right: 17mm; bottom: 9mm; display: grid; grid-template-columns: 1fr 1fr 1fr; font-size: 7.6pt; color: var(--grey); }
footer span:nth-child(2) { text-align: center; } footer span:nth-child(3) { text-align: right; }
h1 { font-weight: 600; font-size: 33pt; line-height: 1.08; letter-spacing: -.025em; }
h2 { font-weight: 600; font-size: 23pt; line-height: 1.12; letter-spacing: -.02em; color: var(--pine); margin-bottom: 6mm; }
h3 { font-weight: 600; font-size: 12.4pt; line-height: 1.22; letter-spacing: -.01em; color: var(--pine); }
h4 { font-weight: 600; font-size: 9.4pt; line-height: 1.3; }
.gap { margin-top: 7mm; margin-bottom: 2.6mm; }
p { color: var(--grey); }
.lead { font-size: 10.6pt; max-width: 150mm; }
.list { list-style: none; } .list li { position: relative; padding-left: 4mm; margin-top: .9mm; }
.list li::before { content: ""; position: absolute; left: 0; top: 1.55mm; width: 1.7mm; height: 1.7mm; background: var(--coral); border-bottom-right-radius: 1.7mm; }
.logo { height: 10mm; width: auto; }
.cover, .back { background: var(--pine); color: #fff; padding: 17mm; }
.cover p, .back p { color: #d3e4e0; }
.cover-text { margin-top: 15mm; } .cover-text p { font-size: 13pt; line-height: 1.4; margin-top: 6mm; max-width: 140mm; }
.cover-art { position: absolute; left: 17mm; bottom: 17mm; width: 150mm; border-radius: 4mm; }
.intro p { font-size: 10.6pt; margin-bottom: 3mm; max-width: 160mm; }
.two { display: grid; grid-template-columns: 1fr 78mm; gap: 9mm; align-items: center; margin-top: 5mm; } .two .list { margin-top: 2.5mm; } .two .list li { margin-top: 2mm; }
.round { width: 100%; border-radius: 3mm; display: block; }
.inds { display: grid; grid-template-columns: 1fr 1fr; gap: 0 9mm; } .inds div { border-top: .5pt solid var(--line); padding: 3mm 0; } .inds p { font-size: 8.8pt; margin-top: .6mm; }
.service { display: grid; grid-template-columns: 82mm 1fr; gap: 8mm; padding: 5.5mm 0; border-top: .5pt solid var(--line); } .service img { width: 100%; border-radius: 3mm; } .service p { margin: 1.4mm 0 3mm; } .service .list { font-size: 8.8pt; }
.cases { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6mm; }
.shot { aspect-ratio: 4/3; border-radius: 3mm; background-size: cover; border: .4pt solid var(--line); }
.area { display: block; font-size: 8.4pt; font-weight: 500; color: #b23a12; margin: 2mm 0 .5mm; } .case p { font-size: 8.8pt; line-height: 1.38; margin-top: .8mm; } .case .kind { color: var(--ink); font-weight: 500; } .case h3 { font-size: 11pt; }
table { width: 100%; border-collapse: collapse; font-size: 9pt; }
th, td { text-align: left; vertical-align: top; padding: 1.6mm 3mm 1.6mm 0; border-top: .5pt solid var(--line); } th { width: 47mm; font-weight: 600; color: var(--pine); } td { color: var(--grey); } td.r { width: 32mm; text-align: right; padding-right: 0; }
.note { font-size: 8pt; margin-top: 5mm; }
.steps { list-style: none; margin-top: 5mm; display: grid; grid-template-columns: 1fr 1fr; gap: 0 9mm; } .steps li { display: grid; grid-template-columns: 8mm 1fr; border-top: .5pt solid var(--line); padding: 3.4mm 0; } .steps b { font-size: 13pt; line-height: 1.1; font-weight: 600; color: #b23a12; } .steps p { margin-top: .8mm; }
.cards { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; } .card { background: var(--tint); border-radius: 3mm; padding: 4.4mm 5mm; } .card h4, .models h4 { font-size: 10.4pt; color: var(--pine); } .card .list { margin-top: 1.6mm; font-size: 8.8pt; }
.models { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7mm; } .models p { margin-top: .8mm; font-size: 8.8pt; }
.area-row { display: grid; grid-template-columns: 48mm 1fr 1fr; gap: 7mm; border-top: .5pt solid var(--line); padding: 5.5mm 0; font-size: 9pt; } .lead + .area-row { margin-top: 5mm; } .area-row p { margin-top: 1mm; }
.creds { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm 9mm; font-size: 9pt; line-height: 1.35; } .creds b { display: block; font-weight: 600; } .creds span { color: var(--grey); }
.back-text { margin-top: 55mm; } .back-text p { font-size: 12.4pt; margin-top: 5mm; max-width: 140mm; }
dl { margin-top: 12mm; } dl div { display: grid; grid-template-columns: 50mm 1fr; border-top: .5pt solid rgba(255,255,255,.28); padding: 3.4mm 0; font-size: 11pt; } dt { color: #d3e4e0; } dd { font-weight: 500; }
.rights { position: absolute; left: 17mm; right: 17mm; bottom: 17mm; font-size: 8.6pt; }
`;

/* ------------------------------------------------------------------ checks and print */

const BANNED = [0x2014, 0x2013, 0x2012, 0x2015, 0x00b7, 0x2026, 0x2022];
function checkText(html, lang) {
  const text = html.replace(/<style>[\s\S]*?<\/style>/, "").replace(/<[^>]+>/g, " ");
  const bad = [];
  for (const ch of text) {
    const cp = ch.codePointAt(0);
    if (BANNED.includes(cp) || (cp >= 0x2190 && cp <= 0x21ff)) bad.push(`U+${cp.toString(16).toUpperCase().padStart(4, "0")}`);
  }
  if (bad.length) throw new Error(`[${lang}] banned characters in brochure text: ${[...new Set(bad)].join(", ")}`);
}

function printPdf(htmlFile, pdfFile) {
  const r = runChrome(["--no-pdf-header-footer", "--run-all-compositor-stages-before-draw", `--print-to-pdf=${pdfFile}`, pathToFileURL(htmlFile).href]);
  if (!fs.existsSync(pdfFile)) throw new Error(`Chrome did not write ${pdfFile}
${r.stderr?.toString()}`);
}

async function main() {
  const fonts = await ensureFonts();
  const M = await loadContent();
  const pic = preparePictures(M);
  for (const lang of langs) {
    const html = build(lang, M, fonts, pic);
    checkText(html, lang);
    const htmlFile = path.join(CACHE, `famifex-capabilities-${lang}.html`);
    fs.writeFileSync(htmlFile, html);
    const pdfFile = path.join(OUT_DIR, `famifex-capabilities-${lang}.pdf`);
    if (fs.existsSync(pdfFile)) fs.rmSync(pdfFile);
    printPdf(htmlFile, pdfFile);
    console.log(`${lang}: ${path.relative(ROOT, pdfFile)} (${Math.round(fs.statSync(pdfFile).size / 1024)} KB)`);
    if (process.env.BROCHURE_KEEP_HTML) console.log(`   html: ${htmlFile}`);
  }
}

main().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
