// Saves a drawn page as one self-contained SVG: Chromium prints it, Poppler turns the print into paths, SVGO makes it small.
// Letters become outlines, so the picture looks the same everywhere and needs no font.
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const { optimize } = createRequire(process.env.SVGO_FROM ? path.join(process.env.SVGO_FROM, "x.js") : import.meta.url)("svgo");

/** `page` shows the drawing at the top left, w by h CSS pixels. `tmp` is a folder for the steps in between. */
export async function saveSvg(page, { w, h, out, tmp }) {
  const pdf = path.join(tmp, "p.pdf"), raw = path.join(tmp, "p.svg");
  // Four thirds: one CSS pixel becomes one PDF point, so the numbers in the file stay the ones in the drawing.
  // The sheet is a multiple of 6 points: any other size is rounded, and the drawing with it.
  const sheet = (n) => (Math.floor(n / 6) + 1) * 6 * 4 / 3;
  await page.pdf({ path: pdf, width: `${sheet(w)}px`, height: `${sheet(h)}px`, scale: 4 / 3, printBackground: true, pageRanges: "1", margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  execFileSync("pdftocairo", ["-svg", pdf, raw]);
  // The print rounds sizes to about a tenth of a point, so the view stops just short of the edge.
  let svg = fs.readFileSync(raw, "utf8").replace(/<svg([^>]*?) width="[^"]*" height="[^"]*" viewBox="[^"]*"/, `<svg$1 width="${w}" height="${h}" viewBox="0 0 ${w - 0.1} ${h - 0.1}" preserveAspectRatio="xMidYMid slice"`);
  // Screenshots go in as the original file, not as the copy that went through the print.
  const shots = [...new Set(await page.evaluate(() => [...document.images].map((i) => i.src).filter((s) => s.endsWith(".webp"))))];
  if (shots.length > 1) throw new Error("One screenshot per picture");
  if (shots.length) svg = svg.replace(/data:image\/(?:png|jpeg);base64,[^"]+/g, `data:image/webp;base64,${fs.readFileSync(fileURLToPath(shots[0])).toString("base64")}`);
  fs.writeFileSync(out, optimize(svg, { multipass: true, floatPrecision: 2 }).data);
}
