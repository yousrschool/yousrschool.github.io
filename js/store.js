// What the app remembers. It stays on this device: nothing here is ever sent anywhere.
import { PACKS } from "../packs/index.js";
const KEY = "yousr.v1", DAY = 864e5;
let db;
try { db = JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { db = null; }
if (!db || db.v !== 1) db = { v: 1, kids: [], cur: null, mute: false };
export const store = db;
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} };
export const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / DAY); };
export const kid = () => db.kids.find((k) => k.id === db.cur) || null;
export function addKid(name, sex, year) { const k = { id: Date.now().toString(36), name, sex, year, packs: {}, days: [], sec: 0 }; db.kids.push(k); db.cur = k.id; save(); return k; }
export function dropKid(id) { db.kids = db.kids.filter((k) => k.id !== id); if (db.cur === id) db.cur = null; save(); }
/** dx: lesson → 0|1|2 · lv: lesson → best result (0–1) for each level · miss: questions to ask again */
export const pk = (k, id) => (k.packs[id] ??= { dx: {}, skip: false, lv: {}, miss: [], learned: {} });

export const PASS = 0.67;
export const top = (p, id) => { const b = p.lv[id] || []; return b[2] >= PASS ? 3 : b[1] >= PASS ? 2 : b[0] >= PASS ? 1 : 0; };
export const dxDone = (k, pack) => { const p = pk(k, pack.id); return p.skip || pack.lessons.every((l) => p.dx[l.id] !== undefined); };
/** First level to work on: from the short test, then from the levels already passed. */
export const startLevel = (p, id) => { const t = top(p, id); return Math.min(3, Math.max(t + 1, t ? 0 : (p.dx[id] ?? 0) + 1)); };
export const unlocked = (p, id, lv) => lv <= startLevel(p, id) || lv <= top(p, id);
export const tried = (p, id) => (p.lv[id] || []).some((v) => v !== undefined && v !== null);

/** ok = mastered · way = on the way · help = needs support · new = not seen yet */
export function status(p, id) {
  const t = top(p, id); if (t >= 2) return "ok"; if (t === 1) return "way";
  if (tried(p, id)) return (p.dx[id] ?? 0) === 2 || (p.lv[id][1] !== undefined && p.lv[id][1] !== null && (p.dx[id] ?? 0) > 0) ? "way" : "help";
  return p.dx[id] === undefined ? "new" : p.dx[id] === 0 ? "help" : "way";
}
export const ST = { ok: "متقَن", way: "في الطريق", help: "يحتاج إلى دعم", new: "لم يبدأ بعد" };
/** Weak lessons first, each group in the order of the programme. */
export function plan(pack, p) {
  const rank = (l) => { const s = status(p, l.id), t = top(p, l.id); return t === 3 ? 9 : s === "help" ? 0 : s === "new" ? 1 : s === "way" ? 2 + t : 6; };
  return pack.lessons.map((l, i) => [rank(l), i, l]).filter((e) => e[0] < 9).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((e) => e[2]);
}
export function finish(p, id, lv, score) { const b = (p.lv[id] ??= []); for (let i = 0; i < 3; i++) b[i] ??= null; b[lv - 1] = Math.max(b[lv - 1] ?? 0, score); save(); }

// ---------- spaced review ----------
const GAP = [1, 3, 7];
export function missed(p, l, q) { if (["trace", "memory", "path"].includes(q.t)) return; const s = JSON.stringify(q); if (p.miss.some((m) => JSON.stringify(m.q) === s)) return; p.miss.push({ l, q, b: 0, d: today() + 1 }); if (p.miss.length > 60) p.miss.shift(); save(); }
export const due = (p) => p.miss.filter((m) => m.d <= today()).slice(0, 8);
export function reviewed(p, m, right) { if (right) { m.b++; if (m.b >= GAP.length) p.miss = p.miss.filter((x) => x !== m); else m.d = today() + GAP[m.b]; } else { m.b = 0; m.d = today() + 1; } save(); }
export function tick(k, sec) { k.sec += sec; const t = today(); if (!k.days.includes(t)) k.days.push(t); save(); }
export const packOf = (year, subject, term = 1) => Object.values(PACKS).find((x) => x.year === year && x.subject === subject && x.term === term);
export const terms = (year) => [...new Set(Object.values(PACKS).filter((x) => x.year === year).map((x) => x.term))].sort();
