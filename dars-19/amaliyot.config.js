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

// ---- Probalar (tartib muhim — holat to'planib boradi) ----
const _F = { "#forma": { tag: "form" } };
const _XM = { "#xabar": { tag: "p" } };
const P1 = { a: _C(_S("#forma"), _T("#xabar")), r: _R };
const P2 = { a: _C(_Y("#ism", "Ali"), _S("#forma"), _T("#salom")), b: _C(_Y("#ism", "Vali"), _S("#forma"), _K(_T("#salom"), "b")), r: _R };
const P3 = { a: _C(_Y("#ism", "Ali"), _S("#forma"), _T("#xabar")), b: _C(_Y("#ism", ""), _S("#forma"), _K(_T("#xabar"), "b")), c: _C(_Y("#ism", "   "), _S("#forma"), _K(_T("#xabar"), "c")), r: _R };
const P4 = { a: _C(_Y("#parol", "12345"), _S("#forma"), _T("#xabar")), b: _C(_Y("#parol", "123456"), _S("#forma"), _K(_T("#xabar"), "b")), c: _C(_Y("#parol", ""), _S("#forma"), _K(_T("#xabar"), "c")), r: _R };
const P5 = { a: _C(_Y("#email", "ali@mail.com"), _S("#forma"), _T("#xabar")), b: _C(_Y("#email", "ali.mail.com"), _S("#forma"), _K(_T("#xabar"), "b")), c: _C(_Y("#email", "ali@mail"), _S("#forma"), _K(_T("#xabar"), "c")), r: _R };
const P6 = ["15", "9", "abc", "100", "101", ""].map((v, i) => _C(_Y("#yosh", v), _S("#forma"), _K(_T("#xabar"), "y" + i)));
const _XS = _T("#xabar") + " + '|' + " + _SN("#xabar");
const P7 = { a: _C(_Y("#ism", ""), _S("#forma"), _K(_XS, "a")), b: _C(_Y("#ism", "Ali"), _S("#forma"), _K(_XS, "b")), c: _C(_Y("#ism", ""), _S("#forma"), _K(_XS, "c")) };
const _XN = _N("#xatolar") + " + ' / ' + " + _T("#natija");
const P8 = {
  a: _C(_Y("#ism", ""), _Y("#parol", "123"), _Y("#parol2", "12"), _S("#forma"), _K(_XN, "a")),
  b: _C(_Y("#ism", "Ali"), _Y("#parol", "123456"), _Y("#parol2", "123456"), _S("#forma"), _K(_XN, "b")),
  c: _C(_Y("#parol2", "1234567"), _S("#forma"), _K(_XN, "c")),
  d: _C(_Y("#parol2", "123456"), _S("#forma"), _K(_XN, "d")),
  r: _R
};
const _XR = _N("#royxat") + " + '@' + " + _V("#ism");
const P9 = {
  a: _C(_Y("#ism", "  ali "), _S("#forma"), _K(_XR, "a")),
  b: _C(_Y("#ism", "Vali"), _S("#forma"), _K(_XR, "b")),
  c: _C(_Y("#ism", "ali"), _S("#forma"), _K(_XR, "c")),
  d: _C(_Y("#ism", "   "), _S("#forma"), _K(_N("#royxat"), "d")),
  e: _C(_Y("#ism", "gulnora"), _S("#forma"), _K(_N("#royxat"), "e")),
  r: _R
};
const _noPrevent = "<code>event.preventDefault()</code> yo'q: sahifa yangilanib ketdi (forma yuborilganda brauzer sahifani qayta yuklaydi).";
const _st = (els, vars) => MODEL(els) + vars;
const _pre = (m, name) => "const " + name + " = document.querySelector(\"#" + name + "\");\n";

window.LAB = {
  mode: "amaliyot",
  storageKey: "rajs-d19-amaliyot-v1",
  pageTitle: "JS Laboratoriya · 19-dars",
  eyebrow: "19-dars · Amaliy mashg'ulot",
  title: "Formalar va validatsiya",
  intro: "Kodni yozing, <b>▶ Ishga tushirish</b> tugmasini bosing (yoki <code>Ctrl + Enter</code>). Natija to'g'ri bo'lsa, masala yashil bo'ladi. Ishlaringiz shu brauzerda saqlanib qoladi.<br><br><b>Eslatma:</b> laboratoriyada haqiqiy sahifa yo'q. Kod boshidagi <b>sahifa modeli</b> (<code>// Sahifa modeli</code>, unga tegmang) kichik soxta sahifa yasaydi: tekshirish paytida u inputga matn yozadi va formani \"yuboradi\" (tugmani bosadi), keyin xabar nima bo'lganini o'qiydi. Siz yozadigan kod esa haqiqiy <code>submit</code> / <code>preventDefault</code> / <code>value</code> kodining o'zi.",
  tasks: [
    {
      id: "yangilanma",
      title: "Sahifa yangilanmasin",
      text: `<p>Forma yuborilganda brauzer sahifani yangilab yuboradi. Handler ichida <code>event.preventDefault()</code> chaqiring va <code>#xabar</code> matnini <code>Qabul qilindi</code> qiling.</p>`,
      expect: "yuborilgach: xabar = Qabul qilindi, sahifa yangilanmaydi",
      starter: MODEL({ "#forma": { tag: "form" }, "#xabar": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst xabar = document.querySelector("#xabar");\nforma.addEventListener("submit", (event) => {\n  // shu yerga yozing\n});\n`,
      vars: [P1.a, P1.r],
      hint: `<p>Handlerning birinchi qatori: <code>event.preventDefault();</code>. Keyin <code>xabar.textContent = "...";</code></p>`,
      solution: MODEL({ "#forma": { tag: "form" }, "#xabar": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst xabar = document.querySelector("#xabar");\nforma.addEventListener("submit", (event) => {\n  event.preventDefault();\n  xabar.textContent = "Qabul qilindi";\n});\n`,
      check(h){
        if (h.v(P1.r) > 0) return _noPrevent;
        const t = h.v(P1.a);
        if (t !== "Qabul qilindi") return "Xabar <code>Qabul qilindi</code> bo'lishi kerak, hozir: <code>" + (t === "" ? "bo'sh" : t) + "</code>.";
        return true;
      },
      success: "preventDefault — forma bilan ishlashning birinchi qoidasi!"
    },
    {
      id: "salom",
      title: "Salom, Ali!",
      text: `<p><code>#ism</code> inputiga yozilgan matnni o'qing (<code>ism.value</code>) va forma yuborilganda <code>#salom</code> ga <code>Salom, Ali!</code> ko'rinishida chiqaring (ism o'rnida yozilgan matn). Sahifa yangilanmasin.</p>`,
      expect: "Ali → Salom, Ali!  |  Vali → Salom, Vali!",
      starter: MODEL({ "#forma": { tag: "form" }, "#ism": { tag: "input" }, "#salom": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst ism = document.querySelector("#ism");\nconst salom = document.querySelector("#salom");\nforma.addEventListener("submit", (event) => {\n  event.preventDefault();\n  // shu yerga yozing\n});\n`,
      vars: [P2.a, P2.b, P2.r],
      hint: `<p>Matnlarni <code>+</code> bilan ulang yoki template literal ishlating: <code>salom.textContent = "Salom, " + ism.value + "!";</code></p>`,
      solution: MODEL({ "#forma": { tag: "form" }, "#ism": { tag: "input" }, "#salom": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst ism = document.querySelector("#ism");\nconst salom = document.querySelector("#salom");\nforma.addEventListener("submit", (event) => {\n  event.preventDefault();\n  salom.textContent = "Salom, " + ism.value + "!";\n});\n`,
      check(h){
        if (h.v(P2.r) > 0) return _noPrevent;
        const a = h.v(P2.a), b = h.v(P2.b);
        if (a !== "Salom, Ali!") return "\"Ali\" yozilganda <code>Salom, Ali!</code> chiqishi kerak, hozir: <code>" + (a === "" ? "bo'sh" : a) + "</code>.";
        if (b !== "Salom, Vali!") return "Ism o'zgarsa, salom ham o'zgarishi kerak. \"Vali\" uchun kutilgan: <code>Salom, Vali!</code>, hozir: <code>" + b + "</code>. Ismni qo'lda yozib qo'ymang — <code>ism.value</code> dan oling.";
        return true;
      },
      success: "value — foydalanuvchi yozgan matn. Endi uni tekshira boshlaymiz."
    },
    {
      id: "bosh",
      title: "Bo'sh ismni tutamiz",
      text: `<p>Nazoratchi yozamiz. Forma yuborilganda: agar ism <b>bo'sh</b> bo'lsa (probellardan iborat bo'lsa ham) — <code>#xabar</code> ga <code>Ismni yozing!</code>; aks holda <code>Xush kelibsiz, Ali!</code> (ism o'rnida yozilgan matn).</p>`,
      expect: "Ali → Xush kelibsiz, Ali!  |  \"\" va \"   \" → Ismni yozing!",
      starter: MODEL({ "#forma": { tag: "form" }, "#ism": { tag: "input" }, "#xabar": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst ism = document.querySelector("#ism");\nconst xabar = document.querySelector("#xabar");\nforma.addEventListener("submit", (event) => {\n  event.preventDefault();\n  // shu yerga yozing\n});\n`,
      vars: [P3.a, P3.b, P3.c, P3.r],
      hint: `<p><code>if (ism.value.trim() === "") { ... } else { ... }</code>. <code>trim()</code> chetdagi probellarni qirqadi, shuning uchun <code>"   "</code> ham bo'sh bo'lib qoladi.</p>`,
      solution: MODEL({ "#forma": { tag: "form" }, "#ism": { tag: "input" }, "#xabar": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst ism = document.querySelector("#ism");\nconst xabar = document.querySelector("#xabar");\nforma.addEventListener("submit", (event) => {\n  event.preventDefault();\n  if (ism.value.trim() === "") {\n    xabar.textContent = "Ismni yozing!";\n  } else {\n    xabar.textContent = "Xush kelibsiz, " + ism.value + "!";\n  }\n});\n`,
      check(h){
        if (h.v(P3.r) > 0) return _noPrevent;
        if (h.v(P3.a) !== "Xush kelibsiz, Ali!") return "\"Ali\" uchun kutilgan: <code>Xush kelibsiz, Ali!</code>, hozir: <code>" + h.v(P3.a) + "</code>.";
        if (h.v(P3.b) !== "Ismni yozing!") return "Ism bo'sh bo'lsa <code>Ismni yozing!</code> chiqishi kerak, hozir: <code>" + h.v(P3.b) + "</code>.";
        if (h.v(P3.c) !== "Ismni yozing!") return "Faqat probel (<code>\"   \"</code>) yozilsa ham ism bo'sh hisoblanadi. <code>trim()</code> ishlatdingizmi?";
        return true;
      },
      success: "trim() — probel bilan aldashga yo'l qo'ymaydi."
    },
    {
      id: "parol",
      title: "Parol uzunligi",
      text: `<p>Parol kamida <b>6 ta belgi</b> bo'lsin. Forma yuborilganda <code>#parol</code> uzunligini tekshiring: qisqa bo'lsa <code>#xabar</code> ga <code>Parol qisqa!</code>, yetarli bo'lsa <code>Parol yaxshi</code>.</p>`,
      expect: "12345 → Parol qisqa!  |  123456 → Parol yaxshi",
      starter: MODEL({ "#forma": { tag: "form" }, "#parol": { tag: "input" }, "#xabar": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst parol = document.querySelector("#parol");\nconst xabar = document.querySelector("#xabar");\nforma.addEventListener("submit", (event) => {\n  event.preventDefault();\n  // shu yerga yozing\n});\n`,
      vars: [P4.a, P4.b, P4.c, P4.r],
      hint: `<p>Matn uzunligi: <code>parol.value.length</code>. Shart: <code>&lt; 6</code> — qisqa. Aynan 6 ta bo'lsa yaxshi!</p>`,
      solution: MODEL({ "#forma": { tag: "form" }, "#parol": { tag: "input" }, "#xabar": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst parol = document.querySelector("#parol");\nconst xabar = document.querySelector("#xabar");\nforma.addEventListener("submit", (event) => {\n  event.preventDefault();\n  if (parol.value.length < 6) {\n    xabar.textContent = "Parol qisqa!";\n  } else {\n    xabar.textContent = "Parol yaxshi";\n  }\n});\n`,
      check(h){
        if (h.v(P4.r) > 0) return _noPrevent;
        if (h.v(P4.a) !== "Parol qisqa!") return "5 ta belgi (<code>12345</code>) qisqa: kutilgan <code>Parol qisqa!</code>, hozir: <code>" + h.v(P4.a) + "</code>.";
        if (h.v(P4.b) !== "Parol yaxshi") return "Aynan 6 ta belgi yetarli: kutilgan <code>Parol yaxshi</code>, hozir: <code>" + h.v(P4.b) + "</code>. <code>&lt;</code> va <code>&lt;=</code> farqiga e'tibor bering.";
        if (h.v(P4.c) !== "Parol qisqa!") return "Bo'sh parol ham qisqa hisoblanadi.";
        return true;
      },
      success: "length + if — eng ko'p ishlatiladigan nazoratchi."
    },
    {
      id: "email",
      title: "Email tekshiruvi",
      text: `<p>Email to'g'ri bo'lishi uchun ichida <code>@</code> <b>va</b> <code>.</code> (nuqta) bo'lsin. To'g'ri bo'lsa <code>#xabar</code> ga <code>Email to'g'ri</code>, aks holda <code>Email noto'g'ri</code>.</p>`,
      expect: "ali@mail.com → Email to'g'ri  |  ali.mail.com va ali@mail → Email noto'g'ri",
      starter: MODEL({ "#forma": { tag: "form" }, "#email": { tag: "input" }, "#xabar": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst email = document.querySelector("#email");\nconst xabar = document.querySelector("#xabar");\nforma.addEventListener("submit", (event) => {\n  event.preventDefault();\n  // shu yerga yozing\n});\n`,
      vars: [P5.a, P5.b, P5.c, P5.r],
      hint: `<p><code>email.value.includes("@")</code> — <code>true</code>/<code>false</code> beradi. Ikki shartni <code>&amp;&amp;</code> bilan bog'lang.</p>`,
      solution: MODEL({ "#forma": { tag: "form" }, "#email": { tag: "input" }, "#xabar": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst email = document.querySelector("#email");\nconst xabar = document.querySelector("#xabar");\nforma.addEventListener("submit", (event) => {\n  event.preventDefault();\n  if (email.value.includes("@") && email.value.includes(".")) {\n    xabar.textContent = "Email to'g'ri";\n  } else {\n    xabar.textContent = "Email noto'g'ri";\n  }\n});\n`,
      check(h){
        if (h.v(P5.r) > 0) return _noPrevent;
        if (h.v(P5.a) !== "Email to'g'ri") return "<code>ali@mail.com</code> to'g'ri email: kutilgan <code>Email to'g'ri</code>, hozir: <code>" + h.v(P5.a) + "</code>.";
        if (h.v(P5.b) !== "Email noto'g'ri") return "<code>ali.mail.com</code> da <code>@</code> yo'q — noto'g'ri bo'lishi kerak.";
        if (h.v(P5.c) !== "Email noto'g'ri") return "<code>ali@mail</code> da nuqta yo'q — noto'g'ri bo'lishi kerak. Ikkala shart ham kerak (<code>&amp;&amp;</code>).";
        return true;
      },
      success: "includes + && — oddiy, lekin foydali tekshiruv."
    },
    {
      id: "yosh",
      title: "Yosh: matn emas, son",
      text: `<p><code>#yosh</code> dagi qiymat — matn! Uni <code>Number(...)</code> bilan songa aylantiring. Yosh <b>10 dan 100 gacha</b> (ikkalasi ham kiradi) bo'lsa <code>#xabar</code> ga <code>Yosh to'g'ri</code>, aks holda (son bo'lmasa ham) <code>Yosh 10 dan 100 gacha bo'lsin</code>.</p>`,
      expect: "15, 100 → to'g'ri  |  9, 101, abc, bo'sh → 10 dan 100 gacha bo'lsin",
      starter: MODEL({ "#forma": { tag: "form" }, "#yosh": { tag: "input" }, "#xabar": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst yosh = document.querySelector("#yosh");\nconst xabar = document.querySelector("#xabar");\nforma.addEventListener("submit", (event) => {\n  event.preventDefault();\n  // shu yerga yozing\n});\n`,
      vars: P6,
      hint: `<p><code>const n = Number(yosh.value);</code> Keyin: <code>n &gt;= 10 &amp;&amp; n &lt;= 100</code>. <code>"abc"</code> → <code>NaN</code>, u taqqoslashda doim <code>false</code> beradi. Bo'sh matn <code>Number("")</code> = <code>0</code> — 10 dan kichik.</p>`,
      solution: MODEL({ "#forma": { tag: "form" }, "#yosh": { tag: "input" }, "#xabar": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst yosh = document.querySelector("#yosh");\nconst xabar = document.querySelector("#xabar");\nforma.addEventListener("submit", (event) => {\n  event.preventDefault();\n  const n = Number(yosh.value);\n  if (n >= 10 && n <= 100) {\n    xabar.textContent = "Yosh to'g'ri";\n  } else {\n    xabar.textContent = "Yosh 10 dan 100 gacha bo'lsin";\n  }\n});\n`,
      check(h){
        const ok = "Yosh to'g'ri", bad = "Yosh 10 dan 100 gacha bo'lsin";
        const exp = [ok, bad, bad, ok, bad, bad], nom = ["15", "9", "abc", "100", "101", "bo'sh"];
        for (let i = 0; i < 6; i++) {
          const g = h.v(P6[i]);
          if (g !== exp[i]) return "<code>" + nom[i] + "</code> kiritilganda kutilgan: <code>" + exp[i] + "</code>, hozir: <code>" + (g === "" ? "bo'sh" : g) + "</code>." + (i === 1 ? " Eslatma: matn sifatida <code>\"9\" &lt; \"10\"</code> noto'g'ri ishlaydi — <code>Number()</code> kerak." : "");
        }
        return true;
      },
      success: "value — doim matn. Son kerak bo'lsa — Number()."
    },
    {
      id: "rang",
      title: "Xabarga rang",
      text: `<p>Ism bo'sh (trim bilan) bo'lsa — <code>#xabar</code> matni <code>Ismni yozing!</code> va faqat <code>xato</code> classi. Aks holda — matni <code>Ajoyib!</code> va faqat <code>ok</code> classi. Eski class qolib ketmasin!</p>`,
      expect: "bo'sh → Ismni yozing! + .xato  |  Ali → Ajoyib! + .ok  |  yana bo'sh → faqat .xato",
      starter: MODEL({ "#forma": { tag: "form" }, "#ism": { tag: "input" }, "#xabar": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst ism = document.querySelector("#ism");\nconst xabar = document.querySelector("#xabar");\nforma.addEventListener("submit", (event) => {\n  event.preventDefault();\n  // shu yerga yozing\n});\n`,
      vars: [P7.a, P7.b, P7.c],
      hint: `<p>Har ikki holatda ham: <code>classList.add(yangi)</code> va <code>classList.remove(eski)</code>.</p>`,
      solution: MODEL({ "#forma": { tag: "form" }, "#ism": { tag: "input" }, "#xabar": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst ism = document.querySelector("#ism");\nconst xabar = document.querySelector("#xabar");\nforma.addEventListener("submit", (event) => {\n  event.preventDefault();\n  if (ism.value.trim() === "") {\n    xabar.textContent = "Ismni yozing!";\n    xabar.classList.add("xato");\n    xabar.classList.remove("ok");\n  } else {\n    xabar.textContent = "Ajoyib!";\n    xabar.classList.add("ok");\n    xabar.classList.remove("xato");\n  }\n});\n`,
      check(h){
        const a = h.v(P7.a), b = h.v(P7.b), c = h.v(P7.c);
        if (a !== "Ismni yozing!|xato") return "Ism bo'sh bo'lganda kutilgan: matn <code>Ismni yozing!</code> va class <code>xato</code>. Hozir: <code>" + a + "</code> (matn|class).";
        if (b !== "Ajoyib!|ok") return "Ism yozilganda kutilgan: <code>Ajoyib!</code> va faqat <code>ok</code> class. Hozir: <code>" + b + "</code> — eski <code>xato</code> classini olib tashladingizmi?";
        if (c !== "Ismni yozing!|xato") return "Yana bo'sh yuborilsa faqat <code>xato</code> class bo'lishi kerak. Hozir: <code>" + c + "</code> — <code>ok</code> ni olib tashlang.";
        return true;
      },
      success: "Matn + class: xabar ham, rang ham."
    },
    {
      id: "royxat",
      title: "Ro'yxatdan o'tish formasi",
      text: `<p>Uch maydon: <code>#ism</code>, <code>#parol</code>, <code>#parol2</code> (parolni takrorlash). Forma yuborilganda:</p><ol><li>Avval <code>#xatolar</code> (ul) ni tozalang: <code>xatolar.textContent = ""</code></li><li>Ism bo'sh (trim) bo'lsa — <code>li</code>: <code>Ism bo'sh</code></li><li>Parol 6 tadan qisqa bo'lsa — <code>li</code>: <code>Parol qisqa</code></li><li>Ikki parol bir xil bo'lmasa — <code>li</code>: <code>Parollar mos emas</code></li><li>Xato <b>yo'q</b> bo'lsa — <code>#natija</code> ga <code>Muvaffaqiyatli!</code>, bor bo'lsa <code>#natija</code> bo'sh bo'lsin.</li></ol>`,
      expect: "hammasi xato → 3 ta li, natija bo'sh  |  hammasi to'g'ri → 0 ta li, Muvaffaqiyatli!",
      starter: MODEL({ "#forma": { tag: "form" }, "#ism": { tag: "input" }, "#parol": { tag: "input" }, "#parol2": { tag: "input" }, "#xatolar": { tag: "ul" }, "#natija": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst ism = document.querySelector("#ism");\nconst parol = document.querySelector("#parol");\nconst parol2 = document.querySelector("#parol2");\nconst xatolar = document.querySelector("#xatolar");\nconst natija = document.querySelector("#natija");\nforma.addEventListener("submit", (event) => {\n  event.preventDefault();\n  // shu yerga yozing\n});\n`,
      vars: [P8.a, P8.b, P8.c, P8.d, P8.r],
      hint: `<p>Har xato uchun: <code>const li = document.createElement("li"); li.textContent = "..."; xatolar.append(li);</code>. Oxirida <code>xatolar.children.length === 0</code> bo'lsa — muvaffaqiyat. Aks holda <code>natija.textContent = ""</code> qilishni unutmang.</p>`,
      solution: MODEL({ "#forma": { tag: "form" }, "#ism": { tag: "input" }, "#parol": { tag: "input" }, "#parol2": { tag: "input" }, "#xatolar": { tag: "ul" }, "#natija": { tag: "p" } }) + `const forma = document.querySelector("#forma");\nconst ism = document.querySelector("#ism");\nconst parol = document.querySelector("#parol");\nconst parol2 = document.querySelector("#parol2");\nconst xatolar = document.querySelector("#xatolar");\nconst natija = document.querySelector("#natija");\nforma.addEventListener("submit", (event) => {\n  event.preventDefault();\n  xatolar.textContent = "";\n  natija.textContent = "";\n  if (ism.value.trim() === "") {\n    const li = document.createElement("li");\n    li.textContent = "Ism bo'sh";\n    xatolar.append(li);\n  }\n  if (parol.value.length < 6) {\n    const li = document.createElement("li");\n    li.textContent = "Parol qisqa";\n    xatolar.append(li);\n  }\n  if (parol.value !== parol2.value) {\n    const li = document.createElement("li");\n    li.textContent = "Parollar mos emas";\n    xatolar.append(li);\n  }\n  if (xatolar.children.length === 0) {\n    natija.textContent = "Muvaffaqiyatli!";\n  }\n});\n`,
      check(h){
        if (h.v(P8.r) > 0) return _noPrevent;
        const a = h.v(P8.a), b = h.v(P8.b), c = h.v(P8.c), d = h.v(P8.d);
        if (a !== "Ism bo'sh|Parol qisqa|Parollar mos emas / ") return "Hammasi noto'g'ri bo'lganda 3 ta xato (shu tartibda: ism, parol uzunligi, parollar mosligi) va bo'sh natija kerak. Hozir: <code>" + a + "</code> (xatolar / natija).";
        if (b !== " / Muvaffaqiyatli!") return "Hammasi to'g'ri bo'lganda xatolar yo'q va natija <code>Muvaffaqiyatli!</code> bo'lishi kerak. Hozir: <code>" + b + "</code>. Eski xatolarni tozaladingizmi?";
        if (c !== "Parollar mos emas / ") return "Muvaffaqiyatdan keyin yana xato bo'lsa: faqat <code>Parollar mos emas</code> va <b>bo'sh</b> natija kerak. Hozir: <code>" + c + "</code>.";
        if (d !== " / Muvaffaqiyatli!") return "Xato tuzatilgach eski xabar yo'qolishi kerak. Hozir: <code>" + d + "</code>. <code>xatolar.textContent = \"\"</code> ni har yuborishda bajaring.";
        return true;
      },
      success: "Mana real forma: tozalash → tekshirish → natija. Hamma saytlar shunday ishlaydi."
    },
    {
      id: "mehmon",
      title: "Bonus: mehmonlar ro'yxati",
      text: `<p><b>Bonus.</b> Forma yuborilganda: ismni <code>trim()</code> qiling. Bo'sh bo'lsa — hech narsa qilmang. Aks holda ismning <b>birinchi harfini katta</b> qiling (<code>ali</code> → <code>Ali</code>), agar <code>#royxat</code> da bunday ism <b>yo'q</b> bo'lsa, <code>li</code> qilib qo'shing. Ism yozilgan holatda input har doim tozalansin (<code>ism.value = ""</code>).</p>`,
      expect: "\"  ali \" → Ali  |  Vali  |  ali (takror, qo'shilmaydi)  |  gulnora → Ali|Vali|Gulnora",
      starter: MODEL({ "#forma": { tag: "form" }, "#ism": { tag: "input" }, "#royxat": { tag: "ul" } }) + `const forma = document.querySelector("#forma");\nconst ism = document.querySelector("#ism");\nconst royxat = document.querySelector("#royxat");\nforma.addEventListener("submit", (event) => {\n  event.preventDefault();\n  // shu yerga yozing\n});\n`,
      vars: [P9.a, P9.b, P9.c, P9.d, P9.e, P9.r],
      hint: `<p>Birinchi harf: <code>nom[0].toUpperCase() + nom.slice(1)</code>. Takrorni tekshirish: <code>let bor = false;</code> keyin <code>for (let i = 0; i &lt; royxat.children.length; i++)</code> ichida <code>royxat.children[i].textContent === nom</code> bo'lsa <code>bor = true</code>.</p>`,
      solution: MODEL({ "#forma": { tag: "form" }, "#ism": { tag: "input" }, "#royxat": { tag: "ul" } }) + `const forma = document.querySelector("#forma");\nconst ism = document.querySelector("#ism");\nconst royxat = document.querySelector("#royxat");\nforma.addEventListener("submit", (event) => {\n  event.preventDefault();\n  const toza = ism.value.trim();\n  if (toza === "") {\n    return;\n  }\n  const nom = toza[0].toUpperCase() + toza.slice(1);\n  let bor = false;\n  for (let i = 0; i < royxat.children.length; i++) {\n    if (royxat.children[i].textContent === nom) {\n      bor = true;\n    }\n  }\n  if (!bor) {\n    const li = document.createElement("li");\n    li.textContent = nom;\n    royxat.append(li);\n  }\n  ism.value = "";\n});\n`,
      check(h){
        if (h.v(P9.r) > 0) return _noPrevent;
        const a = h.v(P9.a), b = h.v(P9.b), c = h.v(P9.c), d = h.v(P9.d), e = h.v(P9.e);
        if (a !== "Ali@") return "\"  ali \" yozilganda ro'yxatda <code>Ali</code> bo'lishi va input tozalanishi kerak. Hozir (ro'yxat@input): <code>" + a + "</code>.";
        if (b !== "Ali|Vali@") return "Ikkinchi ism qo'shilishi kerak. Hozir: <code>" + b + "</code>.";
        if (c !== "Ali|Vali@") return "<code>ali</code> ro'yxatda <code>Ali</code> sifatida bor — takror qo'shilmasin va input tozalansin. Hozir: <code>" + c + "</code>.";
        if (d !== "Ali|Vali") return "Faqat probel yozilsa hech narsa qo'shilmasin. Hozir: <code>" + d + "</code>.";
        if (e !== "Ali|Vali|Gulnora") return "Kutilgan: <code>Ali|Vali|Gulnora</code>, hozir: <code>" + e + "</code>.";
        return true;
      },
      success: "Zo'r! Sizda tekshiruvli, takrorsiz ro'yxat bor — haqiqiy ilova asosi."
    }
  ]
};
