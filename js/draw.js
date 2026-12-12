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
export const equation = (s, val = "", cls = "") => `<div class="eq ${cls}" dir="${/سم/.test(s) ? "rtl" : "ltr"}">${esc(s).replace(/ سم/g, ' <span class="cm">سم</span>').replace(/□/g, `<i class="box">${val}</i>`)}</div>`;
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
  for (let v = s.from; v <= s.to; v++) g += `<path d="M${X(v)} 33v14" stroke="${C.ink}" stroke-width="2.4"/>` + txt(X(v), 66, v, { s: 15, f: v === s.at ? C.blue7 : v === s.to ? C.coral7 : C.ink });
  if (s.at !== undefined) { for (let v = s.at; v < s.to; v++) g += `<path d="M${X(v)} 30Q${X(v + 0.5)} 8 ${X(v + 1)} 30" fill="none" stroke="${C.coral}" stroke-width="3" stroke-linecap="round"/>`; g += `<circle cx="${X(s.at)}" cy="40" r="6" fill="${C.blue}"/>`; }
  return svg(w, 74, g, "nl");
}

const tile = (o) => (o.i ? icon(o.i) : o.s ? scene(o.s) : `<span>${o.x}</span>`);
export const colAdd = (s, cells = ["", ""], act = -1) => { const d = (n) => [Math.floor(n / 10), n % 10]; const [a1, a0] = d(s.a), [b1, b0] = d(s.b);
  return `<div class="cola" dir="ltr"><span class="h t">ع</span><span class="h u">آ</span><b class="t">${a1}</b><b class="u">${a0}</b><i class="op">+</i><b class="t">${b1}</b><b class="u">${b0}</b><hr><i class="box t ${act === 1 ? "on" : ""}">${cells[1]}</i><i class="box u ${act === 0 ? "on" : ""}">${cells[0]}</i></div>`; };

/** Scatter positions from a seed: no two things overlap. */
function scatter(n, i, seed) {
  let r = seed || 1; const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647), cells = Array.from({ length: 12 }, (_, k) => k);
  for (let k = 11; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [cells[k], cells[j]] = [cells[j], cells[k]]; }
  return svg(264, 186, cells.slice(0, n).map((k) => { const x = (k % 4) * 64 + 6 + rnd() * 14, y = Math.floor(k / 4) * 60 + 4 + rnd() * 10, a = rnd() * 40 - 20; return `<g class="cnt" transform="rotate(${a.toFixed(0)} ${(x + 23).toFixed(0)} ${(y + 23).toFixed(0)})">${at(i, x.toFixed(0), y.toFixed(0), 46)}</g>`; }).join(""), "scat");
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
    case "table": return `<table class="dt"><tr><th colspan="2">النشاط</th><th>عدد التلاميذ</th></tr>${s.rows.map((r) => `<tr><td>${icon(r[0])}</td><td>${r[1]}</td><td>${ltr(r[2])}</td></tr>`).join("")}</table>`;
    case "line": return numLine(s) + (s.eq ? equation(s.eq) : "");
    case "ruler": return ruler(s.n, s.kind, s.c);
    case "two-rib": { const u = 22; return svg(300, 70, [[s.a, C.blue, 6], [s.b, C.coral, 38]].map(([n, c, y]) => `<rect x="4" y="${y}" width="${n * u}" height="22" rx="4" fill="${c}"/>${txt(4 + (n * u) / 2, y + 17, `${n} سم`, { s: 15, f: c === C.coral ? C.ink : "#fff" })}`).join(""), "rul"); }
    case "segs": { const u = 24, a = s.a * u, b = s.b * u; return svg(a + b + 40, 70, `<path d="M14 44H${14 + a}" stroke="${C.blue}" stroke-width="7" stroke-linecap="round"/><path d="M${14 + a} 44H${14 + a + b}" stroke="${C.coral}" stroke-width="7" stroke-linecap="round"/>${[14, 14 + a, 14 + a + b].map((x) => `<circle cx="${x}" cy="44" r="8" fill="${C.ink}"/>`).join("")}${txt(14 + a / 2, 28, `${s.a} سم`, { s: 17 })}${txt(14 + a + b / 2, 28, `${s.b} سم`, { s: 17 })}`, "rul"); }
    case "colS": return colAdd(s, [s.r % 10, Math.floor(s.r / 10)]);
    case "poly": return poly(s.p);
    case "align": { const y = [0, 1, 2].map((k) => 40 - (s.up ? (k - 1) * 8 : 0) + (!s.ok && k === 1 ? s.d : 0)); return svg(260, 110, y.map((v, k) => at(s.i, 20 + k * 88, v, 44)).join(""), "aln"); }
    case "twin": return `<div class="plus" dir="ltr">${tenF2(s.n, C.blue)}${tenF2(s.n, C.coral)}</div>${s.eq ? equation(s.eq) : ""}`;
    case "share": return s.done ? `<div class="plus" dir="ltr">${tenF2(s.n / 2, C.blue)}${tenF2(s.n / 2, C.coral)}</div>` : dots(s.n);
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
