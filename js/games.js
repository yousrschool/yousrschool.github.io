// The exercises. Each game draws itself in `root` and calls end(score): 1 = right first time, 0.5 = after help, 0 = shown.
import { scene, option, equation, colAdd, icon, C } from "./draw.js";
import { STROKES, smooth } from "./strokes.js";
import { sfx } from "./audio.js";
import { shuf } from "../packs/util.js";

const el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const key = (o) => JSON.stringify(o);
const shake = (n) => { n.classList.remove("shake"); void n.offsetWidth; n.classList.add("shake"); };

/**
 * fb = { dx, good(score, q), bad(n, q), shown(q) }
 *  dx    diagnostic mode: one try, neutral, no marking
 *  good  praise, then the core goes on; bad = first mistake; shown = the right answer is now visible
 */
export function play(q, root, fb) {
  root.className = `game g-${q.t}${q.look ? " look-" + q.look : ""}${q.wide ? " wide" : ""}${q.col ? " col1" : ""}`;
  root.innerHTML = "";
  if (q.scene) root.append(el(`<div class="scene k-${q.scene.k}">${scene(q.scene)}</div>`));
  const area = el(`<div class="area"></div>`); root.append(area);
  let over = false, errs = 0;
  const api = {
    get over() { return over; },
    good(score) { if (over) return; over = true; root.classList.add("over"); fb.good(score ?? (errs ? 0.5 : 1), q); },
    /** Returns true while another try is allowed. */
    bad(max = 2) { if (over) return false; errs++; if (fb.dx) { over = true; root.classList.add("over"); fb.good(0, q); return false; } if (errs >= max) { over = true; root.classList.add("over"); fb.shown(q); return false; } fb.bad(errs, q); return true; },
    errs: () => errs, dx: fb.dx, say: fb.say,
  };
  GAMES[q.t](q, area, api, root);
  return () => { over = true; };
}

const GAMES = {
  pick(q, area, api) {
    if (q.look === "race") area.append(el(`<div class="flag">${icon("Chequered flag")}</div>`));
    area.dataset.n = q.opts.length;
    const bt = q.opts.map((o, i) => {
      const b = el(`<button class="opt ${o.num ? "num" : ""} ${o.big ? "big" : ""} ${o.s ? "sc s-" + o.s.k : ""} ${o.i && o.x === undefined ? "pic" : ""} ${o.x && !o.num && !o.big ? "wd" : ""}">${option(o)}</button>`);
      if (o.off) { b.disabled = true; b.classList.add("off"); }
      b.onclick = () => {
        if (api.over || b.classList.contains("no")) return;
        if (api.dx) { b.classList.add("sel"); return i === q.a ? api.good(1) : api.bad(); }
        if (i === q.a) { b.classList.add("yes"); sfx.good(); fillGap(area, o); return api.good(); }
        b.classList.add("no"); shake(b); sfx.soft();
        const left = q.opts.filter((e) => !e.off).length;
        if (!api.bad(left > 2 ? 2 : 1)) { bt[q.a].classList.add("yes", "show"); fillGap(area, q.opts[q.a]); }
      };
      area.append(b); return b;
    });
  },

  multi(q, area, api) {
    const need = new Set(q.a);
    q.opts.forEach((o, i) => {
      const b = el(`<button class="opt ${o.num ? "num" : ""} ${o.big ? "big" : ""} ${o.s ? "sc s-" + o.s.k : ""} ${o.x && !o.num && !o.big ? "wd" : ""}" style="--i:${i}">${option(o)}</button>`);
      b.onclick = () => {
        if (api.over || b.classList.contains("yes") || b.classList.contains("no")) return;
        if (need.has(i)) { need.delete(i); b.classList.add("yes"); sfx.pop(); if (!need.size) api.good(api.errs() > 2 ? 0 : undefined); }
        else { b.classList.add("no"); shake(b); sfx.soft(); api.bad(99); }
      };
      area.append(b);
    });
  },

  order(q, area, api) {
    const ltr = q.ltr || q.look === "bars", bars = q.look === "bars", n = q.items.length;
    let mix; do mix = shuf(q.items.map((x, i) => ({ x, i }))); while (n > 1 && mix.every((e, i) => key(e.x) === key(q.items[i])));
    const face = (x) => (typeof x === "string" ? (ltr ? `<bdi dir="ltr" class="nm">${x}</bdi>` : `<span>${x}</span>`) : option(x));
    const slots = el(`<div class="slots ${bars ? "bars" : ""}" ${ltr ? 'dir="ltr"' : ""}></div>`), tray = el(`<div class="tray ${bars ? "bars" : ""}" ${ltr ? 'dir="ltr"' : ""}></div>`);
    const S = q.items.map((_, i) => { const s = el(`<div class="slot"></div>`); s.dataset.i = i; slots.append(s); return s; });
    const back = (b) => { tray.append(b); };
    const chips = mix.map((e) => {
      const b = el(`<button class="chip">${face(e.x)}</button>`); b.e = e;
      b.onclick = () => {
        if (api.over || b.classList.contains("yes")) return; sfx.tap();
        if (b.parentNode !== tray) return back(b);
        const free = S.find((s) => !s.firstChild); if (!free) return; free.append(b);
        if (S.every((s) => s.firstChild)) check();
      };
      tray.append(b); return b;
    });
    function check() {
      const wrong = S.filter((s, i) => key(s.firstChild.e.x) !== key(q.items[i]));
      if (!wrong.length) { S.forEach((s) => s.firstChild.classList.add("yes")); if (!api.dx) sfx.good(); join(); return api.good(); }
      if (api.dx) return api.bad();
      sfx.soft(); wrong.forEach((s) => shake(s));
      if (api.bad()) setTimeout(() => { if (!api.over) { S.forEach((s) => { if (!wrong.includes(s)) s.firstChild.classList.add("yes"); }); wrong.forEach((s) => back(s.firstChild)); } }, 550);
      else setTimeout(() => { wrong.forEach((s) => back(s.firstChild)); const pool = [...tray.children]; S.forEach((s, i) => { if (!s.firstChild) { const k = pool.findIndex((b) => key(b.e.x) === key(q.items[i])); s.append(pool.splice(k, 1)[0]); } s.firstChild.classList.add("yes", "show"); }); join(); }, 550);
    }
    function join() { if (q.full && !api.dx) area.append(el(`<div class="full">${/\d/.test(q.full) ? equation(q.full) : q.full}</div>`)); }
    area.append(slots, tray);
  },

  match(q, area, api) {
    const COLS = [C.blue, C.coral7, "#B97A00", C.green7], n = q.pairs.length;
    const side = (k) => shuf(q.pairs.map((p, i) => ({ o: p[k], i })));
    let R, L; do { R = side(0); L = side(1); } while (n > 2 && R.every((e, i) => e.i === L[i].i));
    area.innerHTML = `<div class="mc r"></div><svg class="wires"></svg><div class="mc l"></div>`;
    const wires = area.querySelector(".wires"), pick = { r: null, l: null }; let done = 0;
    const mk = (e, s) => { const o = e.o, b = el(`<button class="mt ${o.num ? "num" : ""} ${o.s ? "sc s-" + o.s.k : ""} ${o.x && !o.num ? "wd" : ""}">${option(o)}</button>`); b.i = e.i; b.side = s; b.o = o;
      b.onclick = () => { if (api.over || b.classList.contains("ok")) return; sfx.tap(); if (o.say) api.say(o.say); if (pick[s]) pick[s].classList.remove("sel"); pick[s] = pick[s] === b ? null : b; if (pick[s]) b.classList.add("sel"); if (pick.r && pick.l) test(); };
      area.querySelector(".mc." + s).append(b); return b; };
    const RB = R.map((e) => mk(e, "r")), LB = L.map((e) => mk(e, "l"));
    const wire = (a, b, c) => { const w = wires.getBoundingClientRect(), y = (x) => { const r = x.getBoundingClientRect(); return r.top + r.height / 2 - w.top; }; wires.setAttribute("viewBox", `0 0 ${w.width} ${w.height}`); wires.insertAdjacentHTML("beforeend", `<path d="M${w.width} ${y(a)}C${w.width * 0.5} ${y(a)} ${w.width * 0.5} ${y(b)} 0 ${y(b)}" stroke="${c}"/>`); };
    const fix = (a, b) => { const c = COLS[done++ % 4]; [a, b].forEach((x) => { x.classList.remove("sel"); x.classList.add("ok"); x.style.setProperty("--k", c); }); wire(a, b, c); };
    function test() {
      const { r, l } = pick; pick.r = pick.l = null;
      if (r.i === l.i) { if (!api.dx) sfx.pop(); fix(r, l); if (done === n) api.good(api.errs() > 2 ? 0 : undefined); return; }
      [r, l].forEach((x) => { x.classList.remove("sel"); if (!api.dx) shake(x); }); if (!api.dx) sfx.soft();
      if (!api.bad(4)) { if (api.dx) return; wires.innerHTML = ""; done = 0; RB.forEach((x) => fix(x, LB.find((y) => y.i === x.i))); }
    }
  },

  sort(q, area, api) {
    const cnt = [0, 0]; let k = 0;
    area.innerHTML = `<div class="now"></div><div class="bins">${q.bins.map((b, i) => `<button class="bin" data-b="${i}"><em>${b.i ? icon(b.i) : ""}${b.x ? `<span>${b.x}</span>` : ""}</em><div class="in"></div></button>`).join("")}</div>`;
    const now = area.querySelector(".now"), bins = [...area.querySelectorAll(".bin")];
    const show = () => { const o = q.items[k]; now.innerHTML = `<div class="card ${q.long ? "long" : ""} ${o.big ? "big" : ""}">${option(o)}</div><div class="left">${q.items.map((_, i) => `<i class="${i < k ? "d" : i === k ? "c" : ""}"></i>`).join("")}</div>`; if (o.say) api.say(o.say); };
    bins.forEach((b, i) => (b.onclick = () => {
      if (api.over) return; const o = q.items[k];
      if (o.b === i) { if (!api.dx) sfx.pop(); cnt[i]++; b.querySelector(".in").insertAdjacentHTML("beforeend", `<span>${option(o)}</span>`); k++; if (k === q.items.length) { now.innerHTML = ""; return api.good(api.errs() > 2 ? 0 : undefined); } show(); }
      else { sfx.soft(); shake(now.firstElementChild); api.bad(99); }
    }));
    show();
  },

  memory(q, area, api) {
    const cards = shuf(q.pairs.flatMap((p, i) => p.map((o) => ({ o, i })))); let open = [], found = 0, lock = false;
    area.style.setProperty("--n", cards.length);
    cards.forEach((c) => {
      const b = el(`<button class="mem"><span class="bk">${icon("Star")}</span><span class="fr">${option(c.o)}</span></button>`);
      b.onclick = () => {
        if (api.over || lock || b.classList.contains("up")) return; sfx.tap(); b.classList.add("up"); open.push([b, c]);
        if (open.length < 2) return; const [[b1, c1], [b2, c2]] = open; open = [];
        if (c1.i === c2.i) { b1.classList.add("ok"); b2.classList.add("ok"); sfx.pop(); const w = c1.o.say || c2.o.say; if (w) api.say(w); if (++found === q.pairs.length) api.good(1); } // a game of luck too: never counted as a mistake
        else { lock = true; setTimeout(() => { b1.classList.remove("up"); b2.classList.remove("up"); lock = false; }, 1100); }
      };
      area.append(b);
    });
  },

  trace(q, area, api) {
    const d = STROKES[q.g], paths = d.s.map((p) => smooth(p, 4)), str = (p) => "M" + p.map((e) => e.map((v) => v.toFixed(1)).join(" ")).join("L");
    area.innerHTML = `<svg class="tr" viewBox="0 0 300 300"><path d="M20 ${"0123456789".includes(q.g) ? 262 : 212}H280" stroke="${C.line}" stroke-width="2"/>${paths.map((p) => `<path class="ghost" d="${str(p)}"/>`).join("")}${(d.d || []).map(([x, y]) => `<circle class="gd" cx="${x}" cy="${y}" r="15"/>`).join("")}${paths.map((p) => `<path class="ctr" d="${str(p)}"/>`).join("")}<g class="ink"></g><g class="go"><circle r="17"/><path d="M-6 -7L7 0L-6 7z"/></g></svg>`;
    const svg = area.firstChild, ink = svg.querySelector(".ink"), go = svg.querySelector(".go"); let s = 0, at = 0, dots = 0, down = false, line = null;
    const place = () => { if (s < paths.length) { const p = paths[s], a = p[at], b = p[Math.min(at + 4, p.length - 1)], c = at + 4 > p.length - 1 ? p[Math.max(0, at - 4)] : null; const ang = c ? Math.atan2(a[1] - c[1], a[0] - c[0]) : Math.atan2(b[1] - a[1], b[0] - a[0]); go.setAttribute("transform", `translate(${a[0]} ${a[1]}) rotate(${(ang * 180) / Math.PI})`); } else go.style.display = "none"; };
    const pt = (e) => { const r = svg.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 300, ((e.clientY - r.top) / r.height) * 300]; };
    const near = (a, b, r) => Math.hypot(a[0] - b[0], a[1] - b[1]) < r;
    const next = () => { const g = svg.querySelectorAll(".gd"); if (s >= paths.length && dots < g.length) g[dots].classList.add("on"); else if (s >= paths.length) { sfx.good(); svg.classList.add("fin"); api.good(1); } };
    const move = (e) => {
      if (!down || api.over || s >= paths.length) return; const m = pt(e), p = paths[s]; let hit = -1; if (!line) { if (!near(m, p[at], 40)) return; begin(); }
      for (let i = at; i < Math.min(at + 9, p.length); i++) if (near(m, p[i], 27)) hit = i;
      if (hit <= at) return; at = hit; line.setAttribute("d", str(p.slice(0, at + 1)));
      if (at >= p.length - 2) { line.setAttribute("d", str(p)); s++; at = 0; line = null; sfx.pop(); next(); if (s < paths.length && near(paths[s][0], p[p.length - 1], 4)) begin(); }
      place();
    };
    const begin = () => { line = document.createElementNS("http://www.w3.org/2000/svg", "path"); ink.append(line); };
    svg.onpointerdown = (e) => {
      if (api.over) return; e.preventDefault(); try { svg.setPointerCapture(e.pointerId); } catch (x) {} const m = pt(e);
      if (s >= paths.length) { const g = svg.querySelectorAll(".gd"); if (g[dots] && near(m, d.d[dots], 32)) { g[dots].classList.remove("on"); g[dots].classList.add("ok"); dots++; sfx.pop(); next(); } return; }
      if (!paths[s].slice(0, at + 5).some((e) => near(m, e, 40))) return; if (!line) begin(); down = true; // he may start the stroke again from its beginning
      move(e);
    };
    svg.onpointermove = move; svg.onpointerup = svg.onpointercancel = () => (down = false);
    place();
    // show the movement once
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) { const all = paths.flat(), dot = document.createElementNS("http://www.w3.org/2000/svg", "circle"); dot.setAttribute("r", 9); dot.setAttribute("class", "demo"); svg.append(dot); let i = 0; const id = setInterval(() => { if (down || i >= all.length || !svg.isConnected) { clearInterval(id); dot.remove(); return; } dot.setAttribute("cx", all[i][0]); dot.setAttribute("cy", all[i][1]); i += 1; }, 22); }
  },

  keys(q, area, api, root) {
    let v = ""; const inScene = q.scene && ["strip", "tu"].includes(q.scene.k), eq = q.eq;
    area.innerHTML = `<div class="ans">${inScene ? "" : equation(eq || "□", "")}</div>${pad(true)}`;
    const boxes = () => root.querySelectorAll(inScene ? ".scene .box" : ".ans .box"), draw = (c = "") => boxes().forEach((b) => { b.textContent = v; b.className = "box on " + c; });
    draw();
    bindPad(area, (k) => {
      if (api.over) return;
      if (k === "del") { v = v.slice(0, -1); sfx.tap(); return draw(); }
      if (k !== "ok") { if (v.length < 3) v = v === "0" ? k : v + k; sfx.tap(); return draw(); }
      if (!v) return shake(area.querySelector(".ans"));
      if (String(+v) === q.a) { draw(api.dx ? "" : "yes"); if (!api.dx) sfx.good(); if (q.full && !api.dx) area.querySelector(".ans").innerHTML = equation(q.full); return api.good(); }
      if (api.dx) return api.bad();
      sfx.soft(); boxes().forEach(shake); if (api.bad()) { v = ""; setTimeout(() => { if (!api.over) draw(); }, 600); } else { v = q.a; draw("yes show"); if (q.full) area.querySelector(".ans").innerHTML = equation(q.full); }
    });
  },

  col(q, area, api) {
    const cells = ["", ""], want = [q.r % 10, Math.floor(q.r / 10)].map(String); let act = 0;
    const show = (c = "") => { area.querySelector(".ans").innerHTML = colAdd(q, cells, act); if (c) area.querySelectorAll(".cola .box").forEach((b) => b.classList.add(...c.split(" "))); };
    area.innerHTML = `<div class="ans"></div>${pad(false)}`; show();
    bindPad(area, (k) => {
      if (api.over || !/\d/.test(k)) return; cells[act] = k;
      if (k === want[act]) { act++; if (act === 2) { show(api.dx ? "" : "yes"); if (!api.dx) sfx.good(); return api.good(); } sfx.tap(); return show(); }
      if (api.dx) return api.bad();
      sfx.soft(); show(); shake(area.querySelector(".cola")); if (api.bad()) setTimeout(() => { if (!api.over) { cells[act] = ""; show(); } }, 600); else { cells[0] = want[0]; cells[1] = want[1]; act = 2; show("yes show"); }
    });
  },

  path(q, area, api) {
    const W = new Set(q.walls.map(String)), end = String(q.to); let [x, y] = q.from, steps = 0, bumps = 0;
    const best = (() => { const Q = [[q.from, 0]], S = new Set([String(q.from)]); while (Q.length) { const [[a, b], n] = Q.shift(); if (String([a, b]) === end) return n; for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const p = [a + i, b + j]; if (p[0] < 0 || p[1] < 0 || p[0] >= q.cols || p[1] >= q.rows || W.has(String(p)) || S.has(String(p))) continue; S.add(String(p)); Q.push([p, n + 1]); } } })();
    area.innerHTML = `<div class="pg" dir="ltr" style="--c:${q.cols};--r:${q.rows}">${Array.from({ length: q.cols * q.rows }, (_, i) => { const p = String([i % q.cols, Math.floor(i / q.cols)]); return `<i class="${W.has(p) ? "w" : ""}" data-p="${p}">${W.has(p) ? icon("Rock") : p === end ? icon(q.goal) : ""}</i>`; }).join("")}<b class="who">${icon(q.who)}</b></div>
      <div class="arr" dir="ltr">${[["u", 0, -1, "فوق"], ["l", -1, 0, "يسار"], ["r", 1, 0, "يمين"], ["d", 0, 1, "تحت"]].map(([c, a, b, n]) => `<button class="${c}" data-a="${a}" data-b="${b}" aria-label="${n}"><svg viewBox="0 0 24 24"><path d="M12 4v16M5 11l7-7 7 7"/></svg></button>`).join("")}</div>`;
    const who = area.querySelector(".who"), cell = (p) => area.querySelector(`[data-p="${p}"]`), put = () => { who.style.setProperty("--x", x); who.style.setProperty("--y", y); cell(String([x, y])).classList.add("v"); };
    put();
    area.querySelectorAll(".arr button").forEach((b) => (b.onclick = () => {
      if (api.over) return; const nx = x + +b.dataset.a, ny = y + +b.dataset.b;
      if (nx < 0 || ny < 0 || nx >= q.cols || ny >= q.rows || W.has(String([nx, ny]))) { bumps++; sfx.soft(); return shake(who.firstElementChild); }
      x = nx; y = ny; steps++; sfx.tap(); put();
      if (String([x, y]) === end) { const clean = steps <= best + 2 && bumps < 2; if (!api.dx) sfx.good(); api.good(clean ? 1 : api.dx ? 0 : 0.5); }
    }));
  },
};

/** Puts the chosen letter or word into the empty box of the scene. */
function fillGap(area, o) {
  const b = area.parentNode.querySelector(".scene .box"); if (!b || !o.x || b.closest(".cola") || b.closest("table")) return;
  b.className = "box on yes" + (b.classList.contains("ar") ? " ar" : ""); b.innerHTML = o.num ? `<bdi dir="ltr">${o.x}</bdi>` : o.x;
}
export const pad = (ok) => `<div class="pad" dir="ltr">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button data-k="${n}">${n}</button>`).join("")}${ok ? `<button data-k="del" class="del" aria-label="مسح"><svg viewBox="0 0 24 24"><path d="M9 5h11v14H9l-6-7zM12 9.5l5 5M17 9.5l-5 5"/></svg></button>` : "<span></span>"}<button data-k="0">0</button>${ok ? `<button data-k="ok" class="okk" aria-label="تأكيد"><svg viewBox="0 0 24 24"><path d="M5 13l5 5L19 7"/></svg></button>` : "<span></span>"}</div>`;
export function bindPad(root, f) {
  root.querySelectorAll(".pad button").forEach((b) => (b.onclick = () => f(b.dataset.k)));
}
