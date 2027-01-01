// Laboratoriya dvigateli kodni DOM'siz muhitda ishga tushiradi, shuning uchun har bir masalada kichik
// "sahifa modeli" beriladi: soxta localStorage (daftar), soxta document va yordamchilar.
const MODEL_FN = function (els, seed) {
  let reloads = 0;
  const store = {};
  Object.keys(seed || {}).forEach(k => { store[k] = String(seed[k]); });
  const localStorage = {
    setItem(k, v) { store[String(k)] = String(v); },
    getItem(k) { k = String(k); return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    removeItem(k) { delete store[String(k)]; },
    clear() { Object.keys(store).forEach(k => { delete store[k]; }); }
  };
  const mk = (tag, text) => {
    const e = { tagName: String(tag).toUpperCase(), _t: text || "", value: "", style: {}, children: [], parentElement: null, _h: {},
      get textContent() { return this._t; },
      set textContent(v) { this._t = String(v); this.children.forEach(c => { c.parentElement = null; }); this.children = []; },
      addEventListener(t, f) { if (typeof f === "function") (this._h[t] = this._h[t] || []).push(f); },
      append(...n) { n.forEach(x => { if (x.parentElement) x.remove(); x.parentElement = this; this.children.push(x); }); },
      remove() { const p = this.parentElement; if (p) { p.children.splice(p.children.indexOf(this), 1); this.parentElement = null; } } };
    return e;
  };
  const reg = {}, body = mk("body");
  Object.entries(els || {}).forEach(([s, d]) => { const e = mk(d.tag || "div", d.text); reg[s] = e; body.append(e); });
  const fire = (e, t, ev) => { (e._h[t] || []).slice().forEach(f => f(ev)); };
  return {
    localStorage,
    document: { body, createElement: t => mk(t), querySelector: s => reg[s] || null },
    yubor: s => { const e = reg[s]; const ev = { type: "submit", target: e, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; } }; fire(e, "submit", ev); if (!ev.defaultPrevented) reloads++; },
    bos: s => fire(reg[s], "click", { type: "click", target: reg[s], preventDefault() {} }),
    yoz: (s, v) => { reg[s].value = v; fire(reg[s], "input", { type: "input", target: reg[s] }); },
    yuklandi: () => reloads,
    nima: s => reg[s].children.map(c => c.textContent).join("|")
  };
};
const MODEL = (els, seed) => "// ===== Sahifa modeli (tegmang) =====\n" +
  "const __M = (" + MODEL_FN.toString() + ")(" + JSON.stringify(els || {}) + ", " + JSON.stringify(seed || {}) + ");\n" +
  "const localStorage = __M.localStorage, document = __M.document, __yubor = __M.yubor, __bos = __M.bos, __yoz = __M.yoz, __yuklandi = __M.yuklandi, __nima = __M.nima;\n" +
  "// ===== Shu yerdan pastga yozing =====\n";
const _Q = (s) => "document.querySelector(" + JSON.stringify(s) + ")";
const _S = (s) => "__yubor(" + JSON.stringify(s) + ")";
const _B = (s) => "__bos(" + JSON.stringify(s) + ")";
const _Y = (s, v) => "__yoz(" + JSON.stringify(s) + ", " + JSON.stringify(v) + ")";
const _C = (...a) => "(" + a.join(", ") + ")";
const _K = (expr, k) => expr + "/*" + k + "*/";
const _T = (s) => _Q(s) + ".textContent";
const _N = (s) => "__nima(" + JSON.stringify(s) + ")";
const _G = (k) => "localStorage.getItem(" + JSON.stringify(k) + ")";
const _R = "__yuklandi()";
const _noPrevent = "<code>event.preventDefault()</code> yo'q: sahifa yangilanib ketdi.";
const _show = (x) => x === null ? "null" : (x === undefined ? "hisoblab bo'lmadi" : (x === "" ? "bo'sh" : x));

// ---- Probalar ----
const P1 = { ism: _G("ism") };
const P3 = { ball: _G("ball") };
const P4 = { parol: _G("parol"), ism: _G("ism") };
const P5 = { a: "(() => { const o = JSON.parse(localStorage.getItem(\"talaba\")); return o.ism + \"|\" + o.yosh + \"|\" + typeof o; })()" };
const P7 = {
  a: "JSON.stringify(yukla())",
  b: _C("saqla([\"Non\", \"Sut\"])", "JSON.stringify(JSON.parse(localStorage.getItem(\"vazifalar\")))"),
  c: _K("JSON.stringify(yukla())", "c")
};
const _XV = _N("#royxat") + " + ' / ' + " + _G("vazifalar");
const P8 = {
  init: _K(_N("#royxat"), "init"),
  a: _C(_Y("#vazifa", "Sut"), _S("#forma"), _K(_XV, "a")),
  b: _C(_Y("#vazifa", "   "), _S("#forma"), _K(_XV, "b")),
  c: _C(_Y("#vazifa", "Choy"), _S("#forma"), _K(_XV, "c")),
  r: _R
};
const _XB = _N("#royxat") + " + ' / ' + " + _G("vazifalar") + " + ' / ' + " + _T("#soni");
const P9 = {
  init: _K(_T("#soni"), "init"),
  a: _C(_Y("#vazifa", "Sut"), _S("#forma"), _K(_XB, "a")),
  b: _C(_B("#tozala"), _K(_XB, "b")),
  c: _C(_Y("#vazifa", "Non"), _S("#forma"), _K(_XB, "c")),
  r: _R
};

const _TODO_EL = { "#forma": { tag: "form" }, "#vazifa": { tag: "input" }, "#royxat": { tag: "ul" } };
const _TODO_HEAD = `const forma = document.querySelector("#forma");\nconst kiritish = document.querySelector("#vazifa");\nconst royxat = document.querySelector("#royxat");\n\nfunction yukla() {\n  return JSON.parse(localStorage.getItem("vazifalar")) || [];\n}\nfunction saqla(r) {\n  localStorage.setItem("vazifalar", JSON.stringify(r));\n}\n\nconst vazifalar = yukla();\n`;
const _TODO_SOL = `function chiz(matn) {\n  const li = document.createElement("li");\n  li.textContent = matn;\n  royxat.append(li);\n}\nvazifalar.forEach(chiz);\n\nforma.addEventListener("submit", (event) => {\n  event.preventDefault();\n  const matn = kiritish.value.trim();\n  if (matn === "") {\n    return;\n  }\n  vazifalar.push(matn);\n  saqla(vazifalar);\n  chiz(matn);\n});\n`;

window.LAB = {
  mode: "amaliyot",
  storageKey: "rajs-d20-amaliyot-v1",
  pageTitle: "JS Laboratoriya · 20-dars",
  eyebrow: "20-dars · Amaliy mashg'ulot",
  title: "localStorage va JSON",
  intro: "Kodni yozing, <b>▶ Ishga tushirish</b> tugmasini bosing (yoki <code>Ctrl + Enter</code>). Natija to'g'ri bo'lsa, masala yashil bo'ladi. Ishlaringiz shu brauzerda saqlanib qoladi.<br><br><b>Eslatma:</b> laboratoriyada haqiqiy brauzer daftari yo'q. Kod boshidagi <b>sahifa modeli</b> (<code>// Sahifa modeli</code>, unga tegmang) soxta <code>localStorage</code> va kichik soxta sahifa yasaydi. Siz yozadigan kod esa haqiqiy <code>setItem</code> / <code>getItem</code> / <code>JSON</code> kodining o'zi. Ba'zi masalalarda daftarda oldindan yozuv turadi.",
  tasks: [
    {
      id: "yoz",
      title: "Daftarga yozamiz",
      text: `<p>Daftarga <code>ism</code> kalitiga <code>Ali</code> qiymatini yozing.</p>`,
      expect: "localStorage.getItem(\"ism\") → Ali",
      starter: MODEL() + `// shu yerga yozing\n`,
      vars: [P1.ism],
      hint: `<p><code>localStorage.setItem("kalit", "qiymat");</code> — avval kalit, keyin qiymat.</p>`,
      solution: MODEL() + `localStorage.setItem("ism", "Ali");\n`,
      check(h){
        const v = h.v(P1.ism);
        if (v !== "Ali") return "Daftarda <code>ism</code> kalitida <code>Ali</code> turishi kerak, hozir: <code>" + _show(v) + "</code>.";
        return true;
      },
      success: "Yozuv daftarda! Sahifa yopilsa ham turadi."
    },
    {
      id: "oqi",
      title: "Daftardan o'qiymiz",
      text: `<p>Daftarda <code>til</code> kaliti bor. Uning qiymatini o'qing va konsolga <code>Til: </code> va shu qiymatni chiqaring.</p>`,
      expect: "Til: uz",
      starter: MODEL({}, { til: "uz" }) + `// shu yerga yozing\n`,
      vars: [],
      hint: `<p><code>const til = localStorage.getItem("til");</code> keyin <code>console.log("Til: " + til);</code></p>`,
      solution: MODEL({}, { til: "uz" }) + `const til = localStorage.getItem("til");\nconsole.log("Til: " + til);\n`,
      check(h){
        if (!h.logHas("Til: uz")) return "Konsolda <code>Til: uz</code> chiqishi kerak. Hozir: <code>" + (h.logs.join(" | ") || "hech narsa") + "</code>.";
        return true;
      },
      success: "getItem — daftardan o'qish."
    },
    {
      id: "son",
      title: "Ballni oshiramiz",
      text: `<p>Daftarda <code>ball</code> = 10 turibdi. Uni o'qing, <b>5 ga oshiring</b>, daftarga qayta yozing va yangi ballni konsolga chiqaring. Eslatma: daftardan matn keladi!</p>`,
      expect: "konsol: 15, daftarda ball = 15",
      starter: MODEL({}, { ball: 10 }) + `// shu yerga yozing\n`,
      vars: [P3.ball],
      hint: `<p>Matnni songa aylantiring: <code>Number(localStorage.getItem("ball"))</code>. Aks holda <code>"10" + 5</code> → <code>"105"</code> bo'ladi.</p>`,
      solution: MODEL({}, { ball: 10 }) + `const ball = Number(localStorage.getItem("ball")) + 5;\nlocalStorage.setItem("ball", ball);\nconsole.log(ball);\n`,
      check(h){
        const v = h.v(P3.ball);
        if (v === "105") return "Daftarda <code>105</code> bo'lib qoldi: matn + son matn bo'ladi. O'qiganda <code>Number()</code> ishlating.";
        if (v !== "15") return "Daftarda <code>ball</code> = <code>15</code> bo'lishi kerak, hozir: <code>" + _show(v) + "</code>. Yangi ballni <code>setItem</code> bilan yozdingizmi?";
        if (!h.logHas("15")) return "Yangi ballni (<code>15</code>) konsolga ham chiqaring.";
        return true;
      },
      success: "Daftardan doim matn keladi — sonni Number() qiling."
    },
    {
      id: "ochir",
      title: "Parolni o'chiramiz",
      text: `<p>Daftarda <code>ism</code> va <code>parol</code> bor. Faqat <code>parol</code> ni o'chiring, <code>ism</code> qolsin.</p>`,
      expect: "parol → null, ism → Ali",
      starter: MODEL({}, { ism: "Ali", parol: "1234" }) + `// shu yerga yozing\n`,
      vars: [P4.parol, P4.ism],
      hint: `<p><code>localStorage.removeItem("kalit")</code> faqat bitta kalitni o'chiradi. <code>clear()</code> hammasini o'chiradi — bu yerda kerak emas.</p>`,
      solution: MODEL({}, { ism: "Ali", parol: "1234" }) + `localStorage.removeItem("parol");\n`,
      check(h){
        if (h.v(P4.ism) !== "Ali") return "<code>ism</code> o'chib ketdi! Faqat <code>parol</code> o'chishi kerak edi (<code>clear()</code> emas, <code>removeItem</code>).";
        if (h.v(P4.parol) !== null) return "<code>parol</code> hali daftarda turibdi: <code>" + _show(h.v(P4.parol)) + "</code>.";
        return true;
      },
      success: "removeItem — bitta yozuvni o'chiradi."
    },
    {
      id: "stringify",
      title: "Obyektni saqlaymiz",
      text: `<p><code>talaba</code> obyekti berilgan. Uni <code>talaba</code> kaliti bilan daftarga saqlang (<code>[object Object]</code> bo'lib qolmasin!).</p>`,
      expect: "daftardan o'qib parse qilsak: Ali, 13",
      starter: MODEL() + `const talaba = { ism: "Ali", yosh: 13 };\n// shu yerga yozing\n`,
      vars: [P5.a],
      hint: `<p>Obyektni matnga aylantiring: <code>JSON.stringify(talaba)</code>, natijani <code>setItem</code> ga ikkinchi argument qilib bering.</p>`,
      solution: MODEL() + `const talaba = { ism: "Ali", yosh: 13 };\nlocalStorage.setItem("talaba", JSON.stringify(talaba));\n`,
      check(h){
        const v = h.v(P5.a);
        if (v === undefined) return "Daftardagi <code>talaba</code> yozuvini <code>JSON.parse</code> qilib bo'lmadi. <code>[object Object]</code> yozilmadimi? <code>JSON.stringify</code> ishlating.";
        if (v !== "Ali|13|object") return "Saqlangan ma'lumot noto'g'ri: <code>" + v + "</code>. Kutilgan: ism Ali, yosh 13.";
        return true;
      },
      success: "stringify — obyektni daftarga tushadigan matnga aylantiradi."
    },
    {
      id: "parse",
      title: "Obyektni qaytaramiz",
      text: `<p>Daftarda <code>talaba</code> kaliti ostida JSON matn turibdi. Uni o'qing, <code>JSON.parse</code> qiling va konsolga <code>Vali 14 yosh</code> ko'rinishida chiqaring (ism va yosh obyektdan olinsin).</p>`,
      expect: "Vali 14 yosh",
      starter: MODEL({}, { talaba: '{"ism":"Vali","yosh":14}' }) + `// shu yerga yozing\n`,
      vars: [],
      hint: `<p><code>const talaba = JSON.parse(localStorage.getItem("talaba"));</code> Keyin <code>talaba.ism</code> va <code>talaba.yosh</code>.</p>`,
      solution: MODEL({}, { talaba: '{"ism":"Vali","yosh":14}' }) + `const talaba = JSON.parse(localStorage.getItem("talaba"));\nconsole.log(talaba.ism + " " + talaba.yosh + " yosh");\n`,
      check(h){
        if (!h.logHas("Vali 14 yosh")) return "Konsolda <code>Vali 14 yosh</code> chiqishi kerak. Hozir: <code>" + (h.logs.join(" | ") || "hech narsa") + "</code>. <code>JSON.parse</code> qildingizmi?";
        return true;
      },
      success: "parse — matnni yana obyektga aylantiradi."
    },
    {
      id: "yukla",
      title: "yukla() va saqla()",
      text: `<p>Ikkita funksiya yozing (kalit: <code>vazifalar</code>):</p><ul><li><code>saqla(royxat)</code> — massivni JSON qilib daftarga yozadi</li><li><code>yukla()</code> — daftardan massivni qaytaradi; daftar bo'sh (birinchi kirish) bo'lsa <b>bo'sh massiv</b> <code>[]</code></li></ul>`,
      expect: "bo'sh daftarda yukla() → []  |  saqla([\"Non\",\"Sut\"]) keyin yukla() → [\"Non\",\"Sut\"]",
      starter: MODEL() + `function saqla(royxat) {\n  // shu yerga yozing\n}\nfunction yukla() {\n  // shu yerga yozing\n}\n`,
      vars: [P7.a, P7.b, P7.c],
      hint: `<p><code>yukla</code> ichida: <code>return JSON.parse(localStorage.getItem("vazifalar")) || [];</code> — birinchi kirishda <code>null</code> keladi, <code>|| []</code> uni bo'sh massivga aylantiradi.</p>`,
      solution: MODEL() + `function saqla(royxat) {\n  localStorage.setItem("vazifalar", JSON.stringify(royxat));\n}\nfunction yukla() {\n  return JSON.parse(localStorage.getItem("vazifalar")) || [];\n}\n`,
      check(h){
        if (h.v(P7.a) !== "[]") return "Daftar bo'sh bo'lganda <code>yukla()</code> bo'sh massiv <code>[]</code> qaytarishi kerak, hozir: <code>" + _show(h.v(P7.a)) + "</code>. <code>|| []</code> ni unutmadingizmi?";
        if (h.v(P7.b) !== '["Non","Sut"]') return "<code>saqla([\"Non\",\"Sut\"])</code> dan keyin daftarda <code>vazifalar</code> kalitida JSON matn turishi kerak, hozir: <code>" + _show(h.v(P7.b)) + "</code>.";
        if (h.v(P7.c) !== '["Non","Sut"]') return "Saqlangandan keyin <code>yukla()</code> <code>[\"Non\",\"Sut\"]</code> qaytarishi kerak, hozir: <code>" + _show(h.v(P7.c)) + "</code>. <code>JSON.parse</code> qildingizmi?";
        return true;
      },
      success: "Endi daftar bilan ishlash ikki qatorda!"
    },
    {
      id: "todo",
      title: "Saqlanadigan to-do list",
      text: `<p><code>yukla()</code> va <code>saqla()</code> tayyor. Daftarda oldindan <code>Non</code> vazifasi turibdi. Yozing:</p><ul><li>sahifa ochilganda daftardagi har bir vazifa uchun <code>li</code> yasab <code>#royxat</code> ga qo'shing</li><li>forma yuborilganda (<code>preventDefault</code>!): vazifa matni (<code>trim</code>) bo'sh bo'lmasa — massivga qo'shing, <code>saqla</code>, va <code>li</code> qo'shing; bo'sh bo'lsa hech narsa qilmang</li></ul>`,
      expect: "boshida: Non  |  Sut → Non|Sut, daftarda [\"Non\",\"Sut\"]  |  \"   \" → o'zgarmaydi  |  Choy → Non|Sut|Choy",
      starter: MODEL(_TODO_EL, { vazifalar: '["Non"]' }) + _TODO_HEAD + `// shu yerga yozing\n`,
      vars: [P8.init, P8.a, P8.b, P8.c, P8.r],
      hint: `<p>Avval <code>vazifalar.forEach(...)</code> bilan mavjudlarini chizing (ichida <code>createElement("li")</code>, <code>textContent</code>, <code>append</code>). Submit ichida: <code>vazifalar.push(matn); saqla(vazifalar);</code> va yana shu <code>li</code> yasash. Ikkala joyda bir xil kodni funksiyaga ajratsangiz qulay.</p>`,
      solution: MODEL(_TODO_EL, { vazifalar: '["Non"]' }) + _TODO_HEAD + _TODO_SOL,
      check(h){
        if (h.v(P8.r) > 0) return _noPrevent;
        if (h.v(P8.init) !== "Non") return "Sahifa ochilganda daftardagi vazifa (<code>Non</code>) ro'yxatda ko'rinishi kerak, hozir: <code>" + _show(h.v(P8.init)) + "</code>. <code>yukla()</code> natijasini sahifaga chizdingizmi?";
        if (h.v(P8.a) !== 'Non|Sut / ["Non","Sut"]') return "<code>Sut</code> qo'shilgach ro'yxat <code>Non|Sut</code> va daftar <code>[\"Non\",\"Sut\"]</code> bo'lishi kerak. Hozir: <code>" + _show(h.v(P8.a)) + "</code>. <code>saqla()</code> chaqirdingizmi?";
        if (h.v(P8.b) !== 'Non|Sut / ["Non","Sut"]') return "Bo'sh (probellar) vazifa qo'shilmasligi kerak. Hozir: <code>" + _show(h.v(P8.b)) + "</code>. <code>trim()</code> ishlating.";
        if (h.v(P8.c) !== 'Non|Sut|Choy / ["Non","Sut","Choy"]') return "Yana bitta vazifa (<code>Choy</code>) qo'shilganda hammasi saqlanishi kerak. Hozir: <code>" + _show(h.v(P8.c)) + "</code>.";
        return true;
      },
      success: "Sahifani yangilang — vazifalar joyida! Bu haqiqiy ilova."
    },
    {
      id: "bonus",
      title: "Bonus: hisoblagich va tozalash",
      text: `<p>Oldingi to-do list tayyor (vazifalar <code>Non</code> bilan boshlanadi). Qo'shing:</p><ul><li><code>#soni</code> da <code>Vazifalar: 1</code> ko'rinishida vazifalar soni — boshida va har qo'shilganda yangilansin</li><li><code>#tozala</code> tugmasi bosilganda (<code>click</code>): ro'yxat sahifada bo'shasin, daftardan <code>vazifalar</code> kaliti o'chsin, son <code>Vazifalar: 0</code> bo'lsin. Keyin yangi vazifa qo'shilsa, u noldan boshlansin.</li></ul>`,
      expect: "boshida Vazifalar: 1  |  Sut → Non|Sut, 2  |  tozala → bo'sh, null, 0  |  Non → Non, [\"Non\"], 1",
      starter: MODEL({ ..._TODO_EL, "#soni": { tag: "p" }, "#tozala": { tag: "button" } }, { vazifalar: '["Non"]' }) + _TODO_HEAD + _TODO_SOL + `const soni = document.querySelector("#soni");\nconst tozala = document.querySelector("#tozala");\n// shu yerga yozing\n`,
      vars: [P9.init, P9.a, P9.b, P9.c, P9.r],
      hint: `<p>Son uchun funksiya: <code>function yangila() { soni.textContent = "Vazifalar: " + vazifalar.length; }</code> — uni boshida va submit ichida chaqiring. Tozalashda massivni ham bo'shating: <code>vazifalar.length = 0;</code>, <code>royxat.textContent = "";</code>, <code>localStorage.removeItem("vazifalar");</code>.</p>`,
      solution: MODEL({ ..._TODO_EL, "#soni": { tag: "p" }, "#tozala": { tag: "button" } }, { vazifalar: '["Non"]' }) + _TODO_HEAD +
        `function chiz(matn) {\n  const li = document.createElement("li");\n  li.textContent = matn;\n  royxat.append(li);\n}\nconst soni = document.querySelector("#soni");\nconst tozala = document.querySelector("#tozala");\nfunction yangila() {\n  soni.textContent = "Vazifalar: " + vazifalar.length;\n}\nvazifalar.forEach(chiz);\nyangila();\n\nforma.addEventListener("submit", (event) => {\n  event.preventDefault();\n  const matn = kiritish.value.trim();\n  if (matn === "") {\n    return;\n  }\n  vazifalar.push(matn);\n  saqla(vazifalar);\n  chiz(matn);\n  yangila();\n});\n\ntozala.addEventListener("click", () => {\n  vazifalar.length = 0;\n  royxat.textContent = "";\n  localStorage.removeItem("vazifalar");\n  yangila();\n});\n`,
      check(h){
        if (h.v(P9.r) > 0) return _noPrevent;
        if (h.v(P9.init) !== "Vazifalar: 1") return "Sahifa ochilganda <code>#soni</code> da <code>Vazifalar: 1</code> bo'lishi kerak, hozir: <code>" + _show(h.v(P9.init)) + "</code>.";
        if (h.v(P9.a) !== 'Non|Sut / ["Non","Sut"] / Vazifalar: 2') return "<code>Sut</code> qo'shilgach: ro'yxat, daftar va son yangilanishi kerak (<code>Non|Sut / [\"Non\",\"Sut\"] / Vazifalar: 2</code>). Hozir: <code>" + _show(h.v(P9.a)) + "</code>.";
        if (h.v(P9.b) !== " / null / Vazifalar: 0") return "Tozalashdan keyin: ro'yxat bo'sh, daftarda <code>vazifalar</code> yo'q (<code>null</code>), son <code>Vazifalar: 0</code>. Hozir: <code>" + _show(h.v(P9.b)) + "</code>.";
        if (h.v(P9.c) !== 'Non / ["Non"] / Vazifalar: 1') return "Tozalagandan keyin yangi vazifa noldan boshlanishi kerak (<code>Non / [\"Non\"] / Vazifalar: 1</code>). Hozir: <code>" + _show(h.v(P9.c)) + "</code>. Xotiradagi massivni ham bo'shatdingizmi?";
        return true;
      },
      success: "Siz to'liq saqlanadigan ilova yozdingiz!"
    }
  ]
};
