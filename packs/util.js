// Shared helpers for the content packs. Every question is plain JSON, so it can be stored and asked again later.
export const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const one = (arr) => arr[Math.floor(Math.random() * arr.length)];
export const shuf = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const some = (arr, n) => shuf(arr).slice(0, n);
export const uniq = (arr) => [...new Set(arr)];

/** pick: one right option. right/wrong are option objects {x:text}|{i:icon}|{s:scene}; a = index of the right one. */
export function pick(q, right, wrong, extra = {}) {
  const key = (o) => JSON.stringify(o);
  const seen = new Set([key(right)]), w = [];
  for (const o of wrong) if (!seen.has(key(o))) { seen.add(key(o)); w.push(o); }
  const opts = extra.keep ? [right, ...w].sort((a, b) => (a.k ?? 0) - (b.k ?? 0)) : shuf([right, ...w]);
  const { keep, ...rest } = extra;
  return { t: "pick", q, opts, a: opts.indexOf(right), ...rest };
}
/** multi: touch every right item. */
export const multi = (q, right, wrong, extra = {}) => {
  const all = shuf([...right.map((o) => [o, 1]), ...wrong.map((o) => [o, 0])]);
  return { t: "multi", q, opts: all.map((e) => e[0]), a: all.map((e, i) => (e[1] ? i : -1)).filter((i) => i >= 0), ...extra };
};
/** order: items are given in the right order; the game shuffles them. */
export const order = (q, items, extra = {}) => ({ t: "order", q, items, ...extra });
export const match = (q, pairs, extra = {}) => ({ t: "match", q, pairs, ...extra });
export const sort = (q, bins, items, extra = {}) => ({ t: "sort", q, bins, items: shuf(items), ...extra });
export const trace = (q, g, extra = {}) => ({ t: "trace", q, g, ...extra });
export const memory = (q, pairs, extra = {}) => ({ t: "memory", q, pairs, ...extra });
export const keys = (q, eq, a, extra = {}) => ({ t: "keys", q, eq, a: String(a), ...extra });

/** Numbers close to n, inside [lo, hi], all different from n. */
export function near(n, k, lo = 0, hi = 999) {
  const c = shuf([n - 1, n + 1, n - 2, n + 2]).concat(shuf([n - 3, n + 3, n + 4, n - 4, n + 5]));
  return uniq(c).filter((v) => v >= lo && v <= hi && v !== n).slice(0, k);
}
export const num = (n) => ({ x: String(n), num: 1 });
export const nums = (arr) => arr.map(num);

const ONES = ["صِفْر", "وَاحِد", "اثْنَان", "ثَلَاثَة", "أَرْبَعَة", "خَمْسَة", "سِتَّة", "سَبْعَة", "ثَمَانِيَة", "تِسْعَة", "عَشَرَة"];
const TEENS = { 11: "أَحَدَ عَشَر", 12: "اثْنَا عَشَر", 13: "ثَلَاثَةَ عَشَر", 14: "أَرْبَعَةَ عَشَر", 15: "خَمْسَةَ عَشَر", 16: "سِتَّةَ عَشَر", 17: "سَبْعَةَ عَشَر", 18: "ثَمَانِيَةَ عَشَر", 19: "تِسْعَةَ عَشَر" };
const TENS = ["", "", "عِشْرُون", "ثَلَاثُون", "أَرْبَعُون", "خَمْسُون", "سِتُّون", "سَبْعُون", "ثَمَانُون", "تِسْعُون"];
const ONES_C = ["", "وَاحِدٌ", "اثْنَانِ", "ثَلَاثَةٌ", "أَرْبَعَةٌ", "خَمْسَةٌ", "سِتَّةٌ", "سَبْعَةٌ", "ثَمَانِيَةٌ", "تِسْعَةٌ"]; // inside a longer number: full ending
const HUND = ["", "مِئَة", "مِئَتَان", "ثَلَاثُمِئَة", "أَرْبَعُمِئَة", "خَمْسُمِئَة", "سِتُّمِئَة", "سَبْعُمِئَة", "ثَمَانِيمِئَة", "تِسْعُمِئَة"];
/** Number name, fully vocalised, 0–999; the last word has its pausal form. */
export function nword(n) {
  if (n > 100) { const h = Math.floor(n / 100), r = n % 100; return r ? `${h === 2 ? "مِئَتَانِ" : h === 1 ? "مِئَةٌ" : HUND[h] + "ٍ"} وَ${nword(r)}` : HUND[h]; }
  if (n <= 10) return ONES[n];
  if (n < 20) return TEENS[n];
  if (n === 100) return "مِئَة";
  const u = n % 10, t = TENS[Math.floor(n / 10)];
  return u ? `${ONES_C[u]} وَ${t}` : t;
}
/** The same name after a preposition or as an object (اثنين، عشرين…). */
export const nwordG = (n) => nword(n).replace("اثْنَان", "اثْنَيْن").replace("اثْنَا عَشَر", "اثْنَيْ عَشَر").replace(/ُون$/, "ِين");
export const tensName = (d) => TENS[d];
