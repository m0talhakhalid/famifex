#!/usr/bin/env node
/*
 * Renders the short film on the home page and the video service page, frame by frame.
 *
 *     node scripts/build-film.mjs                      (the film and its still picture)
 *     node scripts/build-film.mjs --sheet sheet.png    (a contact sheet only, to check the drawing)
 *
 *     node scripts/build-film.mjs --still              (the still picture only)
 *
 * Output: public/video/tea-for-two.mp4 (no sound, loops), tea-for-two.svg (the still the site shows)
 * and tea-for-two.webp (the same still for sites that do not take SVG).
 * The drawing is in scripts/artwork/film.mjs. Needs Playwright with Chromium, ffmpeg,
 * Python with Pillow, and what scripts/artwork/vector.mjs uses: SVGO and Poppler.
 */
import { createRequire } from "node:module";
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { once } from "node:events";
import { fileURLToPath } from "node:url";
import { DURATION, H, W, seek, stage } from "./artwork/film.mjs";
import { saveSvg } from "./artwork/vector.mjs";

const { chromium } = createRequire(import.meta.url)("playwright");
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../public/video");
const FPS = 30, STILL = 9.9, PAGES = 4;
const sheet = process.argv[2] === "--sheet" ? process.argv[3] : "";
const stillOnly = process.argv[2] === "--still";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const open = async (scale) => {
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: scale });
  await page.setContent(`<!doctype html><style>*{margin:0}svg{display:block}</style>${stage()}<script>window.seek=${seek}</script>`);
  return page;
};
const shot = async (page, t, type = "png") => {
  await page.evaluate((x) => window.seek(x), t);
  return page.screenshot(type === "png" ? { type } : { type, quality: 97 });
};

if (sheet) {
  const page = await open(0.4), n = 30, frames = [];
  for (let i = 0; i < n; i++) frames.push(`data:image/png;base64,${(await shot(page, (i / n) * DURATION + 0.2)).toString("base64")}`);
  const wall = await browser.newPage({ viewport: { width: 1640, height: 1260 } });
  await wall.setContent(`<style>*{margin:0}body{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;font:12px sans-serif}img{width:100%}</style>${frames.map((f, i) => `<div><img src="${f}">${((i / n) * DURATION + 0.2).toFixed(1)} s</div>`).join("")}`);
  await wall.screenshot({ path: sheet, fullPage: true });
} else if (!stillOnly) {
  const pages = await Promise.all(Array.from({ length: PAGES }, () => open(1.5)));
  const mp4 = path.join(OUT, "tea-for-two.mp4");
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", FPS, "-c:v", "mjpeg", "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv", "-c:v", "libx264", "-preset", "slow", "-tune", "animation", "-crf", "24", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", "-an", mp4], { stdio: ["pipe", "inherit", "inherit"] });
  const total = DURATION * FPS;
  for (let i = 0; i < total; i += PAGES) {
    const batch = await Promise.all(pages.map((p, j) => (i + j < total ? shot(p, (i + j) / FPS, "jpeg") : null)));
    for (const f of batch) if (f && !ff.stdin.write(f)) await once(ff.stdin, "drain");
  }
  ff.stdin.end();
  const [code] = await once(ff, "close");
  if (code) throw new Error("ffmpeg failed");
  console.log(`tea-for-two.mp4 ${Math.round(fs.statSync(mp4).size / 1024)} KB`);
}
if (!sheet) {
  const tmp = fs.mkdtempSync(path.join(process.env.TMPDIR || "/tmp", "film-")), png = path.join(tmp, "still.png");
  const page = await open(1.5);
  fs.writeFileSync(png, await shot(page, STILL));
  execFileSync("python3", ["-I", "-c", "import sys\nfrom PIL import Image\nImage.open(sys.argv[1]).convert('RGB').save(sys.argv[2],'WEBP',quality=88,method=6)", png, path.join(OUT, "tea-for-two.webp")]);
  await saveSvg(page, { w: W, h: H, out: path.join(OUT, "tea-for-two.svg"), tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
}
await browser.close();
