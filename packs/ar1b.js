// السنة الأولى · اللغة العربية · الفصل الثاني. Official annual plan (Sept 2018), weeks 13–22: sequences 4, 5, 6.
import { R, one, shuf, some, uniq, pick, multi, order, match, sort, trace } from "./util.js";
import { LNAME, READ, VOCAB2, LETTERS, seg } from "./words.js";
import { L, pic, bare, qRead, qWrite, qBuild, qGap, qMem, hearPic, letterLesson, readUpTo, apart } from "./ar1.js";

const V = VOCAB2, T = (x) => ({ x });
const sayX = (x) => ({ x, say: x });
const R2 = READ.filter((r) => r.n > 6);
const DO_Q = "نَفْعَلُ أَمْ لَا نَفْعَل؟";

// ---------- themes ----------
const qVoc = (g, k = 3) => hearPic(V[g], k);
const SENSE = [["بِمَاذَا نَرَى؟", 1], ["بِمَاذَا نَسْمَع؟", 2], ["بِمَاذَا نَشُمُّ الْوَرْدَة؟", 3], ["بِمَاذَا نَذُوقُ الطَّعَام؟", 4], ["بِمَاذَا نَلْمِسُ الْأَشْيَاء؟", 0]];
const qSense = ([q, i]) => pick(q, pic(V.body[i]), some(V.body.filter((_, j) => j !== i), 2).map(pic));
const TH = { sport: ["الرِّيَاضَة", "Soccer ball"], nature: ["الطَّبِيعَة", "Evergreen tree"], food: ["الطَّعَام", "Pot of food"] };
const qTheme = () => { const g = some(Object.keys(TH), 2); return sort("نَضَعُ كُلَّ صُورَةٍ فِي مَكَانِهَا.", g.map((e) => ({ i: TH[e][1], say: TH[e][0], x: TH[e][0] })), g.flatMap((e, b) => some(V[e].filter((w) => w[1] !== TH[e][1]), 3).map((w) => ({ ...pic(w), b })))); };
const DO = [["نَغْسِلُ أَيْدِيَنَا", 0], ["نُنَظِّفُ أَسْنَانَنَا", 0], ["نَسْقِي الْأَشْجَار", 0], ["نَرْمِي الْأَوْرَاقَ فِي السَّلَّة", 0], ["نُرَتِّبُ أَلْعَابَنَا", 0], ["نَكْسِرُ الْأَغْصَان", 1], ["نَرْمِي الْأَوْسَاخَ عَلَى الْأَرْض", 1], ["نُبَذِّرُ الْمَاء", 1], ["نَلْعَبُ فِي الطَّرِيق", 1]];
const qDo = () => sort(DO_Q, [{ i: "Check mark button", x: "نَفْعَل", say: "نَفْعَل" }, { i: "Cross mark", x: "لَا نَفْعَل", say: "لَا نَفْعَل" }], [...some(DO.filter((d) => !d[1]), 2), ...some(DO.filter((d) => d[1]), 2)].map(([x, b]) => ({ x, say: x, b })), { long: 1 });

// ---------- look-alike letters ----------
const DOTS = { 0: "حدرسصطعلم", 1: "بجخذزضظغفن", 2: "تقي", 3: "ثش" };
const DQ = ["أَيُّ حَرْفٍ لَيْسَتْ لَهُ نُقْطَة؟", "أَيُّ حَرْفٍ لَهُ نُقْطَةٌ وَاحِدَة؟", "أَيُّ حَرْفٍ لَهُ نُقْطَتَان؟", "أَيُّ حَرْفٍ لَهُ ثَلَاثُ نُقَط؟"];
const qDots = (n = R(0, 3), k = 3) => { const c = one([...DOTS[n]]), w = some([0, 1, 2, 3].filter((x) => x !== n), k - 1).map((x) => one([...DOTS[x]])); return pick(DQ[n], L(c), w.map(L)); };
const FAM = ["بتث", "جحخ", "دذ", "رز", "سش", "صض", "طظ", "عغ"];
const qTwin = () => { const f = some(FAM, 3); return match("نَصِلُ الْحُرُوفَ الْمُتَشَابِهَة.", f.map((s) => some([...s], 2).map(L))); };
const qLet = () => { const f = one(FAM), c = one([...f]), rest = [...f].filter((x) => x !== c); return pick(`أَيْنَ حَرْفُ ${LNAME[c]}؟`, L(c), [...rest, ...some([...one(FAM.filter((x) => x !== f))], 1)].slice(0, 2).map(L)); };
/** Same word, one letter changed for its look-alike. */
const qTrue = (r) => {
  const bad = [];
  for (const [i, ch] of [...r.w].entries()) { const f = FAM.find((s) => s.includes(ch)); if (f) for (const c of f) if (c !== ch) bad.push([...r.w].map((x, j) => (j === i ? c : x)).join("")); }
  return pick("أَيْنَ الْكِتَابَةُ الصَّحِيحَة؟", T(r.w), some(uniq(bad).filter((x) => !READ.some((e) => e.w === x)), 2).map(T), { scene: { k: "pic", i: r.i }, hear: r.w, after: r.w });
};
const TRUE = R2.filter((r) => [...r.w].filter((c) => FAM.some((f) => f.includes(c))).length >= 2);

// ---------- ة ----------
const TA = R2.filter((r) => r.w.endsWith("ة"));
const joined = (w) => !/[اأدذرزو][ً-ْ]*ة$/.test(w);
const qTa = (r) => pick("كَيْفَ نَكْتُبُ التَّاءَ الْمَرْبُوطَةَ فِي آخِرِ الْكَلِمَة؟", L(joined(r.w) ? "ـة" : "ة"), [L(joined(r.w) ? "ة" : "ـة"), L("ـه")], { scene: { k: "gapx", x: r.w.replace(/ة$/, "…"), i: r.i }, hear: r.w, after: r.w });
const qTaM = () => multi("نَلْمَسُ كُلَّ كَلِمَةٍ آخِرُهَا تَاءٌ مَرْبُوطَة.", some(TA, 3).map((r) => T(r.w)), some(R2.filter((r) => r.n < 15 && !r.w.includes("ة")), 3).map((r) => T(r.w)));
const PLUS = [["قِطّ", "قِطَّة"], ["مُعَلِّم", "مُعَلِّمَة"], ["طَبِيب", "طَبِيبَة"], ["صَغِير", "صَغِيرَة"], ["جَمِيل", "جَمِيلَة"], ["كَبِير", "كَبِيرَة"], ["تِلْمِيذ", "تِلْمِيذَة"]];
const qPlus = () => match("نَصِلُ الْمُذَكَّرَ بِالْمُؤَنَّث.", some(PLUS, 3).map((p) => p.map(sayX)));

// ---------- hamza and shadda ----------
const HAM = [["أَسَد", "Lion", "أ"], ["أَرْنَب", "Rabbit", "أ"], ["أَنْف", "Nose", "أ"], ["أُذُن", "Ear", "أ"], ["إِبْرِيق", "Teapot", "إ"], ["إِصْبَع", "Backhand index pointing up", "إ"]];
const qHamS = () => { const h = one(HAM); return pick("أَيْنَ الصُّورَةُ الَّتِي تَبْدَأُ بِالْهَمْزَة؟", { i: h[1], say: h[0] }, some([["دُبّ", "Bear"], ["فِيل", "Elephant"], ["قَلَم", "Pencil"], ["جَمَل", "Camel"], ["سَمَكَة", "Fish"]], 2).map(pic)); };
const qHamG = (h) => pick("نَكْتُبُ الْهَمْزَةَ فَوْقَ الْأَلِفِ أَمْ تَحْتَهَا؟", L(h[2]), [L(h[2] === "أ" ? "إ" : "أ")], { scene: { k: "gapx", x: "…" + bare(h[0]).slice(1), i: h[1] }, hear: h[0], after: h[0] });
const SHD = R2.filter((r) => r.w.includes("ّ") && !/ّ$/.test(r.w));
const strip = (w) => w.replace("ّ", "");
const qShadM = () => multi("نَلْمَسُ كُلَّ كَلِمَةٍ فِيهَا شَدَّة.", some(R2.filter((r) => r.w.includes("ّ")), 3).map((r) => T(r.w)), some(R2.filter((r) => !r.w.includes("ّ")), 3).map((r) => T(r.w)));
const qShadP = (r) => { const p = r.w.match(/[ء-ي][ً-ْ]*/g), i = p.findIndex((x) => x.includes("ّ")), put = (j) => p.map((x, k) => { const b = strip(x); return k === j ? b[0] + "ّ" + (b.slice(1).replace("ْ", "") || "َ") : b; }).join(""); const other = p.map((x, j) => j).filter((j) => j !== i && j < p.length - 1 && !/^[اوي]$/.test(p[j])); return pick("أَيْنَ الْكِتَابَةُ الصَّحِيحَة؟", T(r.w), uniq([strip(r.w), ...other.map(put)]).filter((x) => x !== r.w).slice(0, 2).map(T), { scene: { k: "pic", i: r.i }, hear: r.w, after: r.w }); };
const HS = R2.filter((r) => r.n === 15);

// ---------- he, she, they ----------
const ACTS = [["Man swimming", "Woman swimming", "يَسْبَحُ", "تَسْبَحُ"], ["Man running", "Woman running", "يَجْرِي", "تَجْرِي"], ["Man biking", "Woman biking", "يَرْكَبُ الدَّرَّاجَةَ", "تَرْكَبُ الدَّرَّاجَةَ"], ["Man bouncing ball", "Woman bouncing ball", "يَلْعَبُ بِالْكُرَةِ", "تَلْعَبُ بِالْكُرَةِ"], ["Man farmer", "Woman farmer", "يَعْمَلُ فِي الْحَقْلِ", "تَعْمَلُ فِي الْحَقْلِ"], ["Man cook", "Woman cook", "يَطْبُخُ", "تَطْبُخُ"]];
const P = ["هُوَ", "هِيَ"];
const FILL = "نُكْمِلُ بِالْكَلِمَةِ الْمُنَاسِبَة.";
const fill = (x, a, w, i) => pick(FILL, sayX(a), [].concat(w).map(sayX), { scene: { k: "fill", x, ...(i ? { i } : {}) } });
const qHe = () => { const a = one(ACTS), f = R(0, 1); return fill(`…… ${a[2 + f]}.`, P[f], P[1 - f], a[f]); };
const qActs = () => { const a = one(ACTS), f = R(0, 1); return fill(`${P[f]} ……`, a[2 + f], a[3 - f], a[f]); };
const THEY = [["هُمْ", "يَلْعَبُونَ", "تَلْعَبُ"], ["هُمْ", "يَكْتُبُونَ", "يَكْتُبُ"], ["هُمْ", "يَسْبَحُونَ", "تَسْبَحُ"], ["هُوَ", "كَتَبَ", "كَتَبَتْ"], ["هِيَ", "كَتَبَتْ", "كَتَبَ"], ["هُمْ", "كَتَبُوا", "كَتَبَ"], ["هُوَ", "لَعِبَ", "لَعِبُوا"], ["هِيَ", "لَعِبَتْ", "لَعِبَ"], ["هُمْ", "لَعِبُوا", "لَعِبَتْ"]];
const qThey = () => { const [p, a, w] = one(THEY); return fill(`${p} ……`, a, w); };
const qPro3 = () => match("نَصِلُ كُلَّ ضَمِيرٍ بِالْفِعْلِ الْمُنَاسِب.", one([["يَلْعَبُ", "تَلْعَبُ", "يَلْعَبُونَ"], ["كَتَبَ", "كَتَبَتْ", "كَتَبُوا"], ["يَقْرَأُ", "تَقْرَأُ", "يَقْرَؤُونَ"], ["رَسَمَ", "رَسَمَتْ", "رَسَمُوا"]]).map((v, i) => [sayX(["هُوَ", "هِيَ", "هُمْ"][i]), sayX(v)]));
const ADJ = [["الْوَرْدَةُ", "جَمِيلَةٌ", "جَمِيلٌ", "Rose"], ["الْفِيلُ", "كَبِيرٌ", "كَبِيرَةٌ", "Elephant"], ["النَّخْلَةُ", "طَوِيلَةٌ", "طَوِيلٌ", "Palm tree"], ["الْفَأْرُ", "صَغِيرٌ", "صَغِيرَةٌ", "Mouse"], ["السَّيَّارَةُ", "سَرِيعَةٌ", "سَرِيعٌ", "Automobile"], ["الْعَصِيرُ", "بَارِدٌ", "بَارِدَةٌ", "Beverage box"], ["الْكُرَةُ", "خَفِيفَةٌ", "خَفِيفٌ", "Soccer ball"]];
const qAdj = (e = one(ADJ)) => fill(`${e[0]} ……`, e[1], e[2], e[3]);
const DEM = [["قِطَارٌ", "Locomotive", 0], ["طَبْلٌ", "Drum", 0], ["غَزَالٌ", "Deer", 0], ["خَاتَمٌ", "Ring", 0], ["زَرَافَةٌ", "Giraffe", 1], ["نَخْلَةٌ", "Palm tree", 1], ["خَيْمَةٌ", "Tent", 1], ["طَائِرَةٌ", "Airplane", 1]];
const qDem = (e = one(DEM)) => fill(`…… ${e[0]}.`, ["هٰذَا", "هٰذِهِ"][e[2]], ["هٰذِهِ", "هٰذَا"][e[2]], e[1]);

// ---------- sentences ----------
const SEN = [["الْقِطُّ فَوْقَ الْكُرْسِيِّ", "Cat"], ["الْأَرْنَبُ يَأْكُلُ الْجَزَرَ", "Rabbit"], ["الْعُصْفُورُ عَلَى الشَّجَرَةِ", "Bird"], ["الْأَسَدُ فِي الْغَابَةِ", "Lion"], ["الْجَمَلُ فِي الصَّحْرَاءِ", "Camel"], ["الْقِطَارُ سَرِيعٌ", "Locomotive"], ["النَّحْلَةُ فَوْقَ الزَّهْرَةِ", "Honeybee"], ["السَّمَكَةُ فِي الْمَاءِ", "Fish"], ["الطَّائِرَةُ فِي السَّمَاءِ", "Airplane"], ["الشَّمْسُ سَاطِعَةٌ", "Sun"]];
const qSen = () => { const t = some(SEN, 3); return pick("نَقْرَأُ الْجُمْلَة، ثُمَّ نَخْتَارُ صُورَتَهَا.", { i: t[0][1] }, t.slice(1).map((e) => ({ i: e[1] })), { scene: { k: "fill", x: t[0][0] + "." }, after: t[0][0] + "." }); };
const ORD = ["أَكَلَ الْأَرْنَبُ الْجَزَرَ", "شَرِبَتْ مَرْيَمُ الْحَلِيبَ", "السَّمَكَةُ فِي الْمَاءِ", "رَكِبَ أَنَسٌ الدَّرَّاجَةَ", "الْكِتَابُ فَوْقَ الطَّاوِلَةِ", "غَسَلَتْ هِبَةُ التُّفَّاحَةَ", "سَقَى أَبِي الشَّجَرَةَ"];
const qOrd = () => { const s = one(ORD); return order("نُرَتِّبُ الْكَلِمَاتِ لِنُكَوِّنَ جُمْلَة.", s.split(" "), { hear: s + ".", full: s + "." }); };
const ADV = [["الْقِطُّ …… الطَّاوِلَةِ، لِأَنَّهُ يَخْتَبِئُ.", "تَحْتَ", "فَوْقَ"], ["يَنَامُ أَنَسٌ ……", "لَيْلًا", "صَبَاحًا"], ["تَطِيرُ الطَّائِرَةُ …… الْبُيُوتِ.", "فَوْقَ", "تَحْتَ"], ["الْجَوُّ …… بَارِدًا، فَأَنَا لَا أَلْبَسُ الْمِعْطَفَ.", "لَيْسَ", "كَانَ"], ["بِالْأَمْسِ …… السَّمَاءُ مَاطِرَةً.", "كَانَتِ", "لَيْسَتِ"], ["…… تُسْرِعُ؟ لِأَنَّ الْحَافِلَةَ وَصَلَتْ.", "لِمَاذَا", "كَمْ"], ["…… تُفَّاحَةً أَكَلْتَ؟ تُفَّاحَتَيْنِ.", "كَمْ", "كَيْفَ"]];
const qAdv = (e = one(ADV)) => fill(e[0], e[1], e[2]);

export default {
  id: "ar1b", year: 1, term: 2, subject: "arabic", title: "اللغة العربية", book: "لغتي بِيُسْر",
  lessons: [
    { id: "voc", icon: { i: "Speaking head" }, title: "كلمات الرياضة والطبيعة والطعام", page: "19–38",
      learn: [{ say: ["نَلْمَسُ كُلَّ صُورَةٍ لِنَسْمَعَ اسْمَهَا."], scene: { k: "say", items: [V.sport[2], V.sport[5], V.nature[0], V.nature[3], V.food[0], V.food[2]] } }, { say: ["نَرَى، وَنَسْمَعُ، وَنَشُمُّ، وَنَذُوقُ، وَنَلْمِس."], scene: { k: "say", items: V.body } }],
      gen: { 1: () => [qVoc("sport"), qVoc("nature"), qVoc("food"), qVoc("body"), qVoc("nature", 4), qVoc("food", 4)], 2: () => { const s = some(SENSE, 4); return [qSense(s[0]), qTheme(), qSense(s[1]), qSense(s[2]), qTheme(), qSense(s[3])]; }, 3: () => { const s = some(SENSE, 2); return [qDo(), qTheme(), qSense(s[0]), qDo(), qSense(s[1])]; } },
      dx: { med: () => qSense(one(SENSE)), easy: () => qVoc(one(["sport", "nature", "food"])) } },
    letterLesson(7, "ص", "ض", "19–20"), letterLesson(8, "ق", "ك", "21–22"), letterLesson(9, "ظ", "ط", "23–24"),
    letterLesson(10, "ث", "ذ", "26–27"), letterLesson(11, "ن", "ز", "28–29"), letterLesson(12, "غ", "خ", "30–31"),
    letterLesson(13, "ف", "ق", "33", { one: 1 }),
    { id: "ta", icon: { x: "ة ـة" }, title: "التاء المربوطة", page: "34",
      learn: [{ say: ["هٰذِهِ تَاءٌ مَرْبُوطَة. نَجِدُهَا فِي آخِرِ الْكَلِمَة.", "شَجَرَة", "سَمَكَة"], scene: { k: "letter", c: "ة", forms: ["ة", "ـة"], i: "Deciduous tree", w: "شَجَرَة" } }],
      gen: { 1: () => { const r = some(TA, 4); return [trace("نَكْتُبُ بِالْإِصْبَعِ التَّاءَ الْمَرْبُوطَة.", "ة"), qTaM(), qRead(r[0]), qTa(r[1]), qRead(r[2]), qTa(r[3])]; }, 2: () => { const r = some(TA, 4); return [qTa(r[0]), qWrite(r[1], 13), qPlus(), qTa(r[2]), qTaM(), qWrite(r[3], 13)]; }, 3: () => { const r = some(TA, 3); return [qBuild(r[0]), qPlus(), qTa(r[1]), qBuild(r[2]), qPlus()]; } },
      dx: { med: () => qTa(one(TA)), easy: qTaM } },
    letterLesson(14, "و", "ي", "35–36"),
    { id: "hs", icon: { x: "أ ـّ" }, title: "الهمزة والشدّة", page: "37–38",
      learn: [{ say: ["أَسَد", "إِبْرِيق", "الْهَمْزَةُ فَوْقَ الْأَلِف، أَوْ تَحْتَهَا."], scene: { k: "trio", a: ["أَ", "أُ", "إِ"] } }, { say: ["بَطَّة", "الشَّدَّةُ حَرْفٌ نَنْطِقُهُ مَرَّتَيْن."], scene: { k: "build", seg: seg("بَطَّة"), w: "بَطَّة", i: "Duck" } }],
      gen: { 1: () => { const h = some(HAM, 2); return [qHamS(), qShadM(), qHamG(h[0]), qHamS(), qShadM(), qHamG(h[1])]; }, 2: () => { const r = some(SHD, 3), h = some(HAM, 2); return [qShadP(r[0]), qHamG(h[0]), qShadP(r[1]), qRead(one(HS)), qHamG(h[1]), qShadP(r[2])]; }, 3: () => { const r = some(HS, 3), s = some(SHD, 2); return [qBuild(r[0]), qShadP(s[0]), qWrite(r[1], 15), qBuild(r[2]), qShadP(s[1])]; } },
      dx: { med: () => qShadP(one(SHD)), easy: qHamS } },
    { id: "alike", icon: { x: "ح خ" }, title: "الحروف المتشابهة والنقاط", page: "19–36",
      learn: [{ say: ["النُّقْطَةُ تُغَيِّرُ الْحَرْف. نَنْظُرُ جَيِّدًا إِلَى النُّقَط."], scene: { k: "trio", a: ["ج", "ح", "خ"] } }],
      gen: { 1: () => [qDots(0), qDots(1), qLet(), qDots(3), qLet(), qDots(2)], 2: () => { const r = some(TRUE, 3); return [qTwin(), qTrue(r[0]), qDots(1, 4), qTrue(r[1]), qTwin(), qTrue(r[2])]; }, 3: () => some(TRUE, 6).map(qTrue) },
      dx: { med: () => qTrue(one(TRUE)), easy: () => qDots() } },
    { id: "he", icon: { x: "هو هي" }, title: "هو وهي وهم، هذا وهذه", page: "19–25",
      learn: [{ say: ["هُوَ يَسْبَحُ.", "هِيَ تَسْبَحُ."], scene: { k: "say", items: [["هُوَ يَسْبَحُ.", "Man swimming"], ["هِيَ تَسْبَحُ.", "Woman swimming"]] } }, { say: ["هٰذَا لِلْمُذَكَّر، وَهٰذِهِ لِلْمُؤَنَّث."], scene: { k: "lines", a: ["هٰذَا قِطَارٌ.", "هٰذِهِ زَرَافَةٌ."] } }],
      gen: { 1: () => [qHe(), qDem(), qHe(), qDem(), qHe(), qDem()], 2: () => { const a = some(ADJ, 3); return [qActs(), qAdj(a[0]), qThey(), qAdj(a[1]), qActs(), qAdj(a[2])]; }, 3: () => [qPro3(), qThey(), qAdj(), qThey(), qPro3()] },
      dx: { med: () => qThey(), easy: () => qHe() } },
    { id: "sen", icon: { i: "Open book" }, title: "أقرأ الجملة وأرتّبها", page: "19–39",
      learn: [{ say: ["نَقْرَأُ كُلَّ كَلِمَة، ثُمَّ نَقْرَأُ الْجُمْلَة.", "السَّمَكَةُ فِي الْمَاءِ."], scene: { k: "lines", a: ["السَّمَكَةُ ← فِي ← الْمَاءِ", "السَّمَكَةُ فِي الْمَاءِ."] } }],
      gen: { 1: () => { const r = some(R2, 2); return [qSen(), qRead(r[0]), qSen(), qSen(), qRead(r[1]), qSen()]; }, 2: () => { const r = some(R2.filter((e) => e.n < 13), 2), a = some(ADV, 2); return [qSen(), qWrite(r[0], 15, 4), qOrd(), qAdv(a[0]), qGap(r[1], LETTERS.slice(12)), qOrd()]; }, 3: () => { const a = some(ADV, 3); return [qOrd(), qAdv(a[0]), qMem(15), qAdv(a[1]), qOrd(), qAdv(a[2])]; } },
      dx: { med: () => qOrd(), easy: qSen } },
  ],
};
