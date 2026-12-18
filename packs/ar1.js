// السنة الأولى · اللغة العربية · الفصل الأول. Order, letters and themes: official annual plan (Sept 2018), weeks 2–11.
import { R, one, shuf, some, uniq, pick, multi, order, match, sort, trace, memory } from "./util.js";
import { W, W2, LETTERS, TWO, LNAME, FORMS, POS, ALIKE, READ, VOCAB, MORE } from "./words.js";

const PLACE = ["فِي أَوَّلِ الْكَلِمَة", "فِي وَسَطِ الْكَلِمَة", "فِي آخِرِ الْكَلِمَة"];
const pic = ([w, i]) => ({ i, say: w });
const L = (c) => ({ x: c, big: 1 });
const bare = (s) => s.replace(/[ً-ْ]/g, "");
const upTo = (c) => LETTERS.slice(0, Math.max(LETTERS.indexOf(c) + 1, 6));
const others = (c, k) => { const ok = upTo(c).filter((l) => l !== c); return uniq([...shuf([...ALIKE[c]].filter((l) => ok.includes(l))), ...shuf(ok)]).slice(0, k); };
const SOUNDS = Object.keys(W);
const CLOSE = { "س": "شص", "ش": "سج", "ح": "هخع", "ه": "ح", "ت": "دطث", "د": "تض", "ص": "سض", "ض": "دظص", "ق": "كغ", "ك": "ق", "ظ": "ذضز", "ط": "تض", "ث": "سذتف", "ذ": "دزظث", "ن": "م", "م": "ن", "ز": "ذسظ", "غ": "خقع", "خ": "غح", "ف": "ث", "ع": "حغ" }; // sounds a six-year-old may confuse
const T2 = (c) => LETTERS.indexOf(c) > 11 || c === "أ"; // a letter of term 2
const bank = (c) => (T2(c) ? W2 : W);
const notSound = (c, k) => some(Object.keys(bank(c)).filter((s) => s !== c && !(CLOSE[c] || "").includes(s)), k).map((s) => one(bank(c)[s]));
const HAR = [["الْفَتْحَة", "َ"], ["الضَّمَّة", "ُ"], ["الْكَسْرَة", "ِ"]];
const MADD = [["َ", "ا"], ["ُ", "و"], ["ِ", "ي"]];
const syl = (c, i) => c + MADD[i][0] + MADD[i][1];

// ---------- letters ----------
const qLetter = (c, k = 3) => pick(`أَيْنَ حَرْفُ ${LNAME[c]}؟`, L(c), others(c, k - 1).map(L));
const qStart = (c, k = 3) => pick(`أَيْنَ الصُّورَةُ الَّتِي تَبْدَأُ بِحَرْفِ ${LNAME[c]}؟`, pic(one(bank(c)[c])), notSound(c, k - 1).map(pic));
const qPop = (c) => { const o = others(c, 3); return multi(`نَلْمَسُ كُلَّ بَالُونٍ فِيهِ حَرْفُ ${LNAME[c]}.`, [L(c), L(c), L(c)], o.map(L), { look: "balloon" }); };
const qTrace = (c) => trace(`نَكْتُبُ بِالْإِصْبَعِ حَرْفَ ${LNAME[c]}.`, c);
const qHar = (c) => { const h = R(0, 2); return pick(`أَيْنَ حَرْفُ ${LNAME[c]}ِ مَعَ ${HAR[h][0]}؟`, L(c + HAR[h][1]), HAR.filter((_, i) => i !== h).map((e) => L(c + e[1]))); };
const qSyl = (c, d) => { const i = R(0, 2); return pick("نَسْتَمِعُ، ثُمَّ نَخْتَار.", L(syl(c, i)), [...[0, 1, 2].filter((j) => j !== i).map((j) => L(syl(c, j))), L(syl(d, i))], { hear: syl(c, i) }); };
const qPlace = (c) => { const i = one([0, 1, 2].filter((j) => POS[c][j])), [w, ic] = POS[c][i], o = (j) => ({ x: PLACE[j], k: j, say: PLACE[j] });
  return pick(`أَيْنَ نَسْمَعُ حَرْفَ ${LNAME[c]}ِ فِي هٰذِهِ الْكَلِمَة؟`, o(i), [0, 1, 2].filter((j) => j !== i).map(o), { scene: { k: "pic", i: ic }, hear: w, keep: 1, col: 1 }); };
const qForm = (c) => {
  const two = TWO.includes(c), i = two ? R(0, 1) : R(0, 2), f = FORMS[c];
  const wrong = two ? [f[1 - i], FORMS[c === "ر" ? "د" : "ر"][i]] : f.filter((x) => x !== f[i]);
  return pick(`كَيْفَ نَكْتُبُ حَرْفَ ${LNAME[c]}ِ ${PLACE[two && i ? 2 : i]}؟`, L(f[i]), wrong.map(L));
};
const qWords = (c, n) => { const bank = [...READ.map((r) => [r.w, r.n]), ...MORE].filter((r) => r[1] <= Math.max(n, 3)).map((r) => r[0]), yes = bank.filter((w) => w.includes(c)), no = bank.filter((w) => !w.includes(c));
  return multi(`نَلْمَسُ كُلَّ كَلِمَةٍ فِيهَا حَرْفُ ${LNAME[c]}.`, some(yes, 3).map((x) => ({ x })), some(no, 3).map((x) => ({ x }))); };

// ---------- reading ----------
const readUpTo = (n) => READ.filter((r) => r.n <= n && (n < 7 || r.n > 6));
const READ1 = READ.filter((r) => r.n < 7);
const apart = (a, r, k) => { const s = new Set([r.i]), o = []; for (const e of shuf(a)) if (!s.has(e.i) && o.length < k) { s.add(e.i); o.push(e); } return o; }; // k entries, each with its own picture
const qRead = (r, k = 3) => pick("نَقْرَأُ الْكَلِمَة، ثُمَّ نَخْتَارُ صُورَتَهَا.", { i: r.i }, apart(r.n < 7 ? READ1 : READ, r, k - 1).map((e) => ({ i: e.i })), { scene: { k: "word", x: r.w }, after: r.w });
const qWrite = (r, n, k = 3) => pick("مَا الْكَلِمَةُ الْمُنَاسِبَةُ لِلصُّورَة؟", { x: r.w }, apart(readUpTo(Math.max(n, 3)), r, k - 1).map((e) => ({ x: e.w })), { scene: { k: "pic", i: r.i }, after: r.w });
const qBuild = (r) => order("نُرَتِّبُ الْحُرُوفَ لِنَكْتُبَ الْكَلِمَة.", r.seg, { scene: { k: "pic", i: r.i }, hear: r.w, full: r.w });
/** One letter of the word is missing; the options keep the shape the letter has at that place. */
function qGap(r, cs) {
  const at = r.seg.map((s, i) => [s, i]).filter(([s]) => cs.some((c) => s.includes(c)));
  const [s, i] = one(at), c = [...s].find((ch) => cs.includes(ch)), shape = bare(s);
  const form = (l) => (TWO.includes(l) ? l : shape.replace(c, l));
  const stay = TWO.includes(c); // ر and د do not join to the next letter
  const alt = others(c, 5).filter((l) => TWO.includes(l) === stay || !shape.includes("ـ")).slice(0, 2);
  if (alt.length < 2) alt.push(...others(c, 5).filter((l) => !alt.includes(l)).slice(0, 2 - alt.length));
  return pick("مَا الْحَرْفُ النَّاقِصُ فِي الْكَلِمَة؟", { x: form(c), big: 1 }, alt.map((l) => ({ x: form(l), big: 1 })), { scene: { k: "gap", seg: r.seg, at: i, i: r.i }, hear: r.w, after: r.w });
}
const qMem = (n) => memory("نَبْحَثُ عَنْ كُلِّ كَلِمَةٍ وَصُورَتِهَا.", apart(readUpTo(n), {}, 3).map((r) => [{ x: r.w }, { i: r.i, say: r.w }]));

/** o.one = only `a` is new; `b` is an older letter it is compared with. */
function letterLesson(n, a, b, page, o = {}) {
  const mine = READ.filter((r) => r.n === n), pool = readUpTo(Math.max(n, 2)), withLetter = pool.filter((r) => r.w.includes(a) || r.w.includes(b));
  const three = () => uniq([...some(mine, 2), ...shuf(withLetter), ...shuf(pool)]).slice(0, 3);
  return {
    id: `l${n}`, icon: { x: o.one ? a : `${a} ${b}` }, title: o.one ? `حرف ${bare(LNAME[a])}` : `حرفا ${bare(LNAME[a])} و${bare(LNAME[b])}`, page,
    learn: (o.one ? [a] : [a, b]).map((c) => { const [w, i] = bank(c)[c][0]; return { say: [`هٰذَا حَرْفُ ${LNAME[c]}.`, w], scene: { k: "letter", c, forms: uniq(FORMS[c]), i, w } }; }),
    gen: {
      1: () => [qLetter(a), qLetter(b), qStart(a), qTrace(a), qStart(b), qTrace(b), qPop(one([a, b]))],
      2: () => { const [x, y] = shuf([a, b]); return [qHar(x), qSyl(y, x), qPlace(a), qPlace(b), qForm(x), qForm(y), qWords(x, n)]; },
      3: () => { const [w1, w2, w3] = three(); return [qRead(w1), qGap(one(withLetter), [a, b]), qWrite(w2, n), qBuild(w3), qSyl(a, b), qMem(Math.max(n, 2))]; },
    },
    dx: { med: () => (Math.random() < 0.5 ? qSyl(a, b) : qPlace(one([a, b]))), easy: () => qStart(one([a, b])) },
  };
}

// ---------- first sound ----------
const PAIRS = SOUNDS.filter((s) => W[s].length >= 2);
const ALLW = Object.values(W).flat();
const qSame = () => { const c = one(PAIRS), [m, t] = some(W[c], 2); return pick("أَيُّ صُورَةٍ تَبْدَأُ بِالصَّوْتِ نَفْسِه؟", pic(t), notSound(c, 2).map(pic), { scene: { k: "pic", i: m[1], say: m[0] }, hear: m[0] }); };
const qOdd = () => { const c = one(PAIRS), [m, t] = some(W[c], 2); return pick("أَيُّ صُورَةٍ تَبْدَأُ بِصَوْتٍ مُخْتَلِف؟", pic(notSound(c, 1)[0]), [pic(m), pic(t)]); };
const HEAR = "أَيْنَ الصُّورَةُ الَّتِي نَسْمَعُ اسْمَهَا؟";
const hearPic = (bank, k) => { const t = some(bank, k); return pick(HEAR, { i: t[0][1] }, t.slice(1).map((e) => ({ i: e[1] })), { hear: t[0][0] }); };
const qHear = (k = 3) => hearPic(ALLW, k);
const qPairs = () => { const cs = some(PAIRS.filter((s) => !"شهد".includes(s)), 3); return match("نَصِلُ كُلَّ صُورَةٍ بِالَّتِي تَبْدَأُ بِالصَّوْتِ نَفْسِه.", cs.map((c) => some(W[c], 2).map(pic))); };
const SH = ["circle", "square", "triangle", "star", "diamond", "hexagon", "crescent"];
const shp = (s, c) => ({ k: "shape", s, c });
const qShape = () => { const s = some(SH, 4); return pick("أَيْنَ الشَّكْلُ نَفْسُه؟", { s: shp(s[0], "coral") }, s.slice(1).map((e) => ({ s: shp(e, "coral") })), { scene: shp(s[0], "blue") }); };

// ---------- vocabulary ----------
const V = VOCAB;
const PLACES = { school: ["الْمَدْرَسَة", "School"], home: ["الْبَيْت", "House"], farm: ["الْحَقْل", "Sheaf of rice"], street: ["الشَّارِع", "Bus stop"] };
const ANY = ["شَجَرَة", "بَاب", "جَرَس", "كُرْسِيّ", "نَافِذَة", "مِقَصّ"]; // things found in more than one place: never asked by place
const only = (g) => V[g].filter((e) => !ANY.includes(e[0]));
const qVoc = (g, k = 3) => hearPic(V[g], k);
const qWhere = () => { const [g, h] = some(["school", "home", "farm"], 2); return pick(`مَا الَّذِي نَجِدُهُ فِي ${PLACES[g][0]}؟`, pic(one(only(g))), some(only(h), 2).map(pic), { scene: { k: "pic", i: PLACES[g][1] } }); };
const qSortV = () => { const gs = one([["school", "farm"], ["home", "farm"], ["school", "street"]]);
  return sort("نَضَعُ كُلَّ صُورَةٍ فِي مَكَانِهَا.", gs.map((e) => ({ i: PLACES[e][1], say: PLACES[e][0], x: PLACES[e][0] })), gs.flatMap((e, b) => some(only(e), 3).map((w) => ({ ...pic(w), b })))); };
const JOB = [["مَنْ يَعْمَلُ فِي الْحَقْل؟", 2], ["مَنْ يُعَلِّمُ التَّلَامِيذ؟", 3], ["مَنْ يُنَظِّمُ السَّيْرَ فِي الطَّرِيق؟", 1], ["مَنْ يُعَالِجُ الْمَرْضَى؟", 0]];
const qJob = (j = one(JOB)) => pick(j[0], pic(V.jobs[j[1]]), some(V.jobs.filter((_, i) => i !== j[1]), 2).map(pic));

// ---------- short and long vowels ----------
const C6 = ["م", "ب", "ر", "ل", "ت", "د", "ج", "ح", "س"];
const M3 = ["بِالْأَلِف", "بِالْوَاو", "بِالْيَاء"];
const qLong = (c) => { const i = R(0, 2); return pick(`أَيْنَ الْمَدُّ ${M3[i]}؟`, L(syl(c, i)), [0, 1, 2].filter((j) => j !== i).map((j) => L(syl(c, j)))); };
const qLenSort = () => { const cs = some(C6, 3); return sort("نَفْصِلُ الْحَرَكَةَ الْقَصِيرَةَ عَنِ الْحَرَكَةِ الطَّوِيلَة.", [{ x: "قَصِيرَة", say: "حَرَكَةٌ قَصِيرَة" }, { x: "طَوِيلَة", say: "حَرَكَةٌ طَوِيلَة" }],
  cs.flatMap((c, k) => [{ ...L(c + HAR[k][1]), b: 0 }, { ...L(syl(c, k)), b: 1 }])); };
const qSameV = (c) => { const i = R(0, 2), d = one(C6.filter((e) => e !== c)); return pick("أَيْنَ الْمَدُّ نَفْسُه؟", L(syl(d, i)), [0, 1, 2].filter((j) => j !== i).map((j) => L(syl(d, j))), { scene: { k: "word", x: syl(c, i) }, hear: syl(c, i) }); };

const PHR = [["لِي جَمَل", "Camel"], ["لِي دَار", "House"], ["لِي حَلِيب", "Glass of milk"], ["لِي سَرِير", "Bed"], ["لِي جَرَس", "Bell"], ["لِي حَاسُوب", "Laptop"], ["لِي تَاج", "Crown"]];
const qPhr = () => { const t = some(PHR, 3); return pick("نَقْرَأُ الْجُمْلَة، ثُمَّ نَخْتَارُ صُورَتَهَا.", { i: t[0][1] }, t.slice(1).map((e) => ({ i: e[1] })), { scene: { k: "word", x: t[0][0] }, after: t[0][0] }); };

export { L, pic, bare, bank, others, qSyl, qRead, qWrite, qBuild, qGap, qMem, qLetter, hearPic, letterLesson, readUpTo, apart };

export default {
  id: "ar1", year: 1, term: 1, subject: "arabic", title: "اللغة العربية", book: "لغتي بِيُسْر",
  lessons: [
    { id: "voc", icon: { i: "Speaking head" }, title: "كلمات المدرسة والبيت والحقل", page: "2",
      learn: [{ say: ["نَلْمَسُ كُلَّ صُورَةٍ لِنَسْمَعَ اسْمَهَا."], scene: { k: "say", items: [V.school[0], V.school[2], V.home[0], V.farm[0], V.farm[3], V.street[1]] } }],
      gen: { 1: () => [qVoc("school"), qVoc("home"), qVoc("farm"), qVoc("street"), qVoc("school", 4), qVoc("farm", 4)],
        2: () => { const j = some(JOB, 2); return [qWhere(), qWhere(), qJob(j[0]), qWhere(), qJob(j[1]), qVoc("home", 4)]; },
        3: () => { const j = some(JOB, 2); return [qSortV(), qJob(j[0]), qWhere(), qSortV(), qJob(j[1])]; } },
      dx: { med: qWhere, easy: () => qVoc(one(["school", "home", "farm"])) } },
    { id: "snd", icon: { i: "Ear" }, title: "الصوت الأوّل والأشكال", page: "3–4",
      learn: [{ say: ["بَطَّة", "بَيْت", "تَبْدَآنِ بِالصَّوْتِ نَفْسِه."], scene: { k: "say", items: [W["ب"][0], W["ب"][1]] } }],
      gen: { 1: () => [qHear(), qShape(), qHear(4), qShape(), qHear(4), qShape()], 2: () => [qSame(), qSame(), qOdd(), qSame(), qOdd(), qSame()], 3: () => [qOdd(), qPairs(), qSame(), qOdd(), qPairs()] },
      dx: { med: qSame, easy: () => qHear(3) } },
    letterLesson(1, "م", "ب", "5–6"), letterLesson(2, "ر", "ل", "7–8"), letterLesson(3, "ت", "د", "9–10"),
    letterLesson(4, "ع", "ه", "12–13"), letterLesson(5, "ج", "ح", "14–15"), letterLesson(6, "س", "ش", "16–17"),
    { id: "har", icon: { x: "بَ بُو" }, title: "الحركات القصيرة والطويلة", page: "5–17",
      learn: [{ say: ["الْفَتْحَة، وَالضَّمَّة، وَالْكَسْرَة."], scene: { k: "trio", a: ["بَ", "بُ", "بِ"] } }, { say: ["بَا", "بُو", "بِي"], scene: { k: "trio", a: ["بَا", "بُو", "بِي"] } }],
      gen: { 1: () => some(C6, 6).map(qHar),
        2: () => { const c = some(C6, 6); return [qSyl(c[0], c[1]), qLong(c[2]), qSyl(c[3], c[4]), qLong(c[5]), qSyl(c[1], c[0]), qLong(c[4])]; },
        3: () => { const c = some(C6, 4); return [qLenSort(), qSameV(c[0]), qSyl(c[1], c[2]), qSameV(c[3]), qLenSort()]; } },
      dx: { med: () => { const [a, b] = some(C6, 2); return qSyl(a, b); }, easy: () => qHar(one(C6)) } },
    { id: "read", icon: { i: "Open book" }, title: "أقرأ الكلمات", page: "11، 18",
      learn: [{ say: ["نَقْرَأُ الْحُرُوفَ بِالتَّرْتِيب، ثُمَّ نَقْرَأُ الْكَلِمَة.", "دَار"], scene: { k: "build", seg: ["دَ", "ا", "ر"], w: "دَار", i: "House" } }],
      gen: { 1: () => some(READ1, 6).map((r) => qRead(r)),
        2: () => { const r = some(READ1, 6); return [qWrite(r[0], 6), qRead(r[1], 4), qGap(r[2], LETTERS.slice(0, 12)), qWrite(r[3], 6, 4), qGap(r[4], LETTERS.slice(0, 12)), qWrite(r[5], 6, 4)]; },
        3: () => { const r = some(READ1, 3); return [qBuild(r[0]), qPhr(), qBuild(r[1]), qPhr(), qMem(6), qBuild(r[2])]; } },
      dx: { med: () => qWrite(one(READ1), 6), easy: () => qRead(one(READ1.filter((r) => r.n <= 3))) } },
  ],
};
