// The parent's report: drawn on a canvas (so Arabic is shaped by the browser), then put in a PDF made here, on the device.
import { SHAPES } from "./assets.js";
import { status, ST, top, plan, dxDone, PASS, pk } from "./store.js";
import { C, sun } from "./draw.js";

const W = 1240, H = 1754, M = 84; // A4 at 150 dpi
export const SUBJ = { arabic: { name: "اللغة العربية", c: C.blue, d: C.blue7, t: C.blue5, t2: C.blue1, shape: "circle" }, math: { name: "الرياضيات", c: C.coral, d: C.coral7, t: C.coral5, t2: C.coral1, shape: "square" } };
export const TERM = { 1: "الفصل الأول", 2: "الفصل الثاني", 3: "الفصل الثالث" };
export const YEAR = { 1: "السنة الأولى ابتدائي", 2: "السنة الثانية ابتدائي" };
const MONTHS = ["جانفي", "فيفري", "مارس", "أفريل", "ماي", "جوان", "جويلية", "أوت", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
export const dateAr = (d = new Date()) => `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
const img = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const svgImg = (s, w, h) => img("data:image/svg+xml;charset=utf-8," + encodeURIComponent(s.replace("<svg", `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"`)));
const COL = { ok: [C.green7, C.green1], way: ["#8A5A00", C.sun1], help: [C.coral7, C.coral1], new: [C.soft, C.plum1] };

async function page(kid, pack) {
  const p = pk(kid, pack.id), S = SUBJ[pack.subject], cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const x = cv.getContext("2d"); x.direction = "rtl"; x.textBaseline = "middle";
  const T = (t, px, py, size, { w = 600, f = C.ink, a = "right", font = "Baloo Bhaijaan 2", max } = {}) => { x.font = `${w} ${size}px "${font}", "IBM Plex Sans Arabic", sans-serif`; x.fillStyle = f; x.textAlign = a; x.fillText(t, px, py, max); };
  const box = (a, b, w, h, r, fill, stroke) => { x.beginPath(); x.roundRect(a, b, w, h, r); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = 3; x.stroke(); } };
  const P = "IBM Plex Sans Arabic", RX = W - M;
  x.fillStyle = "#fff"; x.fillRect(0, 0, W, H);
  // header
  x.fillStyle = S.t2; x.fillRect(0, 0, W, 236); x.fillStyle = S.c; x.fillRect(0, 0, W, 14);
  const logo = await img("img/crest.png"), lh = 160, lw = (lh * logo.width) / logo.height; x.drawImage(logo, M, 46, lw, lh);
  const sh = await svgImg(`<svg viewBox="0 0 100 100"><g fill="${S.c}" stroke="${S.c}" stroke-width="0">${SHAPES[S.shape]}</g></svg>`, 100, 100); x.drawImage(sh, RX - 74, 64, 74, 74);
  T("تقرير التدريب", RX - 96, 88, 54, { w: 800, f: S.d }); T(`${S.name} · ${YEAR[pack.year]} · ${TERM[pack.term]}`, RX - 96, 146, 30, { font: P, w: 500 });
  T(dateAr(), RX, 200, 25, { font: P, w: 400, f: C.soft });
  // who + sun
  T(kid.name, RX, 300, 56, { w: 800, max: 760 });
  const cnt = { ok: 0, way: 0, help: 0, new: 0 }; pack.lessons.forEach((l) => cnt[status(p, l.id)]++);
  let cx = RX; for (const k of ["ok", "way", "help", "new"]) { if (k === "new" && !cnt.new) continue; const w = 186; box(cx - w, 350, w, 92, 22, COL[k][1]); T(String(cnt[k]), cx - 24, 398, 46, { font: "Fredoka", f: COL[k][0] }); T(ST[k], cx - (cnt[k] > 9 ? 80 : 62), 398, 22, { font: P, f: COL[k][0], max: w - (cnt[k] > 9 ? 92 : 74) }); cx -= w + 12; }
  const sn = await svgImg(sun(pack.lessons.map((l) => top(p, l.id)), pack.year, "", false), 230, 230); x.drawImage(sn, M - 10, 246, 220, 220); T(String(pack.year), M + 100, 358, 44, { w: 700, a: "center", font: "Fredoka" });
  // table
  let y = 486; const n = pack.lessons.length, rh = Math.min(62, Math.floor(741 / n));
  box(M, y, W - 2 * M, 48, 12, S.d); T("الدرس", RX - 24, y + 25, 25, { f: "#fff", font: P }); T("المستويات", 560, y + 25, 23, { f: "#fff", a: "center", font: P }); T("صفحات الكرّاس", 408, y + 25, 22, { f: "#fff", a: "center", font: P }); T("الحالة", 210, y + 25, 23, { f: "#fff", a: "center", font: P }); y += 54;
  pack.lessons.forEach((l, i) => {
    const s = status(p, l.id), t = top(p, l.id), m = y + rh / 2; if (i % 2) { x.fillStyle = S.t; x.fillRect(M, y, W - 2 * M, rh); }
    T(l.title, RX - 24, m, 25, { font: P, max: 500 });
    for (let k = 0; k < 3; k++) { x.beginPath(); x.arc(594 - k * 34, m, 12, 0, 7); x.fillStyle = t > k ? C.sun : "#fff"; x.fill(); x.strokeStyle = t > k ? "#E0A11A" : C.plum3; x.lineWidth = 2.5; x.stroke(); }
    T(l.page, 408, m, 24, { a: "center", font: P, w: 500 }); box(M + 12, m - 20, 230, 40, 20, COL[s][1]); T(ST[s], M + 127, m, 22, { a: "center", f: COL[s][0], font: P }); y += rh;
  });
  x.strokeStyle = C.line; x.lineWidth = 2; x.strokeRect(M, 534, W - 2 * M, y - 534);
  // advice
  y += 26; const weak = plan(pack, p).filter((l) => ["help", "new"].includes(status(p, l.id))).slice(0, 3), next = weak.length ? weak : plan(pack, p).slice(0, 3);
  box(M, y, W - 2 * M, 250, 28, C.paper, C.sun); T("نبدأ بهذه الدروس", RX - 30, y + 44, 34, { w: 800 });
  if (next.length) next.forEach((l, i) => { const r = y + 98 + i * 50; x.beginPath(); x.arc(RX - 46, r, 18, 0, 7); x.fillStyle = S.c; x.fill(); T(String(i + 1), RX - 46, r + 1, 22, { a: "center", f: C.ink, font: "Fredoka" }); T(l.title, RX - 80, r, 26, { font: P, max: 640 }); T(`الكرّاس: ص ${l.page}`, M + 34, r, 25, { a: "left", font: P, w: 500, f: C.soft }); });
  else T("أُنجزت كل الدروس بمستوياتها الثلاثة.", RX - 30, y + 116, 28, { font: P });
  y += 278;
  T("عشر دقائق في اليوم تكفي. نقرأ التعليمة معًا، ونترك الطفل يجيب وحده.", RX, y, 24, { font: P, w: 500 });
  // footer
  x.fillStyle = C.line; x.fillRect(M, H - 118, W - 2 * M, 2);
  T("مؤشّر تدريبي من التطبيق، وليس علامة مدرسية.", RX, H - 86, 22, { font: P, w: 500, f: C.soft }); T("يسر سكول · عين وسارة", RX, H - 48, 24, { font: P });
  x.direction = "ltr"; T("0777201369", M, H - 48, 28, { a: "left", font: "Fredoka", f: S.d }); T("Believe · Succeed", M, H - 86, 22, { a: "left", font: "Fredoka", w: 500, f: C.soft });
  return cv;
}

/** Minimal PDF: one JPEG per A4 page. */
async function pdf(canvases) {
  const enc = new TextEncoder(), parts = [], off = []; let len = 0;
  const put = (d) => { const b = typeof d === "string" ? enc.encode(d) : d; parts.push(b); len += b.length; }, obj = (n, s) => { off[n] = len; put(`${n} 0 obj\n${s}\nendobj\n`); };
  put("%PDF-1.4\n%âã\n"); const n = canvases.length;
  obj(1, "<</Type/Catalog/Pages 2 0 R>>"); obj(2, `<</Type/Pages/Count ${n}/Kids[${canvases.map((_, i) => `${3 + i * 3} 0 R`).join(" ")}]>>`);
  for (let i = 0; i < n; i++) {
    const a = 3 + i * 3, cv = canvases[i], bl = await new Promise((r) => cv.toBlob(r, "image/jpeg", 0.9)), jpg = new Uint8Array(await bl.arrayBuffer()), c = "q 595.28 0 0 841.89 0 0 cm /I Do Q";
    obj(a, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<</XObject<</I ${a + 2} 0 R>>>>/Contents ${a + 1} 0 R>>`); obj(a + 1, `<</Length ${c.length}>>\nstream\n${c}\nendstream`);
    off[a + 2] = len; put(`${a + 2} 0 obj\n<</Type/XObject/Subtype/Image/Width ${cv.width}/Height ${cv.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>\nstream\n`); put(jpg); put("\nendstream\nendobj\n");
  }
  const x = len, N = 3 + n * 3; put(`xref\n0 ${N}\n0000000000 65535 f \n${off.slice(1).map((o) => String(o).padStart(10, "0") + " 00000 n \n").join("")}trailer\n<</Size ${N}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
  return new Blob(parts, { type: "application/pdf" });
}

export const started = (kid, pack) => { const p = kid.packs[pack.id]; return p && (Object.keys(p.dx).length || Object.keys(p.lv).length); };
export async function makeReport(kid, packs) {
  await Promise.all(["800 40px 'Baloo Bhaijaan 2'", "500 20px 'IBM Plex Sans Arabic'", "600 20px 'IBM Plex Sans Arabic'", "600 20px Fredoka"].map((f) => document.fonts.load(f, "يسر 12").catch(() => {})));
  const cvs = []; for (const k of packs) cvs.push(await page(kid, k));
  const blob = await pdf(cvs), d = new Date(), stamp = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
  return { views: cvs.map((c) => c.toDataURL("image/jpeg", 0.75)), file: new File([blob], `Yousr-School-Report-${stamp}.pdf`, { type: "application/pdf" }) };
}
export function message(kid, packs) {
  const L = [`تقرير التدريب — تطبيق يسر سكول`, `${kid.name} · ${YEAR[packs[0].year]}`, dateAr()];
  for (const k of packs) { const p = pk(kid, k.id), g = (s) => k.lessons.filter((l) => status(p, l.id) === s); L.push("", `*${SUBJ[k.subject].name} · ${TERM[k.term]}*`, `متقَن: ${g("ok").length} · في الطريق: ${g("way").length} · يحتاج إلى دعم: ${g("help").length}${g("new").length ? ` · لم يبدأ: ${g("new").length}` : ""}`); const w = g("help").slice(0, 4); if (w.length) L.push("للدعم:", ...w.map((l) => `- ${l.title} (الكرّاس ص ${l.page})`)); }
  return L.join("\n");
}
