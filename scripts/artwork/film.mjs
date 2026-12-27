// The tea table film: a wordless loop drawn with the same teapot, bowls and ikat as the pictures.
// stage() returns the drawing. seek(t) runs in the page and puts every part where it belongs at second t.
import { C, bowl, bread, ikat, teapot } from "./parts.mjs";

export const DURATION = 15;
export const W = 800, H = 600;

/** A drawn part placed inside the scene. */
const put = (svg, x, y, w, h) => svg.replace(/^<svg /, `<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
/** A bowl whose tea can rise: the empty bowl shows its inside first. */
const cup = (id, body, dark) =>
  put(bowl(body, dark), 0, 0, 178, 112).replace(/<ellipse cx="80" cy="20"[^>]*\/>/, `<ellipse cx="80" cy="20" rx="63" ry="9.5" fill="#dfe6e8"/><ellipse id="${id}-tea" cx="80" cy="20" rx="63" ry="9.5" fill="${C.tea}"/>`);
const steam = (id) => `<g id="${id}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M0 0C-16-18 16-34 0-54S14-88 2-104"/><path d="M30 6C14-10 44-24 30-42S42-70 32-84"/></g>`;
const mark = `<g id="mark"><path fill="#fff" d="M0 48V16A16 16 0 0 1 16 0V48Z"/><path fill="#fff" d="M20 0H48A16 16 0 0 1 32 16H20Z"/><path fill="${C.coral}" d="M20 20H40A14 14 0 0 1 26 34H20Z"/></g>`;
const bird = `<g id="bird"><path d="M-24 6L-50-2L-46 12Z" fill="${C.night}"/><ellipse rx="27" ry="20" fill="${C.turq}"/><path d="M-20 8C-10 20 12 20 20 8C8 12-8 12-20 8Z" fill="${C.cream}"/>
  <circle cx="20" cy="-15" r="14" fill="${C.turq}"/><path d="M32-18L45-13L32-9Z" fill="${C.coral}"/><circle cx="24" cy="-18" r="2.8" fill="${C.night}"/>
  <path id="wing" d="M8-6C-8-16-26-8-30 8C-14 12 4 8 8-6Z" fill="#0e6a64"/><path id="legs" d="M-4 18V29M6 18V29" stroke="${C.night}" stroke-width="3" stroke-linecap="round"/></g>`;

const clip = (x, y, w, fill, inner = "") => `<g class="clip" data-x="${x}"><rect x="${x}" y="${y}" width="${w}" height="26" rx="6" fill="${fill}"/>${inner}</g>`;

export const stage = () => `<svg id="film" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs><clipPath id="frame"><rect id="frame-rect" width="${W}" height="${H}"/></clipPath>
    <clipPath id="strip"><rect x="250" y="522" width="340" height="26" rx="6"/></clipPath></defs>
  <rect width="${W}" height="${H}" fill="${C.cobalt}"/>
  <g id="timeline"><rect x="60" y="452" width="680" height="116" rx="14" fill="${C.night}"/>
    ${clip(78, 466, 190, C.saffron)}${clip(276, 466, 150, C.coral)}${clip(434, 466, 286, C.saffron)}
    ${clip(120, 494, 230, C.turq)}${clip(400, 494, 210, C.turq)}
    <g class="clip" data-x="250"><g clip-path="url(#strip)">${put(ikat(340, 26, [C.white, C.crimson, C.saffron, C.white], C.crimson, 34, 52), 250, 522, 340, 26)}</g></g>
    <g id="head"><path d="M0 462V558" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M-9 452H9V462L0 471L-9 462Z" fill="#fff"/></g></g>
  <g id="shot"><g clip-path="url(#frame)">
    <rect width="${W}" height="${H}" fill="${C.saffron}"/><circle id="sun" cx="400" cy="0" r="196" fill="#ffd67c"/>
    <g id="cloth">${put(ikat(W, 260, [C.white, C.crimson, C.saffron, C.white], C.crimson, 100, 190), 0, 372, W, 260)}</g>
    <g id="s1">${steam("steam1")}</g><g id="s2">${steam("steam2")}</g>
    <g id="heart" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path id="h1" pathLength="1" d="M400 128C352 96 340 72 348 50C358 24 390 28 400 54"/><path id="h2" pathLength="1" d="M400 128C448 96 460 72 452 50C442 24 410 28 400 54"/></g>
    <g id="bread">${put(bread(), -65, -65, 130, 130)}</g>
    <path id="pour" fill="none" stroke="${C.tea}" stroke-width="9" stroke-linecap="round"/>
    <g id="pot">${put(teapot(), 0, 0, 392, 290)}</g>
    <g id="cup1">${cup("cup1", C.cobalt, C.night)}</g><g id="cup2">${cup("cup2", C.turq, "#0e6a64")}</g>
    ${bird}
  </g></g>
  <path id="wipe" fill="${C.pine}"/>${mark}<rect id="reset" width="${W}" height="0" fill="${C.saffron}"/></svg>`;

/** Runs in the browser. Everything is a function of the time only, so any frame can be drawn alone. */
export function seek(t) {
  const $ = (id) => document.getElementById(id);
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const p = (a, b) => clamp((t - a) / (b - a));
  const io = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
  const out = (x) => 1 - (1 - x) ** 4;
  const back = (x) => 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;
  const mix = (a, b, k) => a + (b - a) * k;
  /** A value that moves between keys: [[time, value], ...]. */
  const keys = (list, ease = io) => {
    let v = list[0][1];
    for (let i = 1; i < list.length; i++) if (t >= list[i - 1][0]) v = mix(list[i - 1][1], list[i][1], ease(p(list[i - 1][0], list[i][0])));
    return v;
  };
  const set = (id, a) => Object.entries(a).forEach(([k, v]) => $(id).setAttribute(k, v));

  set("cloth", { transform: `translate(0 ${mix(240, 0, back(p(0.15, 1.05)))})` });
  set("sun", { cy: mix(620, 330, out(p(0.35, 1.9))) });

  // The teapot drops in, pours twice and settles in the middle. It squashes a little on both landings.
  const drop = 0.95, land = 1.5, X = keys([[7.0, 86], [7.8, 196]]);
  let y = t < land ? mix(-330, 146, p(drop, land) ** 2) : 146;
  y -= keys([[2.3, 0], [2.95, 104], [6.65, 104], [7.2, 86], [7.8, 0]]);
  const tilt = keys([[2.45, 0], [3.0, 34], [3.95, 34], [4.35, 6], [4.95, 6], [5.4, 34], [6.3, 34], [6.8, 0]]);
  const sq = (at) => (t > at ? Math.exp(-(t - at) * 7) * Math.cos((t - at) * 19) * 0.11 : 0);
  const q = sq(land) + sq(7.8) * 0.7;
  set("pot", { transform: `translate(${X} ${y}) translate(184 284) scale(${1 + q} ${1 - q}) translate(-184 -284) rotate(${tilt} 184 172)` });

  // Bowls. The first is filled and goes right; the second passes under the teapot, is filled and goes back left.
  const c1 = keys([[1.55, 840], [2.2, 392], [4.1, 392], [4.75, 590]], out), c2 = keys([[4.25, -200], [5.05, 392], [6.4, 392], [7.05, 38]]);
  set("cup1", { transform: `translate(${c1} 322)` });
  set("cup2", { transform: `translate(${c2} 322)` });
  const fill = (id, a, b) => { const k = p(a, b); set(`${id}-tea`, { rx: 63 * (0.35 + 0.65 * k), ry: 9.5 * (0.35 + 0.65 * k), opacity: k > 0 ? 1 : 0 }); };
  fill("cup1", 3.1, 4.0);
  fill("cup2", 5.5, 6.35);

  // Tea: a line from the spout to the bowl that grows down, then lets go from the top.
  const a = (tilt * Math.PI) / 180, sx = 299 * 1.225 - 184, sy = 79 * 1.225 - 172;
  const tip = [X + 184 + sx * Math.cos(a) - sy * Math.sin(a), y + 172 + sx * Math.sin(a) + sy * Math.cos(a)];
  const pour = (from, to) => (t > from && t < to + 0.18 ? [p(to, to + 0.18), p(from, from + 0.18)] : null);
  const run = pour(3.0, 3.92) || pour(5.4, 6.27);
  if (run) {
    const end = [tip[0] + 14, 346], at = (k) => [mix(tip[0], end[0], Math.sqrt(k)), mix(tip[1], end[1], k)];
    const [s, m, e] = [at(run[0]), at((run[0] + run[1]) / 2), at(run[1])];
    set("pour", { d: `M${s}Q${m} ${e}`, opacity: 1 });
  } else set("pour", { opacity: 0 });

  // Steam, and then the two trails meet as a heart.
  const steam = (g, id, x, from) => {
    const k = p(from, from + 0.8) * (1 - p(7.95, 8.5));
    set(g, { transform: `translate(${x + 74} ${312 - ((t - from) % 40) * 1.5})`, opacity: 0.85 * k });
    $(id).childNodes.forEach((n, i) => n.setAttribute("transform", `scale(${1 + 0.35 * Math.sin(t * 2.6 + i * 1.7)} 1)`));
  };
  steam("s1", "steam1", c1, 4.0);
  steam("s2", "steam2", c2, 6.4);
  const h = io(p(8.0, 9.0)), beat = 1 + 0.07 * Math.max(0, Math.sin((t - 9.0) * 7)) * (t > 9 ? 1 : 0);
  ["h1", "h2"].forEach((id) => set(id, { "stroke-dasharray": `${h} 2`, opacity: h > 0.01 ? 1 : 0 }));
  set("heart", { transform: `translate(400 84) scale(${beat}) translate(-400 -84)` });

  // Flatbread rolls in along the front of the cloth.
  const b = out(p(7.0, 8.3));
  set("bread", { transform: `translate(${mix(900, 486, b)} 512) rotate(${mix(520, 0, b)})` });

  // A small bird comes to sit on the spout and looks around.
  const f = p(7.9, 8.9), fly = io(f), hop = t > 9.4 && t < 9.7 ? Math.sin(((t - 9.4) / 0.3) * Math.PI) * 14 : 0;
  set("bird", { transform: `translate(${mix(900, 566, fly)} ${mix(40, 202, fly) - Math.sin(f * Math.PI) * 60 - hop}) scale(-1.25 1.25) rotate(${t > 9 ? 5 * Math.sin((t - 9) * 5) : 0})`, opacity: f > 0 ? 1 : 0 });
  set("wing", { transform: f < 1 || hop ? `rotate(${40 * Math.sin(t * 42)} 6 -4)` : "" });
  set("legs", { opacity: f > 0.9 ? 1 : 0 });

  // Step back: the scene is a shot in an editor.
  const z = io(p(10.0, 10.9)), k = mix(1, 0.655, z);
  set("shot", { transform: `translate(${mix(0, (800 - 800 * k) / 2, z)} ${mix(0, 32, z)}) scale(${k})` });
  set("frame-rect", { rx: 26 * z });
  set("timeline", { transform: `translate(0 ${mix(190, 0, back(p(10.35, 11.05)))})` });
  document.querySelectorAll(".clip").forEach((n, i) => { const e = back(p(10.7 + i * 0.07, 11.15 + i * 0.07)); n.setAttribute("transform", `translate(${+n.dataset.x} 0) scale(${Math.max(0.001, e)} 1) translate(${-n.dataset.x} 0)`); });
  set("head", { transform: `translate(${mix(84, 700, p(11.1, 12.9))} 0)` });

  // Pine sweeps in with the round corner of the logo, the mark is put together, saffron rises and it begins again.
  const w = io(p(12.5, 13.1)), r = 260 * (1 - w);
  set("wipe", { d: `M${800 - 800 * w} 600V${r}A${r} ${r} 0 0 1 ${800 - 800 * w + r} 0H1100V600Z`, opacity: w > 0 ? 1 : 0 });
  const parts = $("mark").children, from = [[0, 16], [18, 0], [14, 12]];
  set("mark", { transform: "translate(316 216) scale(3.5)", opacity: t > 12.9 ? 1 : 0 });
  from.forEach(([dx, dy], i) => { const e = out(p(12.95 + i * 0.16, 13.55 + i * 0.16)); parts[i].setAttribute("transform", `translate(${dx * (1 - e)} ${dy * (1 - e)})`); parts[i].setAttribute("opacity", e); });
  const up = io(p(14.45, 14.98)) * 600;
  set("reset", { y: 600 - up, height: up });
}
