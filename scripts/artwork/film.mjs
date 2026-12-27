// The tea table film: a wordless loop drawn with the same teapot, bowls, bread and ikat as the pictures.
// The sun rises, a host and a guest set the table, the host pours, the guest brings bread, they raise their bowls.
// Then the shot becomes three formats (tall, wide, square), and those three frames are the three parts of the logo.
// stage() returns the drawing. seek(t) runs in the page and puts every part where it belongs at second t.
import { C, bowl, bread, ikat, teapot } from "./parts.mjs";

export const DURATION = 15;
export const W = 800, H = 600;

/** A drawn part placed inside the scene. */
const put = (svg, x, y, w, h) => svg.replace(/^<svg /, `<svg x="${x}" y="${y}" width="${w}" height="${h}" overflow="visible" `);
/** A bowl whose tea can rise: the empty bowl shows its inside first. The origin is the middle of its foot. */
const cup = (id, body, dark) => `<g id="${id}">${put(bowl(body, dark), -80, -95, 160, 100).replace(/<ellipse cx="80" cy="20"[^>]*\/>/, `<ellipse cx="80" cy="20" rx="63" ry="9.5" fill="#dfe6e8"/><ellipse id="${id}-tea" cx="80" cy="20" rx="63" ry="9.5" fill="${C.tea}"/><ellipse id="${id}-ring" cx="80" cy="20" fill="none" stroke="#f0c07a" stroke-width="2.5"/>`)}</g>`;

/** An arm that reaches along +x. Its origin is the wrist. */
const arm = (id, skin, shade, cloth, fold, cuff, stitch) => `<g id="${id}-arm"><rect x="-90" y="-20" width="106" height="40" rx="18" fill="${skin}"/>
  <path d="M-46-33L-1100-88V88L-46 33Z" fill="${cloth}"/><path d="M-46 12L-1100 30V88L-46 33Z" fill="${fold}"/>
  <rect x="-68" y="-37" width="30" height="74" rx="8" fill="${cuff}"/>${[-22, 0, 22].map((y) => `<path d="M-53 ${y - 9}L-45 ${y}L-53 ${y + 9}L-61 ${y}Z" fill="${stitch}"/>`).join("")}</g>`;
/** A hand closed around something, seen from outside. Its origin is the middle of the fingers. */
const hand = (id, skin, shade) => `<g id="${id}-hand"><g id="${id}-thumb"><path d="M-32-20L2-42" stroke="${skin}" stroke-width="18" stroke-linecap="round"/></g>
  <path d="M-58-16C-52-34-34-38-20-36H-4V34H-22C-40 34-54 28-58 16Z" fill="${skin}"/>
  <g id="${id}-fingers">${[[-26, 24], [-9, 29], [8, 26], [24, 17]].map(([y, x]) => `<path d="M-16 ${y}H${x}" stroke="${skin}" stroke-width="17" stroke-linecap="round"/>`).join("")}${[-17.5, -0.5, 16].map((y) => `<path d="M-10 ${y}H22" stroke="${shade}" stroke-width="2.5" stroke-linecap="round"/>`).join("")}</g></g>`;

const HOST = ["#b5764a", "#8f5732", C.pine, C.deep, C.turq, "#fff"], GUEST = ["#d79f70", "#b27a4c", "#fff", "#dbe4ea", C.cobalt, C.saffron];
const wisps = (id) => `<g id="${id}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path/><path/><path/></g>`;
const shadow = (id) => `<ellipse id="${id}" fill="#6d1029" opacity=".45"/>`;

export const stage = () => `<svg id="film" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs><clipPath id="laid"><rect id="laid-rect" x="-60" y="380" height="340"/></clipPath>
    ${["a", "b", "c"].map((k) => `<clipPath id="cut-${k}"><path id="cut-${k}-path"/></clipPath>`).join("")}
    <g id="scene"><rect width="${W}" height="${H}" fill="${C.pine}"/>
      <circle id="glow1" fill="${C.coral}"/><circle id="glow2" fill="${C.saffron}"/><circle id="sun" cx="500" r="205" fill="#ffd67c"/>
      <g id="cam">
        <g clip-path="url(#laid)">${put(ikat(920, 340, [C.white, C.crimson, C.saffron, C.white], C.crimson, 100, 190), -60, 384, 920, 340)}<rect x="-60" y="380" width="920" height="11" fill="#fff"/><path d="M-60 393H860" stroke="${C.night}" stroke-width="4"/></g>
        <g id="roll"><rect x="-27" y="376" width="54" height="340" rx="10" fill="#9c1c3a"/><rect x="-27" y="376" width="20" height="340" rx="10" fill="${C.crimson}"/><ellipse cy="380" rx="27" ry="9" fill="#f6dfe3"/><path d="M-14 380A14 4.500 0 1 1 6 382.500A7 2.500 0 1 1 0 379" fill="none" stroke="${C.crimson}" stroke-width="3"/></g>
        ${shadow("pot-s")}${shadow("b1-s")}${shadow("b2-s")}${shadow("bread-s")}
        <g id="host1">${arm("h1", ...HOST)}</g>
        <g id="pot">${put(teapot(), -150, -150, 320, 236)}</g>
        ${hand("h1", ...HOST)}
        ${wisps("w1")}${wisps("w2")}
        ${arm("h2", ...HOST)}${arm("g", ...GUEST)}
        ${cup("b1", C.turq, "#0e6a64")}${cup("b2", C.cobalt, C.night)}
        <path id="pour" fill="none" stroke="${C.tea}" stroke-linecap="round"/><g id="drops" fill="${C.tea}">${"<circle/>".repeat(5)}</g>
        ${hand("h2", ...HOST)}<g id="g-low">${hand("g", ...GUEST)}</g>
        <g id="loaf">${put(bread(), -60, -60, 120, 120)}</g>
        ${arm("k", ...GUEST)}${hand("k", ...GUEST)}
        <g id="ticks" stroke="#fff" stroke-width="7" stroke-linecap="round">${"<path/>".repeat(5)}</g>
      </g></g></defs>
  <rect width="${W}" height="${H}" fill="${C.pine}"/>
  <use id="whole" href="#scene"/>
  <g id="mark">${[["a", "#fff"], ["b", "#fff"], ["c", C.coral]].map(([k, f]) => `<g id="part-${k}"><g clip-path="url(#cut-${k})"><use id="view-${k}" href="#scene"/><rect id="fill-${k}" fill="${f}"/></g></g>`).join("")}</g></svg>`;

/** Runs in the browser. Everything is a function of the time only, so any frame can be drawn alone. */
export function seek(t) {
  const $ = (id) => document.getElementById(id);
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const p = (a, b) => clamp((t - a) / (b - a));
  const io = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
  const soft = (x) => x * x * (3 - 2 * x);
  const out = (x) => 1 - (1 - x) ** 3;
  const mix = (a, b, k) => a + (b - a) * k;
  /** A value that moves between keys: [[time, value], ...]. */
  const keys = (list, ease = io) => {
    let v = list[0][1];
    for (let i = 1; i < list.length; i++) if (t >= list[i - 1][0]) v = mix(list[i - 1][1], list[i][1], ease(p(list[i - 1][0], list[i][0])));
    return v;
  };
  const set = (id, a) => Object.entries(a).forEach(([k, v]) => $(id).setAttribute(k, v));
  const show = (id, on) => set(id, { display: on ? "inline" : "none" });
  const turn = (x, y, deg) => { const r = (deg * Math.PI) / 180; return [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)]; };

  /** Puts a hand at a point and joins it to an elbow outside the picture. `side` is 1 from the left, -1 from the right. */
  const reach = (id, x, y, ex, ey, tilt, side, open) => {
    set(`${id}-hand`, { transform: `translate(${x} ${y}) rotate(${tilt}) scale(${side} 1)` });
    set(`${id}-fingers`, { transform: `translate(-14 0) scale(${1 + 0.3 * open} 1) translate(14 0)` });
    set(`${id}-thumb`, { transform: `rotate(${-26 * open} -32 -20)` });
    const [wx, wy] = turn(-46 * side, 0, tilt), a = (Math.atan2(y + wy - ey, x + wx - ex) * 180) / Math.PI;
    set(`${id}-arm`, { transform: `translate(${x + wx} ${y + wy}) rotate(${a})${side < 0 ? " scale(1 -1)" : ""}` });
  };

  // Morning: the light grows out of the sun until it fills the room.
  const sunY = mix(840, 292, out(p(0.05, 1.5)));
  set("glow1", { cx: 500, cy: sunY, r: 1000 * soft(p(0.1, 1.25)) });
  set("glow2", { cx: 500, cy: sunY, r: 1000 * soft(p(0.3, 1.55)) });
  set("sun", { cy: sunY });

  // The cloth is rolled out across the table.
  const laid = mix(-60, 880, io(p(0.7, 1.9)));
  set("laid-rect", { width: Math.max(0, laid + 60) });
  set("roll", { transform: `translate(${laid} 0)`, opacity: laid > -59 && laid < 879 ? 1 : 0 });

  // The camera leans in for the tea and again when the bowls meet.
  const zoom = keys([[3.6, 1], [4.7, 1.1], [5.4, 1.1], [6.9, 1], [8.1, 1], [9.2, 1.14]], soft), fx = keys([[3.6, 540], [5, 540], [5.6, 420], [8, 500]], soft);
  set("cam", { transform: `translate(${fx} 330) scale(${zoom}) translate(${-fx} -330)` });

  // Bowls: set down by their owners, raised again, and they meet in the middle.
  const meet = 9.1, B1 = [412, 470], B2 = [606, 470];
  const knock = t > meet ? Math.exp(-(t - meet) * 6) * Math.sin((t - meet) * 24) : 0;
  const lift = (from, home, to, enter) => {
    const a = out(p(enter, enter + 0.95)), b = io(p(8.0, meet));
    return [mix(from[0], home[0], a) + (to[0] - home[0]) * b * b, mix(from[1], home[1], a) - Math.sin(a * Math.PI) * 26 + (to[1] - home[1]) * out(b), b];
  };
  const bob = Math.sin((t - meet) * 1.7) * 3 * p(meet, meet + 0.8);
  const one = lift([150, 760], B1, [431, 318], 1.75), two = lift([900, 760], B2, [587, 318], 1.95);
  const lean = 9 * io(p(8.5, meet));
  one[0] -= knock * 9; two[0] += knock * 9; one[1] += bob; two[1] += bob;
  const tilt1 = lean - knock * 5, tilt2 = -lean + knock * 5;
  set("b1", { transform: `translate(${one[0]} ${one[1]}) rotate(${tilt1})` });
  set("b2", { transform: `translate(${two[0]} ${two[1]}) rotate(${tilt2})` });
  const under = (id, x, y, floor, w) => { const h = clamp((floor - y) / 170); set(id, { cx: x, cy: floor - 1, rx: Math.max(0, w * (1 - 0.45 * h)), ry: 9 * (1 - 0.4 * h), opacity: 0.45 * (1 - 0.6 * h) * (y > floor + 4 ? 0 : 1) }); };
  under("b1-s", one[0], one[1], 470, 50);
  under("b2-s", two[0], two[1], 470, 50);

  // Hands on the bowls. After setting one down a hand opens, leaves, and comes back later for the tea.
  const grip = (id, b, tilt, side, a, away) => {
    const put = a + 0.95, go = keys([[put + 0.12, 0], [put + 0.75, 1], [7.35, 1], [7.92, 0]], soft), open = Math.max(p(put, put + 0.15) * (1 - p(7.8, 8.0)), 0);
    const [hx, hy] = turn(-72 * side, -42, tilt), x = b[0] + hx + away[0] * go, y = b[1] + hy + away[1] * go;
    reach(id, x, y, x - side * 210 + side * 20, y + 330, tilt + side * -14, side, open);
  };
  grip("h2", one, tilt1, 1, 1.75, [-330, 330]);
  grip("g", two, tilt2, -1, 1.95, [330, 330]);

  // The host pours for the guest first, then for themselves, and puts the teapot down.
  const X = keys([[2.75, -330], [3.75, 424], [4.95, 424], [5.45, 230], [6.35, 230], [7.0, 165]]), Y = keys([[2.75, 300], [3.75, 268], [4.95, 268], [5.2, 250], [5.45, 268], [6.35, 268], [7.0, 372]]);
  const tilt = keys([[3.55, -4], [4.1, 36], [4.85, 36], [5.15, 12], [5.3, 12], [5.6, 36], [6.2, 36], [6.65, 0]]), sit = t > 7 ? Math.exp(-(t - 7) * 9) * Math.cos((t - 7) * 20) * 0.035 : 0;
  set("pot", { transform: `translate(${X} ${Y}) rotate(${tilt}) translate(0 80) scale(${1 + sit} ${1 - sit}) translate(0 -80)` });
  under("pot-s", X, Y + 80, 452, 66);
  $("pot-s").setAttribute("opacity", 0.45 * clamp((X + 200) / 300) * (0.3 + 0.7 * p(6.5, 7)));
  const off = soft(p(7.08, 7.5)), [gx, gy] = turn(-122, -12, tilt), px = X + gx - 260 * off, py = Y + gy + 60 * off;
  reach("h1", px, py, px - 330, py + 230, tilt * 0.75 - 6, 1, p(7.0, 7.15));

  // Tea: a stream from the spout that thins as it falls, rings where it lands, a last few drops.
  const [sx, sy] = turn(150, -72, tilt), tip = [X + sx - 2, Y + sy + 3];
  const fill = (id, a, b) => { const k = out(p(a, b)); set(`${id}-tea`, { rx: 63 * (0.4 + 0.6 * k), ry: 9.5 * (0.4 + 0.6 * k), cy: mix(23, 20, k), opacity: k > 0 ? 1 : 0 }); const on = t > a && t < b + 0.35, r = ((t - a) * 2.6) % 1; set(`${id}-ring`, { rx: 10 + 44 * r, ry: 1.5 + 6.6 * r, opacity: on ? 0.9 * (1 - r) : 0 }); };
  fill("b1", 5.72, 6.42);
  fill("b2", 4.22, 5.05);
  const run = t < 5.3 ? [4.05, 4.88, 600] : [5.55, 6.24, 406], land = 396;
  if (t > run[0] && t < run[1] + 0.2) {
    const s = p(run[1], run[1] + 0.2) ** 1.5, e = p(run[0], run[0] + 0.18) ** 1.5, pts = [];
    for (let i = 0; i <= 14; i++) { const k = mix(s, e, i / 14); pts.push(`${mix(tip[0], run[2], Math.sqrt(k)) + Math.sin(t * 30 + k * 9) * 0.8 * k} ${mix(tip[1], land, k)}`); }
    set("pour", { d: `M${pts.join("L")}`, "stroke-width": 9 - 2 * p(run[1] - 0.15, run[1] + 0.2), opacity: e > s ? 1 : 0 });
  } else set("pour", { opacity: 0 });

  // Steam rises from a bowl from the moment it is filled, and follows it.
  const steam = (id, b, from) => {
    const on = p(from, from + 0.9);
    $(id).childNodes.forEach((n, i) => {
      const x0 = b[0] + (i - 1) * 27, y0 = b[1] - 104, len = (i === 1 ? 74 : 54) * on, d = [];
      for (let j = 0; j <= 12; j++) { const k = j / 12; d.push(`${(x0 + Math.sin(k * 5.2 - t * 3.4 + i * 1.3) * 8 * on * k ** 0.6).toFixed(1)} ${(y0 - k * len).toFixed(1)}`); }
      n.setAttribute("d", `M${d.join("L")}`); n.setAttribute("opacity", (0.75 * on * (0.75 + 0.25 * Math.sin(t * 2.2 + i * 2))).toFixed(2));
    });
    show(id, on > 0);
  };
  steam("w2", two, 5.0);
  steam("w1", one, 6.4);

  // The guest answers with bread and lays it between the bowls.
  const br = out(p(5.95, 6.85)), bx = mix(900, 509, br), by = mix(640, 524, br) - Math.sin(br * Math.PI) * 14, back = soft(p(6.95, 7.4));
  set("loaf", { transform: `translate(${bx} ${by}) rotate(${mix(40, 0, br)})` });
  set("bread-s", { cx: bx + 3, cy: by + 7, rx: 61, ry: 60, opacity: 0.35 });
  reach("k", bx + 62 + 330 * back, by + 8 + 150 * back, bx + 420 + 330 * back, by + 250 + 150 * back, 14, -1, p(6.85, 7.0));

  // The bowls touch: a short flash, and a few drops jump out of the tea.
  const k = p(meet, meet + 0.42);
  $("ticks").childNodes.forEach((n, i) => { const a = ((-90 + (i - 2) * 27) * Math.PI) / 180, r1 = 26 + 46 * out(k), r0 = 26 + 46 * out(k) ** 2; n.setAttribute("d", `M${509 + r0 * Math.cos(a)} ${222 + r0 * Math.sin(a)}L${509 + r1 * Math.cos(a)} ${222 + r1 * Math.sin(a)}`); });
  set("ticks", { "stroke-width": 8 * (1 - k ** 3) });
  show("ticks", k > 0 && k < 1);
  const d = t - meet;
  $("drops").childNodes.forEach((n, i) => { n.setAttribute("cx", 509 + (i - 2) * (16 + 62 * d)); n.setAttribute("cy", 232 - (250 + ((i * 53) % 90)) * d + 620 * d * d); n.setAttribute("r", 4.5 + (i % 3)); });
  show("drops", d > 0 && d < 0.62);

  // One shot becomes three formats. They stand exactly where the three parts of the logo stand.
  const z = io(p(10.3, 11.4)), split = z > 0;
  show("whole", !split); show("mark", split);
  if (!split) return;
  const small = 1 - 0.56 * io(p(12.65, 13.35)), exit = p(14.45, 14.95) ** 2;
  set("mark", { transform: `translate(400 300) scale(${small}) translate(-400 -300)` });
  const parts = {
    a: { from: [0, 0, 262, 600], to: [184, 84, 144, 432], focus: [509, 330], zoom: 0.76, tl: 144, br: 0, fill: 12.05, go: [0, 1500] },
    b: { from: [262, 0, 538, 330], to: [364, 84, 252, 144], focus: [505, 345], zoom: 0.42, tl: 0, br: 144, fill: 12.2, go: [1500, 0] },
    c: { from: [262, 330, 538, 270], to: [364, 264, 180, 126], focus: [170, 372], zoom: 0.58, tl: 0, br: 126, fill: 12.35, go: [0, 1500] },
  };
  Object.entries(parts).forEach(([id, q]) => {
    const [x, y, w, h] = q.from.map((v, i) => mix(v, q.to[i], z)), tl = q.tl * z, r = q.br * z;
    set(`cut-${id}-path`, { d: `M${x} ${y + tl}A${tl} ${tl} 0 0 1 ${x + tl} ${y}H${x + w}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x}Z` });
    const cx = q.from[0] + q.from[2] / 2, cy = q.from[1] + q.from[3] / 2, s = mix(1, q.zoom * (1 + 0.05 * p(11.2, 12.8)), z);
    set(`view-${id}`, { transform: `translate(${x + w / 2} ${y + h / 2}) scale(${s}) translate(${-mix(cx, q.focus[0], z)} ${-mix(cy, q.focus[1], z)})` });
    const f = io(p(q.fill, q.fill + 0.6)) * (h + 4);
    set(`fill-${id}`, { x: x - 2, y: y + h + 2 - f, width: w + 4, height: f });
    show(`view-${id}`, t < q.fill + 0.6); // no picture left behind the edges of the logo
    set(`part-${id}`, { transform: `translate(${q.go[0] * exit} ${q.go[1] * exit})` });
  });
}
