// السنة الثانية · الرياضيات · الفصل الثاني (المقطع 3، الأسابيع 13–21). Lessons: official annual plan (Sept 2018).
import { R, one, shuf, some, uniq, pick, multi, order, match, keys, near, num, nums, nword } from "./util.js";
import { range, eq, qAround, qOrder, qCmp, qDiff, qOp, qProb } from "./ma2.js";

const T = (x) => ({ x }), blk = (n) => ({ k: "blocks3", h: Math.floor(n / 100), t: Math.floor(n / 10) % 10, u: n % 10 });
const h = (n) => Math.floor(n / 100), t = (n) => Math.floor(n / 10) % 10, u = (n) => n % 10;
const MISS = "مَا الْعَدَدُ النَّاقِص؟", WRITE = "نَكْتُبُ الْعَدَدَ النَّاقِص.", YN = "هَلْ هٰذِهِ الزَّاوِيَةُ قَائِمَة؟";
/** Plausible mistakes for a three-digit number: digits exchanged, one ten or one hundred off. */
const c3 = (n, lo = 100, hi = 999) => uniq([h(n) * 100 + u(n) * 10 + t(n), t(n) * 100 + h(n) * 10 + u(n), n + 10, n - 10, n + 100, n - 100, n + 1]).filter((v) => v !== n && v >= lo && v <= hi);
const w3 = (n, k = 2, lo, hi) => nums(shuf(c3(n, lo, hi).slice(0, 4)).slice(0, k));

// ---------- numbers ----------
const N1 = [101, 106, 110, 112, 115, 118, 120, 124, 127, 130, 135, 139, 143, 148, 150, 154, 162, 167, 176, 180, 185, 191, 194, 199];
const N9 = [200, 205, 213, 235, 240, 258, 276, 300, 304, 317, 342, 369, 400, 408, 425, 451, 480, 500, 516, 534, 562, 593, 600, 607, 628, 645, 671, 700, 714, 739, 750, 786, 800, 812, 863, 890, 900, 924, 957, 999];
const qHear = (L, k = 3) => { const n = one(L); return pick(`أَيْنَ الْعَدَدُ ${nword(n)}؟`, num(n), w3(n, k - 1, 100, L === N1 ? 209 : 999)); };
const qBlk = (lo, hi, typed) => { const n = R(lo, hi); return typed ? keys("نَعُدُّ الْمِئَاتِ وَالْعَشَرَاتِ وَالْآحَاد، ثُمَّ نَكْتُبُ الْعَدَد.", "□", n, { scene: blk(n) }) : pick("نَعُدُّ الْمِئَاتِ وَالْعَشَرَاتِ وَالْآحَاد، ثُمَّ نَخْتَار.", num(n), w3(n), { scene: blk(n) }); };
/** Number strip that goes by ones, tens or hundreds. */
const qSeq = (lo, hi, step, len = 5, typed) => { const s = step === 1 ? R(lo, hi - len + 1) : step * R(Math.ceil(lo / step), Math.floor(hi / step) - len + 1), v = Array.from({ length: len }, (_, i) => s + i * step), k = R(1, len - 2), a = v[k], vals = v.slice(); vals[k] = null; const scene = { k: "strip", vals }; return typed ? keys(WRITE, null, a, { scene }) : pick(MISS, num(a), nums(uniq([...shuf([a + 100, a - 100, a + 10, a - 10]), v[0] - step, v[len - 1] + step]).filter((x) => x > 0 && x < 1000 && x !== a && !vals.includes(x)).slice(0, 2)), { scene }); };
const DIG = [["مَا رَقْمُ الْمِئَات؟", h], ["مَا رَقْمُ الْعَشَرَات؟", t], ["مَا رَقْمُ الْآحَاد؟", u]];
const qDig = () => { for (;;) { const n = R(123, 987); if (uniq([h(n), t(n), u(n)]).length < 3) continue; const [q, f] = one(DIG); return pick(q, num(f(n)), nums([h(n), t(n), u(n)].filter((x) => x !== f(n))), { scene: { k: "bignum", n } }); } };
const qDec = (lo, hi) => { for (;;) { const n = R(lo, hi); if (!t(n) || !u(n)) continue; const a = h(n) * 100, b = t(n) * 10, c = u(n); return one([() => keys(WRITE, `${n} = □ + ${b} + ${c}`, a), () => keys(WRITE, `${n} = ${a} + □ + ${c}`, b), () => keys(WRITE, `${n} = ${a} + ${b} + □`, c)])(); } };
const qMake = (lo, hi) => { const n = R(lo, hi), zero = Math.random() < 0.3, m = zero ? h(n) * 100 + u(n) : n; return keys("نَكْتُبُ الْعَدَدَ الْمُنَاسِب.", null, m, { scene: { k: "htu", h: h(m), t: t(m), u: u(m) } }); };
const qBig = (small) => { const a = R(120, 980), v = uniq([a, t(a) * 100 + h(a) * 10 + u(a), h(a) * 100 + u(a) * 10 + t(a), R(100, 999), R(100, 999)]).filter((x) => x > 99).slice(0, 3); if (v.length < 3) return qBig(small); const m = (small ? Math.min : Math.max)(...v); return pick(small ? "مَا أَصْغَرُ عَدَد؟" : "مَا أَكْبَرُ عَدَد؟", num(m), nums(v.filter((x) => x !== m))); };
const qClose = (k = 4) => { const d = some(range(1, 9), 3), v = uniq([[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map((p) => p.map((i) => d[i]).join(""))); return order("نُرَتِّبُ مِنَ الْأَصْغَرِ إِلَى الْأَكْبَر.", some(v, k).sort((a, b) => a - b), { ltr: 1 }); };
const qTab = (typed) => { const from = R(10, 98) * 10, cols = 5, rows = 3, all = range(from, from + 14), a = one(all.slice(1, 14)), off = some(all.filter((x) => x !== a), 3), scene = { k: "ntab", from, cols, rows, hide: a, off }; return typed ? keys(WRITE, null, a, { scene }) : pick(MISS, num(a), nums([a + 10, a - 10, a + 1, a - 1].filter((x) => x > 99 && x < 1000 && (x < from || x > from + 14 || off.includes(x))).concat(a + 100 < 1000 ? a + 100 : a - 100, a + 20 < 1000 ? a + 20 : a - 20).slice(0, 2)), { scene }); };

// ---------- columns ----------
const COLQ = { a: "نَجْمَعُ الْآحَاد، ثُمَّ الْعَشَرَات، ثُمَّ الْمِئَات.", c: "نَجْمَعُ بِالِاحْتِفَاظ: نَكْتُبُ الْآحَاد، وَنَحْتَفِظُ بِالْعَشَرَة.", s: "نَطْرَحُ الْآحَاد، ثُمَّ الْعَشَرَات، ثُمَّ الْمِئَات." };
const dsum = (a, b) => [u(a) + u(b), t(a) + t(b), h(a) + h(b)];
const colNo = (a1, a2, b1, b2) => { for (;;) { const a = R(a1, a2), b = R(b1, b2); if (dsum(a, b).every((x) => x < 10)) return { t: "col", q: COLQ.a, a, b, r: a + b }; } };
/** One or two digits carried over; never more than 999. */
const colC = (a1, a2, b1, b2, two) => { for (;;) { const a = R(a1, a2), b = R(b1, b2), o = u(a) + u(b) > 9, tn = t(a) + t(b) + (o ? 1 : 0) > 9; if (!o || a + b > 999 || (a < 100 && a + b > 99) || (two !== undefined && tn !== !!two)) continue; return { t: "col", q: COLQ.c, a, b, r: a + b }; } };
const colS = (a1, a2, b1, b2) => { for (;;) { const a = R(a1, a2), b = R(b1, b2); if (b < a && [u, t, h].every((f) => f(a) >= f(b)) && String(a - b).length === String(a).length) return { t: "col", q: COLQ.s, a, b, r: a - b, op: "−" }; } };
const qSubL = () => { const q = colS(45, 99, 11, 60); return keys("نَحْسُبُ، ثُمَّ نَكْتُبُ النَّاتِج.", `${q.a} − ${q.b} = □`, q.r); };
const qNoC = () => { for (;;) { const a = R(14, 78), b = R(12, 88), o = u(a) + u(b) > 9; if (a + b > 99) continue; return pick("هَلْ نَحْتَفِظُ بِعَشَرَةٍ فِي هٰذَا الْجَمْع؟", { x: o ? "نَعَمْ" : "لَا", k: o ? 0 : 1 }, [{ x: o ? "لَا" : "نَعَمْ", k: o ? 1 : 0 }], { scene: eq(`${a} + ${b}`), keep: 1, op: 1 }); } };

// ---------- angles and shapes ----------
const ACU = () => R(28, 62), OBT = () => R(118, 152), ang = (deg, rot) => ({ k: "angle", deg, rot }), rt = () => one([0, 90, 180, 270, 20, 45, 135, 200, 300]);
const qAng = (easy) => pick("أَيْنَ الزَّاوِيَةُ الْقَائِمَة؟", { s: ang(90, easy ? one([0, 90]) : rt()) }, [{ s: ang(ACU(), easy ? 0 : rt()) }, { s: ang(OBT(), easy ? 0 : rt()) }]);
const qAngY = (hard) => { const y = Math.random() < 0.5, o = (b) => ({ x: b ? "نَعَمْ" : "لَا", k: b ? 0 : 1 }); return pick(YN, o(y), [o(!y)], { scene: ang(y ? 90 : one(hard ? [60, 64, 118, 122] : [40, 50, 135, 145]), rt()), keep: 1 }); };
const qAngM = () => { const r = some([0, 90, 180, 270, 45, 20, 135], 3); return multi("نَلْمَسُ كُلَّ الزَّوَايَا الْقَائِمَة.", r.map((x) => ({ s: ang(90, x) })), [{ s: ang(ACU(), rt()) }, { s: ang(OBT(), rt()) }, { s: ang(ACU() - 3, rt()) }]); };
const FIGS = [ // house, robot, train, boat: [shape, x, y, w, h, colour]; for a circle w = radius
  [["tr", 40, 8, 120, 52, "r"], ["sq", 56, 60, 88, 88, "b"], ["rc", 66, 106, 24, 42, "y"], ["sq", 106, 76, 24, 24, "g"], ["ci", 184, 20, 14, 0, "y"]],
  [["tr", 80, 2, 40, 24, "y"], ["sq", 76, 26, 48, 48, "b"], ["ci", 90, 46, 7, 0, "y"], ["ci", 110, 46, 7, 0, "y"], ["rc", 60, 76, 80, 48, "r"], ["rc", 36, 78, 20, 40, "y"], ["rc", 144, 78, 20, 40, "y"], ["rc", 72, 126, 18, 40, "g"], ["rc", 110, 126, 18, 40, "g"]],
  [["sq", 8, 62, 60, 60, "b"], ["rc", 72, 82, 84, 40, "r"], ["sq", 22, 74, 24, 24, "y"], ["tr", 126, 52, 24, 28, "g"], ["ci", 32, 136, 14, 0, "y"], ["ci", 88, 136, 14, 0, "y"], ["ci", 134, 136, 14, 0, "y"]],
  [["tr", 46, 12, 54, 84, "y"], ["tr", 106, 34, 46, 62, "r"], ["rc", 30, 102, 140, 34, "b"], ["ci", 70, 119, 8, 0, "y"], ["ci", 100, 119, 8, 0, "y"], ["ci", 130, 119, 8, 0, "y"], ["ci", 184, 22, 13, 0, "y"]],
];
const SH = { sq: ["مُرَبَّع", "كَمْ مُرَبَّعًا فِي الرَّسْم؟", [["sq", 50, 35, 100, 100, "b"]]], rc: ["مُسْتَطِيل", "كَمْ مُسْتَطِيلًا فِي الرَّسْم؟", [["rc", 22, 48, 156, 74, "r"]]], tr: ["مُثَلَّث", "كَمْ مُثَلَّثًا فِي الرَّسْم؟", [["tr", 34, 26, 132, 116, "y"]]], ci: ["دَائِرَة", "كَمْ دَائِرَةً فِي الرَّسْم؟", [["ci", 100, 85, 60, 0, "g"]]] };
const qShape = () => { const s = one(Object.keys(SH)), o = (k) => ({ x: SH[k][0], say: SH[k][0] }); return pick("مَا اسْمُ هٰذَا الشَّكْل؟", o(s), some(Object.keys(SH).filter((k) => k !== s), 2).map(o), { scene: { k: "fig", a: SH[s][2] } }); };
const qFig = () => { const f = one(FIGS), s = one(uniq(f.map((e) => e[0]))), n = f.filter((e) => e[0] === s).length; return pick(SH[s][1], num(n), nums(near(n, 2, 1, 6)), { scene: { k: "fig", a: f } }); };
const qDraw = (sq) => { for (;;) { const w = sq ? R(2, 4) : R(3, 6), H = sq ? w : R(1, 4); if (!sq && w === H) continue; const cols = 8, rows = 6, x = R(0, cols - 1 - w), y = R(0, rows - 1 - H), P = [[x, y], [x + w, y], [x + w, y + H], [x, y + H]], m = R(0, 3), at = (i) => P[(m + i) % 4], good = at(0), used = new Set(P.map(String));
  const bad = shuf([[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1]]).map(([a, b]) => [good[0] + a, good[1] + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < cols && b < rows && !used.has(String([a, b])) && ![at(1), at(2), at(3)].some((p) => p[0] === a && p[1] === b)).slice(0, 2); if (bad.length < 2) continue;
  const on = (p, a, b) => Math.min(a[0], b[0]) <= p[0] && p[0] <= Math.max(a[0], b[0]) && Math.min(a[1], b[1]) <= p[1] && p[1] <= Math.max(a[1], b[1]); if (bad.some((p) => on(p, at(1), at(2)) || on(p, at(2), at(3)))) continue;
  const K = shuf(["coral", "blue", "sun"]), o = (k) => ({ s: { k: "dotc", c: k } }); return pick(sq ? "أَيُّ نُقْطَةٍ تُتِمُّ الْمُرَبَّع؟" : "أَيُّ نُقْطَةٍ تُتِمُّ الْمُسْتَطِيل؟", o(K[0]), [o(K[1]), o(K[2])], { scene: { k: "dotsq", cols, rows, p: [at(1), at(2), at(3)], c: shuf([good, ...bad].map(([a, b], i) => [a, b, K[i]])) } }); } };

// ---------- dinars ----------
const PRICE = [["Soccer ball", "كُرَةٌ", 150, "مَا ثَمَنُ الْكُرَة؟"], ["Teddy bear", "دُمْيَةٌ", 230, "مَا ثَمَنُ الدُّمْيَة؟"], ["Pencil", "قَلَمٌ", 25, "مَا ثَمَنُ الْقَلَم؟"], ["Open book", "كِتَابٌ", 180, "مَا ثَمَنُ الْكِتَاب؟"], ["Umbrella", "مِظَلَّةٌ", 320, "مَا ثَمَنُ الْمِظَلَّة؟"], ["Notebook", "دَفْتَرٌ", 60, "مَا ثَمَنُ الدَّفْتَر؟"], ["Backpack", "حَقِيبَةٌ", 450, "مَا ثَمَنُ الْحَقِيبَة؟"]];
const plist = () => { const a = some(PRICE, 3); return { a, scene: { k: "table", head: ["السلعة", "الثمن بالدينار"], rows: a.map((e) => [e[0], e[1], e[2]]) } }; };
const qPrice = () => { const { a, scene } = plist(); return pick(a[0][3], num(a[0][2]), nums([a[1][2], a[2][2]]), { scene: { ...scene, rows: shuf(scene.rows) } }); };
const qDear = () => { const { a, scene } = plist(), hi = Math.random() < 0.5, s = a.slice().sort((x, y) => (hi ? y[2] - x[2] : x[2] - y[2])), o = (e) => ({ x: e[1], i: e[0] }); return pick(hi ? "مَا الْأَغْلَى ثَمَنًا؟" : "مَا الْأَرْخَصُ ثَمَنًا؟", o(s[0]), s.slice(1).map(o), { scene }); };
const PAIR = (() => { const o = []; PRICE.forEach((a, i) => PRICE.forEach((b, j) => { if (i < j && dsum(a[2], b[2]).every((x) => x < 10) && a[2] + b[2] < 1000) o.push([a, b]); })); return o; })();
const qBuy = () => { const [a, b] = one(PAIR); return keys("كَمْ دِينَارًا نَدْفَع؟", "□ دج", a[2] + b[2], { scene: { k: "buy", a: [[a[0], a[2]], [b[0], b[2]]] } }); };
const COIN = [10, 20, 50, 100, 200], sum = (a) => a.reduce((x, y) => x + y, 0);
const bag = (n, pool = COIN) => Array.from({ length: n }, () => one(pool)).sort((a, b) => b - a);
const qMon = (n, typed, pool) => { const a = bag(n, pool), s = sum(a); return typed ? keys("نَحْسُبُ الْمَبْلَغ.", "□ دج", s, { scene: { k: "money", a } }) : pick("كَمْ دِينَارًا هُنَا؟", { x: `${s} دج` }, uniq([s + 10, s - 10, s + 50, s + 100]).filter((x) => x > 0).slice(0, 2).map((x) => ({ x: `${x} دج` })), { scene: { k: "money", a } }); };
const qMonM = () => { for (;;) { const b = [bag(2), bag(2), bag(2)], s = b.map(sum); if (uniq(s).length === 3) return match("نَصِلُ كُلَّ مَبْلَغٍ بِنُقُودِه.", b.map((a, i) => [{ s: { k: "money", a } }, T(`${s[i]} دج`)])); } };

// ---------- clock ----------
const clk = (H, m) => ({ s: { k: "clock", h: H, m } }), say = (H, m) => (m ? `السَّاعَةُ ${H} وَ ${m} دَقِيقَةً` : `السَّاعَةُ ${H}`);
const ww = (H, m) => (m ? [[(H % 12) + 1, 30], [H, 0], [6, 30]] : [[12, 0], [(H % 12) + 1, 0], [H === 1 ? 12 : H - 1, 0], [H, 30]]).filter((e) => String(e) !== String([H, m]));
const qClk = (half) => { const H = R(1, 11), m = half ? one([0, 30, 30]) : 0; return pick("كَمِ السَّاعَة؟", T(say(H, m)), uniq(ww(H, m).map(String)).slice(0, 2).map((e) => T(say(...e.split(",").map(Number)))), { scene: { k: "clock", h: H, m }, col: 1 }); };
const qClkR = (half) => { const H = R(1, 11), m = half ? one([0, 30, 30]) : 0; return pick("أَيُّ سَاعَةٍ تُنَاسِبُ هٰذَا الْوَقْت؟", clk(H, m), uniq(ww(H, m).map(String)).slice(0, 2).map((e) => clk(...e.split(",").map(Number))), { scene: { k: "lines", a: [say(H, m)] } }); };
const qClkM = (half) => { const a = some(range(1, 11), 3).map((H) => [H, half ? one([0, 30]) : 0]); return match("نَصِلُ كُلَّ سَاعَةٍ بِوَقْتِهَا.", a.map(([H, m]) => [clk(H, m), T(say(H, m))])); };
const qDur = (q = "كَمْ سَاعَةً مَرَّت؟") => { const d = R(1, 5), a = R(1, 11 - d); return keys(q, "□ سا", d, { scene: { k: "clocks", a: [a, 0], b: [a + d, 0] } }); };
const DUR = ["كَمْ سَاعَةً دَامَتِ الرِّحْلَة؟", "كَمْ سَاعَةً دَامَ الْمَعْرِض؟", "كَمْ سَاعَةً نَامَ الرَّضِيع؟", "كَمْ سَاعَةً عَمِلَ الْفَلَّاح؟"];
const qAfter = () => { const a = R(1, 8), d = R(1, 3), q = ["كَمْ تَكُونُ السَّاعَةُ بَعْدَ سَاعَةٍ وَاحِدَة؟", "كَمْ تَكُونُ السَّاعَةُ بَعْدَ سَاعَتَيْن؟", "كَمْ تَكُونُ السَّاعَةُ بَعْدَ ثَلَاثِ سَاعَات؟"][d - 1]; return pick(q, T(say(a + d, 0)), [a + d + 1, a].map((x) => T(say(x, 0))), { scene: { k: "clock", h: a, m: 0 }, col: 1 }); };

// ---------- lengths ----------
const UNIT = [["Pencil", "طُولُ الْقَلَمِ 15 ……", 0], ["Straight ruler", "طُولُ الْمِسْطَرَةِ 20 ……", 0], ["Spoon", "طُولُ الْمِلْعَقَةِ 18 ……", 0], ["Butterfly", "عَرْضُ الْفَرَاشَةِ 5 ……", 0], ["Banana", "طُولُ الْمَوْزَةِ 17 ……", 0], ["Door", "ارْتِفَاعُ الْبَابِ 2 ……", 1], ["School", "طُولُ الْقِسْمِ 8 ……", 1], ["Deciduous tree", "ارْتِفَاعُ الشَّجَرَةِ 6 ……", 1], ["Bus", "طُولُ الْحَافِلَةِ 12 ……", 1], ["Giraffe", "ارْتِفَاعُ الزَّرَافَةِ 5 ……", 1]], UO = [{ x: "سم", say: "سَنْتِيمِتْر" }, { x: "م", say: "مِتْر" }];
const qUnit = (e = one(UNIT)) => pick("مَا الْوَحْدَةُ الْمُنَاسِبَة: الْمِتْرُ أَمِ السَّنْتِيمِتْر؟", UO[e[2]], [UO[1 - e[2]]], { scene: { k: "fill", x: e[1], i: e[0] } });
const qRib = (n) => { const v = some(range(4, 15), n), K = shuf(["coral", "blue", "sun", "green"]).slice(0, n), long = Math.random() < 0.5, m = (long ? Math.max : Math.min)(...v), o = (k) => ({ s: { k: "dotc", c: k } }); return pick(long ? "مَا لَوْنُ أَطْوَلِ شَرِيط؟" : "مَا لَوْنُ أَقْصَرِ شَرِيط؟", o(K[v.indexOf(m)]), K.filter((_, i) => v[i] !== m).map(o), { scene: { k: "ribs", a: v.map((x, i) => [x, K[i]]) } }); };
const qLenO = (k, unit) => order("نُرَتِّبُ مِنَ الْأَقْصَرِ إِلَى الْأَطْوَل.", some(range(3, 60), k).sort((a, b) => a - b).map((x) => T(`${x} ${unit}`)));

// ---------- calendar ----------
const WEEK = ["الْأَحَد", "الِاثْنَيْن", "الثُّلَاثَاء", "الْأَرْبِعَاء", "الْخَمِيس", "الْجُمُعَة", "السَّبْت"];
const MON = [["جَانْفِي", 31], ["فِيفْرِي", 28], ["مَارْس", 31], ["أَفْرِيل", 30], ["مَاي", 31], ["جُوَان", 30], ["جُوِيلِيَة", 31], ["أُوت", 31], ["سِبْتَمْبَر", 30], ["أُكْتُوبَر", 31], ["نُوفَمْبَر", 30], ["دِيسَمْبَر", 31]];
const month = () => { const [name, days] = one(MON); return { k: "cal", name, days, first: R(0, 6) }; };
const dayO = (i) => ({ x: WEEK[i], say: WEEK[i] }), days3 = (d) => some(range(0, 6).filter((x) => x !== d), 2).map(dayO);
const qFirst = () => { const s = month(); return pick("مَا أَوَّلُ يَوْمٍ فِي هٰذَا الشَّهْر؟", dayO(s.first), days3(s.first), { scene: s }); };
const qDays = () => { const s = month(); return keys("كَمْ يَوْمًا فِي هٰذَا الشَّهْر؟", "□", s.days, { scene: s }); };
const qWhich = () => { const s = month(), at = R(2, s.days), d = (s.first + at - 1) % 7; return pick("أَيُّ يَوْمٍ مِنَ الْأُسْبُوعِ هُوَ التَّارِيخُ الْمُلَوَّن؟", dayO(d), days3(d), { scene: { ...s, at } }); };
const qWeekL = () => { const s = month(), at = R(1, s.days - 7); return keys("مَا التَّارِيخُ بَعْدَ أُسْبُوعٍ مِنَ الْيَوْمِ الْمُلَوَّن؟", "□", at + 7, { scene: { ...s, at } }); };
const qMon2 = () => { const i = R(0, 11), next = Math.random() < 0.6, j = (i + (next ? 1 : 11)) % 12, o = (k) => ({ x: MON[k][0], say: MON[k][0] }); return pick(`مَا الشَّهْرُ الَّذِي يَأْتِي ${next ? "بَعْدَ" : "قَبْلَ"} شَهْرِ ${MON[i][0]}؟`, o(j), some(range(0, 11).filter((k) => k !== i && k !== j), 2).map(o)); };
const qMonO = (k) => { const s = R(0, 12 - k); return order("نُرَتِّبُ أَشْهُرَ السَّنَة.", range(s, s + k - 1).map((i) => ({ x: MON[i][0], say: MON[i][0] }))); };
const FACT = [["كَمْ يَوْمًا فِي الْأُسْبُوع؟", 7], ["كَمْ شَهْرًا فِي السَّنَة؟", 12], ["كَمْ يَوْمًا فِي أُسْبُوعَيْن؟", 14], ["كَمْ يَوْمًا فِي ثَلَاثَةِ أَسَابِيع؟", 21]];
const qFact = (e = one(FACT)) => keys(e[0], "□", e[1]);

// ---------- word problems: fixed numbers, so that the Arabic agreement is always right ----------
const P1 = [ // no carrying, no borrowing
  ["فِي الْمَكْتَبَةِ 254 كِتَابًا، وَاشْتَرَتِ الْمَدْرَسَةُ 135 كِتَابًا. كَمْ كِتَابًا صَارَ فِي الْمَكْتَبَةِ؟", "+", 254, 135, "Books"], ["فِي الْمَصْنَعِ 468 عُلْبَةً، خَرَجَتْ مِنْهَا 245 عُلْبَةً. كَمْ عُلْبَةً بَقِيَتْ فِي الْمَصْنَعِ؟", "−", 468, 245, "Package"],
  ["مَعَ جَدِّي 780 دِينَارًا، دَفَعَ مِنْهَا 350 دِينَارًا. كَمْ دِينَارًا بَقِيَ مَعَهُ؟", "−", 780, 350, "Coin"], ["جَنَى الْفَلَّاحُ 120 حَبَّةَ رُمَّانٍ يَوْمَ الْأَحَدِ وَ 145 حَبَّةً يَوْمَ الِاثْنَيْنِ. كَمْ حَبَّةً جَنَى؟", "+", 120, 145, "Basket"],
  ["فِي الْحَدِيقَةِ 367 زَهْرَةً، ذَبُلَتْ مِنْهَا 52 زَهْرَةً. كَمْ زَهْرَةً بَقِيَتْ؟", "−", 367, 52, "Tulip"], ["فِي الْمَلْعَبِ 412 رَجُلًا وَ 156 طِفْلًا. كَمْ شَخْصًا فِي الْمَلْعَبِ؟", "+", 412, 156, "Stadium"],
  ["فِي الْمَخْبَزَةِ 296 خُبْزَةً، بَاعَ الْخَبَّازُ مِنْهَا 174 خُبْزَةً. كَمْ خُبْزَةً بَقِيَتْ؟", "−", 296, 174, "Bread"],
];
const P2 = [ // with carrying
  ["اشْتَرَى سَلِيمٌ قِصَّةً بِـ 125 دِينَارًا وَدَفْتَرًا بِـ 58 دِينَارًا. كَمْ دِينَارًا دَفَعَ؟", "+", 125, 58, "Coin"], ["فِي الْقِطَارِ 248 مُسَافِرًا، وَصَعِدَ 37 مُسَافِرًا. كَمْ مُسَافِرًا صَارَ فِي الْقِطَارِ؟", "+", 248, 37, "Locomotive"],
  ["زَرَعَ الْبُسْتَانِيُّ 159 شَجَرَةَ زَيْتُونٍ وَ 134 شَجَرَةَ تِينٍ. كَمْ شَجَرَةً زَرَعَ؟", "+", 159, 134, "Deciduous tree"], ["فِي الْمَخْزَنِ 365 كِيسًا، وَوَصَلَ 218 كِيسًا. كَمْ كِيسًا صَارَ فِي الْمَخْزَنِ؟", "+", 365, 218, "Package"],
  ["فِي الْمَدْرَسَةِ 186 بِنْتًا وَ 142 وَلَدًا. كَمْ تِلْمِيذًا فِي الْمَدْرَسَةِ؟", "+", 186, 142, "School"],
];
const qPCol = (p) => ({ t: "col", q: "نَقْرَأُ الْمَسْأَلَة، ثُمَّ نَحْسُبُ عَمُودِيًّا.", a: p[2], b: p[3], r: p[1] === "+" ? p[2] + p[3] : p[2] - p[3], op: p[1], scene: { k: "prob", x: p[0], i: p[4] } });

export default {
  id: "ma2b", year: 2, term: 2, subject: "math", title: "الرياضيات", book: "رياضياتي بِيُسْر",
  lessons: [
    { id: "cad", icon: { x: "34+25", num: 1 }, title: "الجمع العمودي دون احتفاظ", page: "14",
      learn: [{ say: ["نَكْتُبُ الْآحَادَ تَحْتَ الْآحَاد، وَالْعَشَرَاتِ تَحْتَ الْعَشَرَات، وَالْمِئَاتِ تَحْتَ الْمِئَات."], scene: { k: "colS", a: 124, b: 253, r: 377 } }],
      gen: { 1: () => [colNo(21, 68, 11, 31), colNo(110, 180, 11, 19), colNo(21, 68, 11, 31), colNo(110, 180, 11, 69), colNo(110, 180, 11, 69)], 2: () => [1, 2, 3, 4, 5].map(() => colNo(110, 480, 110, 480)), 3: () => [1, 2, 3, 4, 5].map((i) => (i % 2 ? colNo(210, 680, 110, 580) : colNo(210, 880, 21, 88))) },
      dx: { med: () => colNo(110, 480, 110, 480), easy: () => colNo(110, 180, 11, 69) } },
    { id: "n199", icon: { x: "199", num: 1 }, title: "الأعداد إلى 199", page: "14",
      learn: [{ say: ["مِئَة، وَثَلَاثُ عَشَرَات، وَخَمْسَةُ آحَاد: مِئَةٌ وَخَمْسَةٌ وَثَلَاثُون."], scene: { ...blk(135), n: 135 } }],
      gen: { 1: () => [qHear(N1), qBlk(101, 199), qSeq(100, 199, 1), qHear(N1), qBlk(101, 199), qSeq(100, 199, 1)], 2: () => [qSeq(100, 199, 1, 5, 1), qHear(N1, 4), qSeq(100, 190, 10), qBlk(101, 199, 1), qCmp(100, 199), qSeq(100, 190, 10, 5, 1)], 3: () => [qAround(99, 199), qSeq(100, 190, 10, 5, 1), qOrder(100, 199, 4), qAround(99, 199), qBlk(101, 199, 1), qSeq(95, 199, 1, 5, 1)] },
      dx: { med: () => qSeq(100, 190, 10, 5, 1), easy: () => qBlk(101, 199) } },
    { id: "ang", icon: { i: "Triangular ruler" }, title: "الزاوية القائمة", page: "15",
      learn: [{ say: ["نَتَحَقَّقُ مِنَ الزَّاوِيَةِ الْقَائِمَةِ بِالْكُوس."], scene: { k: "trioS", a: [ang(45, 0), ang(90, 0), ang(135, 0)] } }],
      gen: { 1: () => [1, 2, 3, 4, 5].map(() => qAng(1)), 2: () => [qAng(), qAngY(), qAng(), qAngY(), qAngM()], 3: () => [qAngM(), qAngY(1), qAng(), qAngY(1), qAngM()] },
      dx: { med: () => qAng(), easy: () => qAng(1) } },
    { id: "car", icon: { x: "47+35", num: 1 }, title: "الجمع بالاحتفاظ", page: "15",
      learn: [{ say: ["سَبْعَة، زَائِد خَمْسَة: اثْنَا عَشَر. نَكْتُبُ اثْنَيْن، وَنَحْتَفِظُ بِعَشَرَةٍ وَاحِدَة."], scene: { k: "colS", a: 47, b: 35, r: 82 } }],
      gen: { 1: () => [qNoC(), colC(15, 69, 12, 49), colC(15, 69, 12, 49), qNoC(), colC(15, 69, 12, 49)], 2: () => [colC(15, 69, 12, 49), colC(115, 460, 14, 69, 0), colC(115, 460, 14, 69, 0), colC(115, 460, 114, 369, 0), colC(115, 460, 114, 369, 0)], 3: () => [colC(125, 460, 125, 469, 0), colC(125, 460, 45, 99, 1), colC(125, 460, 125, 469, 0), colC(125, 460, 145, 499, 1), colC(125, 460, 145, 499, 1)] },
      dx: { med: () => colC(115, 460, 14, 69, 0), easy: () => colC(15, 69, 12, 49) } },
    { id: "n999", icon: { x: "999", num: 1 }, title: "الأعداد إلى 999", page: "16، 18، 20",
      learn: [{ say: ["مِئَتَان، وَثَلَاثُ عَشَرَات، وَخَمْسَةُ آحَاد: مِئَتَانِ وَخَمْسَةٌ وَثَلَاثُون."], scene: { ...blk(235), n: 235 } }],
      gen: { 1: () => [qBlk(201, 599), qHear(N9), qDig(), qBlk(201, 599), qHear(N9), qDig()], 2: () => [qMake(201, 999), qHear(N9, 4), qSeq(100, 900, 100), qBig(), qTab(), qDec(123, 699)], 3: () => [qDec(212, 998), qClose(), qTab(1), qMake(201, 999), qSeq(200, 990, 10, 5, 1), qAround(199, 999)] },
      dx: { med: () => qMake(201, 999), easy: () => qBlk(201, 599) } },
    { id: "dzd", icon: { i: "Coin" }, title: "الدينار وقائمة الأثمان", page: "16",
      learn: [{ say: ["مِئَة، وَخَمْسُون، وَعِشْرُون: مِئَةٌ وَسَبْعُونَ دِينَارًا."], scene: { k: "money", a: [100, 50, 20] } }],
      gen: { 1: () => [qMon(2), qPrice(), qMon(2), qPrice(), qMon(2)], 2: () => [qMon(3, 1, [10, 20, 100, 200]), qDear(), qMonM(), qDear(), qMon(3, 1)], 3: () => [qBuy(), qMon(4, 1, [10, 20, 50, 100]), qBuy(), qMonM(), qBuy()] },
      dx: { med: () => qMon(3, 1, [10, 20, 100, 200]), easy: qPrice } },
    { id: "clk", icon: { i: "Alarm clock" }, title: "الساعة وقياس المدّة", page: "18–19",
      learn: [{ say: ["الْعَقْرَبُ الْقَصِيرُ لِلسَّاعَات، وَالْعَقْرَبُ الطَّوِيلُ لِلدَّقَائِق."], scene: { k: "clock", h: 3, m: 0 } }, { say: ["نِصْفُ سَاعَةٍ فِيهَا ثَلَاثُونَ دَقِيقَة."], scene: { k: "clock", h: 7, m: 30 } }],
      gen: { 1: () => [qClk(), qClkR(), qClk(), qClkM(), qClkR()], 2: () => [qClk(1), qClkR(1), qDur(), qClk(1), qClkM(1)], 3: () => { const d = some(DUR, 2); return [qDur(d[0]), qAfter(), qClk(1), qDur(d[1]), qAfter()]; } },
      dx: { med: () => qClk(1), easy: () => qClk() } },
    { id: "shp", icon: { i: "Artist palette" }, title: "الأشكال المستوية: أتعرّف وأتمّ الرسم", page: "18، 20",
      learn: [{ say: ["مُرَبَّع، مُسْتَطِيل، مُثَلَّث، دَائِرَة."], scene: { k: "trioS", a: ["sq", "rc", "tr", "ci"].map((k) => ({ k: "fig", a: SH[k][2] })) } }],
      gen: { 1: () => [qShape(), qFig(), qShape(), qFig(), qFig()], 2: () => [qFig(), qDraw(1), qFig(), qDraw(1), qDraw()], 3: () => [qDraw(), qDraw(1), qFig(), qDraw(), qDraw()] },
      dx: { med: () => qDraw(1), easy: qFig } },
    { id: "sub", icon: { x: "68−25", num: 1 }, title: "الطرح العمودي", page: "19",
      learn: [{ say: ["نَطْرَحُ الْآحَادَ مِنَ الْآحَاد، ثُمَّ الْعَشَرَاتِ مِنَ الْعَشَرَات."], scene: { k: "colS", a: 68, b: 25, r: 43, op: "−" } }],
      gen: { 1: () => [1, 2, 3, 4, 5].map(() => colS(35, 99, 11, 60)), 2: () => [colS(35, 99, 11, 60), colS(125, 199, 11, 69), qSubL(), colS(125, 199, 11, 69), qSubL()], 3: () => [colS(225, 999, 111, 799), qSubL(), colS(225, 999, 111, 799), qSubL(), colS(225, 999, 111, 799)] },
      dx: { med: () => colS(125, 199, 11, 69), easy: () => colS(35, 99, 11, 60) } },
    { id: "len", icon: { i: "Straight ruler" }, title: "الأطوال: المتر والسنتيمتر والمقارنة", page: "14، 19",
      learn: [{ say: ["نَقِيسُ الْقَلَمَ بِالسَّنْتِيمِتْر، وَنَقِيسُ الْقِسْمَ بِالْمِتْر."], scene: { k: "lines", a: ["طُولُ الْقَلَمِ: 15 سم", "طُولُ الْقِسْمِ: 8 م"] } }],
      gen: { 1: () => { const e = some(UNIT, 3); return [qUnit(e[0]), qRib(3), qUnit(e[1]), qRib(3), qUnit(e[2])]; }, 2: () => { const e = some(UNIT, 2); return [qRib(4), qUnit(e[0]), qLenO(3, "سم"), qUnit(e[1]), qRib(4)]; }, 3: () => [qDiff(), qLenO(4, "سم"), qDiff(), qLenO(4, "م"), qDiff()] },
      dx: { med: () => qLenO(3, "سم"), easy: () => qUnit() } },
    { id: "cal", icon: { i: "Spiral calendar" }, title: "الرزنامة وأشهر السنة", page: "21",
      learn: [{ say: ["فِي السَّنَةِ اثْنَا عَشَرَ شَهْرًا، وَفِي الْأُسْبُوعِ سَبْعَةُ أَيَّام."], scene: { k: "lines", a: ["جَانْفِي، فِيفْرِي، مَارْس، أَفْرِيل", "مَاي، جُوَان، جُوِيلِيَة، أُوت", "سِبْتَمْبَر، أُكْتُوبَر، نُوفَمْبَر، دِيسَمْبَر"] } }],
      gen: { 1: () => [qDays(), qMon2(), qFirst(), qMon2(), qDays()], 2: () => { const f = some(FACT, 2); return [qWhich(), qMonO(4), qFact(f[0]), qWhich(), qFact(f[1])]; }, 3: () => { const f = some(FACT.slice(1), 1); return [qWeekL(), qMonO(6), qWhich(), qFact(f[0]), qWeekL()]; } },
      dx: { med: qWhich, easy: qMon2 } },
    { id: "prb", icon: { i: "Thinking face" }, title: "مسائل الجمع والطرح", page: "15، 20–21",
      learn: [{ say: ["نَقْرَأُ الْمَسْأَلَة، ثُمَّ نَخْتَارُ الْعَمَلِيَّة، ثُمَّ نَحْسُبُ عَمُودِيًّا."], scene: { k: "lines", a: ["صَارَ، مَعًا، كُلُّهُمْ ← +", "بَقِيَ، دَفَعَ، خَرَجَ ← −"] } }],
      gen: { 1: () => { const p = some(P1, 4); return [qOp(p[0]), qPCol(p[0]), qOp(p[1]), qPCol(p[1]), qOp(p[2])]; }, 2: () => some(P1, 4).map(qPCol), 3: () => { const a = some(P2, 3), b = some(P1, 1); return [qPCol(a[0]), qProb(b[0]), qPCol(a[1]), qPCol(a[2])]; } },
      dx: { med: () => qPCol(one(P1)), easy: () => qOp(one(P1)) } },
  ],
};
