// Drawn parts shared by the pictures: a cobalt teapot, a tea bowl, a flatbread and a woven ikat pattern.

export const C = {
  pine: "#0b4a45", deep: "#07302d", coral: "#ff7d52", tint: "#eef4f2", ink: "#12262a", grey: "#40555a", line: "#d9e4e1",
  cobalt: "#1d3c9c", night: "#14296e", saffron: "#ffc445", cream: "#fbf1dc", crimson: "#c42a4d", turq: "#1fa39a", white: "#fff", tea: "#c67a24",
};

/* A cotton boll, the motif painted on teapots across the region. */
const boll = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
  <path d="M0 26C-7 16-24 14-27 2C-15-1-4 7 0 17C4 7 15-1 27 2C24 14 7 16 0 26Z" fill="${C.saffron}"/>
  <circle cx="-10" cy="-4" r="11" fill="#fff"/><circle cx="10" cy="-4" r="11" fill="#fff"/><circle cx="0" cy="-15" r="11.5" fill="#fff"/><circle cx="0" cy="4" r="8" fill="#fff"/>
  <path d="M0-15V8M-10-4C-6-1-3 2 0 8M10-4C6-1 3 2 0 8" stroke="${C.cobalt}" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;

export const teapot = (body = C.cobalt, dark = C.night) => `<svg viewBox="0 0 320 236" class="teapot">
  <path d="M78 112C18 84 6 190 84 186" fill="none" stroke="${body}" stroke-width="17" stroke-linecap="round"/>
  <path d="M222 162C262 158 254 96 290 72L310 84C280 112 292 196 214 202Z" fill="${body}"/>
  <path d="M290 72L310 84" stroke="${C.saffron}" stroke-width="6" stroke-linecap="round"/>
  <path d="M72 124C72 78 108 66 150 66S228 78 228 124C240 186 204 218 150 218S60 186 72 124Z" fill="${body}"/>
  <path d="M204 86C220 96 228 108 228 124C240 186 204 218 150 218C140 218 131 217 122 215C196 212 218 160 204 86Z" fill="${dark}" opacity=".45"/>
  <path d="M96 72C104 44 196 44 204 72C180 80 120 80 96 72Z" fill="${body}"/><path d="M96 72C120 80 180 80 204 72" fill="none" stroke="${C.saffron}" stroke-width="5" stroke-linecap="round"/>
  <circle cx="150" cy="39" r="11" fill="${dark}"/>
  <path d="M71 122C100 134 200 134 229 122" fill="none" stroke="${C.saffron}" stroke-width="4"/>
  ${boll(150, 170, 1.12)}${boll(97, 163, 0.76, 10)}${boll(203, 163, 0.76, -10)}
  <path d="M112 218H188L182 230H118Z" fill="${dark}"/></svg>`;

export const bowl = (body = C.cobalt, dark = C.night) => `<svg viewBox="0 0 160 100" class="bowl">
  <path d="M8 18C10 66 44 86 80 86S150 66 152 18Z" fill="${body}"/><path d="M110 20H152C150 66 116 86 80 86C74 86 68 85 62 84C102 78 114 52 110 20Z" fill="${dark}" opacity=".45"/>
  <ellipse cx="80" cy="18" rx="72" ry="13" fill="#fff"/><ellipse cx="80" cy="20" rx="63" ry="9.5" fill="${C.tea}"/>
  ${boll(80, 58, 0.72)}<path d="M58 85H102L98 95H62Z" fill="${dark}"/></svg>`;

export const bread = () => {
  const dots = (n, r, s, f) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return `<circle cx="${(100 + r * Math.cos(a)).toFixed(1)}" cy="${(100 + r * Math.sin(a)).toFixed(1)}" r="${s}" fill="${f}"/>`; }).join("");
  const seeds = Array.from({ length: 26 }, (_, i) => { const a = i * 2.4, r = 71 + ((i * 7) % 17); return `<ellipse cx="${(100 + r * Math.cos(a)).toFixed(1)}" cy="${(100 + r * Math.sin(a)).toFixed(1)}" rx="3.4" ry="1.8" transform="rotate(${i * 47} ${(100 + r * Math.cos(a)).toFixed(1)} ${(100 + r * Math.sin(a)).toFixed(1)})" fill="#fff1cf"/>`; }).join("");
  return `<svg viewBox="0 0 200 200" class="bread"><circle cx="100" cy="100" r="97" fill="#dc8f3b"/><circle cx="100" cy="100" r="97" fill="none" stroke="#c4772a" stroke-width="6"/><circle cx="100" cy="100" r="62" fill="#eeb668"/><circle cx="100" cy="100" r="62" fill="none" stroke="#c4772a" stroke-width="3"/>${dots(18, 50, 3.2, "#b9681f")}${dots(12, 34, 3.2, "#b9681f")}${dots(6, 17, 3.2, "#b9681f")}<circle cx="100" cy="100" r="3.6" fill="#b9681f"/>${seeds}</svg>`;
};

/* Ikat: nested almonds with the stepped edge that comes from dyed warp threads. */
export function ikat(w, h, colors = [C.crimson, C.white, C.saffron, C.cobalt], ground = C.night, cw = 92, ch = 148, first = -0.5) {
  let s = `<rect width="${w}" height="${h}" fill="${ground}"/>`;
  const jag = [0, 5, 2, 7, 1, 4];
  const almond = (cx, cy, a, b, f) => {
    const L = [], R = [];
    const step = 5;
    for (let y = -b, i = 0; y <= b; y += step, i++) {
      const t = 1 - Math.abs(y) / b;
      const x = Math.max(0, a * Math.pow(t, 0.75) + (jag[i % 6] - 3) * Math.min(1, t * 3));
      L.push(`${(cx - x).toFixed(1)},${cy + y}`, `${(cx - x).toFixed(1)},${cy + y + step}`);
      R.push(`${(cx + x).toFixed(1)},${cy + y}`, `${(cx + x).toFixed(1)},${cy + y + step}`);
    }
    return `<polygon points="${L.concat(R.reverse()).join(" ")}" fill="${f}"/>`;
  };
  for (let c = 0; (c + first) * cw < w + cw; c++) {
    const cx = (c + first + 0.5) * cw;
    for (let r = -1; r * ch < h + ch; r++) {
      const cy = r * ch + (c % 2 ? ch / 2 : 0);
      colors.forEach((f, i) => (s += almond(cx, cy, cw * (0.5 - i * 0.115), ch * (0.49 - i * 0.105), f)));
    }
  }
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" class="ikat">${s}</svg>`;
}

/** Pale shapes that sit behind the text of a page. One colour, so they work on white and on the tinted ground. */
const pale = (svg) => svg.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ').replace(/ class="[^"]*"/, "").replace(/(<svg[^>]*>)([\s\S]*)(<\/svg>)/, (_, open, inside, close) =>
  `${open}<g opacity=".055">${inside.replaceAll(C.saffron, "#fff").replaceAll(C.tea, "#7fa39e").replace(/#(?:dc8f3b|c4772a|b9681f)/g, C.pine).replace(/#(?:eeb668|fff1cf)/g, "#fff")}</g>${close}`);
export const motifs = {
  pot: () => pale(teapot(C.pine, C.deep)).replaceAll(C.cobalt, C.pine),
  bowl: () => pale(bowl(C.pine, C.deep)).replaceAll(C.cobalt, C.pine),
  bread: () => pale(bread()),
  boll: () => pale(`<svg viewBox="-44 -44 88 88">${boll(0, 0, 1.3)}</svg>`).replace(/fill="#fff"/g, `fill="${C.pine}"`).replaceAll(C.cobalt, "#fff"),
};
/** One repeat of the ikat. `weave` is pine on pine for dark areas, `trim` is the coloured edge between them. */
export const weaves = {
  weave: () => tile(120, 210, ["#11584f", C.pine, "#11584f", C.pine], "none"),
  trim: () => tile(100, 160, [C.white, C.crimson, C.saffron, C.white], C.crimson),
};
const tile = (cw, ch, colors, ground) => ikat(cw * 2, ch, colors, ground, cw, ch).replace("<svg ", `<svg xmlns="http://www.w3.org/2000/svg" width="${cw * 2}" height="${ch}" `).replace(' preserveAspectRatio="xMidYMid slice" class="ikat"', "");

const I = {
  form: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9.5h18M3 14.7h18M9.5 9.5V20"/>',
  split: '<path d="M4 12h5c4 0 3-6 7-6h4M9 12c4 0 3 6 7 6h4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>',
  chat: '<path d="M4 5h16v11H11l-4.5 4V16H4Z"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15ZM10 21h4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20c.8-4 4-5.5 7.5-5.5s6.7 1.5 7.5 5.5"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  phone: '<path d="M6 3h3.500l1.8 4.5-2.3 1.7a12 12 0 0 0 5.8 5.8l1.7-2.3L21 14.5V18a3 3 0 0 1-3 3C10.5 21 3 13.5 3 6a3 3 0 0 1 3-3Z"/>',
  cart: '<path d="M3 4h2.500l2.300 11h10L20 7.500H6.300"/><circle cx="9" cy="19" r="1.500"/><circle cx="16.500" cy="19" r="1.500"/>',
  box: '<path d="M4 8l8-4.500L20 8v8.500L12 21l-8-4.500ZM4 8l8 4.500L20 8M12 12.500V21"/>',
  swap: '<path d="M4 8.500h15M15.500 5 19 8.500 15.500 12M20 15.500H5M8.500 12 5 15.500 8.500 19"/>',
  spark: '<path d="M11 4l1.900 5.100L18 11l-5.100 1.900L11 18l-1.900-5.100L4 11l5.100-1.900ZM18.500 15v5M16 17.500h5"/>',
  doc: '<path d="M6 3h8l4 4v14H6ZM14 3v4h4"/>',
};
export const icon = (n, c = "") => `<svg viewBox="0 0 24 24" class="ic ${c}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;
