import { fileURLToPath, pathToFileURL } from "node:url";
import { C, bowl, bread, icon, ikat, teapot } from "./parts.mjs";

const esc = (s) => s.replace(/&/g, "&amp;");
const box = (x, y, w, h, css, inner = "") => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${css}">${inner}</div>`;

/** A real screenshot from public/images/work inside a browser window. `at` places it: [left, top, width]. */
const screenshot = (name) => pathToFileURL(fileURLToPath(new URL(`../../public/images/work/${name}.webp`, import.meta.url))).href;
const browser = (x, y, w, h, name, at) => box(x, y, w, h, "background:#fff;border-radius:12px;overflow:hidden", `<div style="height:36px;background:#e9e4da;display:flex;align-items:center;gap:7px;padding:0 14px"><i class="d"></i><i class="d"></i><i class="d"></i></div><div style="position:relative;height:${h - 36}px;overflow:hidden"><img src="${screenshot(name)}" style="position:absolute;left:${at[0]}px;top:${at[1]}px;width:${at[2]}px"></div>`);

/** One sample ad. `pot` places the teapot: [left, bottom, width]. */
function ad({ w, h, head, sub = "", btn = "", bg = C.saffron, ink = C.night, strip = 0.42, stripSide = "bottom", size = 34, pot, cup, colors, ground, pad = 22, cw = 92, ch = 148 }) {
  const vertical = stripSide === "bottom" || stripSide === "top";
  const sw = vertical ? w : Math.round(w * strip), sh = vertical ? Math.round(h * strip) : h;
  const pos = { bottom: "left:0;bottom:0", top: "left:0;top:0", right: "right:0;top:0", left: "left:0;top:0" }[stripSide];
  const textBox = { bottom: `left:${pad}px;right:${pad}px;top:${pad}px`, top: `left:${pad}px;right:${pad}px;bottom:${pad}px`, right: `left:${pad}px;top:${pad}px;bottom:${pad}px;width:${w - sw - pad * 1.6}px;display:flex;flex-direction:column;justify-content:center`, left: "" }[stripSide];
  return `<div class="ad" style="width:${w}px;height:${h}px;background:${bg};color:${ink}">
    <div style="position:absolute;${pos};width:${sw}px;height:${sh}px;overflow:hidden">${ikat(sw, sh, colors, ground, cw, ch)}</div>
    <div style="position:absolute;${textBox}"><b style="display:block;font-size:${size}px;line-height:1.02;letter-spacing:-.03em;font-weight:750">${esc(head)}</b>${sub ? `<span style="display:block;margin-top:${size * 0.28}px;font-size:${size * 0.48}px;font-weight:500">${esc(sub)}</span>` : ""}${btn ? `<span class="cta" style="margin-top:${size * 0.45}px;font-size:${Math.max(11, size * 0.42)}px;background:${ink};color:${bg}">${esc(btn)}</span>` : ""}</div>
    ${pot ? `<div style="position:absolute;left:${pot[0]}px;bottom:${pot[1]}px;width:${pot[2]}px">${teapot(pot[3], pot[4])}</div>` : ""}
    ${cup ? `<div style="position:absolute;left:${cup[0]}px;bottom:${cup[1]}px;width:${cup[2]}px">${bowl(cup[3], cup[4])}</div>` : ""}</div>`;
}

/* The pattern of the sample shop: madder red, so the blue teapot stands out on it. */
const shop = { colors: [C.white, C.crimson, C.saffron, C.white], ground: C.crimson };
const blue = { colors: [C.white, C.cobalt, C.crimson, C.white], ground: C.cobalt };
const red = { colors: [C.white, C.crimson, C.saffron, C.white], ground: C.crimson };
const teal = { colors: [C.white, C.turq, C.saffron, C.night], ground: C.turq };
const gold = { colors: [C.crimson, C.white, C.cobalt, C.saffron], ground: C.saffron };

export const pictures = {
  /* One customer: sees the ad, writes, gets an answer, becomes a request. */
  hero: { w: 640, h: 640, bg: C.cobalt, draw: (t) => `
    ${box(44, 44, 330, 500, "", ad({ w: 330, h: 500, head: t.head, sub: t.sub, bg: C.saffron, size: 48, strip: 0.34, pot: [16, 62, 262], colors: shop.colors, ground: shop.ground, cw: 82.5, ch: 170, pad: 26 }))}
    ${box(312, 172, 288, 372, `background:#fff;border-radius:20px;overflow:hidden`, `
      <div style="display:flex;gap:12px;align-items:center;padding:16px 18px;border-bottom:1px solid ${C.line}"><span class="ava">${bowl()}</span><span><b style="display:block;font-size:17px;line-height:1.2">${t.chatName}</b><span style="font-size:14px;color:${C.grey}">${t.chatStatus}</span></span></div>
      <div style="padding:18px;display:grid;gap:12px;font-size:17px;line-height:1.35">
        <p class="b in" style="width:220px">${t.q}</p><p class="b out" style="width:226px;justify-self:end">${t.a}</p></div>`)}
    ${box(248, 520, 352, 76, `background:${C.coral};border-radius:16px;display:flex;align-items:center;gap:16px;padding:0 22px;color:${C.ink}`, `${icon("bell", "i26")}<span style="line-height:1.25"><b style="display:block;font-size:19px">${t.lead}</b><span style="font-size:16px">${t.leadBody}</span></span>`)}` },

  /* Tea for two on a woven cloth, for the inquiry and about pages. No words, and the middle still works as a low strip on phones. */
  inquiry: { w: 800, h: 600, bg: C.saffron, draw: () => `
    ${box(0, 372, 800, 228, "overflow:hidden", ikat(800, 228, shop.colors, shop.ground, 100, 190))}
    ${box(196, 146, 392, 290, "", teapot())}
    ${box(38, 322, 178, 112, "", bowl(C.turq, "#0e6a64"))}
    ${box(590, 322, 178, 112, "", bowl())}` },

  smm: { w: 800, h: 600, bg: "#dfeae7", draw: (t) => {
    const W = 132, G = 14, X = (i) => 42 + i * (W + G);
    const cell = (i, y, h, kind, inner) => box(X(i), y, W, h, "", `<div class="tile" style="height:${h - 27}px">${inner}</div><span class="kind">${t.kinds[kind]}</span>`);
    const words = (s, bg, ink, size = 21) => `<div style="position:absolute;inset:0;background:${bg};color:${ink};padding:13px;font-weight:700;font-size:${size}px;line-height:1.08;letter-spacing:-.02em">${s}</div>`;
    const dots = `<div style="position:absolute;left:0;right:0;bottom:12px;display:flex;justify-content:center"><span style="display:flex;gap:6px;background:#fff;border-radius:99px;padding:6px 9px">${[C.crimson, "#cfd6d8", "#cfd6d8"].map((c) => `<i style="width:8px;height:8px;border-radius:50%;background:${c}"></i>`).join("")}</span></div>`;
    const full = (s, extra = "") => `<div style="position:absolute;inset:0;${extra}">${s}</div>`;
    return `${box(42, 34, 716, 44, "display:flex;justify-content:space-between;align-items:center;color:" + C.pine, `<b style="font-size:27px;letter-spacing:-.02em">${t.plan}</b>`)}
    ${t.days.map((d, i) => box(X(i), 94, W, 24, `font-size:16px;font-weight:600;color:${C.grey}`, d)).join("")}
    ${cell(0, 126, 204, "post", `${words(t.tip, C.saffron, C.night)}<div style="position:absolute;right:-12px;bottom:12px;width:112px">${teapot()}</div>`)}
    ${cell(1, 126, 262, "carousel", `${full(ikat(132, 235, red.colors, red.ground, 66, 118))}${dots}`)}
    ${cell(2, 126, 204, "post", `${full("", "background:" + C.turq)}<div style="position:absolute;left:-22px;top:62px;width:176px">${bread()}</div><div style="position:absolute;left:13px;top:12px;right:8px;color:#fff;font-weight:700;font-size:19px;line-height:1.08;letter-spacing:-.02em">${t.recipe}</div>`)}
    ${cell(3, 126, 262, "story", `${words(t.ask, C.cobalt, "#fff", 23)}<div style="position:absolute;left:18px;bottom:74px;width:96px">${bowl(C.turq, "#0e6a64")}</div><div style="position:absolute;left:18px;bottom:12px;width:96px">${bowl(C.crimson, "#7f1530")}</div>`)}
    ${cell(4, 126, 204, "post", words(t.news, C.cream, "#a01d3c", 18) + `<div style="position:absolute;left:0;right:0;bottom:0;height:78px;overflow:hidden">${ikat(132, 78, gold.colors, gold.ground, 44, 78)}</div>`)}
    ${cell(0, 344, 222, "story", `${full(ikat(132, 195, teal.colors, teal.ground, 66, 130))}`)}
    ${cell(1, 402, 164, "post", `${full("", "background:" + C.cream)}<div style="position:absolute;left:9px;top:26px;width:114px">${teapot(C.crimson, "#7f1530")}</div>`)}
    ${cell(2, 344, 222, "carousel", `${full("", "background:" + C.night)}<div style="position:absolute;left:14px;bottom:62px;width:104px">${bowl(C.saffron, "#c98a10")}</div>${dots}`)}
    ${cell(3, 402, 164, "post", words(t.box, C.coral, C.ink, 21) + `<div style="position:absolute;right:-26px;bottom:-14px;width:84px">${bread()}</div>`)}
    ${cell(4, 344, 222, "post", `${full("", "background:" + C.crimson)}<div style="position:absolute;left:12px;top:22px;width:108px">${teapot(C.saffron, "#c98a10")}</div><div style="position:absolute;left:26px;bottom:16px;width:80px">${bowl(C.saffron, "#c98a10")}</div>`)}`;
  } },

  ads: { w: 800, h: 600, bg: C.coral, draw: (t) => {
    const cap = (x, y, w, s) => box(x, y, w, 24, `font-size:17px;font-weight:600;color:${C.ink}`, s);
    const k = shop;
    return `${box(44, 44, 262, 468, "", ad({ w: 262, h: 468, head: t.head, sub: t.sub, btn: t.order, size: 42, strip: 0.3, pot: [4, 56, 216], cup: [178, 30, 78], cw: 65.5, ch: 140, ...k }))}${cap(44, 526, 262, t.formats[0])}
    ${box(338, 44, 254, 254, "", ad({ w: 254, h: 254, head: t.head, size: 30, strip: 0.3, pot: [58, 18, 182], cw: 63.5, ch: 76, ...k, pad: 20 }))}${cap(338, 310, 254, t.formats[1])}
    ${box(338, 366, 418, 146, "", ad({ w: 418, h: 146, head: t.head, btn: t.order, size: 25, strip: 0.46, stripSide: "right", pot: [236, 16, 160], cw: 64, ch: 104, ...k, pad: 20 }))}${cap(338, 526, 418, t.formats[2])}
    ${box(624, 44, 132, 254, "", ad({ w: 132, h: 254, head: "", strip: 1, cw: 66, ch: 127, ...k }))}`;
  } },

  /* A shop talking to companies: the ad in the feed and the form it opens. */
  b2b: { w: 800, h: 600, bg: C.cobalt, draw: (t) => { const b = t.b2b; return `
    ${box(44, 44, 440, 512, `background:#fff;border-radius:16px;overflow:hidden;color:${C.ink}`, `
      <div style="display:flex;gap:12px;align-items:center;height:74px;padding:0 20px"><span class="ava">${bowl()}</span><span><b style="display:block;font-size:19px;line-height:1.2">${t.chatName}</b><span style="font-size:15px;color:${C.grey}">${b.ad}</span></span></div>
      ${box(0, 74, 440, 336, "", `<div style="border-radius:0">${ad({ w: 440, h: 336, head: b.head, sub: b.sub, size: 40, strip: 0.3, pot: [214, 26, 214], cup: [30, 22, 108], cw: 73.4, ch: 101, ...shop, pad: 26 })}</div>`)}
      ${box(22, 430, 396, 62, "display:flex;align-items:center;justify-content:space-between;gap:16px", `<b style="font-size:21px;line-height:1.15;letter-spacing:-.01em">${b.line}</b><span style="flex:none;background:${C.night};color:#fff;border-radius:9px;padding:12px 18px 13px;font-size:18px;font-weight:650">${b.btn}</span>`)}`)}
    ${box(512, 116, 244, 368, `background:${C.cream};border-radius:16px;padding:24px 22px;color:${C.ink}`, `<b style="font-size:23px;line-height:1.1;letter-spacing:-.02em;display:block">${b.form}</b>
      ${b.fields.map(([k, v]) => `<span style="display:block;margin-top:16px;font-size:15px;color:${C.grey}">${k}</span><span style="display:block;margin-top:4px;background:#fff;border-radius:8px;padding:9px 12px 10px;font-size:17px;font-weight:600">${v}</span>`).join("")}
      <span style="position:absolute;left:22px;right:22px;bottom:24px;background:${C.coral};border-radius:9px;padding:12px 0 13px;text-align:center;font-size:18px;font-weight:650">${b.send}</span>`)}`; } },

  countries: { w: 800, h: 600, bg: C.cream, draw: (t) => [
      [C.saffron, C.night, shop, C.cobalt, C.night],
      [C.turq, "#fff", { colors: [C.white, C.night, C.turq, C.white], ground: C.night }, C.saffron, "#c98a10"],
      [C.crimson, "#fff", { colors: [C.crimson, C.white, C.saffron, C.crimson], ground: C.saffron }, C.night, "#0b1a4a"],
      [C.cobalt, "#fff", { colors: [C.white, C.crimson, C.saffron, C.white], ground: C.crimson }, C.saffron, "#c98a10"],
    ].map(([bg, ink, pat, pb, pd], i) => {
      const x = 44 + (i % 2) * 364, y = 40 + (i >> 1) * 272;
      return box(x, y, 348, 218, "", ad({ w: 348, h: 218, head: t.heads[i], btn: t.buttons[i], bg, ink, size: 31, strip: 0.36, stripSide: "right", pot: [172, 14, 168, pb, pd], cw: 62.5, ch: 109, ...pat, pad: 20 })) + box(x, y + 227, 348, 24, `font-size:17px;font-weight:600;color:${C.ink}`, t.countries[i]);
    }).join("") },

  email: { w: 800, h: 600, bg: C.cobalt, draw: (t) => `
    <svg style="position:absolute;inset:0" width="800" height="600"><path d="M64 96V478" stroke="${C.saffron}" stroke-width="4" stroke-linecap="round" fill="none"/></svg>
    ${t.mails.map(([d, s, b], i) => `${box(52, 88 + i * 168, 24, 24, `border-radius:50%;background:${C.saffron}`)}
      ${box(100, 54 + i * 168, 652, 146, `background:#fff;border-radius:16px;overflow:hidden;color:${C.ink}`, `
        <div style="position:absolute;left:0;top:0;bottom:0;width:104px;overflow:hidden">${ikat(104, 146, [[C.white, C.cobalt, C.crimson, C.white], red.colors, gold.colors][i], [C.cobalt, C.crimson, C.saffron][i], 52, 98)}</div>
        <div style="position:absolute;left:130px;right:24px;top:24px"><span style="font-size:16px;font-weight:600;color:${C.crimson}">${d}</span><b style="display:block;font-size:25px;letter-spacing:-.02em;line-height:1.2;margin-top:2px">${s}</b><span style="display:block;font-size:17.5px;color:${C.grey};margin-top:8px">${b}</span></div>
        ${i === 2 ? `<span style="position:absolute;right:20px;top:20px;background:${C.saffron};border-radius:99px;padding:5px 14px 6px 10px;font-weight:650;font-size:15px;display:flex;gap:6px;align-items:center">${icon("check", "i18")}${t.replied}</span>` : ""}`)}`).join("")}` },

  /* One message late in the evening: the assistant reads it and answers, and the work that follows is already done. */
  "ai-automation": { w: 800, h: 600, bg: C.deep, draw: (t) => { const f = t.flow, rows = [44, 200, 356], tone = [C.cream, C.saffron, C.coral];
    const note = (y, h, bg, ic, who, time, words, radius) => box(44, y, 336, h, `background:${bg};color:${C.ink};border-radius:${radius};padding:20px 24px`, `<span style="display:flex;align-items:center;gap:10px;font-size:18px;font-weight:650">${icon(ic, "i26")}${who}<span style="margin-left:auto;font-weight:500">${time}</span></span><p style="font-size:24.5px;line-height:1.42;margin-top:13px">${words}</p>`);
    const thread = (y, c, i) => `<path d="M380 ${392 + i * 12}C440 ${392 + i * 12} 396 ${y + 70} 452 ${y + 70}" stroke="${c}"/>`;
    return `${box(0, 540, 800, 60, "overflow:hidden", ikat(800, 60, shop.colors, shop.ground, 40, 60, 0))}
    <svg style="position:absolute;inset:0" width="800" height="600" fill="none" stroke-width="5" stroke-linecap="round"><path d="M196 230V300" stroke="#fff"/><path d="M212 230V300" stroke="${C.saffron}"/><path d="M228 230V300" stroke="${C.coral}"/>${rows.map((y, i) => thread(y, ["#fff", C.saffron, C.coral][i], i)).join("")}</svg>
    ${note(44, 194, "#fff", "chat", f.from, "23:40", f.message.replace(/\[(.*?)\]/g, `<mark style="background:${C.saffron};border-radius:5px;padding:1px 5px 2px;margin:0 -2px;color:inherit">$1</mark>`), "20px 20px 20px 5px")}
    ${note(294, 202, C.saffron, "spark", f.ai, "23:41", f.answer, "20px 20px 5px 20px")}
    ${rows.map((y, i) => box(452, y, 304, 140, "background:#fff;border-radius:18px;display:flex;align-items:center;gap:16px;padding:0 18px", `<span style="flex:none;width:76px;height:76px;border-radius:14px;background:${tone[i]};color:${C.ink};display:grid;place-items:center;position:relative">${i ? icon(["", "doc", "bell"][i], "i40") : `<span style="width:66px;display:block">${teapot()}</span>`}<span style="position:absolute;right:-9px;bottom:-9px;width:32px;height:32px;border-radius:50%;background:${C.turq};border:3px solid #fff;color:#fff;display:grid;place-items:center"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></span></span><span style="color:${C.ink}"><b style="display:block;font-size:22px;line-height:1.15;letter-spacing:-.01em">${f.done[i][0]}</b><span style="display:block;margin-top:6px;font-size:18px;line-height:1.25;color:${C.grey}">${f.done[i][1]}</span></span>`)).join("")}`; } },

  /* A short film being put together: the shot, and the strip of scenes under it. */
  video: { w: 800, h: 600, bg: C.cobalt, draw: (t) => { const v = t.video, row = (y, name, clips) => box(26, y, 92, 38, "display:flex;align-items:center;font-size:16px;font-weight:600;color:#c9d4f2", name) + clips.map(([x, w, bg, s = "", ink = C.ink]) => box(x, y, w, 38, `background:${bg};border-radius:8px;overflow:hidden;padding:0 12px;display:flex;align-items:center;font-size:15px;font-weight:600;color:${ink};white-space:nowrap`, s)).join(""); return `
    ${box(150, 36, 500, 330, `background:${C.saffron};border-radius:18px;overflow:hidden`, `
      ${box(155, 58, 250, 250, "border-radius:50%;background:#ffd67c")}
      ${box(0, 218, 500, 112, "overflow:hidden", ikat(500, 112, shop.colors, shop.ground, 62.5, 112))}
      ${box(120, 74, 250, 185, "", teapot())}${box(26, 190, 112, 70, "", bowl(C.turq, "#0e6a64"))}${box(366, 190, 112, 70, "", bowl())}`)}
    ${box(360, 161, 80, 80, `background:#fff;border-radius:50%;display:grid;place-items:center`, `<svg viewBox="0 0 24 24" width="38" height="38"><path d="M8 5.200v13.600L19 12Z" fill="${C.pine}" stroke="${C.pine}" stroke-width="2" stroke-linejoin="round"/></svg>`)}
    ${box(44, 396, 712, 168, `background:${C.night};border-radius:16px`, `
      ${row(18, v.rows[0], [[124, 176, C.saffron, v.scenes[0]], [308, 176, C.coral, v.scenes[1]], [492, 198, C.saffron, v.scenes[2]]])}
      ${row(65, v.rows[1], [[186, 214, C.turq, v.words[0], "#fff"], [460, 180, C.turq, v.words[1], "#fff"]])}
      ${row(112, v.rows[2], [])}${box(124, 112, 566, 38, "border-radius:8px;overflow:hidden", ikat(566, 38, shop.colors, shop.ground, 37.7, 60))}
      ${box(396, 6, 3, 156, "background:#fff;border-radius:2px")}${box(388, 2, 19, 15, "background:#fff;border-radius:4px 4px 9px 9px")}`)}`; } },

  journey: { w: 800, h: 600, bg: "#dfeae7", draw: (t) => {
    const col = [C.crimson, C.cobalt, C.turq], X = [330, 506, 682], Y = [196, 326, 456], j = t.journey;
    return `<svg style="position:absolute;inset:0" width="800" height="600" fill="none" stroke-width="16" stroke-linecap="round" stroke-linejoin="round">
      ${X.map((x) => `<path d="M${x} 136V516" stroke="#fff" stroke-width="2.5"/>`).join("")}
      <path d="M78 312H132C190 312 176 196 236 196H734" stroke="${col[0]}"/><path d="M78 326H734" stroke="${col[1]}"/><path d="M78 340H132C190 340 176 456 236 456H734" stroke="${col[2]}"/>
      ${Y.map((y, r) => X.map((x) => `<circle cx="${x}" cy="${y}" r="17" fill="#fff" stroke="${col[r]}" stroke-width="7"/>`).join("")).join("")}
      <rect x="48" y="294" width="52" height="64" rx="26" fill="#fff" stroke="${C.ink}" stroke-width="7"/></svg>
    ${box(40, 228, 110, 50, `font-size:20px;font-weight:700;line-height:1.1`, j.all)}
    ${j.stages.map((s, i) => box(X[i] - 90, 92, 180, 30, `font-size:20px;font-weight:700;text-align:center`, s)).join("")}
    ${j.segs.map((s, i) => box(214, Y[i] - 47, 130, 28, `font-size:18px;font-weight:600;color:${["#a01d3c", C.cobalt, "#0d6f68"][i]}`, s)).join("")}`;
  } },

  funnel: { w: 800, h: 600, bg: C.saffron, draw: (t) => {
    const b = t.board, W = 226, tone = ["#fff", "#fff", C.night], ink = [C.ink, C.ink, "#fff"];
    return b.cols.map((c, i) => { const x = 44 + i * (W + 17); return box(x, 48, W, 34, "font-size:23px;font-weight:700;letter-spacing:-.02em;color:" + C.night, c) + box(x, 92, W, 5, `background:${C.night}`) +
      b.cards[i].map((s, k) => box(x, 116 + k * 142, W, 126, `background:${tone[i]};color:${ink[i]};border-radius:12px;padding:18px`, `<b style="font-size:20px;line-height:1.15;letter-spacing:-.01em;display:block">${s}</b><span style="position:absolute;left:18px;bottom:16px;font-size:16px;display:flex;gap:8px;align-items:center;${i === 2 ? "" : `color:${C.grey}`}">${icon(i === 2 ? "phone" : (k + i) % 2 ? "chat" : "mail", "i20")}${i === 2 ? b.call : b.via[(k + i) % 2]}</span>`)).join(""); }).join("") +
      box(44 + 2 * (W + 17), 258, W, 294, "overflow:hidden;border-radius:12px", ikat(W, 294, [C.white, C.cobalt, C.crimson, C.white], C.cobalt, 75.3, 147)) + box(44 + W + 17, 400, W, 152, "overflow:hidden;border-radius:12px", ikat(W, 152, red.colors, red.ground, 75.3, 76));
  } },

  ai: { w: 800, h: 600, bg: C.turq, draw: (t) => { const a = t.ai, bar = (w) => `<i style="display:block;height:9px;border-radius:3px;background:#dbe3e8;margin-top:12px;width:${w}%"></i>`; return `
    ${box(44, 44, 330, 512, `background:#fff;border-radius:6px;padding:30px 30px;color:${C.ink}`, `<span style="display:flex;gap:9px;align-items:center;font-size:16px;font-weight:600;color:${C.grey}">${icon("doc", "i20")}${a.file}</span><div style="margin-top:20px">${bar(100)}${bar(92)}${bar(97)}${bar(60)}</div>
      <b style="display:block;font-size:20px;margin-top:30px">${a.h}</b><p style="font-size:19px;line-height:1.45;margin-top:10px"><mark>${a.marked}</mark></p><div style="margin-top:22px">${bar(96)}${bar(100)}${bar(88)}${bar(94)}${bar(42)}</div>`)}
    ${box(402, 92, 354, 420, "display:grid;gap:16px;align-content:center;font-size:20px;line-height:1.35", `<p class="b" style="background:${C.night};color:#fff;border-radius:18px 18px 4px 18px;padding:18px 20px;margin-left:34px">${a.q}</p><p class="b" style="background:#fff;color:${C.ink};border-radius:18px 18px 18px 4px;padding:18px 20px">${a.a}<span style="display:inline-block;margin-top:14px;background:${C.saffron};border-radius:7px;padding:6px 11px 7px;font-size:16px;font-weight:600">${a.src}</span></p>`)}`; } },

  /* Two real products. The sections listed next to the sign-in screen are drawn. */
  nexium: { w: 800, h: 600, bg: C.coral, draw: () => browser(44, 60, 712, 481, "nexium", [0, 0, 712]) },
  anoosh: { w: 800, h: 600, bg: C.turq, draw: (t) => browser(44, 60, 456, 480, "anoosh", [-384, -160, 1224]) +
    t.erp.map((s, i) => box(524, 60 + i * 97.500, 232, 90, `background:#fff;border-radius:12px;color:${C.ink};display:flex;align-items:center;gap:14px;padding:0 18px;font-size:19px;line-height:1.15;font-weight:650`, `<span style="color:${C.pine};display:flex">${icon(["doc", "cart", "box", "table", "swap"][i], "i26")}</span>${s}`)).join("") },

  web: { w: 800, h: 600, bg: C.crimson, draw: (t) => { const w = t.web; return `
    ${box(44, 60, 640, 480, "background:#fff;border-radius:12px;overflow:hidden;color:" + C.night, `
      <div style="height:38px;background:#e9e4da;display:flex;align-items:center;gap:7px;padding:0 14px"><i class="d"></i><i class="d"></i><i class="d"></i><span style="margin-left:12px;background:#fff;border-radius:6px;font-size:13px;padding:3px 14px;color:${C.grey}">${w.url}</span></div>
      <div style="display:flex;justify-content:space-between;padding:14px 26px;font-size:15px;font-weight:600"><span>${t.chatName}</span><span style="display:flex;gap:20px">${w.menu.map((m) => `<span>${m}</span>`).join("")}</span></div>
      <div style="position:relative;height:234px;background:${C.saffron};overflow:hidden"><div style="position:absolute;right:0;top:0;width:250px;height:234px">${ikat(250, 234, blue.colors.map((c) => (c === C.cobalt ? C.turq : c === C.crimson ? C.night : c)), C.turq, 83.4, 117)}</div><div style="position:absolute;left:26px;top:34px;width:300px"><b style="font-size:38px;line-height:1.02;letter-spacing:-.03em;display:block">${w.h}</b><span style="display:block;margin-top:12px;font-size:16px">${w.p}</span><span class="cta" style="margin-top:16px;font-size:15px;background:${C.night};color:#fff">${t.order}</span></div><div style="position:absolute;right:92px;bottom:12px;width:226px">${teapot()}</div></div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding:18px 26px">${[teapot(C.crimson, "#7f1530"), bowl(C.turq, "#0e6a64"), bread()].map((g, i) => `<span style="font-size:15px;font-weight:600"><span style="height:92px;background:${C.cream};border-radius:8px;display:grid;place-items:center;margin-bottom:7px"><span style="width:${[92, 82, 74][i]}px;display:block">${g}</span></span>${w.items[i]}</span>`).join("")}</div>`)}
    ${box(566, 168, 196, 396, `background:#fff;border:7px solid ${C.ink};border-radius:30px;overflow:hidden;color:${C.night}`, `<div style="position:absolute;inset:0;background:${C.saffron}"></div><div style="position:absolute;left:18px;right:12px;top:26px"><span style="font-size:12.5px;font-weight:600">${t.chatName}</span><b style="display:block;margin-top:16px;font-size:27px;line-height:1.02;letter-spacing:-.03em">${w.h}</b><span class="cta" style="margin-top:14px;font-size:13px;background:${C.night};color:#fff">${t.order}</span></div><div style="position:absolute;left:0;right:0;bottom:0;height:128px;overflow:hidden">${ikat(182, 128, [C.white, C.turq, C.night, C.white], C.turq, 60.7, 128)}</div><div style="position:absolute;left:12px;bottom:36px;width:160px">${teapot()}</div>`)}`; } },

  reminders: { w: 800, h: 600, bg: "#f6d9cc", draw: (t) => { const r = t.rem, tone = [C.saffron, C.coral, C.crimson]; return `
    ${box(48, 46, 704, 40, `font-size:27px;font-weight:700;letter-spacing:-.02em;color:${C.ink}`, r.t)}
    ${r.rows.map(([n, d], i) => { const y = 112 + i * 150; return `${box(48, y, 312, 122, `background:#fff;border-radius:14px;padding:0 24px;display:flex;flex-direction:column;justify-content:center`, `<b style="font-size:22px;display:block">${n}</b><span style="font-size:18px;color:${C.grey}">${r.cols[1]}: ${d}</span>`)}
      <svg style="position:absolute;left:360px;top:${y + 50}px" width="80" height="22"><path d="M8 11H62M54 3L64 11L54 19" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
      ${box(440, y, 312, 122, `background:${tone[i]};color:${i === 2 ? "#fff" : C.ink};border-radius:14px;display:flex;align-items:center;gap:18px;padding:0 24px`, `${icon(i === 2 ? "phone" : "mail", "i40")}<b style="font-size:21px;line-height:1.2">${r.letters[i]}</b>`)}`; }).join("")}`; } },

};

/** Social sharing card, 1200 by 630. */
export const og = (t, logo) => `<div style="position:absolute;inset:0;background:${C.pine};color:#fff">
  <div style="position:absolute;left:64px;top:60px;width:600px;height:510px;display:flex;flex-direction:column;justify-content:space-between"><img src="${logo}" style="height:58px;align-self:flex-start"><b style="font-size:58px;line-height:1.08;letter-spacing:-.025em;font-weight:650">${t.og}</b><span style="font-size:26px;color:#cfe0dc">famifex.com</span></div>
  <div style="position:absolute;right:0;top:0;width:470px;height:630px;overflow:hidden">${ad({ w: 470, h: 630, head: t.head, sub: t.sub, size: 62, strip: 0.32, pot: [40, 62, 350], ...shop, cw: 94, ch: 201, pad: 40 })}</div></div>`;

export const css = `*{margin:0;box-sizing:border-box}body{font-family:Onest;color:${C.ink};-webkit-font-smoothing:antialiased}svg{display:block}.pic{position:relative;overflow:hidden}
.teapot,.bowl,.bread,.ikat{width:100%;height:auto}.ikat{height:100%}.ad{position:relative;overflow:hidden;border-radius:6px}.cta{display:inline-block;padding:.5em 1em .56em;border-radius:.45em;font-weight:650;line-height:1.1;align-self:flex-start}
.ic{flex-shrink:0;width:24px;height:24px}.i18{width:18px;height:18px}.i20{width:20px;height:20px}.i26{width:26px;height:26px}.i40{width:40px;height:40px}
.ava{width:46px;height:46px;border-radius:50%;background:${C.saffron};display:grid;place-items:center;padding:7px}.b.in{background:${C.tint};border-radius:16px 16px 16px 4px;padding:12px 15px}.b.out{background:${C.pine};color:#fff;border-radius:16px 16px 4px 16px;padding:12px 15px}
.tile{position:relative;overflow:hidden;border-radius:8px}.kind{display:block;margin-top:5px;font-size:14.5px;line-height:20px;color:${C.grey}}
.node{display:grid;place-items:center;width:86px;height:86px;margin:0 auto;border-radius:18px;background:#fff;color:${C.pine};position:relative}mark{background:${C.saffron};color:inherit;padding:2px 0;box-decoration-break:clone;-webkit-box-decoration-break:clone}.d{width:10px;height:10px;border-radius:50%;background:#c9c0ae}`;
