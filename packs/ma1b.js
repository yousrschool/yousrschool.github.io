// السنة الأولى · الرياضيات · الفصل الثاني. Official annual plan (Sept 2018), weeks 13–21.
import { R, one, shuf, some, uniq, pick, order, match, keys, near, num, nums, nword } from "./util.js";
import { range, strip, eq, qHear, qStrip, qAround, qBig, qOrder, qDbl, qHalf, qDblM, cands } from "./ma2.js";
import { qNext, qPrev } from "./ma1.js";

const T = (x) => ({ x }), sayX = (x) => ({ x, say: x });
const ten2 = (n) => ({ k: "ten2", n }), sticks = (n) => ({ k: "sticks", t: Math.floor(n / 10), u: n % 10 });
const CALC = "نَحْسُب، ثُمَّ نَخْتَار.", WRITE = "نَكْتُبُ الْعَدَدَ النَّاقِص.";
const wrong = (n, lo, hi, k = 2) => nums(uniq([...cands(n, lo, hi), ...near(n, 6, lo, hi)]).filter((x) => x !== n).slice(0, k));

// ---------- numbers with bundles ----------
const qSt = (lo, hi, typed) => { const n = R(lo, hi); return typed ? keys("نَعُدُّ الْحُزَمَ وَالْأَعْوَاد، ثُمَّ نَكْتُبُ الْعَدَد.", "□", n, { scene: sticks(n) }) : pick("نَعُدُّ الْحُزَمَ وَالْأَعْوَاد، ثُمَّ نَخْتَار.", num(n), wrong(n, 1, 79), { scene: sticks(n) }); };
const qSplit = (lo, hi, typed) => { const n = R(lo, hi), t = Math.floor(n / 10) * 10, u = n - t; if (!u) return qSplit(lo, hi, typed); return typed ? one([keys(WRITE, `${n} = ${t} + □`, u), keys(CALC2, `${t} + ${u} = □`, n)]) : pick(CALC, num(n), wrong(n, 1, 79), { scene: eq(`${t} + ${u} = □`) }); };
const CALC2 = "نَحْسُبُ، ثُمَّ نَكْتُبُ النَّاتِج.";
const qStM = (lo, hi) => match("نَصِلُ كُلَّ مَجْمُوعَةٍ بِعَدَدِهَا.", some(range(lo, hi), 3).map((n) => [{ s: sticks(n) }, num(n)]));

// ---------- tables ----------
const FARM = [["Cow", "بَقَرَة", "كَمْ بَقَرَةً فِي الْجَدْوَل؟"], ["Chicken", "دَجَاجَة", "كَمْ دَجَاجَةً فِي الْجَدْوَل؟"], ["Ewe", "خَرُوف", "كَمْ خَرُوفًا فِي الْجَدْوَل؟"], ["Rabbit", "أَرْنَب", "كَمْ أَرْنَبًا فِي الْجَدْوَل؟"], ["Duck", "بَطَّة", "كَمْ بَطَّةً فِي الْجَدْوَل؟"]];
const FRUIT = [["Red apple", "تُفَّاح", "كَمْ صُنْدُوقَ تُفَّاحٍ فِي الْجَدْوَل؟"], ["Tangerine", "بُرْتُقَال", "كَمْ صُنْدُوقَ بُرْتُقَالٍ فِي الْجَدْوَل؟"], ["Banana", "مَوْز", "كَمْ صُنْدُوقَ مَوْزٍ فِي الْجَدْوَل؟"], ["Grapes", "عِنَب", "كَمْ صُنْدُوقَ عِنَبٍ فِي الْجَدْوَل؟"]];
const tbl = (lo, hi) => { const f = Math.random() < 0.5, a = some(f ? FARM : FRUIT, 3), v = some(range(lo, hi), 3); return { a, v, scene: { k: "table", head: [f ? "الحيوان" : "الفاكهة", f ? "العدد" : "الصناديق"], rows: a.map((x, i) => [x[0], x[1], v[i]]) } }; };
const qTab = (lo, hi) => { const { a, v, scene } = tbl(lo, hi), k = R(0, 2); return pick(a[k][2], num(v[k]), nums(v.filter((_, i) => i !== k)), { scene }); };
const qTabM = (lo, hi) => { const { a, v, scene } = tbl(lo, hi), less = Math.random() < 0.5, m = (less ? Math.min : Math.max)(...v), k = v.indexOf(m), o = (x) => ({ x: x[1], i: x[0], say: x[1] }); return pick(less ? "مَا الْأَقَلُّ فِي الْجَدْوَل؟" : "مَا الْأَكْثَرُ فِي الْجَدْوَل؟", o(a[k]), a.filter((_, i) => i !== k).map(o), { scene }); };
const PIC = [["Bird", "كَمْ عُصْفُورًا فِي الصُّورَة؟"], ["Deciduous tree", "كَمْ شَجَرَةً فِي الصُّورَة؟"], ["Soccer ball", "كَمْ كُرَةً فِي الصُّورَة؟"], ["Butterfly", "كَمْ فَرَاشَةً فِي الصُّورَة؟"], ["Tulip", "كَمْ زَهْرَةً فِي الصُّورَة؟"]];
const qMix = (hi, typed) => { const a = some(PIC, 3), v = some(range(2, hi), 3), q = a[0][1], scene = { k: "mix", a: a.map((x, i) => [x[0], v[i]]), seed: R(1, 9999) }; return typed ? keys(q, "□", v[0], { scene, hint: "count" }) : pick(q, num(v[0]), nums(uniq([v[1], v[2], ...near(v[0], 2, 1, 9)]).filter((x) => x !== v[0]).slice(0, 2)), { scene, hint: "count" }); };

// ---------- the coloured board ----------
const GI = ["Star", "Rabbit", "Red apple", "Kite", "Bird", "Tulip"];
const cellO = (at) => ({ s: { k: "cell", at } });
const spots = (k) => some(range(0, 15), k).map((i) => [i % 4, Math.floor(i / 4)]);
const others = (at) => { const a = [at[0], (at[1] + R(1, 3)) % 4], b = [(at[0] + R(1, 3)) % 4, at[1]]; return [cellO(a), cellO(b)]; };
const qFind = () => { const it = some(GI, 3), p = spots(3), items = it.map((i, k) => ({ i, at: p[k] })); return pick("مَا الصُّورَةُ الْمَوْجُودَةُ فِي هٰذِهِ الْخَانَة؟", { i: it[0] }, it.slice(1).map((i) => ({ i })), { scene: { k: "gridc", items, ask: p[0] } }); };
const qCell = () => { const it = some(GI, 3), p = spots(3), items = it.map((i, k) => ({ i, at: p[k] })); return pick("مَا خَانَةُ هٰذِهِ الصُّورَة؟", cellO(p[0]), others(p[0]), { scene: { k: "gridc", items, askI: it[0] } }); };
const D = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] };
const qMove = (n) => { for (;;) { const s = [R(0, 3), R(0, 3)]; let p = s.slice(); const arr = []; for (let k = 0; k < n; k++) { const ok = Object.keys(D).filter((a) => { const q = [p[0] + D[a][0], p[1] + D[a][1]]; return q[0] >= 0 && q[0] < 4 && q[1] >= 0 && q[1] < 4 && !(arr.length && D[a][0] === -D[arr[arr.length - 1]][0] && D[a][1] === -D[arr[arr.length - 1]][1]); }); const a = one(ok); arr.push(a); p = [p[0] + D[a][0], p[1] + D[a][1]]; } if (String(p) === String(s)) continue; return pick("نَنْطَلِقُ مِنَ النَّجْمَة، وَنَتَّبِعُ الْأَسْهُم. أَيْنَ نَصِل؟", cellO(p), others(p), { scene: { k: "gridc", items: [{ i: "Star", at: s }], arr } }); } };

// ---------- adding and taking away ----------
const qJump = (lo, hi, mx, typed) => { for (;;) { const a = R(lo, hi), b = R(1, mx), up = Math.random() < 0.5, r = up ? a + b : a - b; if (r < 0 || r > 39) continue; const f = Math.min(Math.max(0, Math.min(a, r) - R(2, 4)), 30), scene = { k: "line", from: f, to: f + 10, at: a, jump: up ? b : -b }, e = `${a} ${up ? "+" : "−"} ${b} = □`; if (Math.max(a, r) > f + 10) continue; return typed ? keys("نَقْفِزُ عَلَى الشَّرِيط، ثُمَّ نَكْتُبُ النَّاتِج.", e, r, { scene }) : pick("نَقْفِزُ عَلَى الشَّرِيط، ثُمَّ نَخْتَارُ النَّاتِج.", num(r), wrong(r, 0, 40), { scene, full: e.replace("□", r) }); } };
const qEqS = (lo, hi, mx, typed, cross) => { for (;;) { const a = R(lo, hi), b = R(1, mx), up = Math.random() < 0.5, r = up ? a + b : a - b; if (r < 0 || r > 39 || (Math.floor(a / 10) !== Math.floor(r / 10)) !== !!cross) continue; const e = `${a} ${up ? "+" : "−"} ${b} = □`; return typed ? keys(CALC2, e, r) : pick(CALC, num(r), wrong(r, 0, 40), { scene: eq(e) }); } };
const pass = () => { for (;;) { const a = R(6, 9), b = R(3, 9); if (a + b > 10 && a + b < 19 && b <= a) return [a, b, a + b - 10]; } };
const qPass = (typed) => { const [a, b, c] = pass(), q = "نُكْمِلُ الْعَشَرَةَ أَوَّلًا، ثُمَّ نَحْسُب."; return typed ? keys(q, `${a} + ${b} = 10 + □`, c, { scene: { k: "ten3", a, b } }) : pick(q, num(c), nums(near(c, 2, 1, 9)), { scene: { k: "ten3", a, b }, after: null, full: `${a} + ${b} = 10 + ${c}` }); };
const qPassEnd = (typed) => { const [a, b] = pass(); return typed ? keys(CALC2, `${a} + ${b} = □`, a + b) : pick(CALC, num(a + b), nums(near(a + b, 2, 10, 19)), { scene: { k: "ten3", a, b } }); };
const qTo10 = (typed) => { const a = R(1, 9), e = `${a} + □ = 10`; return typed ? keys("نُكْمِلُ إِلَى الْعَشَرَة.", e, 10 - a) : pick("كَمْ يَنْقُصُ لِنَصِلَ إِلَى الْعَشَرَة؟", num(10 - a), nums(near(10 - a, 2, 1, 9)), { scene: eq(e) }); };

// ---------- time ----------
const DAY = [["Sunrise", "أَسْتَيْقِظُ"], ["School", "أَذْهَبُ إِلَى الْمَدْرَسَةِ"], ["House", "أَعُودُ إِلَى الْبَيْتِ"], ["Bed", "أَنَامُ"]].map(([i, x]) => ({ i, x, say: x + "." }));
const qDay = (k = 4) => { const a = k === 4 ? [0, 1, 2, 3] : shuf([0, 1, 2, 3]).slice(0, 3).sort(); return order("نُرَتِّبُ أَعْمَالَ الْيَوْم، مِنَ الصَّبَاحِ إِلَى اللَّيْل.", a.map((j) => DAY[j])); };
const WHEN = [["مَتَى تُشْرِقُ الشَّمْس؟", 0], ["مَتَى نَتَنَاوَلُ فَطُورَ الصَّبَاح؟", 0], ["مَتَى نَسْتَيْقِظُ مِنَ النَّوْم؟", 0], ["مَتَى تَظْهَرُ النُّجُوم؟", 2], ["مَتَى تَغْرُبُ الشَّمْس؟", 1]], PART = [["Sunrise", "صَبَاحًا"], ["Sunset", "مَسَاءً"], ["Night with stars", "لَيْلًا"]].map(([i, x]) => ({ i, x, say: x }));
const qWhen = ([q, a]) => pick(q, PART[a], PART.filter((_, i) => i !== a));
const WEEK = ["الْأَحَد", "الِاثْنَيْن", "الثُّلَاثَاء", "الْأَرْبِعَاء", "الْخَمِيس", "الْجُمُعَة", "السَّبْت"];
const qDayN = (next) => { const d = R(0, 6), r = (d + (next ? 1 : 6)) % 7, w = some(range(0, 6).filter((x) => x !== r && x !== d), 2); return pick(next ? `مَا الْيَوْمُ الَّذِي يَأْتِي بَعْدَ يَوْمِ ${WEEK[d]}؟` : `مَا الْيَوْمُ الَّذِي يَأْتِي قَبْلَ يَوْمِ ${WEEK[d]}؟`, sayX(WEEK[r]), w.map((x) => sayX(WEEK[x]))); };
const qWeek = (k) => { const s = R(0, 7 - k); return order("نُرَتِّبُ أَيَّامَ الْأُسْبُوع.", range(s, s + k - 1).map((i) => sayX(WEEK[i]))); };

// ---------- straight lines ----------
const YN = (yes) => [{ x: yes ? "نَعَمْ" : "لَا", say: yes ? "نَعَمْ" : "لَا", k: yes ? 0 : 1 }, [{ x: yes ? "لَا" : "نَعَمْ", say: yes ? "لَا" : "نَعَمْ", k: yes ? 1 : 0 }]];
const qPts = (hard) => { const yes = Math.random() < 0.5, a = [24, R(20, 90)], b = [176, R(20, 90)], t = R(38, 62) / 100, m = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; if (!yes) m[1] += (m[1] > 60 ? -1 : 1) * (hard ? 24 : 38); const [o, w] = YN(yes); return pick("هَلِ النِّقَاطُ عَلَى اسْتِقَامَةٍ وَاحِدَة؟", o, w, { scene: { k: "pts", p: [a, m.map(Math.round), b] }, keep: 1 }); };
const qObj = (hard) => { const yes = Math.random() < 0.5, [o, w] = YN(yes); return pick("هَلِ الْأَشْيَاءُ عَلَى اسْتِقَامَةٍ وَاحِدَة؟", o, w, { scene: { k: "align", ok: yes, i: one(["Deciduous tree", "Palm tree", "Star"]), d: hard ? 13 : 24, up: R(0, 1) }, keep: 1 }); };
const qLn = () => pick("أَيْنَ الْخَطُّ الْمُسْتَقِيم؟", { s: { k: "ln", v: one(["straight", "up"]) } }, some(["curve", "zig", "wave"], 2).map((v) => ({ s: { k: "ln", v } })));

// ---------- problems: fixed numbers, written in words, so that the Arabic agreement is always right ----------
export const STORY2 = [
  ["فِي الْحَافِلَةِ اثْنَا عَشَرَ تِلْمِيذًا. صَعِدَ خَمْسَةُ تَلَامِيذ. كَمْ تِلْمِيذًا صَارَ فِي الْحَافِلَة؟", "+", 12, 5, "Bus"],
  ["عِنْدَ لِينَةَ خَمْسَ عَشْرَةَ صُورَة. أَعْطَتْ أُخْتَهَا ثَلَاثَ صُوَر. كَمْ صُورَةً بَقِيَتْ عِنْدَهَا؟", "−", 15, 3, "Framed picture"],
  ["فِي الْعُلْبَةِ عِشْرُونَ قَلَمًا. وَضَعَ أَنَسٌ فِيهَا ثَمَانِيَةَ أَقْلَام. كَمْ قَلَمًا فِي الْعُلْبَةِ الْآن؟", "+", 20, 8, "Pencil"],
  ["فِي الْحَدِيقَةِ ثَلَاثُونَ زَهْرَة. ذَبُلَتْ مِنْهَا خَمْسُ زَهَرَات. كَمْ زَهْرَةً بَقِيَتْ؟", "−", 30, 5, "Tulip"],
  ["جَمَعَ تَيْمٌ إِحْدَى عَشْرَةَ صَدَفَة، وَجَمَعَتْ سَارَةُ سَبْعَ صَدَفَات. كَمْ صَدَفَةً جَمَعَا مَعًا؟", "+", 11, 7, "Spiral shell"],
  ["مَعَ أَحْمَدَ ثَلَاثُونَ دِينَارًا. اشْتَرَى حَلْوَى بِعَشَرَةِ دَنَانِير. كَمْ دِينَارًا بَقِيَ مَعَه؟", "−", 30, 10, "Coin"],
  ["فِي السَّلَّةِ أَرْبَعٌ وَعِشْرُونَ بَيْضَة. وَضَعَتْ أُمِّي خَمْسَ بَيْضَات. كَمْ بَيْضَةً فِي السَّلَّةِ الْآن؟", "+", 24, 5, "Egg"],
  ["عَلَى الشَّجَرَةِ تِسْعَةَ عَشَرَ عُصْفُورًا. طَارَتْ سَبْعَةُ عَصَافِير. كَمْ عُصْفُورًا بَقِيَ عَلَى الشَّجَرَة؟", "−", 19, 7, "Bird"],
];
const res = (p) => (p[1] === "+" ? p[2] + p[3] : p[2] - p[3]), n2 = (p) => ({ k: "n2", i: p[4], a: p[2], b: p[3] });
const full = (p) => `${p[2]} ${p[1]} ${p[3]} = ${res(p)}`;
const qSt1 = (p) => pick(p[0], num(res(p)), nums(uniq([p[1] === "+" ? p[2] - p[3] : p[2] + p[3], ...near(res(p), 2, 1, 40)]).filter((x) => x !== res(p)).slice(0, 2)), { scene: n2(p), story: 1, full: full(p) });
const qStOp = (p) => { const o = (s) => ({ x: `${p[2]} ${s} ${p[3]}`, num: 1 }); return pick(p[0], o(p[1]), [o(p[1] === "+" ? "−" : "+")], { scene: n2(p), story: 1, op: 1 }); };
const qStK = (p) => keys(p[0], `${p[2]} ${p[1]} ${p[3]} = □`.replace(/ [+−] /, " ○ ").replace("○", p[1]), res(p), { scene: n2(p), story: 1 });

export default {
  id: "ma1b", year: 1, term: 2, subject: "math", title: "الرياضيات", book: "رياضياتي بِيُسْر",
  lessons: [
    { id: "n19", icon: { x: "19", num: 1 }, title: "الأعداد إلى 19: عشرة وآحاد", page: "12",
      learn: [{ say: ["حُزْمَةٌ فِيهَا عَشَرَةُ أَعْوَاد، وَأَرْبَعَةُ أَعْوَاد: أَرْبَعَةَ عَشَر."], scene: { ...sticks(14), n: 14 } }],
      gen: { 1: () => [qSt(11, 19), qHear(11, 19), qSplit(11, 19), qSt(11, 19), qBig(10, 19), qHear(11, 19)], 2: () => [qSplit(11, 19, 1), qStrip(9, 19, 6), qPrev(11, 19), qSt(11, 19, 1), qNext(10, 19), qOrder(10, 19, 4)], 3: () => [qSplit(11, 19, 1), qStrip(9, 19, 6, true, true), qAround(10, 20), qStM(11, 19), qOrder(10, 19, 5), qSplit(11, 19, 1)] },
      dx: { med: () => qSplit(11, 19), easy: () => qSt(11, 19) } },
    { id: "tab", icon: { i: "Bar chart" }, title: "أقرأ الجدول وأكمله", page: "12، 14، 18",
      learn: [{ say: ["فِي كُلِّ سَطْرٍ صُورَةٌ وَعَدَدُهَا."], scene: { k: "table", head: ["الحيوان", "العدد"], rows: [["Cow", "بَقَرَة", 4], ["Chicken", "دَجَاجَة", 7]] } }],
      gen: { 1: () => [qTab(2, 9), qMix(5), qTab(2, 9), qMix(6), qTab(5, 15)], 2: () => [qTabM(2, 12), qMix(6, 1), qTabM(5, 19), qTab(10, 29), qMix(6, 1)], 3: () => [qTabM(10, 39), qMix(7, 1), qTabM(10, 39), qMix(7, 1), qTabM(10, 39)] },
      dx: { med: () => qTabM(5, 19), easy: () => qTab(2, 9) } },
    { id: "grd", icon: { i: "Clipboard" }, title: "المرصوفة: الخانة والتنقّل", page: "13–15",
      learn: [{ say: ["اللَّوْنُ يَدُلُّ عَلَى الْعَمُود، وَالْعَدَدُ يَدُلُّ عَلَى السَّطْر."], scene: { k: "gridc", items: [{ i: "Star", at: [0, 1] }], ask: [0, 1] } }],
      gen: { 1: () => [qFind(), qFind(), qFind(), qMove(1), qFind(), qMove(2)], 2: () => [qCell(), qMove(2), qCell(), qMove(3), qCell(), qMove(3)], 3: () => [qMove(3), qCell(), qMove(4), qMove(4), qCell(), qMove(4)] },
      dx: { med: () => qMove(3), easy: qFind } },
    { id: "dbl", icon: { x: "×2 ÷2", num: 1 }, title: "الضعف والنصف", page: "13",
      learn: [{ say: ["ثَلَاثَة، وَثَلَاثَة: سِتَّة. سِتَّةٌ هِيَ ضِعْفُ ثَلَاثَة."], scene: { k: "twin", n: 3, eq: "3 + 3 = 6" } }, { say: ["نُوَزِّعُ بِالتَّسَاوِي. نِصْفُ سِتَّةٍ هُوَ ثَلَاثَة."], scene: { k: "share", n: 6, done: 1 } }],
      gen: { 1: () => [qDbl(4), qHalf(4), qDbl(5), qHalf(5), qDbl(5)], 2: () => [qDbl(7), qHalf(7), qDbl(9), qHalf(8), qDblM(6)], 3: () => [qDbl(9, 1), qHalf(9, 1), qDblM(9), qDbl(9, 1), qHalf(9, 1)] },
      dx: { med: () => qHalf(7), easy: () => qDbl(5) } },
    { id: "n39", icon: { x: "39", num: 1 }, title: "الأعداد إلى 39", page: "14، 16",
      learn: [{ say: ["ثَلَاثُ حُزَم، وَخَمْسَةُ أَعْوَاد: خَمْسَةٌ وَثَلَاثُون."], scene: { ...sticks(35), n: 35 } }],
      gen: { 1: () => [qSt(20, 39), qHear(20, 39), qSt(20, 39), qSplit(21, 39), qHear(20, 39), qStrip(18, 39)], 2: () => [qSt(20, 39, 1), qStrip(18, 39, 6), qSplit(21, 39, 1), qBig(18, 39), qHear(20, 39, 4), qOrder(15, 39, 4)], 3: () => [qAround(19, 39), qStrip(18, 39, 6, true, true), qOrder(15, 39, 5, 1), qSplit(21, 39, 1), qStM(20, 39), qStrip(25, 39, 6, false, true)] },
      dx: { med: () => qStrip(18, 39, 6), easy: () => qSt(20, 39) } },
    { id: "pas", icon: { x: "8 + 5", num: 1 }, title: "المرور بالعشرة", page: "16",
      learn: [{ say: ["ثَمَانِيَة، زَائِد خَمْسَة. نُكْمِلُ الْعَشَرَةَ أَوَّلًا: عَشَرَةٌ وَثَلَاثَة، ثَلَاثَةَ عَشَر."], scene: { k: "ten3", a: 8, b: 5 } }],
      gen: { 1: () => [qTo10(), qPass(), qTo10(), qPass(), qTo10(), qPassEnd()], 2: () => [qPass(1), qTo10(1), qPassEnd(), qPass(1), qTo10(1), qPassEnd()], 3: () => [qPassEnd(1), qPass(1), qPassEnd(1), qPassEnd(1), qPass(1), qPassEnd(1)] },
      dx: { med: () => qPassEnd(), easy: () => qTo10() } },
    { id: "as", icon: { x: "+ −", num: 1 }, title: "أضيف أو أطرح عددًا صغيرًا", page: "17",
      learn: [{ say: ["نَقْفِزُ إِلَى الْأَمَامِ لِنُضِيف.", "وَنَقْفِزُ إِلَى الْخَلْفِ لِنَطْرَح."], scene: { k: "line", from: 5, to: 15, at: 9, jump: 2, eq: "9 + 2 = 11" } }],
      gen: { 1: () => [qJump(3, 17, 2), qJump(3, 17, 3), qJump(5, 19, 2), qEqS(11, 19, 3), qJump(5, 19, 3)], 2: () => [qJump(15, 35, 3, 1), qEqS(20, 39, 4), qJump(15, 35, 3, 1), qEqS(11, 39, 5), qEqS(20, 39, 4, 1), qJump(15, 35, 4, 1)], 3: () => [qEqS(17, 33, 3, 1, 1), qEqS(20, 39, 6, 1), qEqS(17, 33, 4, 1, 1), qEqS(20, 39, 6, 1), qEqS(17, 33, 3, 1, 1), qEqS(20, 39, 6, 1)] },
      dx: { med: () => qEqS(20, 39, 4), easy: () => qJump(3, 17, 2) } },
    { id: "day", icon: { i: "Spiral calendar" }, title: "أوقات اليوم وأيّام الأسبوع", page: "17، 20",
      learn: [{ say: ["نَسْتَيْقِظُ صَبَاحًا، وَنَنَامُ لَيْلًا."], scene: { k: "say", items: PART.map((p) => [p.x, p.i]) } }, { say: WEEK.map((d) => d + "."), scene: { k: "lines", a: ["الْأَحَد، الِاثْنَيْن، الثُّلَاثَاء", "الْأَرْبِعَاء، الْخَمِيس", "الْجُمُعَة، السَّبْت"] } }],
      gen: { 1: () => { const w = some(WHEN, 3); return [qWhen(w[0]), qDay(3), qWhen(w[1]), qDay(4), qWhen(w[2])]; }, 2: () => [qDayN(1), qWeek(3), qDayN(1), qDay(4), qDayN(0), qWeek(4)], 3: () => [qDayN(0), qWeek(5), qDayN(1), qDayN(0), qWeek(7)] },
      dx: { med: () => qDayN(1), easy: () => qWhen(one(WHEN)) } },
    { id: "lin", icon: { i: "Straight ruler" }, title: "الاستقامية والخطّ المستقيم", page: "17، 20",
      learn: [{ say: ["النِّقَاطُ عَلَى اسْتِقَامَةٍ وَاحِدَة: يَمُرُّ بِهَا خَطٌّ مُسْتَقِيم."], scene: { k: "pts", p: [[24, 90], [100, 60], [176, 30]] } }],
      gen: { 1: () => [qLn(), qObj(), qLn(), qObj(), qPts()], 2: () => [qPts(), qLn(), qPts(), qObj(1), qPts()], 3: () => [qPts(1), qObj(1), qPts(1), qLn(), qPts(1)] },
      dx: { med: () => qPts(), easy: qLn } },
    { id: "prb", icon: { i: "Thinking face" }, title: "أحلّ المسائل", page: "18",
      learn: [{ say: ["نَسْمَعُ الْمَسْأَلَة. هَلْ يَزِيدُ الْعَدَدُ أَمْ يَنْقُص؟"], scene: { k: "lines", a: ["صَعِدَ، وَضَعَ، مَعًا ← +", "أَعْطَى، طَارَ، بَقِيَ ← −"] } }],
      gen: { 1: () => { const p = some(STORY2, 4); return [qStOp(p[0]), qSt1(p[0]), qStOp(p[1]), qSt1(p[2]), qSt1(p[3])]; }, 2: () => { const p = some(STORY2, 5); return [qSt1(p[0]), qStOp(p[1]), qSt1(p[2]), qStK(p[3]), qSt1(p[4])]; }, 3: () => some(STORY2, 5).map(qStK) },
      dx: { med: () => qSt1(one(STORY2)), easy: () => qStOp(one(STORY2)) } },
    { id: "n69", icon: { x: "69", num: 1 }, title: "الأعداد إلى 69", page: "20",
      learn: [{ say: ["خَمْسُ حُزَم، وَعُودَان: اثْنَانِ وَخَمْسُون."], scene: { ...sticks(52), n: 52 } }],
      gen: { 1: () => [qSt(40, 69), qHear(40, 69), qSt(40, 69), qSplit(41, 69), qHear(40, 69), qStrip(38, 69)], 2: () => [qSt(40, 69, 1), qStrip(40, 69, 6), qSplit(41, 69, 1), qHear(40, 69, 4), qBig(30, 69), qOrder(30, 69, 4)], 3: () => [qAround(39, 69), qStrip(40, 69, 6, false, true), qOrder(20, 69, 5), qSplit(41, 69, 1), qStM(40, 69), qStrip(40, 69, 6, true, true)] },
      dx: { med: () => qStrip(40, 69, 6), easy: () => qSt(40, 69) } },
  ],
};
