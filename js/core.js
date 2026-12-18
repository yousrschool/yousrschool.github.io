// Screens and flow.
import { PACKS } from "../packs/index.js";
import { SPRITE, VERSION } from "./assets.js";
import { scene, sun, shape, icon, option, C } from "./draw.js";
import { play, pad, bindPad } from "./games.js";
import { say, stop, unlock, sfx, setMuted, preload, bin, packBin } from "./audio.js";
import * as S from "./store.js";
import { UI } from "./ui.js";
import { SUBJ, YEAR, TERM, makeReport, message, started } from "./report.js";

const app = document.getElementById("app"), { store, save } = S;
document.getElementById("sprite").innerHTML = SPRITE;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const one = (a) => a[Math.floor(Math.random() * a.length)], two = (n) => String(n).padStart(2, "0");
const G = (n) => `@${n}-${S.kid()?.sex === "f" ? "f" : "m"}`;
const LV = ["سهل", "متوسّط", "صعب"], LVV = ["السَّهْلُ", "الْمُتَوَسِّطُ", "الصَّعْبُ"]; // LVV: vowelled, for the lines a child hears and sees
const I = (d, c = "") => `<svg class="ui ${c}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ic = {
  back: I(`<path d="M5 12h14M13 6l6 6-6 6"/>`), close: I(`<path d="M6 6l12 12M18 6L6 18"/>`), say: I(`<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>`),
  mute: I(`<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>`), gear: I(`<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M5.6 18.4l2.2-2.2M16.2 7.8l2.2-2.2"/>`),
  lock: I(`<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>`), star: I(`<path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.4 2.9 1.1-6.1L3.2 9.6l6.1-.8z"/>`, "fill"), report: I(`<path d="M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3"/>`),
  wa: `<svg class="ui wa" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M12 2.5a9.4 9.4 0 0 0-8 14.3L2.6 21.5l4.8-1.3A9.4 9.4 0 1 0 12 2.500zm0 1.800a7.600 7.600 0 1 1-4 14l-.4-.2-2.600.7.7-2.500-.2-.4A7.600 7.600 0 0 1 12 4.300zm-3 3.700c-.2 0-.5.100-.7.300-.3.300-.9.900-.9 2.100s.9 2.400 1 2.600c.2.200 1.800 2.800 4.400 3.800 2.100.8 2.600.7 3 .6.5 0 1.500-.6 1.700-1.200.2-.6.2-1.100.1-1.200l-.5-.3-1.500-.7c-.2-.1-.4-.1-.5.100l-.7.900c-.1.200-.3.200-.5.100-1.200-.5-2.200-1.300-3-2.500-.1-.2 0-.4.1-.5l.5-.6.2-.5-.8-1.800c-.2-.400-.4-.400-.6-.400z"/></svg>`,
  save: I(`<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>`), book: I(`<path d="M12 6c-2-1.500-4.500-2-8-2v14c3.500 0 6 .5 8 2 2-1.500 4.500-2 8-2V4c-3.500 0-6 .5-8 2zM12 6v14"/>`), plus: I(`<path d="M12 5v14M5 12h14"/>`), again: I(`<path d="M19 12a7 7 0 1 1-2.200-5.100M19 3.500v4.500h-4.500"/>`), bin: I(`<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>`),
};
const pal = (k) => `img/${k.year === 1 ? "1" : "2"}${k.sex}.webp`;

// ---------- navigation (the phone's back button works) ----------
let leave = null, cur = null, modal = null;
const SCR = {};
function show(s, p) { if (leave) { leave(); leave = null; } stop(); closeModal(); document.querySelectorAll(".confetti,.burst").forEach((e) => e.remove()); /* a celebration ends with its screen */ cur = s; document.body.dataset.s = s; document.body.classList.remove("ar", "ma"); app.innerHTML = ""; scrollTo(0, 0); SCR[s](p || {}); }
export function go(s, p, replace) { history[replace ? "replaceState" : "pushState"]({ s, p }, ""); show(s, p); }
addEventListener("popstate", (e) => { closeModal(); const t = e.state; if (t && SCR[t.s]) show(t.s, t.p); else show(root()); });
const back = () => history.back();
const root = () => (installed() || store.seen ? (store.kids.length ? "who" : "hello") : "land");
const top = (t, { b = true, r = "" } = {}) => `<header class="top">${b ? `<button class="ib" data-a="back" aria-label="رجوع">${ic.back}</button>` : "<i></i>"}<h1>${t}</h1>${r || "<i></i>"}</header>`;
const on = (sel, f) => app.querySelectorAll(sel).forEach((b) => b.addEventListener("click", (e) => f(b, e)));
function html(h) { app.innerHTML = h; on("[data-a=back]", back); on("[data-say]", (b) => { sfx.tap(); say(b.dataset.say); }); }
const theme = (pack) => document.body.classList.add(pack.subject === "arabic" ? "ar" : "ma");
const tile = (o) => (o.i ? icon(o.i) : `<b class="${o.num ? "nm" : "ltr"}" ${o.num ? 'dir="ltr"' : ""}>${o.x}</b>`);

// ---------- install ----------
let prompt = null;
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); prompt = e; if (cur === "land") show("land"); });
addEventListener("appinstalled", () => { prompt = null; store.seen = 1; save(); if (cur === "land") show("land", { done: 1 }); });
const UA = navigator.userAgent, IOS = /iPhone|iPad|iPod/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1), AND = /Android/.test(UA);
const INAPP = /FBAN|FBAV|FB_IAB|Instagram|TikTok|musical_ly|BytedanceWebview|; wv\)/i.test(UA) || (IOS && !/Safari\//.test(UA));
const installed = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
SCR.land = ({ done } = {}) => {
  const here = location.href.split("#")[0];
  const how = done ? `<div class="note ok"><b>تمّ التثبيت.</b> افتح «يسر سكول» من شاشة الهاتف.</div>`
    : INAPP ? `<div class="note"><b>خطوة واحدة قبل التثبيت</b><p>هذه الصفحة مفتوحة داخل تطبيق آخر. ${AND ? "افتحها في كروم:" : "اضغط ⋯ أو زرّ المشاركة، ثم «فتح في Safari»."}</p>${AND ? `<a class="btn pri" href="intent://${here.replace(/^https?:\/\//, "")}#Intent;scheme=https;package=com.android.chrome;end">افتح في Chrome</a>` : ""}<button class="btn" data-a="copy">انسخ الرابط</button></div>`
    : prompt ? `<button class="btn pri big" data-a="inst">${ic.save} ثبّت التطبيق</button>`
    : IOS ? `<div class="note"><b>التثبيت على آيفون وآيباد (من Safari)</b><ol><li>اضغط زرّ المشاركة <svg class="ui in" viewBox="0 0 24 24"><path d="M12 15V4M8 7.500l4-4 4 4M7 11H5v9h14v-9h-2"/></svg></li><li>اختر «إضافة إلى الشاشة الرئيسية»</li><li>اضغط «إضافة»، ثم افتح التطبيق من الأيقونة</li></ol></div>`
    : `<div class="note"><b>${AND ? "التثبيت على أندرويد" : "التثبيت"}</b><p>${AND ? "من قائمة المتصفّح ⋮ اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»." : "من Chrome أو Edge: اضغط أيقونة التثبيت في شريط العنوان."}</p></div>`;
  html(`<main class="land"><img class="logo" src="img/crest.png" alt="يسر سكول"><h1>تطبيق الدعم للسنة الأولى والثانية ابتدائي</h1><p class="sub">لغة عربية ورياضيات، مع كرّاس «بِيُسْر» صفحةً بصفحة</p>
    <div class="duo"><img src="img/1m.webp" alt=""><img src="img/1f.webp" alt=""></div>${how}${done ? "" : `<button class="btn ${prompt ? "" : "sec"}" data-a="go">ابدأ الآن بدون تثبيت</button>`}
    <ul class="prom"><li>يعمل بلا إنترنت</li><li>بلا إعلانات</li><li>بلا حساب ولا تسجيل</li><li>لا شيء يخرج من جهازك</li></ul><p class="tag">يسر سكول · عين وسارة · <bdi dir="ltr">0777201369</bdi></p></main>`);
  on("[data-a=inst]", async () => { const p = prompt; if (!p) return; p.prompt(); await p.userChoice; prompt = null; if (cur === "land") show("land"); });
  on("[data-a=copy]", async (b) => { try { await navigator.clipboard.writeText(here); b.textContent = "نُسخ الرابط"; } catch (e) { window.prompt("الرابط:", here); } });
  on("[data-a=go]", () => { store.seen = 1; save(); unlock(); go(store.kids.length ? "who" : "hello", null, 1); });
};

// ---------- profiles ----------
SCR.hello = () => {
  html(`<main class="hello"><img class="logo" src="img/crest.png" alt="يسر سكول"><div class="duo"><img src="img/1m.webp" alt=""><img src="img/1f.webp" alt=""></div><h1>أَهْلًا وَسَهْلًا!</h1><button class="btn pri big" data-a="go">هَيَّا نَبْدَأ</button><ul class="prom"><li>بلا إنترنت</li><li>بلا إعلانات</li><li>بلا حساب</li><li>لا شيء يخرج من جهازك</li></ul></main>`);
  on("[data-a=go]", () => { unlock(); go("kid"); say("@welcome-02"); });
};
SCR.who = () => {
  html(`<main class="who"><img class="logo sm" src="img/crest.png" alt="يسر سكول"><h1>مَنْ مَعَنَا الْيَوْم؟</h1><div class="kids">${store.kids.map((k) => `<button class="kid" data-k="${k.id}"><img src="${pal(k)}" alt=""><b>${esc(k.name)}</b><small>${YEAR[k.year]}</small></button>`).join("")}<button class="kid add" data-a="add">${ic.plus}<b>طفل آخر</b></button></div><button class="link" data-a="par">${ic.gear} ركن الوليّ</button></main>`);
  on("[data-k]", (b) => { unlock(); sfx.tap(); store.cur = b.dataset.k; save(); go("subj"); say(["@welcome-01", UI.subject]); });
  on("[data-a=add]", () => { unlock(); go("kid"); }); on("[data-a=par]", () => { unlock(); gate(() => go("set")); });
};
SCR.kid = () => {
  let sex = "m", year = 0;
  html(`${top("من أنت؟")}<main class="form"><label for="nm">الِاسْم <button class="ib s" data-say="${UI.name}" aria-label="استمع">${ic.say}</button></label><input id="nm" maxlength="18" autocomplete="off" enterkeyhint="done" placeholder="الاسم الأول يكفي">
    <div class="sx"><button data-x="m" class="on"><img src="img/1m.webp" alt=""><b>وَلَد</b></button><button data-x="f"><img src="img/1f.webp" alt=""><b>بِنْت</b></button></div>
    <label>السَّنَة <button class="ib s" data-say="${UI.year}" aria-label="استمع">${ic.say}</button></label><div class="yr"><button data-y="1"><b class="nm">1</b><span>السنة الأولى</span></button><button data-y="2"><b class="nm">2</b><span>السنة الثانية</span></button></div>
    <button class="btn pri big" data-a="ok" disabled>نُوَاصِل</button><p class="tiny">الاسم يبقى في هذا الجهاز، ولا يُرسَل إلى أي مكان.</p></main>`);
  const nm = app.querySelector("#nm"), ok = app.querySelector("[data-a=ok]"), chk = () => (ok.disabled = !(nm.value.trim() && year));
  nm.oninput = chk; nm.onkeydown = (e) => { if (e.key === "Enter") nm.blur(); };
  on("[data-x]", (b) => { sex = b.dataset.x; sfx.tap(); app.querySelectorAll("[data-x]").forEach((e) => e.classList.toggle("on", e === b)); });
  on("[data-y]", (b) => { year = +b.dataset.y; say(UI["y" + year]); app.querySelectorAll("[data-y]").forEach((e) => e.classList.toggle("on", e === b)); chk(); });
  on("[data-a=ok]", () => { S.addKid(nm.value.trim(), sex, year); try { navigator.storage?.persist?.(); } catch (e) {} go("subj", null, 1); say(["@welcome-01", UI.subject]); });
};
SCR.subj = () => {
  const k = S.kid(); if (!k) return show("who"); const tm = S.terms(k.year); if (!tm.includes(k.term)) k.term = 1;
  const card = (sub) => { const P = S.packOf(k.year, sub, k.term), d = SUBJ[sub], p = S.pk(k, P.id); return `<button class="sub ${sub === "arabic" ? "ar" : "ma"}" data-p="${P.id}"><span class="sh">${shape(d.shape, d.c)}<i>${sub === "arabic" ? "أ ب" : "1 2"}</i></span><b>${d.name}</b><small>${P.book}</small>${S.dxDone(k, P) ? sun(P.lessons.map((l) => S.top(p, l.id)), k.year, "sun s") : `<em>جديد</em>`}</button>`; };
  html(`${top("", { r: `<button class="ib" data-a="rep" aria-label="التقرير">${ic.report}</button>` })}<main class="subj"><div class="hi"><img src="${pal(k)}" alt=""><h1>${esc(k.name)}، مَاذَا نَتَعَلَّمُ الْيَوْم؟</h1></div><div class="yt"><button data-y="1" class="${k.year === 1 ? "on" : ""}">السنة الأولى</button><button data-y="2" class="${k.year === 2 ? "on" : ""}">السنة الثانية</button></div><div class="yt tm">${tm.map((t) => `<button data-t="${t}" class="${k.term === t ? "on" : ""}">${TERM[t]}</button>`).join("")}</div><div class="subs">${card("arabic")}${card("math")}</div></main>`);
  on("[data-y]", (b) => { if (k.year === +b.dataset.y) return; k.year = +b.dataset.y; save(); show("subj"); say(UI["y" + k.year]); });
  on("[data-t]", (b) => { if (k.term === +b.dataset.t) return; k.term = +b.dataset.t; save(); show("subj"); say(UI["t" + k.term]); });
  on("[data-p]", (b) => { unlock(); sfx.tap(); const P = PACKS[b.dataset.p]; go(S.dxDone(k, P) ? "home" : "dx0", { p: P.id }); });
  on("[data-a=rep]", () => { unlock(); gate(() => go("rep")); });
};

// ---------- short test ----------
SCR.dx0 = ({ p }) => {
  const P = PACKS[p], k = S.kid(); theme(P);
  html(`${top(P.title)}<main class="mid"><img class="pal" src="${pal(k)}" alt=""><h2>نُجِيبُ عَنْ أَسْئِلَةٍ قَصِيرَة، لِنَعْرِفَ مِنْ أَيْنَ نَبْدَأ.</h2><p class="sub">نحو خمس دقائق. بلا علامات، والخطأ مفيد هنا.</p><button class="btn pri big" data-a="go">هَيَّا</button><button class="link" data-a="skip">أبدأ الدروس مباشرة</button></main>`);
  packBin(p); say(UI.dx); on("[data-a=go]", () => go("dx", { p }, 1)); on("[data-a=skip]", () => { S.pk(k, p).skip = true; save(); go("home", { p }, 1); });
};
SCR.dx = ({ p }) => {
  const P = PACKS[p], k = S.kid(), d = S.pk(k, p), N = P.lessons.length; theme(P); const clock = timer(k);
  const next = () => {
    const i = P.lessons.findIndex((l) => d.dx[l.id] === undefined); if (i < 0) { d.skip = false; save(); return go("dxr", { p }, 1); }
    const l = P.lessons[i]; let easy = false;
    const askQ = () => quiz(easy ? l.dx.easy() : l.dx.med(), i / N, { dx: true, end: (s) => { if (s) { d.dx[l.id] = easy ? 1 : 2; save(); next(); } else if (easy) { d.dx[l.id] = 0; save(); next(); } else { easy = true; askQ(); } } });
    askQ();
  };
  next(); leave = clock;
};
SCR.dxr = ({ p }) => {
  const P = PACKS[p], k = S.kid(), d = S.pk(k, p), first = S.plan(P, d).slice(0, 3); theme(P);
  html(`${top(P.title)}<main class="mid"><img class="pal" src="${pal(k)}" alt=""><h2>عَرَفْنَا مِنْ أَيْنَ نَبْدَأ</h2><div class="firsts">${first.map((l, i) => `<div class="ff" style="--i:${i}"><span class="li">${tile(l.icon)}</span><b>${l.title}</b><small>${ic.book} ص ${l.page}</small></div>`).join("")}</div><button class="btn pri big" data-a="go">هَيَّا</button></main>`);
  say([G("bravo"), UI.dxEnd]); sfx.star(); on("[data-a=go]", () => go("home", { p }, 1));
};

// ---------- home ----------
SCR.home = ({ p }) => {
  const P = PACKS[p], k = S.kid(); if (!k) return show(root()); const d = S.pk(k, p), pl = S.plan(P, d), n = pl[0], due = S.due(d); theme(P); bin(0).catch(() => {}); packBin(p); preload([UI.l1, UI.l2, UI.l3]);
  html(`${top(P.title, { r: `<button class="ib" data-a="rep" aria-label="التقرير">${ic.report}</button>` })}<main class="home"><section class="hero">${sun(P.lessons.map((l) => S.top(d, l.id)), P.year)}<div><h2>${esc(k.name)}</h2><p>كل درس شعاع، وكل مستوى يزيده طولًا.</p></div></section>
    ${n ? `<button class="start" data-l="${n.id}" data-go="1"><span class="li">${tile(n.icon)}</span><span class="tt"><small>اِبْدَأْ مِنْ هُنَا</small><b>${n.title}</b><em>المستوى ال${LV[S.startLevel(d, n.id) - 1]}</em></span><i class="pl">${I(`<path d="M16 5L7 12l9 7z"/>`, "fill")}</i></button>` : `<div class="note ok"><b>اكتملت الشمس.</b> كل الدروس بمستوياتها الثلاثة.</div>`}
    ${due.length ? `<button class="rev" data-a="rev">${icon("Counterclockwise arrows button")}<span><b>مُرَاجَعَةُ الْيَوْم</b><small>${due.length === 1 ? "سؤال واحد" : due.length === 2 ? "سؤالان" : due.length + " أسئلة"} ممّا أخطأنا فيه</small></span></button>` : ""}
    <h3>كل الدروس</h3><div class="grid">${P.lessons.map((l) => { const t = S.top(d, l.id), s = S.status(d, l.id); return `<button class="les st-${s}" data-l="${l.id}"><span class="li">${tile(l.icon)}</span><b>${l.title}</b><span class="stars">${[1, 2, 3].map((v) => `<i class="${t >= v ? "on" : ""}">${ic.star}</i>`).join("")}</span>${s === "help" ? `<em>نبدأ به</em>` : ""}</button>`; }).join("")}</div></main>`);
  on("[data-l]", (b) => { sfx.tap(); const id = b.dataset.l; if (b.dataset.go) { const lv = S.startLevel(d, id); go(d.learned[id] ? "run" : "learn", { p, l: id, lv }); } else go("les", { p, l: id }); });
  on("[data-a=rev]", () => go("rev", { p })); on("[data-a=rep]", () => gate(() => go("rep", { p })));
};
SCR.les = ({ p, l }) => {
  const P = PACKS[p], k = S.kid(), d = S.pk(k, p), L = P.lessons.find((e) => e.id === l), t = S.top(d, l), st = S.startLevel(d, l); theme(P);
  html(`${top(L.title)}<main class="les1"><div class="bigli">${tile(L.icon)}</div><p class="kp">${ic.book} كرّاس «${P.book}» · صفحة ${L.page}</p><button class="btn sec" data-a="learn">${icon("Light bulb")} نَتَعَلَّم</button>
    <div class="lvs">${LV.map((n, i) => { const v = i + 1, open = S.unlocked(d, l, v); return `<button data-v="${v}" class="lv l${v} ${v === st && t < 3 ? "hot" : ""}" ${open ? "" : "disabled"}><span class="stars">${Array.from({ length: v }, () => `<i class="${t >= v ? "on" : ""}">${ic.star}</i>`).join("")}</span><b>${n}</b>${open ? "" : ic.lock}</button>`; }).join("")}</div></main>`);
  say(UI.lesson); on("[data-a=learn]", () => go("learn", { p, l, lv: st })); on("[data-v]", (b) => go("run", { p, l, lv: +b.dataset.v }));
};
SCR.learn = ({ p, l, lv }) => {
  const P = PACKS[p], d = S.pk(S.kid(), p), L = P.lessons.find((e) => e.id === l); let i = 0; theme(P);
  const card = () => {
    const c = L.learn[i], last = i === L.learn.length - 1;
    html(`${top(L.title)}<main class="learn"><div class="scene k-${c.scene.k} in">${scene(c.scene)}</div><button class="sayq" data-a="say"><span>${ic.say}</span><p>${c.say.join(" ")}</p></button><button class="btn pri big" data-a="next">${last ? "نَتَدَرَّب" : "التَّالِي"}</button></main>`);
    say(c.say, 350); on("[data-a=say]", () => say(c.say, 350)); on("[data-a=next]", () => { sfx.tap(); if (!last) { i++; return card(); } d.learned[l] = 1; save(); go("run", { p, l, lv }, 1); });
  };
  card();
};

// ---------- one question on the screen ----------
const teach = () => one(["@ok-01", "@ok-02", "@ok-03", "@ok-04", "@ok-05", "@ok-06", "@ok-07", "@ok-01", "@ok-05", G("bravo"), G("hero"), G("proud")]);
const tryAgain = () => one(["@retry-01", "@retry-02", "@retry-03", "@retry-04", "@retry-05", G("think"), G("nofear")]);
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/** A small burst of stars and dots from the right answer: short, and never in the short test. */
function burst(after) {
  const g = app.querySelector(".game"); if (!g || calm()) return; const t = [...g.querySelectorAll(".yes")].pop() || g.querySelector(".tr,.ans,.pg,.slots") || g, r = t.getBoundingClientRect();
  const b = document.createElement("div"); b.className = "burst" + (after ? " soft" : ""); b.style.left = `${r.left + r.width / 2}px`; b.style.top = `${r.top + Math.min(r.height / 2, 120)}px`;
  b.innerHTML = Array.from({ length: 12 }, (_, i) => `<i style="--a:${i * 30 + 8}deg;--d:${46 + (i % 3) * 20}px"></i>`).join(""); document.body.append(b); setTimeout(() => b.remove(), 900);
}
/** Paper confetti when a level is passed. */
function confetti() {
  if (calm()) return; const c = document.createElement("div"); c.className = "confetti";
  c.innerHTML = Array.from({ length: 28 }, (_, i) => `<i style="--x:${(i * 37 + 5) % 100}%;--t:${((i * 7) % 9) * 0.09}s;--r:${(i * 53) % 360}deg;--s:${0.8 + (i % 4) * 0.15}"></i>`).join(""); document.body.append(c); setTimeout(() => c.remove(), 3200);
}
/** The road of a level: one step for each question, coloured by how it went (green = first try, sun = after help, grey = shown). */
const road = (n, marks) => `<div class="road" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${marks.length}">${Array.from({ length: n }, (_, j) => `<i class="${j < marks.length ? (marks[j] === 1 ? "r" : marks[j] > 0 ? "h" : "s") : j === marks.length ? "c" : ""}"></i>`).join("")}</div>`;
let streak = 0;
function quiz(q, pct, { dx, end, steps }) {
  const ask = () => say([q.q, q.hear]), alive = { v: true }; let stopGame = () => {};
  html(`<header class="top qz"><button class="ib" data-a="back" aria-label="خروج">${ic.close}</button>${steps ? road(steps.n, steps.marks) : `<div class="bar1"><i style="width:${Math.max(4, pct * 100)}%"></i></div>`}<button class="ib" data-a="say" aria-label="استمع">${ic.say}</button></header><main class="quiz ${q.story ? "story" : ""}"><button class="sayq" data-a="say"><span>${ic.say}</span><p>${q.q}</p></button>${q.hear ? `<button class="hear" data-a="hear">${ic.say} استمع</button>` : ""}<div class="game"></div><div class="foot"></div></main>`);
  on("[data-a=say]", ask); on("[data-a=hear]", () => say(q.hear));
  const foot = app.querySelector(".foot"), step = app.querySelector(".road .c"), done = (s) => { if (!alive.v) return; alive.v = false; stopGame(); end(s); };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), next = (s) => { if (!foot.isConnected || foot.firstChild) return; const b = document.createElement("button"); b.className = "btn pri nx"; b.innerHTML = "نُوَاصِل"; b.onclick = () => done(s); foot.append(b); b.scrollIntoView({ block: "nearest", behavior: "smooth" }); };
  stopGame = play(q, app.querySelector(".game"), {
    dx, say,
    good(s) { if (dx) { sfx.tap(); return setTimeout(() => done(s), 450); } streak = s === 1 ? streak + 1 : 0; foot.className = "foot ok"; burst(s !== 1); step?.classList.replace("c", s === 1 ? "r" : "h"); step?.classList.add("got"); // The praise is never cut: the button appears when it ends, and the next question comes after the whole phrase (8 s is only a safety net).
      const praise = Promise.race([say(s === 1 ? teach() : `@ok-after-0${1 + Math.floor(Math.random() * 3)}`), sleep(8000)]), more = praise.then(() => { next(s); return alive.v && q.after && q.after !== q.hear ? Promise.race([say(q.after), sleep(8000)]) : null; });
      Promise.all([more, sleep(q.after || q.full ? 2400 : 1500)]).then(() => sleep(300)).then(() => foot.isConnected && done(s)); },
    bad(n) { const h = q.hint === "count" ? "@hint-02" : q.scene && ["pic", "pos", "units", "ruler"].includes(q.scene.k) ? "@hint-01" : null; if (n === 1) say([tryAgain(), h]); },
    shown() { streak = 0; foot.className = "foot"; step?.classList.replace("c", "s"); say([UI.shown, q.after || null]); next(0); },
  });
  ask();
}
/** Counts active minutes; returns the function that stops the clock. */
let session = 0;
function timer(k) { let t = Date.now(); const f = () => { const s = Math.min(120, (Date.now() - t) / 1000); t = Date.now(); if (document.hidden) return; session += s; S.tick(k, Math.round(s)); }; const id = setInterval(f, 30000); return () => { clearInterval(id); f(); }; }

function runList(qs, end, each) {
  let i = 0, sum = 0; const marks = [];
  const next = () => { if (i >= qs.length) return end(sum / qs.length); const q = qs[i]; quiz(q, i / qs.length, { steps: { n: qs.length, marks }, end: (s) => { each(q, s, i); marks.push(s); sum += s; i++; next(); } }); };
  next();
}
SCR.run = ({ p, l, lv }) => { const P = PACKS[p], k = S.kid(), d = S.pk(k, p), L = P.lessons.find((e) => e.id === l); theme(P); const clock = timer(k); runList(L.gen[lv](), (r) => { S.finish(d, l, lv, r); go("res", { p, l, lv, r }, 1); }, (q, s) => { if (!s) S.missed(d, l, q); }); leave = clock; };
SCR.rev = ({ p }) => { const P = PACKS[p], k = S.kid(), d = S.pk(k, p), list = S.due(d); theme(P); if (!list.length) return go("home", { p }, 1); const clock = timer(k); runList(list.map((m) => m.q), () => go("revd", { p }, 1), (q, s, i) => S.reviewed(d, list[i], s === 1)); leave = clock; };
SCR.revd = ({ p }) => { const P = PACKS[p]; theme(P); html(`${top(P.title)}<main class="mid"><img class="pal" src="${pal(S.kid())}" alt=""><h2>أَنْهَيْنَا الْمُرَاجَعَة</h2><button class="btn pri big" data-a="h">الدروس</button></main>`); say("@done-03"); sfx.star(); on("[data-a=h]", back); };
SCR.res = ({ p, l, lv, r }) => {
  const P = PACKS[p], k = S.kid(), d = S.pk(k, p), L = P.lessons.find((e) => e.id === l), ok = r >= S.PASS, nx = ok ? (lv < 3 ? { l, lv: lv + 1 } : null) : null, other = S.plan(P, d).find((e) => e.id !== l); theme(P);
  const rest = session > 1200 && !store.rested; if (rest) { store.rested = 1; session = 0; }
  html(`${top(L.title)}<main class="mid res ${ok ? "pass" : ""}"><div class="sunw">${sun(P.lessons.map((e) => S.top(d, e.id)), P.year)}</div><div class="stars xl">${[1, 2, 3].map((v) => `<i class="${S.top(d, l) >= v ? "on" : ""}">${ic.star}</i>`).join("")}</div><h2>${ok ? (lv === 3 ? "أَتْمَمْنَا الدَّرْس!" : `الْمُسْتَوَى ${LVV[lv - 1]} تَمَّ!`) : "نُعِيدُ الْكَرَّةَ بِهُدُوء"}</h2>
    ${rest ? `<p class="note">عشرون دقيقة من العمل. نرتاح قليلًا ونعود.</p>` : ""}
    <div class="acts">${nx ? `<button class="btn pri big" data-n="1">المستوى ال${LV[nx.lv - 1]}</button>` : !ok ? `<button class="btn pri big" data-r="1">${ic.again} نُحَاوِل</button><button class="btn sec" data-t="1">${icon("Light bulb")} نَرَى الشَّرْح</button>` : other ? `<button class="btn pri big" data-o="1">${other.title}</button>` : ""}<button class="btn" data-h="1">كل الدروس</button></div><p class="kp">${ic.book} نُكمل في الكرّاس: صفحة ${L.page}</p></main>`);
  if (ok) { sfx.star(); confetti(); } say(rest ? "@bye-02" : ok ? (lv === 1 ? "@level-01" : lv === 2 ? "@level-02" : [one(["@done-01", "@done-02"]), G("proud")]) : G("go"));
  on("[data-n]", () => go("run", { p, ...nx }, 1)); on("[data-r]", () => go("run", { p, l, lv }, 1)); on("[data-t]", () => go("learn", { p, l, lv }, 1)); on("[data-o]", () => { const id = other.id; go(d.learned[id] ? "run" : "learn", { p, l: id, lv: S.startLevel(d, id) }, 1); }); on("[data-h]", () => go("home", { p }, 1));
};

// ---------- for the parent ----------
const closeModal = () => { if (modal) { modal.remove(); modal = null; } };
function gate(ok) {
  const a = 6 + Math.floor(Math.random() * 4), b = 3 + Math.floor(Math.random() * 6); let v = ""; closeModal(); say(UI.parent);
  modal = document.createElement("div"); modal.className = "modal"; modal.innerHTML = `<div class="sheet" role="dialog" aria-label="للكبار"><button class="ib" data-c aria-label="إغلاق">${ic.close}</button><h2>هذا المكان للكبار</h2><div class="eq" dir="ltr">${a} × ${b} = <i class="box on"></i></div>${pad(true)}</div>`; document.body.append(modal);
  modal.querySelector("[data-c]").onclick = closeModal; const bx = modal.querySelector(".box");
  bindPad(modal, (k) => { if (k === "del") v = v.slice(0, -1); else if (k === "ok") { if (+v === a * b) { closeModal(); return ok(); } v = ""; bx.classList.add("shake"); setTimeout(() => bx.classList.remove("shake"), 500); } else if (v.length < 2) v += k; bx.textContent = v; });
}
SCR.rep = () => {
  const k = S.kid(); if (!k) return show("who"); const packs = Object.values(PACKS).filter((P) => P.year === k.year && started(k, P));
  if (!packs.length) { html(`${top("تقرير الوليّ")}<main class="mid"><h2>لا يوجد تقرير بعد</h2><p class="sub">يظهر بعد أول اختبار قصير أو أول درس.</p></main>`); return; }
  html(`${top("تقرير الوليّ")}<main class="rep"><div class="pages"><p class="sub">نُحضّر التقرير…</p></div><div class="acts"><button class="btn wa big" data-a="sh" disabled>${ic.wa} أرسل PDF عبر واتساب</button><button class="btn sec" data-a="dl" disabled>${ic.save} احفظ PDF في الجهاز</button><a class="btn" target="_blank" rel="noopener" href="https://wa.me/213777201369?text=${encodeURIComponent(message(k, packs))}">${ic.wa} راسِل يسر سكول بملخّص التقرير</a></div><p class="tiny">«أرسل PDF» يفتح قائمة المشاركة: اختر واتساب ثم جهة الاتصال. والزرّ الأخير يفتح محادثة يسر سكول برسالة مكتوبة فيها اسم الطفل ونتائجه؛ لا تُرسَل إلا إذا ضغطت «إرسال» في واتساب.</p></main>`);
  let file = null; const sh = app.querySelector("[data-a=sh]"), dl = app.querySelector("[data-a=dl]");
  const down = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 30000); };
  makeReport(k, packs).then((r) => { if (!sh.isConnected) return; file = r.file; app.querySelector(".pages").innerHTML = r.views.map((v) => `<img src="${v}" alt="صفحة من التقرير">`).join(""); sh.disabled = dl.disabled = false; if (!navigator.canShare?.({ files: [file] })) { sh.innerHTML = `${ic.save} احفظ PDF ثم أرفقه في واتساب`; dl.remove(); } }).catch((e) => { console.error(e); const g = app.querySelector(".pages"); if (g) g.innerHTML = `<p class="note">تعذّر تحضير الملف على هذا الجهاز. زرّ الملخّص يبقى متاحًا.</p>`; });
  sh.onclick = async () => { if (!navigator.canShare?.({ files: [file] })) return down(); try { await navigator.share({ files: [file], title: "تقرير يسر سكول" }); } catch (e) { if (e.name !== "AbortError") down(); } };
  dl.onclick = down;
};
SCR.set = () => {
  html(`${top("ركن الوليّ")}<main class="set"><section><h3>الأطفال</h3>${store.kids.map((k) => `<div class="row"><img src="${pal(k)}" alt=""><b>${esc(k.name)}</b><span>${Math.round(k.sec / 60)} دقيقة</span><button class="ib" data-rep="${k.id}" aria-label="تقرير">${ic.report}</button><button class="ib" data-del="${k.id}" aria-label="حذف">${ic.bin}</button></div>`).join("") || "<p>لا أحد بعد.</p>"}</section>
    <section><h3>الصوت</h3><button class="btn" data-a="mute">${store.mute ? ic.mute + " الصوت مغلق" : ic.say + " الصوت مفتوح"}</button></section>
    ${installed() ? "" : `<section><h3>التثبيت</h3><button class="btn sec" data-a="inst">${ic.save} كيف أثبّت التطبيق؟</button></section>`}
    <section><h3>عن التطبيق</h3><p>يرافق كرّاسي «لغتي بِيُسْر» و«رياضياتي بِيُسْر». الأسماء والنتائج محفوظة في هذا الجهاز فقط، وحذفها من هنا نهائي.</p><p class="tiny">يسر سكول، عين وسارة · <bdi dir="ltr">0777201369</bdi><br>الإصدار ${VERSION} · الصور: Fluent Emoji (MIT) · الخطوط: رخصة OFL · <a href="licences.txt" target="_blank">الرخص</a></p></section></main>`);
  on("[data-rep]", (b) => { store.cur = b.dataset.rep; save(); go("rep"); });
  on("[data-del]", (b) => { const k = store.kids.find((e) => e.id === b.dataset.del); if (confirm(`حذف ${k.name} وكل نتائجه من هذا الجهاز؟ لا يمكن التراجع.`)) { S.dropKid(k.id); show("set"); } });
  on("[data-a=mute]", () => { store.mute = !store.mute; setMuted(store.mute); save(); show("set"); }); on("[data-a=inst]", () => go("land"));
};

// ---------- start ----------
setMuted(!!store.mute); store.rested = 0;
addEventListener("pointerdown", unlock, { capture: true });
if (location.hostname === "localhost") window.YS = { go, show, PACKS, S, quiz };
history.replaceState({ s: root() }, ""); show(root());
if ("serviceWorker" in navigator && (location.hostname !== "localhost" || location.search === "?sw")) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
