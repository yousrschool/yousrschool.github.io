// السنة الثانية · الرياضيات · الفصل الأول (الأسابيع 2–11). Lessons: official annual plan (Sept 2018).
import { R, one, shuf, some, uniq, pick, multi, order, match, sort, keys, near, num, nums, nword, nwordG } from "./util.js";

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const strip = (vals) => ({ k: "strip", vals });
const eq = (x) => ({ k: "eq", x });
const blocks = (n) => ({ k: "blocks", t: Math.floor(n / 10), u: n % 10 });
const T = (x) => ({ x });
const CALC = "نَحْسُبُ، ثُمَّ نَكْتُبُ النَّاتِج.", MISS = "مَا الْعَدَدُ النَّاقِص؟", WRITE = "نَكْتُبُ الْعَدَدَ النَّاقِص.";
const swap = (n) => (n % 10) * 10 + Math.floor(n / 10);
const cands = (n, lo, hi) => uniq([swap(n), n + 10, n - 10, n + 1, n - 1, n + 2]).filter((v) => v !== n && v >= lo && v <= hi);

// ---------- numbers ----------
const qHear = (lo, hi, k = 3) => { const n = R(lo, hi); return pick(`أَيْنَ الْعَدَدُ ${nword(n)}؟`, num(n), nums(shuf(cands(n, Math.max(lo - 10, 0), Math.min(hi + 10, 100)).slice(0, 4)).slice(0, k - 1))); };
const qBlocks = (lo, hi, typed) => { const n = R(lo, hi); return typed ? keys("نَعُدُّ الْعَشَرَاتِ وَالْآحَاد، ثُمَّ نَكْتُبُ الْعَدَد.", "□", n, { scene: blocks(n) }) : pick("نَعُدُّ الْعَشَرَاتِ وَالْآحَاد، ثُمَّ نَخْتَار.", num(n), nums(cands(n, 1, 100).slice(0, 2)), { scene: blocks(n) }); };
const qStrip = (lo, hi, len = 5, back = false, typed = false) => { const s = R(lo, hi - len + 1), v = range(s, s + len - 1); if (back) v.reverse(); const h = R(1, len - 2), a = v[h], vals = v.slice(); vals[h] = null; return typed ? keys(WRITE, null, a, { scene: strip(vals) }) : pick(MISS, num(a), nums(uniq([...cands(a, 0, 100), ...range(0, 100).sort((x, y) => Math.abs(x - a) - Math.abs(y - a))]).filter((x) => x !== a && !vals.includes(x)).slice(0, 2)), { scene: strip(vals) }); };
const qAround = (lo, hi) => { const n = R(lo + 1, hi - 1), b = Math.random() < 0.5; return keys(b ? "مَا الْعَدَدُ الَّذِي يَأْتِي قَبْلَهُ مُبَاشَرَة؟" : "مَا الْعَدَدُ الَّذِي يَأْتِي بَعْدَهُ مُبَاشَرَة؟", null, b ? n - 1 : n + 1, { scene: strip(b ? [null, n] : [n, null]) }); };
const qCmp = (lo, hi) => { const a = R(lo, hi), b = Math.random() < 0.15 ? a : Math.random() < 0.4 && swap(a) >= lo && swap(a) <= hi ? swap(a) : R(lo, hi), s = a < b ? "<" : a > b ? ">" : "="; return pick("مَا الرَّمْزُ الْمُنَاسِب؟", { x: s, num: 1, k: "<=>".indexOf(s) }, ["<", "=", ">"].filter((x) => x !== s).map((x) => ({ x, num: 1, k: "<=>".indexOf(x) })), { scene: eq(`${a} □ ${b}`), keep: 1, ltr: 1 }); };
const qOrder = (lo, hi, k, desc) => order(desc ? "نُرَتِّبُ مِنَ الْأَكْبَرِ إِلَى الْأَصْغَر." : "نُرَتِّبُ مِنَ الْأَصْغَرِ إِلَى الْأَكْبَر.", some(range(lo, hi), k).sort((a, b) => (desc ? b - a : a - b)).map(String), { ltr: 1 });
const qBig = (lo, hi, small) => { const a = R(Math.max(lo, 12), hi), v = uniq([a, swap(a), R(lo, hi), R(lo, hi)]).filter((x) => x >= lo && x <= hi).slice(0, 3); while (v.length < 3) { const x = R(lo, hi); if (!v.includes(x)) v.push(x); } const m = (small ? Math.min : Math.max)(...v); return pick(small ? "مَا أَصْغَرُ عَدَد؟" : "مَا أَكْبَرُ عَدَد؟", num(m), nums(v.filter((x) => x !== m))); };
const qWord = (lo, hi) => { const n = R(lo, hi); return pick("نَقْرَأُ الْعَدَد، ثُمَّ نَخْتَارُ كِتَابَتَهُ بِالْأَرْقَام.", num(n), nums(cands(n, 1, 100).slice(0, 2)), { scene: { k: "word", x: nword(n) } }); };
const qWordM = (lo, hi) => match("نَصِلُ كُلَّ عَدَدٍ بِكِتَابَتِهِ بِالْحُرُوف.", some(range(lo, hi).filter((n) => n % 10), 3).map((n) => [num(n), T(nword(n))]));

// ---------- tens and ones ----------
const qTU = (lo, hi) => { const n = R(lo, hi), t = Math.random() < 0.5; return pick(t ? "مَا رَقْمُ الْعَشَرَات؟" : "مَا رَقْمُ الْآحَاد؟", num(t ? Math.floor(n / 10) : n % 10), nums(uniq([t ? n % 10 : Math.floor(n / 10), ...near(t ? Math.floor(n / 10) : n % 10, 3, 0, 9)]).filter((v) => v !== (t ? Math.floor(n / 10) : n % 10)).slice(0, 2)), { scene: { k: "bignum", n } }); };
const qDec = (lo, hi) => { const n = R(lo, hi), t = Math.floor(n / 10) * 10, u = n % 10; if (!u) return qDec(lo, hi); return Math.random() < 0.5 ? keys(WRITE, `${n} = ${t} + □`, u) : keys(WRITE, `${n} = □ + ${u}`, t); };
const qDecPick = (lo, hi) => { const n = R(lo, hi); if (n % 10 === 0 || n % 11 === 0) return qDecPick(lo, hi); const t = Math.floor(n / 10), u = n % 10, o = (x) => ({ x, num: 1 }); return pick("أَيُّ تَفْكِيكٍ صَحِيح؟", o(`${t * 10} + ${u}`), [o(`${u * 10} + ${t}`), o(`${t} + ${u}`)], { scene: { k: "bignum", n }, col: 1 }); };
const qMake = (lo, hi) => { const n = R(lo, hi); if (n % 10 < 2) return qMake(lo, hi); const t = Math.floor(n / 10), u = n % 10; return keys("نَكْتُبُ الْعَدَدَ الْمُنَاسِب.", null, n, { scene: { k: "tu", t, u } }); };

// ---------- adding and taking away ----------
const add = (a, b) => keys(CALC, `${a} + ${b} = □`, a + b), sub = (a, b) => keys(CALC, `${a} − ${b} = □`, a - b);
const qAdd29 = (carry) => { for (;;) { const a = R(5, 24), b = R(2, 29 - a), c = (a % 10) + (b % 10) > 9; if (c === !!carry) return add(a, b); } };
const qSub29 = (borrow) => { for (;;) { const a = R(8, 29), b = R(2, Math.min(a - 1, 9)), c = a % 10 < b % 10; if (c === !!borrow) return sub(a, b); } };
const qHole = () => { const a = R(5, 20), b = R(2, 9), c = a + b; return c > 29 ? qHole() : one([keys(WRITE, `${a} + □ = ${c}`, b), keys(WRITE, `□ + ${b} = ${c}`, a), keys(WRITE, `${c} − □ = ${a}`, b)]); };
const qTen = (lo, hi, typed = true) => { const n = R(lo, hi); if (n % 10 === 0) return qTen(lo, hi, typed); const up = Math.ceil(n / 10) * 10; return typed ? keys("كَمْ يَنْقُصُ لِنَصِلَ إِلَى الْعَشَرَةِ الْمُوَالِيَة؟", `${n} + □ = ${up}`, up - n, { scene: { k: "line", from: up - 10, to: up, at: n } }) : pick("مَا الْعَشَرَةُ الْمُوَالِيَة؟", num(up), nums([up - 10, up + 10].filter((x) => x > 0)), { scene: { k: "bignum", n } }); };
const qCol = (carry = false) => { for (;;) { const a = R(12, 78), b = R(11, 87); if (a + b > 99 || (a % 10) + (b % 10) > 9) continue; return { t: "col", q: "نَجْمَعُ الْآحَاد، ثُمَّ الْعَشَرَات.", a, b, r: a + b }; } };
const qTo100 = () => { const t = R(1, 9) * 10; return keys("نُكْمِلُ إِلَى الْمِئَة.", `${t} + □ = 100`, 100 - t); };
const qAdd99 = () => { for (;;) { const a = R(12, 78), b = R(11, 87); if (a + b <= 99 && (a % 10) + (b % 10) <= 9) return add(a, b); } };
const qTens = () => { const a = R(1, 8), b = R(1, 10 - a); return add(a * 10, b * 10); };

// ---------- word problems: fixed numbers, so that the Arabic agreement is always right ----------
export const PROB = {
  1: [
    ["فِي الْحَدِيقَةِ 12 شَجَرَةً، وَزَرَعَ الْبُسْتَانِيُّ 4 أَشْجَارٍ أُخْرَى. كَمْ شَجَرَةً صَارَتْ فِي الْحَدِيقَةِ؟", "+", 12, 4, "Deciduous tree"], ["مَعَ رَيَّانَ 18 دِينَارًا، اشْتَرَى مِمْحَاةً بِـ 5 دَنَانِيرَ. كَمْ دِينَارًا بَقِيَ مَعَهُ؟", "−", 18, 5, "Coin"],
    ["عِنْدَ سَارَةَ 15 صُورَةً، وَأَعْطَتْهَا هِبَةُ 3 صُوَرٍ. كَمْ صُورَةً صَارَ عِنْدَهَا؟", "+", 15, 3, "Framed picture"], ["فِي الْعُلْبَةِ 19 قَلَمًا، أَخَذَ أَنَسٌ 6 أَقْلَامٍ. كَمْ قَلَمًا بَقِيَ فِي الْعُلْبَةِ؟", "−", 19, 6, "Pencil"],
    ["عَلَى الرَّفِّ 11 كِتَابًا، وَوَضَعَتِ الْمُعَلِّمَةُ 7 كُتُبٍ أُخْرَى. كَمْ كِتَابًا صَارَ عَلَى الرَّفِّ؟", "+", 11, 7, "Books"], ["فِي السَّلَّةِ 16 بُرْتُقَالَةً، أَكَلَ الْأَطْفَالُ 4 بُرْتُقَالَاتٍ. كَمْ بُرْتُقَالَةً بَقِيَتْ؟", "−", 16, 4, "Tangerine"]],
  2: [
    ["فِي الْقِسْمِ 14 بِنْتًا وَ 13 وَلَدًا. كَمْ تِلْمِيذًا فِي الْقِسْمِ؟", "+", 14, 13, "School"], ["مَعَ لِينَةَ 27 دِينَارًا، اشْتَرَتْ حَلْوَى بِـ 12 دِينَارًا. كَمْ دِينَارًا بَقِيَ مَعَهَا؟", "−", 27, 12, "Coin"],
    ["قَرَأَ عُمَرُ 15 صَفْحَةً يَوْمَ الْأَحَدِ وَ 12 صَفْحَةً يَوْمَ الثُّلَاثَاءِ. كَمْ صَفْحَةً قَرَأَ؟", "+", 15, 12, "Open book"], ["فِي الْخُمِّ 28 دَجَاجَةً، خَرَجَتْ مِنْهَا 15 دَجَاجَةً. كَمْ دَجَاجَةً بَقِيَتْ فِي الْخُمِّ؟", "−", 28, 15, "Chicken"],
    ["قَطَفَ سَلِيمٌ 13 حَبَّةَ تِينٍ، وَقَطَفَتْ مَرَامُ 16 حَبَّةً. كَمْ حَبَّةً قَطَفَا مَعًا؟", "+", 13, 16, "Basket"], ["فِي الْحَافِلَةِ 26 رَاكِبًا، نَزَلَ مِنْهَا 14 رَاكِبًا. كَمْ رَاكِبًا بَقِيَ فِي الْحَافِلَةِ؟", "−", 26, 14, "Bus"]],
  3: [
    ["فِي الْمَكْتَبَةِ 42 قِصَّةً وَ 35 مَجَلَّةً. كَمْ كِتَابًا وَمَجَلَّةً فِي الْمَكْتَبَةِ؟", "+", 42, 35, "Books"], ["فِي الْحَافِلَةِ 58 مُسَافِرًا، نَزَلَ مِنْهَا 16 مُسَافِرًا. كَمْ مُسَافِرًا بَقِيَ؟", "−", 58, 16, "Bus"],
    ["جَمَعَ الْفَلَّاحُ 64 بَيْضَةً، وَبَاعَ مِنْهَا 30 بَيْضَةً. كَمْ بَيْضَةً بَقِيَتْ عِنْدَهُ؟", "−", 64, 30, "Egg"], ["اشْتَرَى تَيْمٌ دَفْتَرًا بِـ 45 دِينَارًا وَقَلَمًا بِـ 20 دِينَارًا. كَمْ دِينَارًا دَفَعَ؟", "+", 45, 20, "Coin"],
    ["غَرَسَ تَلَامِيذُ الْمَدْرَسَةِ 31 شَجَرَةً فِي الْخَرِيفِ وَ 26 شَجَرَةً فِي الرَّبِيعِ. كَمْ شَجَرَةً غَرَسُوا؟", "+", 31, 26, "Deciduous tree"], ["فِي الْمَلْعَبِ 79 مُتَفَرِّجًا، خَرَجَ مِنْهُمْ 25 مُتَفَرِّجًا. كَمْ مُتَفَرِّجًا بَقِيَ؟", "−", 79, 25, "Stadium"]],
};
const res = (p) => (p[1] === "+" ? p[2] + p[3] : p[2] - p[3]);
const READP = "نَقْرَأُ الْمَسْأَلَة، ثُمَّ نَكْتُبُ الْجَوَاب.";
const qProb = (p) => keys(READP, null, res(p), { scene: { k: "prob", x: p[0], i: p[4] }, full: `${p[2]} ${p[1]} ${p[3]} = ${res(p)}` });
const qOp = (p) => { const o = (s) => ({ x: s === "+" ? `${p[2]} + ${p[3]}` : `${Math.max(p[2], p[3])} − ${Math.min(p[2], p[3])}`, num: 1 }); return pick("أَيُّ عَمَلِيَّةٍ تُنَاسِبُ الْمَسْأَلَة؟", o(p[1]), [o(p[1] === "+" ? "−" : "+")], { scene: { k: "prob", x: p[0], i: p[4] } }); };

// ---------- tables and positions ----------
const COLS = ["أ", "ب", "ج", "د", "ه"];
const GI = ["Star", "Rabbit", "Red apple", "Kite", "Bird", "Tulip"];
const qGrid = (cols, rows, find) => { const it = some(GI, 3), cells = some(range(0, cols * rows - 1), 3).map((i) => [i % cols, Math.floor(i / cols)]), k = 0, name = ([c, r]) => `( ${COLS[c]} ، ${r + 1} )`, scene = { k: "grid", cols, rows, items: it.map((i, j) => ({ i, at: cells[j] })) };
  if (find) return pick("مَا الصُّورَةُ الْمَوْجُودَةُ فِي هٰذِهِ الْخَانَة؟", { i: it[k] }, it.slice(1).map((i) => ({ i })), { scene: { ...scene, ask: name(cells[k]) } });
  const wrong = uniq([name([cells[k][0], (cells[k][1] + 1) % rows]), name([(cells[k][0] + 1) % cols, cells[k][1]]), name(cells[1])]).filter((x) => x !== name(cells[k])).slice(0, 2);
  return pick("مَا خَانَةُ هٰذِهِ الصُّورَة؟", T(name(cells[k])), wrong.map(T), { scene: { ...scene, askI: it[k] } }); };
const C4 = ["coral", "blue", "sun", "green"], S4 = ["circle", "square", "triangle", "star"];
const qTwo = () => { const cs = some(C4, 3), ss = some(S4, 3), c = R(0, 2), r = R(0, 2), o = (cc, s) => ({ s: { k: "shape", s, c: cc } }); return pick("أَيُّ شَكْلٍ نَضَعُ فِي الْخَانَةِ الْفَارِغَة؟", o(cs[r], ss[c]), shuf([o(cs[(r + 1) % 3], ss[c]), o(cs[r], ss[(c + 1) % 3]), o(cs[(r + 2) % 3], ss[(c + 2) % 3])]), { scene: { k: "two", cs, ss, c, r } }); };
const ACT = [["الرَّسْمُ", "Artist palette", "الرَّسْمِ"], ["الرِّيَاضَةُ", "Soccer ball", "الرِّيَاضَةِ"], ["الْمُوسِيقَى", "Violin", "الْمُوسِيقَى"], ["الْقِرَاءَةُ", "Open book", "الْقِرَاءَةِ"]];
const tbl = (hi) => { const a = some(ACT, 3), v = some(range(5, hi), 3); return { a, v, scene: { k: "table", rows: a.map((x, i) => [x[1], x[0], v[i]]) } }; };
const qTab = (hi) => { const { a, v, scene } = tbl(hi), k = R(0, 2); return pick(`كَمْ تِلْمِيذًا فِي ${a[k][2]}؟`, num(v[k]), nums(v.filter((_, i) => i !== k)), { scene }); };
const qTabM = (hi) => { const { a, v, scene } = tbl(hi), less = Math.random() < 0.5, m = (less ? Math.min : Math.max)(...v), k = v.indexOf(m); return pick(less ? "أَيُّ نَشَاطٍ فِيهِ أَقَلُّ عَدَدٍ مِنَ التَّلَامِيذ؟" : "أَيُّ نَشَاطٍ فِيهِ أَكْبَرُ عَدَدٍ مِنَ التَّلَامِيذ؟", { x: a[k][0], i: a[k][1] }, a.filter((_, i) => i !== k).map((x) => ({ x: x[0], i: x[1] })), { scene }); };
const qTabS = (hi) => { for (;;) { const { a, v, scene } = tbl(hi); if ((v[0] % 10) + (v[1] % 10) > 9) continue; return keys(`كَمْ تِلْمِيذًا فِي ${a[0][2]} وَ${a[1][2]} مَعًا؟`, null, v[0] + v[1], { scene }); } };

// ---------- lengths ----------
const qRuler = (from0 = true, typed) => { const n = R(3, 12), kind = one(["pencil", "ribbon"]), c = one(["blue", "coral", "green"]), sc = { k: "ruler", n, kind, c }; const q = kind === "pencil" ? "كَمْ سَنْتِيمِتْرًا طُولُ الْقَلَم؟" : "كَمْ سَنْتِيمِتْرًا طُولُ الشَّرِيط؟"; return typed ? keys(q, "□ سم", n, { scene: sc }) : pick(q, { x: `${n} سم` }, near(n, 2, 2, 14).map((v) => ({ x: `${v} سم` })), { scene: sc }); };
const qLonger = () => { const v = some(range(4, 15), 3), m = Math.max(...v); return pick("مَا أَطْوَلُ شَرِيط؟", T(`${m} سم`), v.filter((x) => x !== m).map((x) => T(`${x} سم`))); };
const qDiff = () => { const a = R(6, 12), b = R(3, a - 1); return keys("بِكَمْ سَنْتِيمِتْرًا يَزِيدُ الْأَزْرَقُ عَلَى الْأَحْمَر؟", "□ سم", a - b, { scene: { k: "two-rib", a, b } }); };
const qSegs = () => { const a = R(3, 7), b = R(2, 6); return keys("مَا طُولُ الْمَسَارِ كُلِّه؟", "□ سم", a + b, { scene: { k: "segs", a, b } }); };

// ---------- polygons, alignment ----------
const POLY = ["tri", "quad", "pent", "rect", "hex"], NOT = ["circle", "open", "curve", "drop"];
const sh = (p) => ({ s: { k: "poly", p } });
const SIDES = { tri: 3, quad: 4, rect: 4, pent: 5, hex: 6 };
const qPoly = () => multi("نَلْمَسُ الْمُضَلَّعَاتِ فَقَطْ.", some(POLY, 3).map(sh), some(NOT, 3).map(sh));
const qSides = () => { const p = one(POLY); return pick("كَمْ ضِلْعًا لِهٰذَا الْمُضَلَّع؟", num(SIDES[p]), nums(near(SIDES[p], 2, 3, 7)), { scene: { k: "poly", p, big: 1 } }); };
const qIsPoly = () => { const yes = Math.random() < 0.5, p = yes ? one(POLY) : one(NOT); return pick("هَلْ هٰذَا الشَّكْلُ مُضَلَّع؟", { x: yes ? "نَعَمْ" : "لَا", k: yes ? 0 : 1 }, [{ x: yes ? "لَا" : "نَعَمْ", k: yes ? 1 : 0 }], { scene: { k: "poly", p, big: 1 }, keep: 1 }); };
const qLine = (hard) => { const yes = Math.random() < 0.5; return pick("هَلِ الْأَشْيَاءُ عَلَى اسْتِقَامَةٍ وَاحِدَة؟", { x: yes ? "نَعَمْ" : "لَا", k: yes ? 0 : 1 }, [{ x: yes ? "لَا" : "نَعَمْ", k: yes ? 1 : 0 }], { scene: { k: "align", ok: yes, i: one(["Deciduous tree", "Palm tree", "Star"]), d: hard ? 11 : 24, up: R(0, 1) }, keep: 1 }); };

// ---------- double and half ----------
const qDbl = (hi, typed) => { const n = R(2, hi); return typed ? keys(`مَا ضِعْفُ الْعَدَدِ ${nwordG(n)}؟`, `${n} + ${n} = □`, 2 * n) : pick(`مَا ضِعْفُ الْعَدَدِ ${nwordG(n)}؟`, num(2 * n), nums(uniq([n + 2, 2 * n + 2, 2 * n - 1]).filter((x) => x !== 2 * n && x !== n).slice(0, 2)), { scene: { k: "twin", n } }); };
const qHalf = (hi, typed) => { const n = R(2, hi); return typed ? keys(`مَا نِصْفُ الْعَدَدِ ${nwordG(2 * n)}؟`, `□ + □ = ${2 * n}`, n) : pick(`مَا نِصْفُ الْعَدَدِ ${nwordG(2 * n)}؟`, num(n), nums(uniq([n + 1, n - 1, 2 * n - 2]).filter((x) => x > 0 && x !== n).slice(0, 2)), { scene: { k: "share", n: 2 * n } }); };
const qDblM = (hi) => match("نَصِلُ كُلَّ عَدَدٍ بِضِعْفِه.", some(range(2, hi), 4).map((n) => [num(n), num(2 * n)]));

export { range, strip, eq, cands, qHear, qStrip, qAround, qBig, qOrder, qCmp, qDbl, qHalf, qDblM, qWord, qWordM, qDiff, qRuler, qOp, qProb };

export default {
  id: "ma2", year: 2, term: 1, subject: "math", title: "الرياضيات", book: "رياضياتي بِيُسْر",
  lessons: [
    { id: "n29", icon: { x: "29", num: 1 }, title: "الأعداد إلى 29", page: "3",
      learn: [{ say: ["عَشَرَتَانِ وَأَرْبَعَةُ آحَاد: أَرْبَعَةٌ وَعِشْرُون."], scene: { ...blocks(24), n: 24 } }],
      gen: { 1: () => [qBlocks(11, 19), qHear(11, 29), qBlocks(20, 29), qStrip(10, 29), qHear(20, 29), qStrip(15, 29)], 2: () => [qBlocks(11, 29, 1), qStrip(9, 29, 6), qAround(10, 29), qWord(11, 29), qStrip(9, 29, 6, true), qBlocks(11, 29, 1)], 3: () => [qStrip(9, 29, 6, true, true), qWordM(11, 29), qAround(9, 29), qOrder(9, 29, 5), qStrip(9, 29, 6, false, true)] },
      dx: { med: () => qAround(10, 29), easy: () => qBlocks(11, 29) } },
    { id: "cmp", icon: { x: "< >", num: 1 }, title: "مقارنة الأعداد وترتيبها", page: "4، 9",
      learn: [{ say: ["نُقَارِنُ الْعَشَرَاتِ أَوَّلًا، ثُمَّ الْآحَاد."], scene: eq("29 > 17") }],
      gen: { 1: () => [qBig(5, 29), qCmp(5, 29), qBig(5, 29, 1), qCmp(10, 29), qOrder(5, 29, 3), qCmp(10, 29)], 2: () => [qCmp(10, 69), qOrder(10, 69, 4), qBig(20, 99), qCmp(20, 99), qOrder(10, 69, 4, 1), qCmp(20, 99)], 3: () => [qOrder(20, 99, 5), qCmp(30, 99), qBig(30, 99, 1), qOrder(20, 99, 5, 1), qCmp(30, 99), qAround(30, 99)] },
      dx: { med: () => qOrder(20, 99, 4), easy: () => qCmp(5, 29) } },
    { id: "grd", icon: { i: "Clipboard" }, title: "الجدول وتعيين المواقع", page: "4",
      learn: [{ say: ["نَقْرَأُ الْحَرْفَ أَوَّلًا، ثُمَّ الرَّقْم."], scene: { k: "grid", cols: 3, rows: 3, items: [{ i: "Star", at: [1, 2] }], ask: "( ب ، 3 )" } }],
      gen: { 1: () => [qGrid(3, 3, 1), qTwo(), qGrid(3, 3, 1), qTwo(), qGrid(4, 3, 1)], 2: () => [qGrid(4, 3), qTwo(), qGrid(4, 3), qTwo(), qGrid(4, 4)], 3: () => [qGrid(5, 4), qGrid(5, 4, 1), qTwo(), qGrid(5, 4), qGrid(5, 5)] },
      dx: { med: () => qGrid(4, 4), easy: () => qTwo() } },
    { id: "as", icon: { x: "+ −", num: 1 }, title: "الجمع والطرح إلى 29", page: "3، 5",
      learn: [{ say: ["اثْنَا عَشَر، زَائِد خَمْسَة. نَجْمَعُ الْآحَاد، وَتَبْقَى الْعَشَرَة."], scene: eq("12 + 5 = 17") }],
      gen: { 1: () => [qAdd29(), qSub29(), qAdd29(), qSub29(), qAdd29(), qSub29()], 2: () => [qAdd29(1), qSub29(), qAdd29(1), qHole(), qSub29(1), qHole()], 3: () => [qHole(), qSub29(1), qHole(), qAdd29(1), qSub29(1), qHole()] },
      dx: { med: qHole, easy: () => qAdd29() } },
    { id: "prb", icon: { i: "Thinking face" }, title: "حلّ المسائل", page: "5، 9",
      learn: [{ say: ["نَقْرَأُ الْمَسْأَلَة. هَلْ يَزِيدُ الْعَدَدُ أَمْ يَنْقُص؟"], scene: { k: "lines", a: ["أَضَافَ، جَمَعَ، مَعًا ← +", "أَخَذَ، أَكَلَ، بَقِيَ ← −"] } }],
      gen: { 1: () => { const p = some(PROB[1], 5); return [qOp(p[0]), qProb(p[1]), qOp(p[2]), qProb(p[3]), qProb(p[4])]; }, 2: () => { const p = some(PROB[2], 5); return [qOp(p[0]), qProb(p[0]), qProb(p[1]), qProb(p[2]), qProb(p[3])]; }, 3: () => some(PROB[3], 5).map(qProb) },
      dx: { med: () => qProb(one(PROB[2])), easy: () => qOp(one(PROB[1])) } },
    { id: "tu", icon: { i: "Abacus" }, title: "العشرات والآحاد إلى 99", page: "7–8",
      learn: [{ say: ["أَرْبَعُ عَشَرَاتٍ وَثَلَاثَةُ آحَاد: ثَلَاثَةٌ وَأَرْبَعُون."], scene: { ...blocks(43), n: 43 } }],
      gen: { 1: () => [qBlocks(21, 69), qHear(30, 69), qTU(21, 69), qBlocks(40, 69), qHear(40, 69), qTU(30, 69)], 2: () => [qBlocks(40, 99, 1), qDecPick(21, 69), qMake(30, 69), qWord(30, 99), qDec(21, 69), qHear(60, 99)], 3: () => [qDec(60, 99), qMake(60, 99), qWordM(40, 99), qDec(60, 99), qStrip(60, 99, 6, false, true), qMake(70, 99)] },
      dx: { med: () => qMake(40, 99), easy: () => qBlocks(21, 69) } },
    { id: "ten", icon: { x: "+? =50", num: 1 }, title: "إتمام عدد إلى العشرة الموالية", page: "8",
      learn: [{ say: ["سَبْعَةٌ وَأَرْبَعُون، زَائِد ثَلَاثَة، يُسَاوِي خَمْسِين."], scene: { k: "line", from: 40, to: 50, at: 47, eq: "47 + 3 = 50" } }],
      gen: { 1: () => [qTen(11, 29, false), qTen(11, 29), qTen(21, 49, false), qTen(11, 29), qTen(21, 49), qTen(21, 39)], 2: () => [1, 2, 3, 4, 5, 6].map(() => qTen(31, 69)), 3: () => [1, 2, 3, 4, 5, 6].map((i) => { const q = qTen(51, 99); return i % 2 ? { ...q, scene: undefined } : q; }) },
      dx: { med: () => qTen(31, 89), easy: () => qTen(11, 49, false) } },
    { id: "dat", icon: { i: "Bar chart" }, title: "قراءة الجدول", page: "10",
      learn: [{ say: ["كُلُّ سَطْرٍ فِيهِ نَشَاطٌ وَعَدَدُ تَلَامِيذِه."], scene: { k: "table", rows: [["Artist palette", "الرَّسْمُ", 12], ["Soccer ball", "الرِّيَاضَةُ", 25]] } }],
      gen: { 1: () => [1, 2, 3, 4, 5].map(() => qTab(29)), 2: () => [qTabM(49), qTab(49), qTabM(49), qTabM(69), qTab(69)], 3: () => [qTabS(40), qTabM(89), qTabS(40), qTabM(89), qTabS(45)] },
      dx: { med: () => qTabM(49), easy: () => qTab(29) } },
    { id: "len", icon: { i: "Straight ruler" }, title: "قياس الأطوال بالسنتيمتر", page: "10، 12",
      learn: [{ say: ["نَضَعُ الصِّفْرَ فِي بِدَايَةِ الْقَلَم، ثُمَّ نَقْرَأُ الْعَدَدَ فِي نِهَايَتِه."], scene: { k: "ruler", n: 6, kind: "pencil", c: "blue" } }],
      gen: { 1: () => [qRuler(), qLonger(), qRuler(), qRuler(), qLonger()], 2: () => [qRuler(1, 1), qLonger(), qRuler(1, 1), qDiff(), qRuler(1, 1)], 3: () => [qDiff(), qSegs(), qDiff(), qSegs(), qRuler(1, 1)] },
      dx: { med: () => qRuler(1, 1), easy: () => qRuler() } },
    { id: "col", icon: { x: "100", num: 1 }, title: "جمع عددين والعدد 100", page: "11",
      learn: [{ say: ["نَجْمَعُ الْآحَادَ مَعَ الْآحَاد، ثُمَّ الْعَشَرَاتِ مَعَ الْعَشَرَات."], scene: { k: "colS", a: 34, b: 25, r: 59 } }, { say: ["عَشْرُ عَشَرَاتٍ هِيَ مِئَة."], scene: { k: "blocks", t: 10, u: 0, n: 100 } }],
      gen: { 1: () => [qTens(), qCol(), qTens(), qCol(), qStrip(90, 100, 6)], 2: () => [qCol(), qTo100(), qCol(), qTo100(), qCol()], 3: () => [qAdd99(), qTo100(), qAdd99(), qCol(), qAdd99(), qStrip(88, 100, 6, true, true)] },
      dx: { med: qCol, easy: qTens } },
    { id: "geo", icon: { i: "Triangular ruler" }, title: "المضلّعات والاستقامية", page: "8–9، 12",
      learn: [{ say: ["الْمُضَلَّعُ خَطٌّ مُغْلَق، وَكُلُّ أَضْلَاعِهِ مُسْتَقِيمَة."], scene: { k: "trioS", a: ["tri", "rect", "pent"].map((p) => ({ k: "poly", p })) } }],
      gen: { 1: () => [qLine(), qIsPoly(), qLine(), qIsPoly(), qPoly()], 2: () => [qPoly(), qLine(1), qSides(), qIsPoly(), qLine(1)], 3: () => [qSides(), qPoly(), qLine(1), qSides(), qPoly()] },
      dx: { med: qSides, easy: () => qIsPoly() } },
    { id: "dbl", icon: { x: "×2 ÷2", num: 1 }, title: "الضعف والنصف", page: "12",
      learn: [{ say: ["أَرْبَعَة، زَائِد أَرْبَعَة، يُسَاوِي ثَمَانِيَة. ثَمَانِيَةٌ هِيَ ضِعْفُ أَرْبَعَة."], scene: { k: "twin", n: 4, eq: "4 + 4 = 8" } }, { say: ["نِصْفُ ثَمَانِيَةٍ هُوَ أَرْبَعَة."], scene: { k: "share", n: 8, done: 1 } }],
      gen: { 1: () => [qDbl(5), qHalf(5), qDbl(6), qHalf(6), qDbl(5)], 2: () => [qDbl(10, 1), qHalf(6), qDblM(10), qDbl(10, 1), qHalf(8)], 3: () => [qHalf(10, 1), qDbl(10, 1), qHalf(10, 1), qDblM(10), qHalf(10, 1)] },
      dx: { med: () => qDbl(10, 1), easy: () => qDbl(5) } },
  ],
};
