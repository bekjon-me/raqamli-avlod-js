// Laboratoriya dvigateli kodni DOM'siz muhitda ishga tushiradi, shuning uchun har bir masalada kichik
// "sahifa modeli" beriladi: soxta document (forma, input, xabar...) va yordamchilar (yuborish, yozish).
const MODEL_FN = function (els) {
  let reloads = 0;
  const mk = (tag, text, cls) => {
    const e = { tagName: String(tag).toUpperCase(), _t: text || "", value: "", style: {}, children: [], parentElement: null, _h: {}, _cls: (cls || []).slice(),
      get textContent() { return this._t; },
      set textContent(v) { this._t = String(v); this.children.forEach(c => { c.parentElement = null; }); this.children = []; },
      addEventListener(t, f) { if (typeof f === "function") (this._h[t] = this._h[t] || []).push(f); },
      append(...n) { n.forEach(x => { if (x.parentElement) x.remove(); x.parentElement = this; this.children.push(x); }); },
      remove() { const p = this.parentElement; if (p) { p.children.splice(p.children.indexOf(this), 1); this.parentElement = null; } } };
    const l = e._cls;
    e.classList = { add: (...c) => c.forEach(k => { if (!l.includes(k)) l.push(k); }), remove: (...c) => c.forEach(k => { const i = l.indexOf(k); if (i >= 0) l.splice(i, 1); }),
      contains: k => l.includes(k), toggle: k => { const i = l.indexOf(k); if (i >= 0) { l.splice(i, 1); return false; } l.push(k); return true; } };
    return e;
  };
  const reg = {}, body = mk("body");
  Object.entries(els).forEach(([s, d]) => { const e = mk(d.tag || "div", d.text, d.cls); if (d.value !== undefined) e.value = d.value; reg[s] = e; body.append(e); });
  const fire = (e, t, ev) => { (e._h[t] || []).slice().forEach(f => f(ev)); };
  return {
    document: { body, createElement: t => mk(t), querySelector: s => reg[s] || null },
    yubor: s => { const e = reg[s]; const ev = { type: "submit", target: e, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; } }; fire(e, "submit", ev); if (!ev.defaultPrevented) reloads++; },
    bos: s => fire(reg[s], "click", { type: "click", target: reg[s], preventDefault() {} }),
    yoz: (s, v) => { reg[s].value = v; fire(reg[s], "input", { type: "input", target: reg[s] }); },
    yuklandi: () => reloads,
    nima: s => reg[s].children.map(c => c.textContent).join("|"),
    sinf: s => reg[s]._cls.join(" ")
  };
};
const MODEL = (els) => "// ===== Sahifa modeli (tegmang) =====\n" +
  "const __M = (" + MODEL_FN.toString() + ")(" + JSON.stringify(els) + ");\n" +
  "const document = __M.document, __yubor = __M.yubor, __bos = __M.bos, __yoz = __M.yoz, __yuklandi = __M.yuklandi, __nima = __M.nima, __sinf = __M.sinf;\n" +
  "// ===== Shu yerdan pastga yozing =====\n";
const _Q = (s) => "document.querySelector(" + JSON.stringify(s) + ")";
const _S = (s) => "__yubor(" + JSON.stringify(s) + ")";                 // formani yuborish
const _B = (s) => "__bos(" + JSON.stringify(s) + ")";
const _Y = (s, v) => "__yoz(" + JSON.stringify(s) + ", " + JSON.stringify(v) + ")";   // inputga yozish
const _C = (...a) => "(" + a.join(", ") + ")";                          // ketma-ket bajarib, oxirgisini qaytaradi
const _K = (expr, k) => expr + "/*" + k + "*/";                          // bir xil ifodalar to'qnashmasligi uchun belgi
const _T = (s) => _Q(s) + ".textContent";
const _V = (s) => _Q(s) + ".value";
const _N = (s) => "__nima(" + JSON.stringify(s) + ")";
const _SN = (s) => "__sinf(" + JSON.stringify(s) + ")";
const _R = "__yuklandi()";

// ---- Probalar ----
const _noPrevent = "<code>event.preventDefault()</code> yo'q: sahifa yangilanib ketdi (forma yuborilganda brauzer sahifani qayta yuklaydi).";
const P1 = { a: _C(_S("#forma"), _T("#xabar")), b: _C(_Y("#ism", "Ali"), _S("#forma"), _K(_T("#xabar"), "b")), r: _R };
const P2 = { a: _C(_Y("#ism", "Al"), _S("#forma"), _T("#xabar")), b: _C(_Y("#ism", "Ali"), _S("#forma"), _K(_T("#xabar"), "b")), c: _C(_Y("#ism", "  A  "), _S("#forma"), _K(_T("#xabar"), "c")), r: _R };
const P3 = ["abc", "-3", "5", "7", "17", "18", "30"].map((v, i) => _C(_Y("#yosh", v), _S("#forma"), _K(_T("#xabar"), "p" + i)));
const _XL = _N("#royxat") + " + ' / ' + " + _T("#xabar");
const P4 = {
  a: _C(_Y("#nom", "Non"), _Y("#soni", "3"), _S("#forma"), _K(_XL, "a")),
  b: _C(_Y("#nom", "   "), _Y("#soni", "2"), _S("#forma"), _K(_XL, "b")),
  c: _C(_Y("#nom", "Sut"), _Y("#soni", "abc"), _S("#forma"), _K(_XL, "c")),
  d: _C(_Y("#nom", "Sut"), _Y("#soni", "0"), _S("#forma"), _K(_XL, "d")),
  e: _C(_Y("#nom", "Sut"), _Y("#soni", "12"), _S("#forma"), _K(_XL, "e")),
  r: _R
};
const _XH = _T("#hisob") + " + '|' + " + _SN("#hisob");
const P5 = { init: _XH, a: _C(_Y("#izoh", "Salom"), _K(_XH, "a")), b: _C(_Y("#izoh", "a".repeat(20)), _K(_XH, "b")), c: _C(_Y("#izoh", "a".repeat(21)), _K(_XH, "c")), d: _C(_Y("#izoh", "Salom"), _K(_XH, "d")) };
const _XG = _T("#xabar") + " + '|' + " + _SN("#xabar");
const P6 = {
  a: _C(_Y("#login", "admin"), _Y("#parol", "1234"), _S("#forma"), _K(_XG, "a")),
  b: _C(_Y("#login", "admin"), _Y("#parol", "0000"), _S("#forma"), _K(_XG, "b")),
  c: _C(_Y("#login", "   "), _Y("#parol", "1234"), _S("#forma"), _K(_XG, "c")),
  d: _C(_Y("#login", "  admin "), _Y("#parol", "1234"), _S("#forma"), _K(_XG, "d")),
  r: _R
};
const _H = (els, code) => MODEL(els) + code;
const _E = (code, els) => code;

window.LAB = {
  mode: "uyga-vazifa",
  storageKey: "rajs-d19-uv-v1",
  pageTitle: "JS Uyga vazifa · 19-dars",
  eyebrow: "19-dars · Uyga vazifa",
  title: "Formalar va validatsiya",
  reportTitle: "JavaScript · 19-dars uyga vazifasi",
  intro: "Avval testni yeching (har bir savolga bitta urinish), keyin 6 ta masalani bajaring. Masalalarda haqiqiy sahifa o'rniga kichik <b>sahifa modeli</b> beriladi (kod boshidagi <code>// Sahifa modeli</code>, unga tegmang): tekshirish paytida u inputga matn yozadi va formani \"yuboradi\". Oxirida <b>Natija va yuborish</b> bo'limida natijani nusxalab, o'qituvchiga Telegram orqali yuboring.",
  quiz: [
    { q: "Qaysi hodisa tugma bosilganda ham, inputda <code>Enter</code> bosilganda ham ishlaydi?",
      options: ["tugmadagi <code>click</code>","formadagi <code>submit</code>","inputdagi <code>change</code>","<code>window</code> dagi <code>load</code>"], answer: 1,
      explain: "<code>submit</code> formaning o'zida bo'ladi va ikkala holatda ham ishlaydi. Tugmaga <code>click</code> qo'ysak, <code>Enter</code> bosilganda tekshiruv ishlamay qolishi mumkin." },
    { q: "Forma yuborilganda sahifa yangilanib ketmasligi uchun nima yoziladi?",
      options: ["<code>event.stop()</code>","<code>forma.reset()</code>","<code>return true</code>","<code>event.preventDefault()</code>"], answer: 3,
      explain: "<code>preventDefault()</code> — \"odatiy ishni to'xtat\". Forma uchun odatiy ish — sahifani qayta yuklash." },
    { q: "Foydalanuvchi inputga <code>12</code> yozdi. <code>typeof input.value</code> nima beradi?",
      options: ["<code>\"string\"</code>","<code>\"number\"</code>","<code>\"boolean\"</code>","<code>\"undefined\"</code>"], answer: 0,
      explain: "<code>value</code> doim matn. Son kerak bo'lsa: <code>Number(input.value)</code>." },
    { q: "<code>\"   \".trim() === \"\"</code> natijasi qanday?",
      options: ["<code>false</code>","xato chiqadi","<code>undefined</code>","<code>true</code>"], answer: 3,
      explain: "<code>trim()</code> chetdagi probellarni qirqadi. Faqat probeldan iborat matn bo'sh matnga aylanadi." },
    { q: "Bu kodning natijasi nima?", code: "console.log(\"9\" < \"18\");",
      options: ["<code>true</code>","<code>NaN</code>","xato","<code>false</code>"], answer: 3,
      explain: "Ikkalasi matn, shuning uchun harfma-harf solishtiriladi: <code>\"9\"</code> <code>\"1\"</code> dan keyin keladi. Sonlarni solishtirish uchun <code>Number()</code> kerak." },
    { q: "Tugma bosilganda tekshiruv ishlaydi, lekin inputda <code>Enter</code> bosilganda ishlamaydi. Sabab?", code: "tugma.addEventListener(\"click\", () => {\n  // tekshiruv\n});",
      options: ["<code>Enter</code> hech qachon forma yubormaydi","hodisa tugmaga qo'yilgan; uni formaga <code>submit</code> qilib qo'yish kerak","<code>click</code> noto'g'ri yozilgan","<code>const</code> o'rniga <code>let</code> kerak"], answer: 1,
      explain: "Hodisa tugmaga qo'yilgan, <code>Enter</code> esa formani yuboradi. Doim <code>forma.addEventListener(\"submit\", ...)</code> ishlating." },
    { q: "<code>isNaN(Number(\"abc\"))</code> nima beradi?",
      options: ["<code>false</code>","<code>\"abc\"</code>","<code>true</code>","<code>0</code>"], answer: 2,
      explain: "<code>Number(\"abc\")</code> — <code>NaN</code> (son emas). <code>isNaN(NaN)</code> — <code>true</code>." },
    { q: "Xato xabarini foydalanuvchiga qayerda ko'rsatish to'g'ri?",
      options: ["<code>console.log</code> da","faqat <code>alert</code> orqali, boshqa yo'li yo'q","sahifada, masalan <code>xabar.textContent</code> orqali","umuman ko'rsatmaymiz"], answer: 2,
      explain: "Foydalanuvchi konsolni ochmaydi. Xabar sahifada bo'lishi kerak, rang bilan (<code>classList</code>) ajratsak yanada yaxshi." },
    { q: "<code>\"ali.com\".includes(\"@\")</code> nima beradi?",
      options: ["<code>false</code>","<code>true</code>","<code>-1</code>","xato"], answer: 0,
      explain: "<code>includes</code> matnda qism bormi-yo'qmi deb so'raydi va <code>true</code> yoki <code>false</code> qaytaradi. <code>@</code> yo'q — <code>false</code>." },
    { q: "Brauzerdagi (JS bilan) tekshiruv yetarlimi?",
      options: ["Ha, boshqa tekshiruv kerak emas","Ha, chunki foydalanuvchi JS'ni o'zgartira olmaydi","Yo'q — u qulaylik uchun; haqiqiy tekshiruv serverda ham bo'lishi kerak","Yo'q, chunki JS xato tekshiradi"], answer: 2,
      explain: "Brauzerdagi kodni foydalanuvchi aylanib o'tishi mumkin. Shuning uchun u faqat \"birinchi eshik\"; asosiy tekshiruv serverda ham bo'ladi." }
  ],
  tasks: [
    {
      id: "xato-prevent",
      title: "Xatoni top: sahifa yangilanadi",
      text: `<p>Forma yuborilganda <code>#xabar</code> ga <code>Salom, Ali!</code> chiqishi kerak (ism o'rnida yozilgan matn). Lekin xabar bir lahza ko'rinib, yo'qolib qolyapti. Xatoni toping va tuzating (kodni qayta yozmang — faqat xatoni to'g'rilang).</p>`,
      expect: "Ali → Salom, Ali!, sahifa yangilanmaydi",
      starter: MODEL({ "#forma": { tag: "form" }, "#ism": { tag: "input" }, "#xabar": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst ism = document.querySelector("#ism");\nconst xabar = document.querySelector("#xabar");\nforma.addEventListener("submit", (event) => {\n  xabar.textContent = "Salom, " + ism.value + "!";\n});\n`,
      vars: [P1.a, P1.b, P1.r],
      hint: `<p>Brauzer forma yuborilgach nima qiladi? Uni to'xtatuvchi metod <code>event</code> obyektida bor.</p>`,
      check(h){
        if (h.v(P1.r) > 0) return _noPrevent;
        const b = h.v(P1.b);
        if (b !== "Salom, Ali!") return "\"Ali\" yozilganda kutilgan: <code>Salom, Ali!</code>, hozir: <code>" + b + "</code>.";
        return true;
      }
    },
    {
      id: "qisqa-ism",
      title: "Qisqa ism",
      text: `<p>Ism (probellarsiz) kamida <b>3 ta harf</b> bo'lsin. Forma yuborilganda: qisqa bo'lsa <code>#xabar</code> ga <code>Ism juda qisqa</code>, aks holda <code>Ism qabul qilindi</code>.</p>`,
      expect: "Al → Ism juda qisqa  |  Ali → Ism qabul qilindi  |  \"  A  \" → Ism juda qisqa",
      starter: MODEL({ "#forma": { tag: "form" }, "#ism": { tag: "input" }, "#xabar": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst ism = document.querySelector("#ism");\nconst xabar = document.querySelector("#xabar");\n`,
      vars: [P2.a, P2.b, P2.c, P2.r],
      hint: `<p>Avval <code>const toza = ism.value.trim();</code>, keyin <code>toza.length</code> ni tekshiring. Hammasini <code>submit</code> handleri ichiga yozing, birinchi qator <code>preventDefault</code>.</p>`,
      check(h){
        if (h.v(P2.r) > 0) return _noPrevent;
        if (h.v(P2.a) !== "Ism juda qisqa") return "<code>Al</code> (2 harf) qisqa: kutilgan <code>Ism juda qisqa</code>, hozir: <code>" + (h.v(P2.a) === "" ? "bo'sh" : h.v(P2.a)) + "</code>.";
        if (h.v(P2.b) !== "Ism qabul qilindi") return "<code>Ali</code> (3 harf) yetarli: kutilgan <code>Ism qabul qilindi</code>, hozir: <code>" + h.v(P2.b) + "</code>.";
        if (h.v(P2.c) !== "Ism juda qisqa") return "<code>\"  A  \"</code> da probellarni hisobga olmaganda 1 harf bor — <code>trim()</code> ishlating.";
        return true;
      }
    },
    {
      id: "chipta",
      title: "Chipta narxi",
      text: `<p><code>#yosh</code> dan yoshni o'qing (<code>Number</code> bilan). Forma yuborilganda <code>#xabar</code> ga yozing:</p><ul><li>son bo'lmasa yoki 0 dan kichik bo'lsa: <code>Yoshni to'g'ri yozing</code></li><li>7 dan kichik (0–6): <code>Bepul</code></li><li>7 dan 17 gacha: <code>Narx: 10000 so'm</code></li><li>18 va undan katta: <code>Narx: 20000 so'm</code></li></ul>`,
      expect: "abc, -3 → Yoshni to'g'ri yozing  |  5 → Bepul  |  7, 17 → 10000  |  18, 30 → 20000",
      starter: MODEL({ "#forma": { tag: "form" }, "#yosh": { tag: "input" }, "#xabar": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst yosh = document.querySelector("#yosh");\nconst xabar = document.querySelector("#xabar");\n`,
      vars: P3,
      hint: `<p><code>const n = Number(yosh.value);</code> Keyin <code>if (isNaN(n) || n &lt; 0) {...} else if (n &lt; 7) {...} else if (n &lt; 18) {...} else {...}</code></p>`,
      check(h){
        const T = "Yoshni to'g'ri yozing", F = "Bepul", A = "Narx: 10000 so'm", B = "Narx: 20000 so'm";
        const exp = [T, T, F, A, A, B, B], nom = ["abc", "-3", "5", "7", "17", "18", "30"];
        for (let i = 0; i < exp.length; i++) {
          const g = h.v(P3[i]);
          if (g !== exp[i]) return "<code>" + nom[i] + "</code> kiritilganda kutilgan: <code>" + exp[i] + "</code>, hozir: <code>" + (g === "" || g === undefined ? "bo'sh" : g) + "</code>.";
        }
        return true;
      }
    },
    {
      id: "savat",
      title: "Savatga qo'shish formasi",
      text: `<p>Ikki maydon: <code>#nom</code> va <code>#soni</code>. Forma yuborilganda:</p><ul><li>nom bo'sh (trim) bo'lsa yoki soni son bo'lmasa yoki 1 dan kichik bo'lsa — <code>#xabar</code> ga <code>Ma'lumot noto'g'ri</code>, ro'yxatga hech narsa qo'shilmasin</li><li>aks holda <code>#royxat</code> ga <code>li</code> qo'shing: <code>Non x 3</code> (nom, bo'sh joy, <code>x</code>, bo'sh joy, soni) va <code>#xabar</code> ga <code>Qo'shildi</code></li></ul>`,
      expect: "Non,3 → \"Non x 3\", Qo'shildi  |  bo'sh nom, abc, 0 → Ma'lumot noto'g'ri  |  Sut,12 → Non x 3|Sut x 12",
      starter: MODEL({ "#forma": { tag: "form" }, "#nom": { tag: "input" }, "#soni": { tag: "input" }, "#royxat": { tag: "ul" }, "#xabar": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst nom = document.querySelector("#nom");\nconst soni = document.querySelector("#soni");\nconst royxat = document.querySelector("#royxat");\nconst xabar = document.querySelector("#xabar");\n`,
      vars: [P4.a, P4.b, P4.c, P4.d, P4.e, P4.r],
      hint: `<p><code>const n = Number(soni.value);</code> Xato sharti: <code>nom.value.trim() === "" || isNaN(n) || n &lt; 1</code>. Xato bo'lsa <code>xabar</code> ni yozib, <code>return</code> qiling yoki <code>else</code> ishlating.</p>`,
      check(h){
        if (h.v(P4.r) > 0) return _noPrevent;
        const a = h.v(P4.a), b = h.v(P4.b), c = h.v(P4.c), d = h.v(P4.d), e = h.v(P4.e);
        if (a !== "Non x 3 / Qo'shildi") return "<code>Non</code> va <code>3</code> uchun kutilgan: <code>Non x 3 / Qo'shildi</code> (ro'yxat / xabar), hozir: <code>" + a + "</code>.";
        if (b !== "Non x 3 / Ma'lumot noto'g'ri") return "Bo'sh nom uchun ro'yxat o'zgarmasin va xabar <code>Ma'lumot noto'g'ri</code> bo'lsin. Hozir: <code>" + b + "</code>.";
        if (c !== "Non x 3 / Ma'lumot noto'g'ri") return "Soni <code>abc</code> bo'lsa qo'shilmasin. Hozir: <code>" + c + "</code>.";
        if (d !== "Non x 3 / Ma'lumot noto'g'ri") return "Soni <code>0</code> (1 dan kichik) bo'lsa qo'shilmasin. Hozir: <code>" + d + "</code>.";
        if (e !== "Non x 3|Sut x 12 / Qo'shildi") return "To'g'ri ma'lumotdan keyin xabar <code>Qo'shildi</code> bo'lishi va ro'yxatda ikkita element turishi kerak. Hozir: <code>" + e + "</code>.";
        return true;
      }
    },
    {
      id: "izoh",
      title: "Belgilar hisoblagichi",
      text: `<p>Bu yerda <code>submit</code> yo'q: izoh yozilgan sari (<code>input</code> hodisasi) <code>#hisob</code> da <code>5 / 20</code> ko'rinishida belgilar soni chiqsin. 20 dan oshsa <code>#hisob</code> ga <code>qizil</code> class qo'shilsin, 20 yoki kam bo'lsa — olib tashlansin. Sahifa ochilganda <code>#hisob</code> matni <code>0 / 20</code> bo'lsin.</p>`,
      expect: "boshida 0 / 20  |  Salom → 5 / 20  |  21 ta harf → 21 / 20 + .qizil  |  yana Salom → 5 / 20, class yo'q",
      starter: MODEL({ "#izoh": { tag: "input" }, "#hisob": { tag: "p", text: "0 / 20" } }) + `const izoh = document.querySelector("#izoh");\nconst hisob = document.querySelector("#hisob");\n`,
      vars: [P5.init, P5.a, P5.b, P5.c, P5.d],
      hint: `<p><code>izoh.addEventListener("input", () => { ... });</code> ichida: <code>hisob.textContent = izoh.value.length + " / 20";</code>, keyin <code>if (izoh.value.length &gt; 20) classList.add(...) else classList.remove(...)</code>.</p>`,
      check(h){
        if (h.v(P5.init) !== "0 / 20|") return "Sahifa ochilganda <code>#hisob</code> da <code>0 / 20</code> turishi kerak (kod uni o'zgartirmasin). Hozir: <code>" + h.v(P5.init) + "</code>.";
        if (h.v(P5.a) !== "5 / 20|") return "<code>Salom</code> yozilganda kutilgan: <code>5 / 20</code> va class yo'q. Hozir: <code>" + h.v(P5.a) + "</code> (matn|class).";
        if (h.v(P5.b) !== "20 / 20|") return "Aynan 20 ta belgi hali ruxsat etilgan: <code>20 / 20</code> va class yo'q. Hozir: <code>" + h.v(P5.b) + "</code>.";
        if (h.v(P5.c) !== "21 / 20|qizil") return "21 ta belgida kutilgan: <code>21 / 20</code> va <code>qizil</code> class. Hozir: <code>" + h.v(P5.c) + "</code>.";
        if (h.v(P5.d) !== "5 / 20|") return "Yana qisqartirilganda <code>qizil</code> class olib tashlanishi kerak. Hozir: <code>" + h.v(P5.d) + "</code>.";
        return true;
      }
    },
    {
      id: "login",
      title: "Kirish formasi",
      text: `<p>To'g'ri login — <code>admin</code>, parol — <code>1234</code>. Forma yuborilganda <code>#xabar</code> ga:</p><ul><li>login bo'sh (trim) bo'lsa: <code>Loginni yozing</code>, class <code>xato</code></li><li>login va parol to'g'ri bo'lsa (login atrofidagi probellar hisobga olinmasin): <code>Xush kelibsiz, admin!</code>, class <code>ok</code></li><li>aks holda: <code>Login yoki parol xato</code>, class <code>xato</code></li></ul><p>Har safar xabarda faqat bitta class bo'lsin.</p>`,
      expect: "admin+1234 → Xush kelibsiz, admin! .ok  |  admin+0000 → Login yoki parol xato .xato  |  bo'sh → Loginni yozing .xato",
      starter: MODEL({ "#forma": { tag: "form" }, "#login": { tag: "input" }, "#parol": { tag: "input" }, "#xabar": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst login = document.querySelector("#login");\nconst parol = document.querySelector("#parol");\nconst xabar = document.querySelector("#xabar");\n`,
      vars: [P6.a, P6.b, P6.c, P6.d, P6.r],
      hint: `<p>Tartib: avval bo'sh loginni tekshiring (<code>if</code>), keyin <code>else if (login.value.trim() === "admin" &amp;&amp; parol.value === "1234")</code>, oxirida <code>else</code>. Har tarmoqda matn va classni qo'ying, eskisini olib tashlang.</p>`,
      check(h){
        if (h.v(P6.r) > 0) return _noPrevent;
        const a = h.v(P6.a), b = h.v(P6.b), c = h.v(P6.c), d = h.v(P6.d);
        if (a !== "Xush kelibsiz, admin!|ok") return "To'g'ri login/parol uchun kutilgan: <code>Xush kelibsiz, admin!</code> + class <code>ok</code>. Hozir: <code>" + a + "</code> (matn|class).";
        if (b !== "Login yoki parol xato|xato") return "Noto'g'ri parol uchun kutilgan: <code>Login yoki parol xato</code> + faqat <code>xato</code> class. Hozir: <code>" + b + "</code>.";
        if (c !== "Loginni yozing|xato") return "Bo'sh login uchun kutilgan: <code>Loginni yozing</code> + <code>xato</code> class. Hozir: <code>" + c + "</code>.";
        if (d !== "Xush kelibsiz, admin!|ok") return "<code>\"  admin \"</code> (atrofida probel) ham to'g'ri hisoblansin va faqat <code>ok</code> class qolsin. Hozir: <code>" + d + "</code>.";
        return true;
      }
    }
  ]
};
