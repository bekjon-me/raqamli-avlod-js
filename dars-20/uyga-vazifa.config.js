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
    const l = e._cls = [];
    e.classList = { add: (...c) => c.forEach(k => { if (!l.includes(k)) l.push(k); }), remove: (...c) => c.forEach(k => { const i = l.indexOf(k); if (i >= 0) l.splice(i, 1); }),
      contains: k => l.includes(k), toggle: k => { const i = l.indexOf(k); if (i >= 0) { l.splice(i, 1); return false; } l.push(k); return true; } };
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
const _H = (els, seed, code) => MODEL(els, seed) + code;
const P1 = { a: _C(_Y("#ism", "Ali"), _S("#forma"), _K(_G("talaba"), "a")), raw: "(() => { const o = JSON.parse(localStorage.getItem(\"talaba\")); return o.ism + \"|\" + o.yosh; })()", r: _R };
const _XS = _T("#son") + " + ' / ' + " + _G("son");
const P2 = { init: _K(_XS, "i"), a: _C(_B("#plus"), _XS), b: _C(_B("#plus"), _B("#plus"), _K(_XS, "b")) };
const _XM = _Q("#sahifa") + "._cls.join(' ')";
const P3 = { init: _K(_XM, "i"), a: _C(_B("#tugma"), _K(_XM, "a") + " + ' / ' + " + _G("mavzu")), b: _C(_B("#tugma"), _K(_XM, "b") + " + ' / ' + " + _G("mavzu")) };
const P4 = {
  a: "jami()",
  b: _C("localStorage.setItem(\"savat\", JSON.stringify([{ nom: \"Non\", narx: 5000 }, { nom: \"Sut\", narx: 8000 }]))", _K("jami()", "b")),
  c: _C("qosh(\"Choy\", 12000)", "JSON.parse(localStorage.getItem(\"savat\")).length + \"|\" + jami()")
};
const _XSL = _T("#salom") + " + ' / ' + " + _G("ism");
const P5 = {
  init: _K(_XSL, "i"),
  a: _C(_Y("#ism", "  Ali "), _S("#forma"), _K(_XSL, "a")),
  b: _C(_Y("#ism", "   "), _S("#forma"), _K(_XSL, "b")),
  r: _R
};
const P6 = {
  init: _K(_T("#tashrif"), "i"),
  ls: _G("tashrif")
};

window.LAB = {
  mode: "uyga-vazifa",
  storageKey: "rajs-d20-uv-v1",
  pageTitle: "JS Uyga vazifa · 20-dars",
  eyebrow: "20-dars · Uyga vazifa",
  title: "localStorage va JSON",
  reportTitle: "JavaScript · 20-dars uyga vazifasi",
  intro: "Avval testni yeching (har bir savolga bitta urinish), keyin 6 ta masalani bajaring. Masalalarda haqiqiy brauzer o'rniga kichik <b>sahifa modeli</b> beriladi (kod boshidagi <code>// Sahifa modeli</code>, unga tegmang): u soxta <code>localStorage</code> daftarini va sahifani yasaydi. Ba'zi masalalarda daftarda oldindan yozuv turadi. Oxirida <b>Natija va yuborish</b> bo'limida natijani nusxalab, o'qituvchiga yuboring.",
  quiz: [
    { q: "Sahifani yopib qayta ochsak, <code>localStorage</code> dagi ma'lumot nima bo'ladi?",
      options: ["o'chib ketadi","qoladi","faqat 1 soat qoladi","brauzer so'raydi"], answer: 1,
      explain: "<code>localStorage</code> daftar kabi: ma'lumot sahifa yopilsa ham, kompyuter o'chsa ham qoladi. Uni faqat kod yoki foydalanuvchi o'chiradi." },
    { q: "Daftarda yozilmagan kalit uchun <code>localStorage.getItem(\"yoq\")</code> nima qaytaradi?",
      options: ["<code>undefined</code>","bo'sh matn <code>\"\"</code>","xato chiqaradi","<code>null</code>"], answer: 3,
      explain: "Yo'q yozuv uchun <code>getItem</code> <code>null</code> qaytaradi. Xato chiqmaydi." },
    { q: "Bu kod nima chiqaradi?", code: "localStorage.setItem(\"a\", 5);\nconsole.log(typeof localStorage.getItem(\"a\"));",
      options: ["<code>number</code>","<code>string</code>","<code>object</code>","<code>undefined</code>"], answer: 1,
      explain: "Daftarga faqat matn yoziladi. <code>5</code> ham <code>\"5\"</code> bo'lib saqlanadi." },
    { q: "Bu kod nima chiqaradi?", code: "localStorage.setItem(\"ball\", 10);\nconsole.log(localStorage.getItem(\"ball\") + 5);",
      options: ["<code>15</code>","<code>\"10\"</code>","<code>105</code>","<code>NaN</code>"], answer: 2,
      explain: "<code>getItem</code> matn (<code>\"10\"</code>) qaytaradi. Matn + son = matnlar yopishadi: <code>\"105\"</code>. To'g'risi: <code>Number(...) + 5</code>." },
    { q: "Massivni daftarga to'g'ri yozish qaysi?",
      options: ["<code>localStorage.setItem(\"r\", r)</code>","<code>localStorage.r.push(r)</code>","<code>localStorage.setItem(\"r\", JSON.parse(r))</code>","<code>localStorage.setItem(\"r\", JSON.stringify(r))</code>"], answer: 3,
      explain: "Massivni avval <code>JSON.stringify</code> bilan matnga aylantiramiz. Birinchi variant (<code>stringify</code>siz) daftarga ma'nosiz <code>[object Object]</code> yozadi." },
    { q: "Obyekt <code>setItem</code> ga <code>stringify</code>siz berilsa, daftarda nima turadi?",
      options: ["<code>[object Object]</code>","obyektning o'zi","<code>{}</code>","<code>null</code>"], answer: 0,
      explain: "Daftar faqat matn biladi, obyekt matnga <code>[object Object]</code> bo'lib aylanadi. Ma'lumot yo'qoladi." },
    { q: "<code>JSON.parse('{\"ism\":\"Ali\"}').ism</code> nima beradi?",
      options: ["<code>{\"ism\":\"Ali\"}</code>","<code>undefined</code>","xato","<code>Ali</code>"], answer: 3,
      explain: "<code>parse</code> matnni obyektga aylantiradi, shuning uchun <code>.ism</code> ishlaydi." },
    { q: "Nega ko'pincha <code>JSON.parse(localStorage.getItem(\"r\")) || []</code> deb yoziladi?",
      options: ["<code>[]</code> kodni tezlashtiradi","birinchi kirishda daftar bo'sh (<code>null</code>) bo'ladi va bizga bo'sh massiv kerak","<code>parse</code> massivni o'chirib yuboradi","<code>||</code> massivni matnga aylantiradi"], answer: 1,
      explain: "Birinchi kirishda <code>getItem</code> <code>null</code> beradi, <code>JSON.parse(null)</code> ham <code>null</code>. <code>|| []</code> uni bo'sh massivga aylantiradi, shunda <code>push</code> ishlaydi." },
    { q: "Qaysi biri to'g'ri JSON matni?",
      options: ["<code>{'ism': 'Ali'}</code>","<code>{ism: \"Ali\"}</code>","<code>{\"ism\": \"Ali\"}</code>","<code>{\"ism\": \"Ali\",}</code>"], answer: 2,
      explain: "JSON'da kalit va matnlar faqat qo'sh tirnoqda bo'ladi; oxirgi vergul ham mumkin emas." },
    { q: "Vazifalar massiviga <code>push</code> qildingiz, lekin <code>saqla()</code> ni chaqirmadingiz. Sahifa yangilansa nima bo'ladi?",
      options: ["yangi vazifa qoladi","yangi vazifa yo'qoladi — o'zgarish faqat xotirada edi","brauzer o'zi saqlaydi","xato chiqadi"], answer: 1,
      explain: "Massivni o'zgartirish daftarni o'zgartirmaydi. O'zgartirgach <code>setItem</code> bilan qayta yozish kerak." }
  ],
  tasks: [
    {
      id: "xato-stringify",
      title: "Xatoni top: [object Object]",
      text: `<p>Forma yuborilganda <code>talaba</code> obyekti (ism formadan, yosh 13) daftarga saqlanadi. Lekin daftardan o'qib bo'lmayapti: u yerda <code>[object Object]</code> turibdi. Xatoni toping va tuzating (kodni qayta yozmang).</p>`,
      expect: "Ali yozilsa, daftardagi talaba: ism Ali, yosh 13",
      starter: MODEL({ "#forma": { tag: "form" }, "#ism": { tag: "input" } }, {}) + `const forma = document.querySelector("#forma");\nconst ism = document.querySelector("#ism");\nforma.addEventListener("submit", (event) => {\n  event.preventDefault();\n  const talaba = { ism: ism.value, yosh: 13 };\n  localStorage.setItem("talaba", talaba);\n});\n`,
      vars: [P1.a, P1.raw, P1.r],
      hint: `<p>Daftar faqat matn biladi. Obyektni <code>setItem</code> ga berishdan oldin nima qilish kerak?</p>`,
      check(h){
        if (h.v(P1.r) > 0) return _noPrevent;
        const a = h.v(P1.a);
        if (a === "[object Object]") return "Daftarda hali <code>[object Object]</code> turibdi. Obyektni <code>JSON.stringify</code> bilan matnga aylantiring.";
        const v = h.v(P1.raw);
        if (v !== "Ali|13") return "Daftardagi talabani <code>JSON.parse</code> qilganda <code>Ali|13</code> (ism|yosh) chiqishi kerak, hozir: <code>" + _show(v) + "</code>.";
        return true;
      }
    },
    {
      id: "hisoblagich",
      title: "Eslab qoladigan hisoblagich",
      text: `<p><code>#son</code> da son ko'rinadi, <code>#plus</code> tugmasi bosilganda 1 ga oshadi. Son <code>son</code> kaliti bilan daftarga saqlansin va sahifa ochilganda daftardan olinsin (daftarda <code>son</code> = 5 turibdi). Eslatma: daftardan matn keladi!</p>`,
      expect: "boshida 5  |  bosilsa 6 (daftarda \"6\")  |  yana ikki marta bosilsa 8",
      starter: MODEL({ "#son": { tag: "p" }, "#plus": { tag: "button" } }, { son: 5 }) + `const son = document.querySelector("#son");\nconst plus = document.querySelector("#plus");\n`,
      vars: [P2.init, P2.a, P2.b],
      hint: `<p>Boshida: <code>let n = Number(localStorage.getItem("son")) || 0;</code> va <code>son.textContent = n;</code>. Tugmada: <code>n++</code>, matnni yangilang, <code>localStorage.setItem("son", n)</code>.</p>`,
      check(h){
        if (h.v(P2.init) !== "5 / 5") return "Sahifa ochilganda <code>#son</code> da daftardagi <code>5</code> ko'rinishi kerak (daftar: <code>5</code>). Hozir: <code>" + _show(h.v(P2.init)) + "</code> (ekran / daftar).";
        if (h.v(P2.a) !== "6 / 6") return "Bir marta bosilsa ekran va daftarda <code>6</code> bo'lishi kerak. Hozir: <code>" + _show(h.v(P2.a)) + "</code> (ekran / daftar). <code>Number()</code> ishlatdingizmi? (<code>\"5\" + 1</code> → <code>\"51\"</code>).";
        if (h.v(P2.b) !== "8 / 8") return "Yana ikki marta bosilgach <code>8</code> bo'lishi kerak. Hozir: <code>" + _show(h.v(P2.b)) + "</code>.";
        return true;
      }
    },
    {
      id: "mavzu",
      title: "Tungi rejim eslab qolinadi",
      text: `<p><code>#tugma</code> bosilganda <code>#sahifa</code> elementida <code>qorongi</code> sinfi almashadi (bor bo'lsa olinadi, yo'q bo'lsa qo'shiladi — <code>classList.toggle</code>). Tanlov daftarga <code>mavzu</code> kaliti bilan saqlansin: <code>qorongi</code> yoki <code>yorug</code>. Sahifa ochilganda daftarda <code>qorongi</code> turgan bo'lsa, sinf darhol qo'shilsin (daftarda <code>mavzu</code> = <code>qorongi</code> turibdi).</p>`,
      expect: "boshida qorongi sinfi bor  |  bosilsa: sinf yo'q, daftar yorug  |  yana bosilsa: sinf bor, daftar qorongi",
      starter: MODEL({ "#sahifa": { tag: "div" }, "#tugma": { tag: "button" } }, { mavzu: "qorongi" }) + `const sahifa = document.querySelector("#sahifa");\nconst tugma = document.querySelector("#tugma");\n`,
      vars: [P3.init, P3.a, P3.b],
      hint: `<p>Boshida: <code>if (localStorage.getItem("mavzu") === "qorongi") { sahifa.classList.add("qorongi"); }</code>. Tugmada <code>toggle</code> qiling, keyin <code>sahifa.classList.contains("qorongi")</code> ga qarab <code>setItem</code>.</p>`,
      check(h){
        if (h.v(P3.init) !== "qorongi") return "Daftarda <code>mavzu</code> = <code>qorongi</code> bo'lgani uchun sahifa ochilganda <code>#sahifa</code> da <code>qorongi</code> sinfi bo'lishi kerak. Hozir: <code>" + _show(h.v(P3.init)) + "</code>.";
        if (h.v(P3.a) !== " / yorug") return "Bir marta bosilgach sinf olib tashlanishi va daftarda <code>yorug</code> yozilishi kerak. Hozir: <code>" + _show(h.v(P3.a)) + "</code> (sinflar / daftar).";
        if (h.v(P3.b) !== "qorongi / qorongi") return "Yana bosilgach sinf qaytishi va daftarda <code>qorongi</code> bo'lishi kerak. Hozir: <code>" + _show(h.v(P3.b)) + "</code>.";
        return true;
      }
    },
    {
      id: "savat",
      title: "Savat hisobi",
      text: `<p>Savat daftarda <code>savat</code> kaliti ostida JSON massiv ko'rinishida turadi: <code>[{nom, narx}, ...]</code>. Ikkita funksiya yozing:</p><ul><li><code>jami()</code> — savatdagi narxlar yig'indisini qaytaradi (savat bo'sh/yo'q bo'lsa <code>0</code>)</li><li><code>qosh(nom, narx)</code> — savatga yangi mahsulot qo'shib, daftarga qayta saqlaydi</li></ul>`,
      expect: "bo'sh savat: jami() → 0  |  [Non 5000, Sut 8000]: 13000  |  qosh(\"Choy\", 12000) → 3 ta mahsulot, jami 25000",
      starter: MODEL() + `function jami() {\n  // shu yerga yozing\n}\nfunction qosh(nom, narx) {\n  // shu yerga yozing\n}\n`,
      vars: [P4.a, P4.b, P4.c],
      hint: `<p>Ikkala funksiya boshida: <code>const savat = JSON.parse(localStorage.getItem("savat")) || [];</code>. <code>jami</code> da sikl yoki <code>reduce</code>; <code>qosh</code> da <code>push</code> va <code>setItem("savat", JSON.stringify(savat))</code>.</p>`,
      check(h){
        if (h.v(P4.a) !== 0) return "Daftar bo'sh bo'lganda <code>jami()</code> <code>0</code> qaytarishi kerak, hozir: <code>" + _show(h.v(P4.a)) + "</code>. <code>|| []</code> qo'shdingizmi?";
        if (h.v(P4.b) !== 13000) return "Savatda Non (5000) va Sut (8000) bor: <code>jami()</code> <code>13000</code> bo'lishi kerak, hozir: <code>" + _show(h.v(P4.b)) + "</code>.";
        if (h.v(P4.c) !== "3|25000") return "<code>qosh(\"Choy\", 12000)</code> dan keyin daftarda 3 ta mahsulot va jami 25000 bo'lishi kerak (<code>3|25000</code>). Hozir: <code>" + _show(h.v(P4.c)) + "</code>. <code>setItem</code> bilan qayta saqladingizmi?";
        return true;
      }
    },
    {
      id: "salom",
      title: "Meni eslaydigan sahifa",
      text: `<p>Forma (<code>#forma</code>) ism so'raydi. Yuborilganda (<code>preventDefault</code>!) ism (<code>trim</code>) bo'sh bo'lmasa daftarga <code>ism</code> kaliti bilan saqlansin va <code>#salom</code> da <code>Salom, Ali!</code> chiqsin. Ism bo'sh bo'lsa hech narsa o'zgarmasin. Sahifa ochilganda daftarda ism bo'lsa <code>Salom, Vali!</code> ko'rinsin, bo'lmasa <code>Salom, mehmon!</code> (daftarda <code>ism</code> = <code>Vali</code> turibdi).</p>`,
      expect: "boshida Salom, Vali!  |  \"  Ali \" → Salom, Ali!, daftarda Ali  |  \"   \" → o'zgarmaydi",
      starter: MODEL({ "#forma": { tag: "form" }, "#ism": { tag: "input" }, "#salom": { tag: "p" } }, { ism: "Vali" }) + `const forma = document.querySelector("#forma");\nconst ism = document.querySelector("#ism");\nconst salom = document.querySelector("#salom");\n`,
      vars: [P5.init, P5.a, P5.b, P5.r],
      hint: `<p>Boshida: <code>const eski = localStorage.getItem("ism") || "mehmon";</code> va salomni shundan yasang. Submit ichida <code>trim()</code>, bo'sh bo'lsa <code>return</code>.</p>`,
      check(h){
        if (h.v(P5.r) > 0) return _noPrevent;
        if (h.v(P5.init) !== "Salom, Vali! / Vali") return "Sahifa ochilganda daftardagi ism ko'rinishi kerak: <code>Salom, Vali!</code>. Hozir: <code>" + _show(h.v(P5.init)) + "</code> (salom / daftar).";
        if (h.v(P5.a) !== "Salom, Ali! / Ali") return "<code>\"  Ali \"</code> yuborilsa salom <code>Salom, Ali!</code>, daftarda <code>Ali</code> (probelsiz). Hozir: <code>" + _show(h.v(P5.a)) + "</code>.";
        if (h.v(P5.b) !== "Salom, Ali! / Ali") return "Bo'sh ism yuborilsa hech narsa o'zgarmasligi kerak. Hozir: <code>" + _show(h.v(P5.b)) + "</code>.";
        return true;
      }
    },
    {
      id: "tashrif",
      title: "Tashriflar hisoblagichi",
      text: `<p>Sahifa har ochilganda tashrif soni 1 ga oshadi. Daftarda <code>tashrif</code> kaliti bor (u yerda <code>3</code>). Kod ishga tushganda: daftardan sonni o'qing, 1 ga oshiring, daftarga qayta yozing va <code>#tashrif</code> ga <code>Tashrif: 4</code> ko'rinishida chiqaring. Agar daftarda yozuv bo'lmasa, 0 dan boshlansin (lekin bu masalada yozuv bor).</p>`,
      expect: "Tashrif: 4  |  daftarda tashrif = 4",
      starter: MODEL({ "#tashrif": { tag: "p" } }, { tashrif: 3 }) + `const tashrif = document.querySelector("#tashrif");\n`,
      vars: [P6.init, P6.ls],
      hint: `<p><code>let n = Number(localStorage.getItem("tashrif")) || 0;</code>, keyin <code>n++</code>, <code>setItem</code>, va <code>tashrif.textContent = "Tashrif: " + n;</code>.</p>`,
      check(h){
        if (h.v(P6.ls) === "31") return "Daftarda <code>31</code> bo'lib qoldi: matn + 1 yopishdi. <code>Number()</code> ishlating.";
        if (h.v(P6.ls) !== "4") return "Daftarda <code>tashrif</code> = <code>4</code> bo'lishi kerak, hozir: <code>" + _show(h.v(P6.ls)) + "</code>. Yangi sonni <code>setItem</code> bilan yozdingizmi?";
        if (h.v(P6.init) !== "Tashrif: 4") return "<code>#tashrif</code> da <code>Tashrif: 4</code> ko'rinishi kerak, hozir: <code>" + _show(h.v(P6.init)) + "</code>.";
        return true;
      }
    }
  ]
};
