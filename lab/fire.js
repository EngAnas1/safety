/* Fire lab loader: picks the visitor's language (?lang=ar|en|ur, default ar),
   sets direction and page chrome, then loads that language's build of the lab. */
const L = (l => ["ar", "en", "ur"].includes(l) ? l : "ar")(new URLSearchParams(location.search).get("lang"));
const V = "202612131000";
const UI = {
  ar: { title: "مختبر مكافحة الحريق", sub: "أساسيات مكافحة الحريق · تعلّم بالتجربة", back: "رجوع للورشة ←", hint: "اسحب لتدوير المشهد",
    intro: { eyebrow: "FIRE FIGHTING LAB", title: "مختبر مكافحة الحريق", premise: "ثماني تجارب تفاعلية عن النار وكيف نطفئها. خذ نفسًا، تأمّل اللهب، ثم ابدأ.", cta: "اضغط في أي مكان للبدء" } },
  en: { title: "Fire Fighting Lab", sub: "Fire fighting basics · learn by doing", back: "← Back to workshop", hint: "Drag to rotate the scene",
    intro: { eyebrow: "FIRE FIGHTING LAB", title: "Fire Fighting Lab", premise: "Eight hands-on experiments on fire and how to put it out. Take a breath, watch the flame, then begin.", cta: "Tap anywhere to begin" } },
  ur: { title: "آگ بجھانے کی لیب", sub: "آگ بجھانے کی بنیادی باتیں · تجربے سے سیکھیں", back: "ورکشاپ پر واپس ←", hint: "منظر گھمانے کے لیے کھینچیں",
    intro: { eyebrow: "FIRE FIGHTING LAB", title: "آگ بجھانے کی لیب", premise: "آگ اور اسے بجھانے کے بارے میں آٹھ تجربات۔ سانس لیں، شعلے کو دیکھیں، پھر شروع کریں۔", cta: "شروع کرنے کے لیے کہیں بھی دبائیں" } }
}[L];
const h = document.documentElement;
h.lang = L; h.dir = L === "en" ? "ltr" : "rtl";
document.title = UI.title;
const $ = s => document.querySelector(s);
$(".brand h1").textContent = UI.title;
$(".brand span").textContent = UI.sub;
const back = $("a.back"); back.textContent = UI.back; back.href = "../?t=ws&w=fire&lang=" + L;
$("#hint").textContent = UI.hint;
const _st = (id, t) => { const e = document.getElementById(id); if (e && t) e.textContent = t; };
if (UI.intro) { _st("inEyebrow", UI.intro.eyebrow); _st("inTitle", UI.intro.title); _st("inPremise", UI.intro.premise); _st("inCta", UI.intro.cta); }
if (L === "ur") {
  const f = document.createElement("link"); f.rel = "stylesheet";
  f.href = "https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600;700&family=Noto+Nastaliq+Urdu:wght@400;700&display=swap";
  document.head.appendChild(f);
}
import(`./fire-${L}.js?v=${V}`);
