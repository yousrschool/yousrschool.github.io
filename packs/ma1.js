// السنة الأولى · الرياضيات · الفصل الأول. Lessons: official annual plan (Sept 2018), weeks 2–11.
import { R, one, shuf, some, pick, multi, order, match, trace, near, num, nums, nword } from "./util.js";

const THINGS = ["Duck", "Red apple", "Balloon", "Star", "Tropical fish", "Butterfly", "Soccer ball", "Strawberry", "Lady beetle", "Tulip"];
const it = () => one(THINGS);
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const pics = (n, i = it()) => ({ k: "pics", n, i });
const scat = (n) => ({ k: "scatter", n, i: it(), seed: R(1, 9999) });
const ten = (n) => ({ k: "ten", n });
const ten2 = (n) => ({ k: "ten2", n });
const tank = (n) => ({ k: "tank", n });
const strip = (vals) => ({ k: "strip", vals });
const eq = (x) => ({ k: "eq", x });
const COUNT = "كَمْ نَرَى؟ نَعُدُّ وَنَخْتَار.", CALC = "نَحْسُب، ثُمَّ نَخْتَار.", MISS = "مَا الْعَدَدُ النَّاقِص؟";

// ---------- counting ----------
const qCount = (a, b, sc = pics, k = 3) => { const n = R(a, b); return pick(COUNT, num(n), nums(near(n, k - 1, Math.max(0, a - 1), b + 1)), { scene: sc(n), hint: "count" }); };
const qHear = (a, b, k = 3) => { const n = R(a, b); return pick(`أَيْنَ الْعَدَدُ ${nword(n)}؟`, num(n), nums(near(n, k - 1, Math.max(0, a - 2), b + 1))); };
const qSet = (a, b) => { const n = R(a, b), i = it(); return pick(`أَيْنَ الْمَجْمُوعَةُ الَّتِي فِيهَا ${nword(n)}؟`, { s: pics(n, i) }, near(n, 2, Math.max(1, a - 1), b + 1).map((m) => ({ s: pics(m, i) })), { wide: 1 }); };
const qMatchN = (a, b) => { const i = it(); return match("نَصِلُ كُلَّ مَجْمُوعَةٍ بِعَدَدِهَا.", some(range(a, b), 3).map((n) => [{ s: pics(n, i) }, num(n)])); };
const qTrace = (d) => trace(`نَكْتُبُ بِالْإِصْبَعِ الْعَدَد: ${nword(d)}.`, String(d));
/** The two numbers nearest to a that are not already written on the strip. */
const outside = (a, vals) => range(0, Math.max(...vals) + 4).filter((x) => x !== a && !vals.includes(x)).sort((x, y) => Math.abs(x - a) - Math.abs(y - a)).slice(0, 2);
const qStrip = (lo, hi, len = 5, back = false) => {
  const s = R(lo, hi - len + 1), v = range(s, s + len - 1); if (back) v.reverse();
  const h = R(1, len - 2), a = v[h], vals = v.slice(); vals[h] = null;
  return pick(MISS, num(a), nums(outside(a, vals)), { scene: strip(vals) });
};
const qNext = (lo, hi) => { const n = R(lo, hi - 1); return pick("مَا الْعَدَدُ الَّذِي يَأْتِي بَعْدَهُ مُبَاشَرَة؟", num(n + 1), nums(near(n + 1, 4, lo, hi + 1).filter((v) => v !== n).slice(0, 2)), { scene: strip([n, null]) }); };
const qPrev = (lo, hi) => { const n = R(lo + 1, hi); return pick("مَا الْعَدَدُ الَّذِي يَأْتِي قَبْلَهُ مُبَاشَرَة؟", num(n - 1), nums(near(n - 1, 4, lo, hi + 1).filter((v) => v !== n).slice(0, 2)), { scene: strip([null, n]) }); };
const qOrder = (lo, hi, k, desc = false) => order(desc ? "نُرَتِّبُ مِنَ الْأَكْبَرِ إِلَى الْأَصْغَر." : "نُرَتِّبُ مِنَ الْأَصْغَرِ إِلَى الْأَكْبَر.", some(range(lo, hi), k).sort((a, b) => (desc ? b - a : a - b)).map(String), { ltr: 1 });
const qMore = (lo, hi, less = false) => { const [a, b] = some(range(lo, hi), 2), i = it(), r = less ? Math.min(a, b) : Math.max(a, b); return pick(less ? "أَيْنَ الْمَجْمُوعَةُ الْأَقَلّ؟" : "أَيْنَ الْمَجْمُوعَةُ الْأَكْثَر؟", { s: pics(r, i) }, [{ s: pics(a + b - r, i) }], { wide: 1 }); };
const qBig = (lo, hi) => { const v = some(range(lo, hi), 3), m = Math.max(...v); return pick("مَا أَكْبَرُ عَدَد؟", num(m), nums(v.filter((x) => x !== m))); };

// ---------- ordinals ----------
const ORD_F = ["الْأُولَى", "الثَّانِيَة", "الثَّالِثَة", "الرَّابِعَة", "الْخَامِسَة"], ORD_M = ["الْأَوَّل", "الثَّانِي", "الثَّالِث", "الرَّابِع", "الْخَامِس"];
const qRace = (k) => { const n = R(0, k - 1); return { t: "pick", q: `أَيْنَ السَّيَّارَةُ ${ORD_F[n]}؟`, opts: range(1, k).map(() => ({ i: "Automobile" })), a: n, look: "race" }; };
const qRank = (k) => { const n = R(0, k - 1), o = (j) => ({ x: ORD_M[j], k: j, say: ORD_M[j] }); return pick("مَا تَرْتِيبُ الْحَيَوَانِ الْمُحَاط؟", o(n), some(range(0, k - 1).filter((j) => j !== n), 2).map(o), { scene: { k: "queue", a: some(["Rabbit", "Turtle", "Horse", "Duck", "Cat"], k), at: n }, keep: 1 }); };

// ---------- positions ----------
const POSW = { on: "فَوْقَ الصُّنْدُوق", inside: "دَاخِلَ الصُّنْدُوق", under: "تَحْتَ الطَّاوِلَة", above: "فَوْقَ الطَّاوِلَة", between: "بَيْنَ الصُّنْدُوقَيْن" };
const DEF = { Cat: "الْقِطّ", Rabbit: "الْأَرْنَب", "Teddy bear": "الدُّبّ", "Soccer ball": "الْكُرَة" };
const qPos = (set) => { const w = one(set), i = one(Object.keys(DEF)); return pick(`أَيْنَ الصُّورَةُ الَّتِي فِيهَا ${DEF[i]}ُ ${POSW[w]}؟`, { s: { k: "pos", at: w, i } }, some(set.filter((x) => x !== w), 2).map((at) => ({ s: { k: "pos", at, i } })), { wide: 1 }); };
const qWhere = () => { const set = ["on", "inside", "under", "between"], w = one(set), i = one(Object.keys(DEF)), o = (e) => ({ x: POSW[e], say: POSW[e] }); return pick(`أَيْنَ ${DEF[i]}؟`, o(w), some(set.filter((x) => x !== w), 2).map(o), { scene: { k: "pos", at: w, i, big: 1 }, col: 1 }); };
const qSide = () => { const [l, r] = some(["Red apple", "Duck", "Balloon", "Kite", "Closed book", "Teddy bear", "Star"], 2), right = Math.random() < 0.5; return { t: "pick", q: right ? "مَاذَا يُوجَدُ عَلَى يَمِينِ الْكُرَة؟" : "مَاذَا يُوجَدُ عَلَى يَسَارِ الْكُرَة؟", opts: [{ i: l }, { i: "Soccer ball", off: 1 }, { i: r }], a: right ? 2 : 0, look: "row" }; };

// ---------- lengths ----------
const bars = (k, gap) => { const s = R(34, 46), c = shuf(["blue", "coral", "sun", "green"]); return shuf(range(0, k - 1).map((i) => s + i * gap)).map((l, i) => ({ l, c: c[i] })); };
const LEN_Q = { pencil: ["أَيْنَ الْقَلَمُ الْأَطْوَل؟", "أَيْنَ الْقَلَمُ الْأَقْصَر؟"], ribbon: ["أَيْنَ الشَّرِيطُ الْأَطْوَل؟", "أَيْنَ الشَّرِيطُ الْأَقْصَر؟"] };
const qLen = (k, gap, kind = "pencil") => { const b = bars(k, gap), s = R(0, 1), v = (s ? Math.min : Math.max)(...b.map((x) => x.l)); return { t: "pick", q: LEN_Q[kind][s], opts: b.map((x) => ({ s: { k: "bar", kind, ...x } })), a: b.findIndex((x) => x.l === v), look: "bars" }; };
const qLenOrder = (k, gap) => order("نُرَتِّبُ مِنَ الْأَقْصَرِ إِلَى الْأَطْوَل.", bars(k, gap).sort((a, z) => a.l - z.l).map((x) => ({ s: { k: "bar", kind: "pencil", ...x } })), { look: "bars" });
const qUnits = () => { const n = R(3, 8); return pick("كَمْ مِشْبَكًا طُولُ الْقَلَم؟", num(n), nums(near(n, 2, 2, 9)), { scene: { k: "units", n } }); };

// ---------- paths ----------
function qPath(cols, rows, walls) {
  for (;;) {
    const from = [R(0, cols - 1), rows - 1], to = [R(0, cols - 1), 0]; if (from[0] === to[0]) continue;
    const free = range(0, cols * rows - 1).map((i) => [i % cols, Math.floor(i / cols)]).filter((p) => p.join() !== from.join() && p.join() !== to.join());
    const w = some(free, walls), bad = new Set(w.map(String)), queue = [from], seen = new Set([String(from)]);
    let ok = false;
    while (queue.length && !ok) {
      const [x, y] = queue.shift();
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const p = [x + dx, y + dy]; if (p[0] < 0 || p[1] < 0 || p[0] >= cols || p[1] >= rows || bad.has(String(p)) || seen.has(String(p))) continue;
        if (String(p) === String(to)) ok = true; seen.add(String(p)); queue.push(p);
      }
    }
    if (ok) { const [who, goal] = one([["Robot", "Gem stone"], ["Rabbit", "Carrot"], ["Honeybee", "Tulip"], ["Automobile", "School"]]); return { t: "path", q: "نَسِيرُ بِالْأَسْهُمِ حَتَّى نَصِلَ إِلَى الْهَدَف.", cols, rows, from, to, walls: w, who, goal }; }
  }
}

// ---------- adding and taking away ----------
const qAddP = (mx) => { const a = R(1, mx - 1), b = R(1, mx - a); return pick("كَمْ صَارَ الْعَدَدُ كُلُّه؟", num(a + b), nums(near(a + b, 2, 1, mx + 1)), { scene: { k: "plus", a, b, i: it() } }); };
const qSubP = (mx) => { const a = R(3, mx), b = R(1, a - 1); return pick("كَمْ بَقِيَ؟", num(a - b), nums(near(a - b, 2, 0, mx)), { scene: { k: "minus", a, b, i: it() } }); };
const qEq = (mx, sub) => {
  if (sub) { const a = R(3, mx), b = R(1, a - 1); return pick(CALC, num(a - b), nums(near(a - b, 2, 0, mx)), { scene: eq(`${a} − ${b} = □`) }); }
  const a = R(1, mx - 1), b = R(1, mx - a); return pick(CALC, num(a + b), nums(near(a + b, 2, 1, mx + 1)), { scene: eq(`${a} + ${b} = □`) });
};
const qSign = (mx) => { const plus = Math.random() < 0.5, a = plus ? R(2, mx - 2) : R(4, mx), b = plus ? R(1, mx - a) : R(1, a - 2), s = ["+", "−"]; return pick("مَا الرَّمْزُ الْمُنَاسِب؟", { x: s[plus ? 0 : 1], num: 1 }, [{ x: s[plus ? 1 : 0], num: 1 }], { scene: eq(`${a} □ ${b} = ${plus ? a + b : a - b}`) }); };
export const STORIES = [
  ["فِي السَّلَّةِ ثَلَاثُ تُفَّاحَات. وَضَعَتْ سَلْمَى تُفَّاحَتَيْن. كَمْ تُفَّاحَةً فِي السَّلَّةِ الْآن؟", 5, { k: "plus", a: 3, b: 2, i: "Red apple" }],
  ["فَوْقَ الشَّجَرَةِ خَمْسَةُ عَصَافِير. طَارَ عُصْفُورَان. كَمْ عُصْفُورًا بَقِيَ؟", 3, { k: "minus", a: 5, b: 2, i: "Bird" }],
  ["عِنْدَ أَنَسٍ أَرْبَعُ كُرَات. أَعْطَاهُ أَبُوهُ كُرَةً وَاحِدَة. كَمْ كُرَةً عِنْدَهُ الْآن؟", 5, { k: "plus", a: 4, b: 1, i: "Soccer ball" }],
  ["عِنْدَ هِبَةَ سِتَّةُ بَالُونَات. انْفَجَرَ بَالُونٌ وَاحِد. كَمْ بَالُونًا بَقِيَ؟", 5, { k: "minus", a: 6, b: 1, i: "Balloon" }],
  ["فِي الْحَدِيقَةِ أَرْبَعُ زَهَرَات. غَرَسَتْ لِينَةُ ثَلَاثَ زَهَرَات. كَمْ زَهْرَةً فِي الْحَدِيقَةِ الْآن؟", 7, { k: "plus", a: 4, b: 3, i: "Tulip" }],
  ["فِي الْبِرْكَةِ ثَمَانِي بَطَّات. خَرَجَتْ ثَلَاثُ بَطَّات. كَمْ بَطَّةً بَقِيَتْ فِي الْبِرْكَة؟", 5, { k: "minus", a: 8, b: 3, i: "Duck" }],
  ["مَعَ يُوسُفَ خَمْسُ سَيَّارَات، وَمَعَ أَخِيهِ أَرْبَعُ سَيَّارَات. كَمْ سَيَّارَةً مَعَهُمَا؟", 9, { k: "plus", a: 5, b: 4, i: "Automobile" }],
  ["فِي الصَّحْنِ سَبْعُ حَبَّاتِ فَرَاوِلَة. أَكَلَتْ يَاسْمِينُ أَرْبَعَ حَبَّات. كَمْ حَبَّةً بَقِيَتْ؟", 3, { k: "minus", a: 7, b: 4, i: "Strawberry" }],
];
const qStory = ([q, a, scene]) => pick(q, num(a), nums(near(a, 2, 1, 10)), { scene, story: 1 });

// ---------- the number's house ----------
const qHouse = (lo, hi) => { const t = R(lo, hi), a = R(1, t - 1); return pick("مَا الْعَدَدُ النَّاقِصُ فِي بَيْتِ الْعَدَد؟", num(t - a), nums(near(t - a, 2, 0, t)), { scene: { k: "house", t, a } }); };
const qWays = (lo, hi) => {
  const t = R(lo, hi), ok = some(range(1, t - 1), 3).map((a) => `${a} + ${t - a}`), bad = [];
  while (bad.length < 3) { const a = R(1, 6), b = R(1, 6), s = `${a} + ${b}`; if (a + b !== t && Math.abs(a + b - t) < 4 && !bad.includes(s)) bad.push(s); }
  const o = (x) => ({ x, num: 1 });
  return multi(`نَلْمَسُ كُلَّ كِتَابَةٍ تُسَاوِي ${nword(t)}.`, ok.map(o), bad.map(o), { scene: { k: "bignum", n: t } });
};
const qDots = () => { const a = R(1, 9); return pick("كَمْ نُقْطَةً تَنْقُصُ لِنُكْمِلَ الْعَشَرَة؟", num(10 - a), nums(near(10 - a, 2, 1, 9)), { scene: ten(a) }); };
const qTenPlus = () => { const u = R(1, 9); return pick(CALC, num(10 + u), nums(near(10 + u, 2, 10, 19)), { scene: eq(`10 + ${u} = □`) }); };

export { qNext, qPrev };

export default {
  id: "ma1", year: 1, term: 1, subject: "math", title: "الرياضيات", book: "رياضياتي بِيُسْر",
  lessons: [
    { id: "n5", icon: { x: "1–5", num: 1 }, title: "الأعداد من 1 إلى 5", page: "2",
      learn: [{ say: range(1, 5).map(nword), scene: { k: "stairs", from: 1, to: 5 } }],
      gen: { 1: () => [qCount(1, 5), qHear(1, 5), qTrace(R(1, 2)), qCount(1, 5), qTrace(R(3, 5)), qSet(1, 5)],
        2: () => [qCount(2, 5, scat), qTrace(R(2, 5)), qSet(2, 5), qHear(1, 5, 4), qMatchN(1, 5), qCount(3, 5, ten)],
        3: () => [qMatchN(1, 5), qOrder(1, 5, 4), qStrip(0, 6), qTrace(R(3, 5)), qMore(2, 5), qCount(3, 6, scat, 4)] },
      dx: { med: () => qSet(3, 5), easy: () => qCount(1, 4) } },
    { id: "n9", icon: { x: "6–9", num: 1 }, title: "الأعداد من 6 إلى 9", page: "3",
      learn: [{ say: range(6, 9).map(nword), scene: { k: "stairs", from: 6, to: 9 } }],
      gen: { 1: () => [qCount(6, 9), qHear(6, 9), qTrace(R(6, 7)), qCount(6, 9, ten), qTrace(R(8, 9)), qHear(5, 9)],
        2: () => [qSet(6, 9), qCount(6, 9, ten), qMatchN(5, 9), qTrace(R(6, 9)), qCount(6, 9, scat), qStrip(3, 9)],
        3: () => [qCount(6, 9, scat, 4), qOrder(4, 9, 4), qStrip(1, 9, 6), qMore(6, 9), qMatchN(5, 9), qBig(4, 9)] },
      dx: { med: () => qCount(6, 9, scat), easy: () => qCount(6, 8) } },
    { id: "n0", icon: { x: "0·10", num: 1 }, title: "العدد 0 والعدد 10", page: "4–5",
      learn: [{ say: ["لَا سَمَكَةَ فِي الْحَوْض. نَكْتُبُ: صِفْر."], scene: tank(0) }, { say: ["إِطَارُ الْعَشَرَةِ مُمْتَلِئ. فِيهِ عَشْرُ نِقَاط."], scene: ten(10) }],
      gen: { 1: () => [qCount(0, 3, tank), qTrace(0), qHear(0, 10), qCount(8, 10, ten), qHear(9, 10), qCount(0, 1, tank)],
        2: () => [qCount(8, 10), qSet(8, 10), qDots(), qCount(0, 3, tank), qStrip(6, 10), qHear(0, 10, 4)],
        3: () => [qDots(), qCount(8, 10, scat, 4), qOrder(0, 10, 5), qDots(), qStrip(0, 10, 6, true), qMatchN(6, 10)] },
      dx: { med: qDots, easy: () => qCount(8, 10, ten) } },
    { id: "pos", icon: { i: "Package" }, title: "أين هو؟ فوق، تحت، داخل، بين", page: "2، 4، 7",
      learn: [{ say: [POSW.on, POSW.inside, POSW.under], scene: { k: "trioS", a: ["on", "inside", "under"].map((at) => ({ k: "pos", at, i: "Cat" })) } }],
      gen: { 1: () => [qPos(["on", "inside", "under"]), qPos(["on", "inside", "between"]), qPos(["above", "under", "inside"]), qPos(["on", "inside", "under"]), qPos(["between", "inside", "under"]), qPos(["above", "under", "between"])],
        2: () => [qWhere(), qSide(), qWhere(), qSide(), qPos(["on", "inside", "between"]), qSide()],
        3: () => [qSide(), qWhere(), qPath(4, 3, 1), qSide(), qWhere(), qPath(4, 4, 2)] },
      dx: { med: qSide, easy: () => qPos(["on", "inside", "under"]) } },
    { id: "ord", icon: { i: "Trophy" }, title: "الترتيب: الأوّل والثاني والثالث", page: "6",
      learn: [{ say: ["السَّيَّارَةُ الْأُولَى هِيَ الْأَقْرَبُ إِلَى الْعَلَم. بَعْدَهَا الثَّانِيَة، ثُمَّ الثَّالِثَة."], scene: { k: "race", n: 3 } }],
      gen: { 1: () => [qRace(3), qRace(3), qRace(3), qRace(4), qRace(4)], 2: () => [qRace(5), qRank(3), qRace(5), qRank(4), qRace(5)], 3: () => [qRank(5), qRace(5), qRank(5), qRace(5), qRank(5)] },
      dx: { med: () => qRace(5), easy: () => qRace(3) } },
    { id: "seq", icon: { i: "Input numbers" }, title: "متتالية الأعداد والمقارنة", page: "7",
      learn: [{ say: ["نَعُدُّ إِلَى الْأَمَام، ثُمَّ نَعُدُّ إِلَى الْخَلْف."], scene: strip(range(0, 10)) }],
      gen: { 1: () => [qNext(0, 6), qMore(1, 6), qStrip(0, 7), qNext(2, 9), qMore(2, 9, true), qStrip(2, 10)],
        2: () => [qPrev(0, 9), qStrip(0, 10, 6), qBig(0, 10), qNext(4, 10), qOrder(0, 10, 4), qMore(5, 10)],
        3: () => [qStrip(0, 10, 6, true), qPrev(3, 10), qOrder(0, 10, 5), qOrder(0, 10, 4, true), qStrip(0, 10, 5, true), qBig(0, 10)] },
      dx: { med: () => qPrev(3, 10), easy: () => qStrip(0, 8) } },
    { id: "len", icon: { i: "Straight ruler" }, title: "الأطول والأقصر", page: "7–8، 11",
      learn: [{ say: ["الْقَلَمُ الْأَزْرَقُ أَطْوَلُ مِنَ الْقَلَمِ الْأَصْفَر."], scene: { k: "barsS", a: [{ l: 84, c: "blue" }, { l: 50, c: "sun" }] } }],
      gen: { 1: () => [qLen(2, 30), qLen(2, 25, "ribbon"), qLen(3, 18), qLen(2, 22), qLen(3, 18, "ribbon")], 2: () => [qLen(3, 13), qLenOrder(3, 18), qLen(4, 12, "ribbon"), qLen(4, 11), qLenOrder(3, 15)], 3: () => [qUnits(), qLenOrder(4, 12), qUnits(), qLen(4, 9), qUnits()] },
      dx: { med: () => qLen(4, 11), easy: () => qLen(2, 25) } },
    { id: "path", icon: { i: "World map" }, title: "المسلك", page: "8، 11",
      learn: [{ say: ["السَّهْمُ يُبَيِّنُ لَنَا إِلَى أَيْنَ نَسِير."], scene: { k: "arrows" } }],
      gen: { 1: () => [qPath(3, 3, 0), qPath(4, 3, 0), qPath(4, 3, 1), qPath(4, 3, 1)], 2: () => [qPath(4, 4, 2), qPath(4, 4, 3), qPath(5, 4, 3), qPath(5, 4, 4)], 3: () => [qPath(5, 5, 6), qPath(5, 5, 7), qPath(5, 5, 7), qPath(5, 5, 8)] },
      dx: { med: () => qPath(4, 4, 3), easy: () => qPath(3, 3, 0) } },
    { id: "add", icon: { x: "+ −", num: 1 }, title: "الجمع والطرح", page: "8–9",
      learn: [{ say: ["ثَلَاثَة، زَائِد اثْنَيْن، يُسَاوِي خَمْسَة."], scene: { k: "plus", a: 3, b: 2, i: "Red apple", eq: "3 + 2 = 5" } }, { say: ["خَمْسَة، نَاقِص اثْنَيْن، يُسَاوِي ثَلَاثَة."], scene: { k: "minus", a: 5, b: 2, i: "Red apple", eq: "5 − 2 = 3" } }],
      gen: { 1: () => [qAddP(5), qSubP(5), qAddP(6), qSubP(6), qAddP(7), qSubP(7)], 2: () => { const s = some(STORIES, 2); return [qStory(s[0]), qEq(6), qEq(6, 1), qStory(s[1]), qEq(8), qEq(8, 1)]; }, 3: () => [qSign(9), qEq(10), qEq(10, 1), qStory(one(STORIES)), qSign(10), qEq(10, 1)] },
      dx: { med: () => qEq(8), easy: () => qAddP(5) } },
    { id: "hou", icon: { i: "House" }, title: "بيت العدد", page: "9",
      learn: [{ say: ["خَمْسَةٌ هِيَ ثَلَاثَةٌ وَاثْنَان."], scene: { k: "house", t: 5, a: 3, b: 2 } }],
      gen: { 1: () => [qHouse(3, 5), qHouse(3, 5), qHouse(4, 6), qHouse(4, 6), qHouse(5, 6)], 2: () => [qHouse(5, 8), qWays(4, 6), qHouse(6, 9), qHouse(6, 9), qWays(5, 7)], 3: () => [qHouse(8, 10), qWays(6, 9), qDots(), qHouse(9, 10), qWays(7, 10)] },
      dx: { med: () => qHouse(6, 9), easy: () => qHouse(3, 5) } },
    { id: "n19", icon: { x: "19", num: 1 }, title: "الأعداد إلى 19", page: "11",
      learn: [{ say: ["عَشَرَةٌ وَثَلَاثَة: ثَلَاثَةَ عَشَر."], scene: ten2(13) }],
      gen: { 1: () => [qCount(11, 15, ten2), qHear(11, 15), qCount(12, 19, ten2), qHear(11, 19), qNext(10, 19)], 2: () => [qCount(11, 19, ten2, 4), qStrip(9, 19), qHear(11, 19, 4), qPrev(10, 19), qStrip(9, 19)], 3: () => [qOrder(10, 19, 4), qStrip(9, 19, 6, true), qTenPlus(), qOrder(10, 19, 5), qHear(11, 19, 4)] },
      dx: { med: () => qStrip(9, 19), easy: () => qCount(11, 15, ten2) } },
  ],
};
