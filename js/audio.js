// Voice and small sounds. Web Audio only: cached files play offline on iPhone too (no range requests needed).
import { AUDIO, BINS } from "./assets.js"; // AUDIO: key -> [bin, offset, length]
let ctx = null, cur = null, token = 0;
const bufs = new Map();
export const hash = (s) => { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); };
export let muted = false;
export const setMuted = (v) => { muted = v; if (v) stop(); };

/** Must be called inside a touch: phones keep sound locked until then. */
export function unlock() {
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state !== "running") ctx.resume();
}
document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); else if (ctx && ctx.state !== "running") ctx.resume(); });

const bins = new Map();
/** A bin holds many clips in one file: few requests on a weak connection, and simple to keep offline. */
export function bin(i) { if (!bins.has(i)) { const p = fetch(BINS[i]).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }); bins.set(i, p); p.catch(() => bins.delete(i)); } return bins.get(i); }
/** Fetch a subject's voices early, so the first question is not silent. */
export const packBin = (id) => { const i = BINS.findIndex((b) => b.includes(`/${id}-`)); if (i >= 0) bin(i).catch(() => {}); };
async function load(k) {
  if (bufs.has(k)) return bufs.get(k);
  const [b, off, len] = AUDIO[k], p = bin(b).then((a) => new Promise((ok, no) => ctx.decodeAudioData(a.slice(off, off + len), ok, no)));
  bufs.set(k, p); p.catch(() => bufs.delete(k)); if (bufs.size > 60) bufs.delete(bufs.keys().next().value);
  return p;
}
const url = (item) => { const k = item[0] === "@" ? item : hash(item); return AUDIO[k] ? k : null; };
export function stop() { token++; if (cur) { try { cur.stop(); } catch (e) {} cur = null; } }

/** Play one or several items, one after the other. "@ok-01" = the teacher's clip; any other text = the matching voice file. */
export async function say(items, gap = 180) {
  stop(); if (muted || !ctx) return; const my = token, rest = (ms) => new Promise((ok) => setTimeout(ok, ms));
  if (ctx.state !== "running") { await Promise.race([ctx.resume().catch(() => {}), rest(500)]); if (my !== token || ctx.state !== "running") return; } // the phone paused the sound: never leave the child waiting
  for (const it of [].concat(items).filter(Boolean)) {
    const u = url(it); if (!u) continue;
    let b; try { b = await load(u); } catch (e) { continue; }
    if (my !== token) return;
    await new Promise((ok) => { const s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination); s.onended = ok; cur = s; s.start(); setTimeout(ok, b.duration * 1000 + 500); });
    if (my !== token) return;
    await rest(gap); if (my !== token) return;
  }
}
export const preload = (items) => { if (ctx && !muted) [].concat(items).filter(Boolean).forEach((i) => { const u = url(i); if (u) load(u).catch(() => {}); }); };

function tone(f, t, d, type = "sine", v = 0.12) {
  if (!ctx || muted) return; const o = ctx.createOscillator(), g = ctx.createGain(), n = ctx.currentTime + t;
  o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, n + d);
  o.connect(g).connect(ctx.destination); o.start(n); o.stop(n + d + 0.05);
}
export const sfx = {
  tap: () => tone(520, 0, 0.09, "sine", 0.06), pop: () => { tone(420, 0, 0.07, "triangle", 0.1); tone(760, 0.04, 0.08, "sine", 0.07); },
  good: () => { tone(659, 0, 0.22); tone(880, 0.1, 0.32); }, soft: () => tone(294, 0, 0.25, "sine", 0.08),
  star: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.35, "sine", 0.11)),
};
