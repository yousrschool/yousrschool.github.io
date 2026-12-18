// Everything that is drawn: clip art, number pictures, letters, the sun. Returns HTML/SVG strings.
import { ICON_ID, SHAPES } from "./assets.js";

export const C = { paper: "#FFF8EE", ink: "#3E2F6E", soft: "#62578A", line: "#E8E0EC", blue: "#2F7FE0", blue7: "#0B55A8", blue1: "#E1EEFF", blue5: "#F2F7FE", coral: "#FF6B8B", coral7: "#C83A5E", coral1: "#FFE4EA", coral5: "#FFF4F6", sun: "#FFC23D", sun1: "#FFF0C9", green: "#35B779", green7: "#00804F", green1: "#D7F6E3", plum3: "#9C8FC4", plum1: "#ECE8F6", wood: "#F2C27B", wood7: "#C98F45" };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
export const icon = (n, cls = "ic") => `<svg class="${cls}" viewBox="0 0 32 32" aria-hidden="true"><use href="#i${ICON_ID[n]}"/></svg>`;
const at = (n, x, y, s, extra = "") => `<use href="#i${ICON_ID[n]}" x="${x}" y="${y}" width="${s}" height="${s}" ${extra}/>`;
export const shape = (name, color, cls = "shp") => `<svg class="${cls}" viewBox="0 0 100 100"><g fill="${color}" stroke="${color}" stroke-width="0">${SHAPES[name]}</g></svg>`;
const svg = (w, h, g, cls = "") => `<svg class="sv ${cls}" viewBox="0 0 ${w} ${h}" style="--r:${w / h};--w:${w}">${g}</svg>`;
const txt = (x, y, t, { s = 12, f = C.ink, font = "Fredoka", w = 600, a = "middle" } = {}) => `<text x="${x}" y="${y}" font-family="${font}, 'Baloo Bhaijaan 2'" font-size="${s}" font-weight="${w}" fill="${f}" text-anchor="${a}">${esc(t)}</text>`;
export const ltr = (s) => `<bdi dir="ltr" class="nm">${esc(s)}</bdi>`;
/** Equation with boxes: □ becomes an answer box. */
export const equation = (s, val = "", cls = "") => `<div class="eq ${cls}" dir="${/ (سم|دج|سا|د)(?= |$)/.test(s) ? "rtl" : "ltr"}">${esc(s).replace(/ (سم|دج|سا|د)(?= |$)/g, ' <span class="cm">$1</span>').replace(/□/g, `<i class="box">${val}</i>`)}</div>`;
/** Word made of pieces; gap = index replaced by a box. Pieces carry their own tatweel, so they look joined in every browser. */
const pieces = (seg, gap = -1) => `<span class="pcs">${seg.map((s, i) => (i === gap ? `<i class="box ar"></i>` : s)).join("")}</span>`;

const size = (n) => (n <= 1 ? "n1" : n <= 3 ? "n3" : n <= 4 ? "n4" : n <= 6 ? "n6" : "n10");
const set = (n, i, cls = "") => `<div class="set ${size(n)} ${cls}">${Array.from({ length: n }, () => icon(i, "ic cnt")).join("")}</div>`;
const tenF = (n, color = C.coral) => svg(210, 90, Array.from({ length: 10 }, (_, k) => { const x = 5 + (k % 5) * 40, y = 5 + Math.floor(k / 5) * 40; return `<rect x="${x}" y="${y}" width="40" height="40" fill="#fff" stroke="${C.plum3}" stroke-width="2"/>${k < n ? `<circle class="cnt" cx="${x + 20}" cy="${y + 20}" r="13.5" fill="${color}"/>` : ""}`; }).join(""), "ten");

function pos(s) {
  const crate = (x, y, w, h, open) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${open ? "#E0A95C" : C.wood}" stroke="${C.wood7}" stroke-width="2"/>`;
  const slats = (x, y, w, h) => `<path d="M${x} ${y + h / 3}h${w}M${x} ${y + (2 * h) / 3}h${w}" stroke="${C.wood7}" stroke-width="1.5"/>`;
  const floor = `<path d="M6 92h128" stroke="${C.line}" stroke-width="4" stroke-linecap="round"/>`;
  const table = `<path d="M22 44h96" stroke="${C.wood7}" stroke-width="7" stroke-linecap="round"/><path d="M34 47v44M106 47v44" stroke="${C.wood}" stroke-width="7" stroke-linecap="round"/>`;
  const g = {
    on: crate(42, 54, 56, 38) + slats(42, 54, 56, 38) + at(s.i, 49, 12, 42),
    inside: crate(34, 32, 72, 60, 1) + at(s.i, 48, 26, 44) + `<rect x="34" y="60" width="72" height="32" rx="3" fill="${C.wood}" stroke="${C.wood7}" stroke-width="2"/>` + slats(34, 60, 72, 32),
    between: crate(6, 54, 40, 38) + slats(6, 54, 40, 38) + crate(94, 54, 40, 38) + slats(94, 54, 40, 38) + at(s.i, 49, 49, 42),
    under: table + at(s.i, 50, 51, 40), above: table + at(s.i, 50, 2, 40),
  }[s.at];
  return svg(140, 98, floor + g, "pos");
}

const COL = { blue: C.blue, coral: C.coral, sun: C.sun, green: C.green };
export function bar({ l, c, kind }, full = true) {
  const col = COL[c] || c, w = 100, h = 12;
  const g = kind === "ribbon" ? `<path d="M1 2H${l}l-4 4 4 4H1z" fill="${col}"/>` : `<rect x="1" y="2" width="5" height="8" rx="2" fill="${C.coral1}" stroke="${C.ink}" stroke-width=".5"/><rect x="6" y="2" width="${l - 14}" height="8" fill="${col}"/><path d="M6 4.7h${l - 14}M6 7.4h${l - 14}" stroke="#fff" stroke-opacity=".35" stroke-width=".7"/><path d="M${l - 8} 2l8 4-8 4z" fill="#FBE3C0"/><path d="M${l - 2.6} 4.7l2.6 1.3-2.6 1.3z" fill="${C.ink}"/>`;
  return `<svg class="bar" viewBox="0 0 ${w} ${h}">${g}</svg>`;
}

function blocks(t, u) { // tens rods + unit cubes
  const c = 9, g = []; let x = 4;
  const cube = (a, b, col) => `<rect x="${a}" y="${b}" width="${c}" height="${c}" rx="1.4" fill="${col}" stroke="#fff" stroke-width="1"/>`;
  for (let i = 0; i < t; i++) { for (let k = 0; k < 10; k++) g.push(cube(x, 4 + k * c, C.blue)); x += c + 5; }
  if (t) x += 5;
  for (let i = 0; i < u; i++) g.push(cube(x + (i % 3) * (c + 3), 4 + (9 - Math.floor(i / 3)) * c - Math.floor(i / 3) * 3, C.coral));
  return svg(x + (u ? 3 * (c + 3) : 0) + 2, 98, g.join(""), "blk");
}

const POLY = { tri: "M50 12L90 86H10z", quad: "M18 24L84 14 92 78 30 90z", pent: "M50 8L92 40 76 90H24L8 40z", rect: "M8 26H92V76H8z", hex: "M28 12H72L94 50 72 88H28L6 50z", circle: "M50 10a40 40 0 1 0 .1 0z", open: "M16 80L26 20 74 14 88 62", curve: "M14 74C10 20 60 6 88 30 C104 60 60 60 66 84z", drop: "M50 8C70 40 84 52 84 66a34 26 0 0 1-68 0C16 52 30 40 50 8z" };
const poly = (p) => svg(100, 100, `<path d="${POLY[p]}" fill="${p === "open" ? "none" : C.sun1}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="${["curve", "circle", "drop"].includes(p) ? "round" : "miter"}" stroke-linecap="round"/>`, "pl");

const LET = ["أ", "ب", "ج", "د", "ه"];
function grid(s) { // letters on the columns (right to left), numbers on the rows (bottom to top)
  const c = 40, w = s.cols * c, h = s.rows * c, X = (k) => w - (k + 1) * c + 4, Y = (r) => h - (r + 1) * c + 4; let g = "";
  for (let a = 0; a < s.cols; a++) for (let b = 0; b < s.rows; b++) g += `<rect x="${X(a)}" y="${Y(b)}" width="${c}" height="${c}" fill="#fff" stroke="${C.plum3}" stroke-width="1.6"/>`;
  for (let a = 0; a < s.cols; a++) g += txt(X(a) + c / 2, h + 26, LET[a], { font: "Baloo Bhaijaan 2", s: 19, w: 700, f: C.blue7 });
  for (let b = 0; b < s.rows; b++) g += txt(w + 18, Y(b) + c / 2 + 6, b + 1, { s: 17, f: C.coral7 });
  s.items.forEach((e) => (g += at(e.i, X(e.at[0]) + 6, Y(e.at[1]) + 6, c - 12)));
  return `<div class="grd">${svg(w + 32, h + 34, g, "gridv")}${s.ask ? `<b class="ask">${s.ask}</b>` : ""}${s.askI ? icon(s.askI, "ic askI") : ""}</div>`;
}

function ruler(n, kind, c) {
  const cm = 22, max = 14, w = max * cm + 24; let g = `<g transform="translate(12 4) scale(1 1.9)">`;
  const l = n * cm, col = COL[c];
  g += kind === "ribbon" ? `<rect x="0" y="1" width="${l}" height="9" fill="${col}"/>` : `<rect x="0" y="1" width="${l - 16}" height="9" rx="1" fill="${col}"/><path d="M${l - 16} 1L${l} 5.5 ${l - 16} 10z" fill="#FBE3C0"/><path d="M${l - 5} 4l5 1.5-5 1.5z" fill="${C.ink}"/>`;
  g += `</g><rect x="2" y="30" width="${w - 4}" height="36" rx="5" fill="${C.sun1}" stroke="${C.sun}" stroke-width="2"/>`;
  for (let k = 0; k <= max; k++) g += `<path d="M${12 + k * cm} 30v12" stroke="${C.ink}" stroke-width="1.6"/>` + (k < max ? `<path d="M${12 + (k + 0.5) * cm} 30v7" stroke="${C.ink}" stroke-width="1"/>` : "") + txt(12 + k * cm, 58, k, { s: 13 });
  g += `<path d="M${12 + l} 24v10" stroke="${C.coral7}" stroke-width="1.6" stroke-dasharray="2 2"/>`;
  return svg(w, 70, g, "rul");
}

function numLine(s) {
  const n = s.to - s.from, st = 34, w = n * st + 40, X = (v) => 20 + (v - s.from) * st; let g = `<path d="M12 40H${w - 8}" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`;
  for (let v = s.from; v <= s.to; v++) g += `<path d="M${X(v)} 33v14" stroke="${C.ink}" stroke-width="2.4"/>` + txt(X(v), 66, v, { s: 15, f: v === s.at ? C.blue7 : v === s.to && s.jump === undefined ? C.coral7 : C.ink });
  if (s.at !== undefined) { const j = s.jump ?? s.to - s.at, d = Math.sign(j); for (let k = 0, v = s.at; k < Math.abs(j); k++, v += d) g += `<path d="M${X(v)} 30Q${X(v + d / 2)} 8 ${X(v + d)} 30" fill="none" stroke="${C.coral}" stroke-width="3" stroke-linecap="round"/>`; g += `<circle cx="${X(s.at)}" cy="40" r="6" fill="${C.blue}"/>`; }
  return svg(w, 74, g, "nl");
}

/** Bundles of ten sticks and loose sticks, as in the pupil book. */
function sticks(t, u) {
  const g = [], st = (x, y = 4, h = 52) => `<rect x="${x}" y="${y}" width="4.6" height="${h}" rx="2" fill="${C.wood}" stroke="${C.wood7}" stroke-width=".8"/>`; let x = 4, y = 0, w = 0;
  for (let i = 0; i < t; i++) { if (i === 5) { w = x; x = 4; y = 62; } for (let k = 0; k < 10; k++) g.push(st(x + k * 5, y + 4)); g.push(`<rect x="${x - 3}" y="${y + 22}" width="56" height="15" rx="6" fill="${C.coral}"/>`); x += 62; }
  for (let i = 0; i < u; i++) { g.push(`<g class="cnt">${st(x + 4, y + 4)}</g>`); x += 11; }
  return svg(Math.max(w, x + 8, 60), y + 62, g.join(""), "stk");
}
const GC = ["blue", "coral", "sun", "green"];
/** 4 × 4 board: a colour above each column, a number beside each row. */
function gridc(s) {
  const c = 42, n = 4, o = 30; let g = "";
  for (let a = 0; a < n; a++) { g += `<circle cx="${o + a * c + c / 2}" cy="13" r="10" fill="${COL[GC[a]]}"/>` + txt(o + n * c + 16, o + a * c + c / 2 + 6, a + 1, { s: 18 }); for (let b = 0; b < n; b++) g += `<rect x="${o + a * c}" y="${o + b * c}" width="${c}" height="${c}" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/>`; }
  s.items.forEach((e) => (g += at(e.i, o + e.at[0] * c + 6, o + e.at[1] * c + 6, c - 12)));
  return `<div class="grd">${svg(o + n * c + 32, o + n * c + 4, g, "gridv")}${s.ask ? cell(s.ask) : ""}${s.askI ? icon(s.askI, "ic askI") : ""}${s.arr ? `<div class="arrs">${s.arr.map((a, i) => `<span class="nm"><small>${i + 1}</small>${{ l: "←", r: "→", u: "↑", d: "↓" }[a]}</span>`).join("")}</div>` : ""}</div>`;
}
const cell = ([c, r]) => `<span class="cell"><i style="background:${COL[GC[c]]}"></i><b class="nm">${r + 1}</b></span>`;
/** Analogue clock. */
export function clock(h, m = 0, sec = false) {
  const P = (a, r) => [60 + Math.sin(a) * r, 60 - Math.cos(a) * r].map((v) => v.toFixed(1)).join(" "), T = Math.PI * 2; let g = `<circle cx="60" cy="60" r="55" fill="#fff" stroke="${C.ink}" stroke-width="4"/>`;
  for (let k = 1; k <= 12; k++) { const a = (k / 12) * T; g += `<path d="M${P(a, 51)}L${P(a, 46)}" stroke="${C.ink}" stroke-width="2"/>`; const [x, y] = P(a, 37).split(" "); g += txt(x, +y + 4.6, k, { s: 13 }); }
  const H = ((h % 12) + m / 60) / 12 * T, M = (m / 60) * T;
  return svg(120, 120, g + `<path d="M60 60L${P(H, 22)}" stroke="${C.coral7}" stroke-width="5.5" stroke-linecap="round"/><path d="M60 60L${P(M, 33)}" stroke="${C.blue7}" stroke-width="3.6" stroke-linecap="round"/><circle cx="60" cy="60" r="4.5" fill="${C.ink}"/>`, "clk");
}
const LN = { straight: "M10 50H130", up: "M14 76L126 24", curve: "M10 60C40 4 90 100 130 36", zig: "M10 70L44 26 74 70 104 26 130 62", wave: "M10 50q15-34 30 0t30 0 30 0 30 0" };
const tile = (o) => (o.i ? icon(o.i) : o.s ? scene(o.s) : `<span>${o.x}</span>`);
/** Column sum: the order in which the child writes the digits. r0 = ones of the result, c1 = ten carried over… */
export const colSteps = (q) => {
  const D = String(q.r).length, d = (v, k) => Math.floor(v / 10 ** k) % 10, out = []; let c = 0;
  for (let k = 0; k < D; k++) { const t = q.op === "−" ? d(q.a, k) - d(q.b, k) : d(q.a, k) + d(q.b, k) + c; out.push({ at: "r" + k, v: String(t % 10) }); c = t > 9 ? 1 : 0; if (c && k < D - 1) out.push({ at: "c" + (k + 1), v: "1" }); }
  return out;
};
export const colAdd = (s, val = {}, act = "") => {
  const D = Math.max(2, ...[s.a, s.b, s.r].map((n) => String(n).length)), K = Array.from({ length: D }, (_, i) => D - 1 - i), dig = (n) => K.map((k) => [k, n >= 10 ** k || k === 0 ? Math.floor(n / 10 ** k) % 10 : ""]);
  const carry = s.op !== "−" && colSteps(s).some((e) => e.at[0] === "c"), H = ["آ", "ع", "م"], col = (k) => D - k + 1;
  return `<div class="cola d${D}" dir="ltr">${K.map((k) => `<span class="h u${k}" style="grid-area:1/${col(k)}">${H[k]}</span>`).join("")}${carry ? K.filter((k) => k).map((k) => `<i class="box cy ${act === "c" + k ? "on" : ""}" style="grid-area:2/${col(k)}">${val["c" + k] || ""}</i>`).join("") : ""}${dig(s.a).map(([k, v]) => `<b class="u${k}" style="grid-area:3/${col(k)}">${v}</b>`).join("")}<i class="op" style="grid-area:4/1">${s.op || "+"}</i>${dig(s.b).map(([k, v]) => `<b class="u${k}" style="grid-area:4/${col(k)}">${v}</b>`).join("")}<hr style="grid-area:5/1/6/${D + 2}">${K.map((k) => `<i class="box ${act === "r" + k ? "on" : ""}" style="grid-area:6/${col(k)}">${val["r" + k] || ""}</i>`).join("")}</div>`;
};
const colDone = (s) => Object.fromEntries(colSteps(s).map((e) => [e.at, e.v]));

/** Hundreds (plates of 100), tens (rods) and ones (cubes). */
function blocks3(h, t, u) {
  const g = []; let x = 4; const S = 62, m = S / 10;
  for (let i = 0; i < h; i++) { const px = 4 + (i % 5) * (S + 8), py = 4 + Math.floor(i / 5) * (S + 8); let l = ""; for (let k = 1; k < 10; k++) l += `M${px + k * m} ${py}v${S}M${px} ${py + k * m}h${S}`; g.push(`<rect x="${px}" y="${py}" width="${S}" height="${S}" fill="#CFE2FA" stroke="${C.blue7}" stroke-width="1.6"/><path d="${l}" stroke="${C.blue}" stroke-width=".6"/>`); x = Math.max(x, px + S + 14); }
  for (let i = 0; i < t; i++) { let l = ""; for (let k = 1; k < 10; k++) l += `M${x} ${4 + k * m}h9`; g.push(`<rect x="${x}" y="4" width="9" height="${S}" fill="${C.sun}" stroke="${C.ink}" stroke-width="1"/><path d="${l}" stroke="${C.ink}" stroke-width=".5"/>`); x += 14; }
  x += 4; for (let i = 0; i < u; i++) g.push(`<rect x="${x + Math.floor(i / 5) * 14}" y="${4 + (i % 5) * 13}" width="10" height="10" fill="${C.coral}" stroke="${C.ink}" stroke-width="1"/>`);
  return svg(x + Math.ceil(u / 5) * 14 + 4, h > 5 ? 2 * S + 18 : S + 8, g.join(""), "blk3");
}
/** Angle with its corner point; deg = opening, rot = turn. */
function angle(deg, rot) { const P = (a, r) => [60 + Math.cos(a) * r, 60 - Math.sin(a) * r], T = Math.PI / 180, a = P(rot * T, 46), b = P((rot + deg) * T, 46), mx = (a[0] + b[0] + 60) / 3 - 60, my = (a[1] + b[1] + 60) / 3 - 60, f = ([x, y]) => `${(x - mx).toFixed(1)} ${(y - my).toFixed(1)}`; return svg(120, 120, `<path d="M${f(a)}L${f([60, 60])} ${f(b)}" fill="none" stroke="${C.blue7}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${(60 - mx).toFixed(1)}" cy="${(60 - my).toFixed(1)}" r="6" fill="${C.coral}"/>`, "ang"); }
/** Coins and notes in dinars (simple drawings, not copies of real money). */
function money(a) {
  let x = 4; const g = a.map((v) => { const note = v >= 200, w = note ? 104 : 54 + (v >= 50 ? 8 : 0), o = x; x += w + 8; return note ? `<rect x="${o}" y="8" width="${w}" height="54" rx="6" fill="#F3C58B" stroke="${C.ink}" stroke-width="2"/><circle cx="${o + 20}" cy="35" r="11" fill="#FBE7CC"/>${txt(o + 64, 38, v, { s: 24 })}${txt(o + 64, 55, "دينار", { s: 11 })}` : `<circle cx="${o + w / 2}" cy="35" r="${w / 2}" fill="${v >= 50 ? "#C9CDDA" : "#F0C26B"}" stroke="${C.ink}" stroke-width="2"/><circle cx="${o + w / 2}" cy="35" r="${w / 2 - 8}" fill="${v >= 50 ? "#F0C26B" : "#FBE3B0"}"/>${txt(o + w / 2, 39, v, { s: v > 99 ? 19 : 22 })}${txt(o + w / 2, 51, "دج", { s: 11 })}`; }).join("");
  return svg(x, 70, g, "mon");
}
const WD7 = ["أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"];
const calendar = (s) => { const c = [...Array(s.first).fill(""), ...Array.from({ length: s.days }, (_, i) => i + 1)]; while (c.length % 7) c.push(""); return `<table class="cal"><caption>${s.name}</caption><tr>${WD7.map((d) => `<th>${d}</th>`).join("")}</tr>${Array.from({ length: c.length / 7 }, (_, r) => `<tr>${c.slice(r * 7, r * 7 + 7).map((d) => `<td class="${d && d === s.at ? "on" : ""}">${d}</td>`).join("")}</tr>`).join("")}</table>`; };
/** Dotted board with two drawn sides and coloured points to choose from. */
function dotsq(s) {
  const c = 32, X = (v) => 18 + v * c, W = s.cols, H = s.rows; let g = "";
  for (let a = 0; a < W; a++) for (let b = 0; b < H; b++) g += `<circle cx="${X(a)}" cy="${X(b)}" r="2.6" fill="${C.plum3}"/>`;
  g += `<path d="M${s.p.map(([a, b]) => `${X(a)} ${X(b)}`).join("L")}" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + s.c.map(([a, b, k]) => `<circle cx="${X(a)}" cy="${X(b)}" r="9" fill="${COL[k]}" stroke="#fff" stroke-width="2"/>`).join("");
  return svg(36 + (W - 1) * c, 36 + (H - 1) * c, g, "dsq");
}
/** A picture made of plane shapes: sq x y side · rc x y w h · tr x y w h · ci x y r. */
const fig = (a) => svg(200, 170, a.map(([t, x, y, w, h, k]) => { const f = `fill="${{ b: C.blue1, r: "#FFE0E7", y: C.sun1, g: "#D8F2E6" }[k]}" stroke="${C.ink}" stroke-width="2.6" stroke-linejoin="round"`; return t === "ci" ? `<circle cx="${x}" cy="${y}" r="${w}" ${f}/>` : t === "tr" ? `<path d="M${x} ${y + h}L${x + w / 2} ${y} ${x + w} ${y + h}z" ${f}/>` : `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${f}/>`; }).join(""), "fig");

/** Scatter positions from a seed: no two things overlap. */
function scatter(n, i, seed) {
  let r = seed || 1; const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647), cells = Array.from({ length: 12 }, (_, k) => k);
  for (let k = 11; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [cells[k], cells[j]] = [cells[j], cells[k]]; }
  return svg(264, 186, cells.slice(0, n).map((k) => { const x = (k % 4) * 64 + 6 + rnd() * 14, y = Math.floor(k / 4) * 60 + 4 + rnd() * 10, a = rnd() * 40 - 20; return `<g class="cnt" transform="rotate(${a.toFixed(0)} ${(x + 23).toFixed(0)} ${(y + 23).toFixed(0)})">${at(i, x.toFixed(0), y.toFixed(0), 46)}</g>`; }).join(""), "scat");
}

/** Several kinds of things mixed in one picture: [[icon, how many], …]. */
function mix(a, seed) {
  let r = seed || 1; const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647), all = a.flatMap(([i, n]) => Array(n).fill(i)), cells = Array.from({ length: 18 }, (_, k) => k);
  for (let k = 17; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [cells[k], cells[j]] = [cells[j], cells[k]]; }
  return svg(306, 156, all.map((i, k) => at(i, (cells[k] % 6) * 50 + 4 + (rnd() * 8).toFixed(0) * 1, Math.floor(cells[k] / 6) * 50 + 4 + (rnd() * 6).toFixed(0) * 1, 40)).join(""), "scat");
}

export function scene(s) {
  switch (s.k) {
    case "pic": return `<div class="bigpic">${icon(s.i)}</div>`;
    case "shape": return shape(s.s, COL[s.c]);
    case "pics": return set(s.n, s.i);
    case "scatter": return scatter(s.n, s.i, s.seed);
    case "ten": return tenF(s.n);
    case "ten2": return `<div class="ten2">${tenF(10, C.blue)}${tenF(s.n - 10)}</div>`;
    case "tank": return svg(200, 120, `<rect x="6" y="10" width="188" height="104" rx="16" fill="${C.blue1}" stroke="${C.blue}" stroke-width="5"/><path d="M14 34q12-8 24 0t24 0 24 0 24 0 24 0 24 0 24 0" fill="none" stroke="#9CC6F7" stroke-width="3"/>${[[30, 44], [112, 40], [74, 72], [140, 74]].slice(0, s.n).map(([x, y]) => `<g class="cnt">${at("Tropical fish", x, y, 36)}</g>`).join("")}`, "tank");
    case "strip": return `<div class="strip" dir="ltr">${s.vals.map((v) => (v === null ? `<i class="box"></i>` : `<b>${v}</b>`)).join("")}</div>`;
    case "eq": return equation(s.x);
    case "bignum": return `<div class="bignum">${ltr(s.n)}</div>`;
    case "word": return `<div class="word">${s.x}</div>`;
    case "text": return `<div class="txt"><p>${s.x}</p><b>${s.q}</b></div>`;
    case "prob": return `<div class="txt prob">${icon(s.i)}<p>${esc(s.x).replace(/\d+/g, (m) => ltr(m))}</p></div>`;
    case "fill": return `<div class="fillw">${s.i ? (s.n ? set(s.n, s.i, "mini") : icon(s.i)) : ""}${s.tag ? `<small>${s.tag}</small>` : ""}<p>${s.x.replace("……", `<i class="box ar"></i>`)}</p></div>`;
    case "gap": return `<div class="fillw">${icon(s.i)}<p class="gapw">${pieces(s.seg, s.at)}</p></div>`;
    case "gapx": return `<div class="fillw">${icon(s.i)}<p class="gapw"><span class="pcs">${s.x.replace("…", `<i class="box ar"></i>`)}</span></p></div>`;
    case "lines": return `<div class="lines">${s.a.map((l) => `<p>${l}</p>`).join("")}</div>`;
    case "letter": return `<div class="let"><div class="letb">${s.c}</div><div class="letf">${s.forms.map((f) => `<span>${f}</span>`).join("")}</div><div class="letw">${icon(s.i)}<b>${s.w}</b></div></div>`;
    case "say": return `<div class="says">${s.items.map(([w, i]) => `<button class="sayb" data-say="${w}">${icon(i)}<b>${w}</b></button>`).join("")}</div>`;
    case "trio": return `<div class="trio">${s.a.map((x) => `<span>${x}</span>`).join("")}</div>`;
    case "trioS": return `<div class="trio s">${s.a.map((x) => `<div>${scene(x)}</div>`).join("")}</div>`;
    case "build": return `<div class="fillw">${icon(s.i)}<div class="trio">${s.seg.map((x) => `<span>${x}</span>`).join("")}</div><p class="gapw">${s.w}</p></div>`;
    case "stairs": return `<div class="stairs" dir="ltr">${Array.from({ length: s.to - s.from + 1 }, (_, k) => s.from + k).map((n) => `<div><span>${Array.from({ length: n }, () => "<i></i>").join("")}</span><b>${n}</b></div>`).join("")}</div>`;
    case "pos": return pos(s);
    case "race": return `<div class="race" dir="ltr">${icon("Chequered flag")}${Array.from({ length: s.n }, (_, k) => `<span>${icon("Automobile")}<b>${k + 1}</b></span>`).join("")}</div>`;
    case "queue": return `<div class="race q" dir="ltr">${icon("Chequered flag")}${s.a.map((i, k) => `<span class="${k === s.at ? "ring" : ""}">${icon(i)}</span>`).join("")}</div>`;
    case "bar": return bar(s);
    case "barsS": return `<div class="barsS" dir="ltr">${s.a.map((b) => bar({ kind: "pencil", ...b })).join("")}</div>`;
    case "units": { const u = 34, w = 8 * u + 20; return svg(w, 74, `<g transform="translate(8 4)"><rect x="0" y="4" width="${s.n * u - 22}" height="18" rx="2" fill="${C.blue}"/><path d="M${s.n * u - 22} 4l22 9-22 9z" fill="#FBE3C0"/><path d="M${s.n * u - 7} 10l7 3-7 3z" fill="${C.ink}"/>${Array.from({ length: s.n }, (_, k) => `<g class="cnt"><rect x="${k * u + 2}" y="38" width="${u - 4}" height="18" rx="9" fill="none" stroke="${C.coral}" stroke-width="3.4"/><rect x="${k * u + 8}" y="43" width="${u - 14}" height="8" rx="4" fill="none" stroke="${C.coral}" stroke-width="2.6"/></g>`).join("")}</g>`, "units"); }
    case "arrows": return `<div class="trio">${["↑", "→", "↓", "←"].map((a) => `<span class="nm">${a}</span>`).join("")}</div>`;
    case "plus": return `<div class="plus" dir="ltr">${set(s.a, s.i)}<b>+</b>${set(s.b, s.i)}</div>${s.eq ? equation(s.eq) : ""}`;
    case "minus": return `<div class="set ${size(s.a)} minus" dir="ltr">${Array.from({ length: s.a }, (_, k) => `<span class="${k >= s.a - s.b ? "x" : "cnt"}">${icon(s.i)}</span>`).join("")}</div>${s.eq ? equation(s.eq) : ""}`;
    case "house": return svg(170, 150, `<path d="M85 6L162 62H8z" fill="${C.coral}" stroke="${C.coral}" stroke-width="8" stroke-linejoin="round"/><rect x="18" y="64" width="134" height="80" rx="8" fill="#fff" stroke="${C.plum3}" stroke-width="3"/><path d="M85 66v76" stroke="${C.plum3}" stroke-width="3"/>${txt(85, 55, s.t, { s: 34, f: "#fff" })}${txt(52, 119, s.a, { s: 42 })}${s.b !== undefined ? txt(118, 119, s.b, { s: 42, f: C.blue7 }) : `<rect x="97" y="82" width="42" height="46" rx="9" fill="${C.sun1}" stroke="${C.sun}" stroke-width="3" stroke-dasharray="6 5"/>`}`, "house");
    case "blocks": return `<div class="blkw">${blocks(s.t, s.u)}${s.n !== undefined ? `<div class="bignum sm">${ltr(s.n)}</div>` : ""}</div>`;
    case "tu": return `<div class="tu"><span><b>${ltr(s.t)}</b>عَشَرَات</span><i>+</i><span><b>${ltr(s.u)}</b>آحَاد</span><i>=</i><span class="q"><b><i class="box"></i></b></span></div>`;
    case "grid": return grid(s);
    case "two": { const th = (h) => `<th>${h}</th>`; return `<table class="two"><tr><th></th>${s.ss.map((x) => th(shape(x, C.plum3))).join("")}</tr>${s.cs.map((c, r) => `<tr>${th(`<i class="dot" style="background:${COL[c]}"></i>`)}${s.ss.map((x, k) => `<td>${k === s.c && r === s.r ? `<i class="box"></i>` : (r + k) % 2 ? "" : shape(x, COL[c])}</td>`).join("")}</tr>`).join("")}</table>`; }
    case "table": return `<table class="dt"><tr><th colspan="2">${s.head?.[0] ?? "النشاط"}</th><th>${s.head?.[1] ?? "عدد التلاميذ"}</th></tr>${s.rows.map((r) => `<tr><td>${icon(r[0])}</td><td>${r[1]}</td><td>${ltr(r[2])}</td></tr>`).join("")}</table>`;
    case "line": return numLine(s) + (s.eq ? equation(s.eq) : "");
    case "ruler": return ruler(s.n, s.kind, s.c);
    case "two-rib": { const u = 22; return svg(300, 70, [[s.a, C.blue, 6], [s.b, C.coral, 38]].map(([n, c, y]) => `<rect x="4" y="${y}" width="${n * u}" height="22" rx="4" fill="${c}"/>${txt(4 + (n * u) / 2, y + 17, `${n} سم`, { s: 15, f: c === C.coral ? C.ink : "#fff" })}`).join(""), "rul"); }
    case "segs": { const u = 24, a = s.a * u, b = s.b * u; return svg(a + b + 40, 70, `<path d="M14 44H${14 + a}" stroke="${C.blue}" stroke-width="7" stroke-linecap="round"/><path d="M${14 + a} 44H${14 + a + b}" stroke="${C.coral}" stroke-width="7" stroke-linecap="round"/>${[14, 14 + a, 14 + a + b].map((x) => `<circle cx="${x}" cy="44" r="8" fill="${C.ink}"/>`).join("")}${txt(14 + a / 2, 28, `${s.a} سم`, { s: 17 })}${txt(14 + a + b / 2, 28, `${s.b} سم`, { s: 17 })}`, "rul"); }
    case "colS": return colAdd(s, colDone(s));
    case "poly": return poly(s.p);
    case "align": { const y = [0, 1, 2].map((k) => 40 - (s.up ? (k - 1) * 8 : 0) + (!s.ok && k === 1 ? s.d : 0)); return svg(260, 110, y.map((v, k) => at(s.i, 20 + k * 88, v, 44)).join(""), "aln"); }
    case "twin": return `<div class="plus" dir="ltr">${tenF2(s.n, C.blue)}${tenF2(s.n, C.coral)}</div>${s.eq ? equation(s.eq) : ""}`;
    case "share": return s.done ? `<div class="plus" dir="ltr">${tenF2(s.n / 2, C.blue)}${tenF2(s.n / 2, C.coral)}</div>` : dots(s.n);
    case "sticks": return `<div class="blkw">${sticks(s.t, s.u)}${s.n !== undefined ? `<div class="bignum sm">${ltr(s.n)}</div>` : ""}</div>`;
    case "gridc": return gridc(s);
    case "cell": return cell(s.at);
    case "pts": return svg(200, 120, s.p.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${C.coral}" stroke="${C.ink}" stroke-width="2"/>`).join(""), "aln");
    case "ln": return svg(140, 100, `<path d="${LN[s.v]}" fill="none" stroke="${C.blue7}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`, "ln");
    case "n2": return `<div class="n2">${icon(s.i)}<b class="nm">${s.a}</b><b class="nm">${s.b}</b></div>`;
    case "mix": return mix(s.a, s.seed);
    case "clock": return clock(s.h, s.m);
    case "blocks3": return `<div class="blkw">${blocks3(s.h, s.t, s.u)}${s.n !== undefined ? `<div class="bignum sm">${ltr(s.n)}</div>` : ""}</div>`;
    case "htu": return `<div class="tu h3">${[[s.h, "مِئَات"], [s.t, "عَشَرَات"], [s.u, "آحَاد"]].filter((e) => e[0] !== undefined).map(([v, n]) => `<span><b>${ltr(v)}</b>${n}</span>`).join("<i>+</i>")}<i>=</i><span class="q"><b><i class="box"></i></b></span></div>`;
    case "angle": return angle(s.deg, s.rot);
    case "money": return money(s.a);
    case "buy": return `<div class="buy">${s.a.map(([i, v]) => `<span>${icon(i)}<b>${ltr(v)} دج</b></span>`).join("<i>+</i>")}</div>`;
    case "cal": return calendar(s);
    case "dotsq": return dotsq(s);
    case "dotc": return `<i class="dotc" style="background:${COL[s.c]}"></i>`;
    case "fig": return fig(s.a);
    case "ribs": return svg(300, s.a.length * 32 + 8, s.a.map(([n, k], i) => `<rect x="${298 - n * 19}" y="${6 + i * 32}" width="${n * 19}" height="20" rx="10" fill="${COL[k]}" stroke="${C.ink}" stroke-width="1.6"/>`).join(""), "rul");
    case "ntab": return `<table class="ntab" dir="ltr">${Array.from({ length: s.rows }, (_, r) => `<tr>${Array.from({ length: s.cols }, (_, c) => { const v = s.from + (r * s.cols + c) * (s.step || 1); return `<td>${v === s.hide ? `<i class="box"></i>` : s.off?.includes(v) ? "" : v}</td>`; }).join("")}</tr>`).join("")}</table>`;
    case "clocks": return `<div class="clks" dir="ltr">${clock(...s.a)}<b>→</b>${clock(...s.b)}</div>`;
    case "ten3": return `<div class="ten2">${tenF(s.a, C.coral)}${tenF(s.b, C.blue)}</div>`;
    default: return "";
  }
}
const tenF2 = (n, c) => `<div class="dots">${Array.from({ length: n }, () => `<i style="background:${c}"></i>`).join("")}</div>`;
const dots = (n) => `<div class="dots two" style="--c:${n / 2}">${Array.from({ length: n }, () => `<i style="background:${C.blue}"></i>`).join("")}</div>`;
export const option = (o) => (o.s ? scene(o.s) : o.i && o.x === undefined ? icon(o.i) : o.i ? `${icon(o.i, "ic sm")}<span>${o.x}</span>` : o.num ? ltr(o.x) : `<span>${o.x}</span>`);

/** «شمس يسر»: one ray per lesson, three steps per ray (easy, medium, hard). */
export function sun(levels, year, cls = "sun", num = true) {
  const n = levels.length, g = [];
  levels.forEach((lv, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n, p = (r) => `${(100 + Math.cos(a) * r).toFixed(1)} ${(100 + Math.sin(a) * r).toFixed(1)}`;
    [[48, 58], [66, 74], [82, 88]].forEach(([r1, r2], k) => g.push(`<path d="M${p(r1)}L${p(r2)}" stroke="${lv > k ? C.sun : "#F6E7C8"}" stroke-width="${[13, 12, 11][k] * Math.min(1, 12 / n)}" stroke-linecap="round"/>`));
  });
  return `<svg class="${cls}" viewBox="0 0 200 200">${g.join("")}<circle cx="100" cy="100" r="34" fill="${C.sun}"/><circle cx="100" cy="100" r="34" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>${num ? `<text x="100" y="114" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="40" fill="${C.ink}">${year}</text>` : ""}</svg>`;
}
