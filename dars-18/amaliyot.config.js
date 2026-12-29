// Laboratoriya dvigateli kodni DOM'siz muhitda ishga tushiradi, shuning uchun har bir masalada kichik
// "sahifa modeli" beriladi: soxta document (createElement, append, remove, classList) va yordamchilar.
const MODEL_FN = function (els) {
  const mk = (tag, text, cls) => {
    const e = { tagName: String(tag).toUpperCase(), textContent: text || "", value: "", style: {}, children: [], parentElement: null, _h: {}, _cls: (cls || []).slice(),
      addEventListener(t, f) { if (typeof f === "function") (this._h[t] = this._h[t] || []).push(f); },
      append(...n) { n.forEach(x => { if (x.parentElement) x.remove(); x.parentElement = this; this.children.push(x); }); },
      remove() { const p = this.parentElement; if (p) { p.children.splice(p.children.indexOf(this), 1); this.parentElement = null; } } };
    const l = e._cls;
    e.classList = { add: (...c) => c.forEach(k => { if (!l.includes(k)) l.push(k); }), remove: (...c) => c.forEach(k => { const i = l.indexOf(k); if (i >= 0) l.splice(i, 1); }),
      contains: k => l.includes(k), toggle: k => { const i = l.indexOf(k); if (i >= 0) { l.splice(i, 1); return false; } l.push(k); return true; } };
    return e;
  };
  const reg = {}, body = mk("body");
  Object.entries(els).forEach(([s, d]) => { const e = mk(d.tag || "div", d.text, d.cls); (d.kids || []).forEach(k => e.append(mk(k.tag || "li", k.text, k.cls))); reg[s] = e; body.append(e); });
  const find = s => { const p = s.split(">"); const e = reg[p[0]]; return p[1] === undefined ? e : e.children[+p[1]]; };
  return {
    document: { body, createElement: t => mk(t), querySelector: s => reg[s] || null },
    yoq: (s, tur) => { const e = find(s), t = tur || "click"; (e._h[t] || []).slice().forEach(f => f({ type: t, target: e })); },
    yoz: (s, v) => { reg[s].value = v; },
    nima: s => reg[s].children.map(c => c.textContent + (c._cls.length ? " ." + c._cls.join(".") : "")).join("|"),
    teg: s => reg[s].children.map(c => c.tagName).join("|"),
    sinf: s => reg[s]._cls.join(" ")
  };
};
const MODEL = (els) => "// ===== Sahifa modeli (tegmang) =====\n" +
  "const __M = (" + MODEL_FN.toString() + ")(" + JSON.stringify(els) + ");\n" +
  "const document = __M.document, __yoq = __M.yoq, __yoz = __M.yoz, __nima = __M.nima, __teg = __M.teg, __sinf = __M.sinf;\n" +
  "// ===== Shu yerdan pastga yozing =====\n";
const _Q = (s) => "document.querySelector(" + JSON.stringify(s) + ")";
const _B = (s, tur) => "__yoq(" + JSON.stringify(s) + (tur ? ", " + JSON.stringify(tur) : "") + ")";
const _Y = (s, v) => "__yoz(" + JSON.stringify(s) + ", " + JSON.stringify(v) + ")";
const _C = (...a) => "(" + a.join(", ") + ")";               // ketma-ket bajarib, oxirgisini qaytaradi
const _N = (s) => "__nima(" + JSON.stringify(s) + ")";
const _bos = (s, n) => Array(n).fill(_B(s)).join(", ");       // s ni n marta bosish
const _K = (expr, k) => expr + "/*" + k + "*/";               // bir xil ifodalar to'qnashmasligi uchun belgi
const _len = (s) => _Q(s) + ".children.length";
const _inp = (s) => _Q(s) + ".value";
const _hs = _Q("#hisob") + ".textContent";

// Probalar (vars ham, check ham shulardan foydalanadi; tartib muhim — holat to'planib boradi)
const P1 = { n: _N("#quti"), t: "__teg(\"#quti\")" };
const P2 = { n: _N("#royxat"), t: "__teg(\"#royxat\")" };
const P3 = { init: _N("#royxat"), c2: _C(_bos("#qosh", 2), _N("#royxat")) };
const P4 = { a: _C(_Y("#matn", "Non"), _B("#qosh"), _N("#royxat")), v: _inp("#matn"), b: _C(_Y("#matn", "   "), _B("#qosh"), _N("#royxat")), c: _C(_Y("#matn", "Sut"), _B("#qosh"), _N("#royxat")) };
const P5 = { a: _C(_Y("#matn", "Non"), _B("#qosh"), _Y("#matn", "Sut"), _B("#qosh"), _N("#royxat")), b: _C(_B("#royxat>0"), _N("#royxat")), c: _C(_B("#royxat>0"), _len("#royxat")) };
const P6 = { init: "__sinf(\"#quti\")", a: _C(_B("#yoq"), "__sinf(\"#quti\")"), b: _C(_B("#ochir"), "__sinf(\"#quti\")") };
const _SL = "__sinf(\"#lampa\")";
const P7 = { init: _SL, p1: _C(_B("#tugma"), _K(_SL, 1)), p2: _C(_B("#tugma"), _K(_SL, 2)), p3: _C(_B("#tugma"), _K(_SL, 3)) };
const P8 = {
  a: _C(_Y("#matn", "Non"), _B("#qosh"), _Y("#matn", "Sut"), _B("#qosh"), _N("#royxat")),
  b: _C(_B("#royxat>0"), _N("#royxat")),
  c: _C(_B("#royxat>0"), _B("#royxat>1"), _N("#royxat")),
  d: _C(_Y("#matn", "  "), _B("#qosh"), _N("#royxat"))
};
const P9 = {
  init: _hs,
  a: _C(_Y("#matn", "Non"), _B("#qosh"), _Y("#matn", "Sut"), _B("#qosh"), _Y("#matn", "Tuxum"), _B("#qosh"), _hs),
  b: _C(_B("#royxat>0"), _K(_hs, "b")),
  c: _C(_B("#royxat>2"), _K(_hs, "c")),
  d: _C(_B("#tozala"), _N("#royxat") + " + '|' + " + _hs),
  e: _C(_B("#royxat>0"), _N("#royxat") + " + '|' + " + _hs),
  f: _C(_B("#tozala"), _len("#royxat") + " + '|' + " + _hs)
};
const _ELS_TODO = { "#matn": { tag: "input" }, "#qosh": { tag: "button", text: "Qo'sh" }, "#royxat": { tag: "ul" } };
const _TODO_START = `const matn = document.querySelector("#matn");\nconst qosh = document.querySelector("#qosh");\nconst royxat = document.querySelector("#royxat");\n`;

window.LAB = {
  mode: "amaliyot",
  storageKey: "rajs-d18-amaliyot-v1",
  pageTitle: "JS Laboratoriya · 18-dars",
  eyebrow: "18-dars · Amaliy mashg'ulot",
  title: "Elementlar yasaymiz va classList",
  intro: "Kodni yozing, <b>▶ Ishga tushirish</b> tugmasini bosing (yoki <code>Ctrl + Enter</code>). Natija to'g'ri bo'lsa, masala yashil bo'ladi. Ishlaringiz shu brauzerda saqlanib qoladi.<br><br><b>Eslatma:</b> laboratoriyada haqiqiy sahifa yo'q. Kod boshidagi <b>sahifa modeli</b> (<code>// Sahifa modeli</code>, unga tegmang) kichik soxta sahifa yasaydi: tekshirish paytida u tugmalarni \"bosadi\", inputga matn yozadi va ro'yxatda nima turganini o'qiydi. Siz yozadigan kod esa haqiqiy <code>createElement</code> / <code>append</code> / <code>classList</code> kodining o'zi.",
  tasks: [
    {
      id: "birinchi",
      title: "Birinchi element",
      text: `<p>Sahifada bo'sh <code>#quti</code> bor. <code>createElement</code> bilan <code>p</code> elementini yasang, matni <code>Salom, DOM!</code> bo'lsin va uni <code>quti</code> ga <code>append</code> qiling.</p>`,
      expect: "#quti ichida: <p>Salom, DOM!</p>",
      starter: MODEL({ "#quti": {} }) + `const quti = document.querySelector("#quti");\n`,
      vars: [P1.n, P1.t],
      hint: `<p>Uch qadam (LEGO): <code>const p = document.createElement("p");</code> → <code>p.textContent = "...";</code> → <code>quti.append(p);</code></p>`,
      solution: MODEL({ "#quti": {} }) + `const quti = document.querySelector("#quti");\nconst p = document.createElement("p");\np.textContent = "Salom, DOM!";\nquti.append(p);`,
      check(h){
        const t = h.v(P1.t), n = h.v(P1.n);
        if (t === "" || t === undefined) return "<code>#quti</code> ichida hech narsa yo'q. Elementni yasadingiz, lekin <code>quti.append(...)</code> bilan <b>uladingizmi</b>?";
        if (t !== "P") return "<code>p</code> elementi kerak edi, lekin <code>" + String(t).toLowerCase() + "</code> yasaldi.";
        if (n !== "Salom, DOM!") return "Matn <code>Salom, DOM!</code> bo'lishi kerak, hozir: <code>" + n + "</code>.";
        return true;
      },
      success: "Yasash → yozish → ulash. Elementlar shunday yaratiladi!"
    },
    {
      id: "sikl",
      title: "Xarid ro'yxati sikl bilan",
      text: `<p><code>nomlar</code> massivida 4 ta mahsulot bor. Har biri uchun <code>li</code> yasab, matnini mahsulot nomi qiling va <code>#royxat</code> ga ulang. Ro'yxatda <code>non</code>, <code>sut</code>, <code>tuxum</code>, <code>olma</code> tartibi saqlansin.</p>`,
      expect: "4 ta li: non | sut | tuxum | olma",
      starter: MODEL({ "#royxat": { tag: "ul" } }) + `const royxat = document.querySelector("#royxat");\nconst nomlar = ["non", "sut", "tuxum", "olma"];\n`,
      vars: [P2.n, P2.t],
      hint: `<p><code>for</code> sikli ichida (<code>createElement</code> ham <b>sikl ichida</b> bo'lsin!): <code>const li = document.createElement("li");</code>, <code>li.textContent = nomlar[i];</code>, <code>royxat.append(li);</code></p>`,
      solution: MODEL({ "#royxat": { tag: "ul" } }) + `const royxat = document.querySelector("#royxat");\nconst nomlar = ["non", "sut", "tuxum", "olma"];\nfor (let i = 0; i < nomlar.length; i++) {\n  const li = document.createElement("li");\n  li.textContent = nomlar[i];\n  royxat.append(li);\n}`,
      check(h){
        const n = h.v(P2.n), t = h.v(P2.t);
        if (n === "" || n === undefined) return "Ro'yxat bo'sh. Har bir <code>li</code> ni <code>royxat.append(li)</code> bilan ulang.";
        if (n !== "non|sut|tuxum|olma") return "Kutilgan: <code>non|sut|tuxum|olma</code>, hozir: <code>" + n + "</code>." + (String(n).split("|").length === 1 ? " Faqat bitta element qoldi — <code>createElement</code> ni sikl <b>ichiga</b> oling." : "");
        if (t !== "LI|LI|LI|LI") return "Hamma elementlar <code>li</code> bo'lishi kerak.";
        return true;
      },
      success: "Sikl + createElement: 4 ta bo'lsa ham, 400 ta bo'lsa ham bir xil kod."
    },
    {
      id: "tugma",
      title: "Tugma bosilsa — yangi vazifa",
      text: `<p><code>#royxat</code> bo'sh. <code>#qosh</code> tugmasi bosilganda ro'yxatga <code>li</code> qo'shilsin, matni <code>Yangi vazifa</code>. Sahifa ochilganda ro'yxat bo'sh bo'lsin. (Tekshirishda tugma 2 marta bosiladi.)</p>`,
      expect: "2 bosishdan keyin: Yangi vazifa | Yangi vazifa",
      starter: MODEL({ "#royxat": { tag: "ul" }, "#qosh": { tag: "button", text: "Qo'sh" } }) + `const royxat = document.querySelector("#royxat");\nconst qosh = document.querySelector("#qosh");\n`,
      vars: [P3.init, P3.c2],
      hint: `<p>Hamma yasash kodi funksiya <b>ichida</b> bo'lsin: <code>qosh.addEventListener("click", () => { ... });</code> — har bosganda yangi <code>li</code> yasaladi.</p>`,
      solution: MODEL({ "#royxat": { tag: "ul" }, "#qosh": { tag: "button", text: "Qo'sh" } }) + `const royxat = document.querySelector("#royxat");\nconst qosh = document.querySelector("#qosh");\nqosh.addEventListener("click", () => {\n  const li = document.createElement("li");\n  li.textContent = "Yangi vazifa";\n  royxat.append(li);\n});`,
      check(h){
        if (h.v(P3.init) !== "") return "Bosishdan oldin ro'yxat bo'sh bo'lishi kerak, hozir: <code>" + h.v(P3.init) + "</code>. Kodni <code>addEventListener</code> funksiyasi <b>ichiga</b> yozing.";
        const c = h.v(P3.c2);
        if (c !== "Yangi vazifa|Yangi vazifa") return "2 marta bosilganda <code>Yangi vazifa</code> ikki marta chiqishi kerak, hozir: <code>" + (c === "" ? "bo'sh" : c) + "</code>. Har bosishda <b>yangi</b> element yasalishi kerak.";
        return true;
      },
      success: "Hodisa + createElement: har bosishda yangi element."
    },
    {
      id: "input",
      title: "Yozgan vazifa ro'yxatga",
      text: `<p><code>#matn</code> inputiga yozilgan matn <code>#qosh</code> bosilganda <code>li</code> bo'lib ro'yxatga qo'shilsin. Qo'shilgandan keyin input <b>bo'shatilsin</b> (<code>value = ""</code>). Faqat bo'sh joylardan iborat matn qo'shilmasin (<code>trim()</code>).</p>`,
      expect: "Non, \"   \", Sut → ro'yxat: Non | Sut",
      starter: MODEL(_ELS_TODO) + _TODO_START,
      vars: [P4.a, P4.v, P4.b, P4.c],
      hint: `<p>Funksiya boshida: <code>if (matn.value.trim() === "") return;</code>. Keyin <code>li.textContent = matn.value;</code>, <code>royxat.append(li);</code>, oxirida <code>matn.value = "";</code></p>`,
      solution: MODEL(_ELS_TODO) + _TODO_START + `qosh.addEventListener("click", () => {\n  if (matn.value.trim() === "") return;\n  const li = document.createElement("li");\n  li.textContent = matn.value;\n  royxat.append(li);\n  matn.value = "";\n});`,
      check(h){
        if (h.v(P4.a) !== "Non") return "<code>Non</code> yozilib tugma bosilganda ro'yxatda <code>Non</code> turishi kerak, hozir: <code>" + h.v(P4.a) + "</code>.";
        if (h.v(P4.v) !== "") return "Qo'shilgandan keyin input bo'shatilishi kerak: <code>matn.value = \"\";</code>.";
        if (h.v(P4.b) !== "Non") return "Bo'sh joylardan iborat matn qo'shilmasligi kerak. <code>matn.value.trim() === \"\"</code> bo'lsa to'xtang.";
        if (h.v(P4.c) !== "Non|Sut") return "Yana <code>Sut</code> qo'shilgandan keyin <code>Non|Sut</code> kutilgan edi, hozir: <code>" + h.v(P4.c) + "</code>.";
        return true;
      },
      success: "Endi foydalanuvchi o'zi to'ldiradigan ro'yxat bor!"
    },
    {
      id: "remove",
      title: "Bosilsa o'chadi",
      text: `<p>Oldingi masaladagidek vazifa qo'shiladi (input matni, <code>#qosh</code>). Endi har bir yangi <code>li</code> <b>bosilganda o'zini sahifadan o'chirsin</b> (<code>remove()</code>). Tekshirish: <code>Non</code>, <code>Sut</code> qo'shiladi, keyin birinchi element bosiladi.</p>`,
      expect: "Non|Sut → birinchisi bosildi → Sut → yana bosildi → ro'yxat bo'sh",
      starter: MODEL(_ELS_TODO) + _TODO_START,
      vars: [P5.a, P5.b, P5.c],
      hint: `<p>Element yasalganda unga ham qo'ng'iroq o'rnating: <code>li.addEventListener("click", () => { li.remove(); });</code> — keyin <code>royxat.append(li)</code>.</p>`,
      solution: MODEL(_ELS_TODO) + _TODO_START + `qosh.addEventListener("click", () => {\n  const li = document.createElement("li");\n  li.textContent = matn.value;\n  li.addEventListener("click", () => {\n    li.remove();\n  });\n  royxat.append(li);\n});`,
      check(h){
        if (h.v(P5.a) !== "Non|Sut") return "Avval <code>Non|Sut</code> turishi kerak, hozir: <code>" + h.v(P5.a) + "</code>. Vazifa matni inputdan olinadi.";
        if (h.v(P5.b) !== "Sut") return "Birinchi element (<code>Non</code>) bosilganda u o'chishi kerak. Qolgan: <code>Sut</code>, hozir: <code>" + h.v(P5.b) + "</code>. <code>li.addEventListener(\"click\", ...)</code> ichida <code>li.remove()</code>.";
        if (String(h.v(P5.c)) !== "0") return "Yana birinchisi bosilgach ro'yxat bo'sh qolishi kerak (0 ta element).";
        return true;
      },
      success: "Yangi yasalgan elementga ham o'z qo'ng'irog'ini o'rnatish mumkin."
    },
    {
      id: "add-remove",
      title: "classList: taqish va yechish",
      text: `<p><code>#quti</code> da hozir class yo'q. <code>#yoq</code> bosilsa <code>quti</code> ga <code>faol</code> classini <b>qo'shing</b>, <code>#ochir</code> bosilsa uni <b>olib tashlang</b>.</p>`,
      expect: "#yoq → faol; #ochir → (bo'sh)",
      starter: MODEL({ "#quti": {}, "#yoq": { tag: "button", text: "Yoq" }, "#ochir": { tag: "button", text: "O'chir" } }) + `const quti = document.querySelector("#quti");\nconst yoq = document.querySelector("#yoq");\nconst ochir = document.querySelector("#ochir");\n`,
      vars: [P6.init, P6.a, P6.b],
      hint: `<p>Ikkita tugma — ikkita <code>addEventListener</code>. Ichida: <code>quti.classList.add("faol");</code> va <code>quti.classList.remove("faol");</code> (nom nuqtasiz!).</p>`,
      solution: MODEL({ "#quti": {}, "#yoq": { tag: "button", text: "Yoq" }, "#ochir": { tag: "button", text: "O'chir" } }) + `const quti = document.querySelector("#quti");\nconst yoq = document.querySelector("#yoq");\nconst ochir = document.querySelector("#ochir");\nyoq.addEventListener("click", () => {\n  quti.classList.add("faol");\n});\nochir.addEventListener("click", () => {\n  quti.classList.remove("faol");\n});`,
      check(h){
        if (h.v(P6.init) !== "") return "Bosishdan oldin <code>#quti</code> da class bo'lmasligi kerak. Kodni funksiya <b>ichiga</b> yozing.";
        if (h.v(P6.a) !== "faol") return "<code>#yoq</code> bosilganda <code>quti</code> da <code>faol</code> class bo'lishi kerak (hozir: <code>" + h.v(P6.a) + "</code>). Nom nuqtasiz: <code>\"faol\"</code>.";
        if (h.v(P6.b) !== "") return "<code>#ochir</code> bosilganda <code>faol</code> olib tashlanishi kerak (hozir: <code>" + h.v(P6.b) + "</code>).";
        return true;
      },
      success: "<code>add</code> — nishon taqdik, <code>remove</code> — yechdik."
    },
    {
      id: "toggle",
      title: "toggle: chiroq tugmasi",
      text: `<p>Bitta tugma: <code>#tugma</code>. Har bosganda <code>#lampa</code> da <code>yonuq</code> classi <b>bo'lmasa qo'shilsin, bo'lsa olib tashlansin</b>. (Tekshirishda 3 marta bosiladi: yonadi, o'chadi, yonadi.)</p>`,
      expect: "bosish 1: yonuq; 2: (bo'sh); 3: yonuq",
      starter: MODEL({ "#lampa": {}, "#tugma": { tag: "button", text: "Chiroq" } }) + `const lampa = document.querySelector("#lampa");\nconst tugma = document.querySelector("#tugma");\n`,
      vars: [P7.init, P7.p1, P7.p2, P7.p3],
      hint: `<p>Bitta qator yetadi: <code>lampa.classList.toggle("yonuq");</code> — funksiya ichida.</p>`,
      solution: MODEL({ "#lampa": {}, "#tugma": { tag: "button", text: "Chiroq" } }) + `const lampa = document.querySelector("#lampa");\nconst tugma = document.querySelector("#tugma");\ntugma.addEventListener("click", () => {\n  lampa.classList.toggle("yonuq");\n});`,
      check(h){
        if (h.v(P7.init) !== "") return "Boshida <code>#lampa</code> da class bo'lmasligi kerak.";
        if (h.v(P7.p1) !== "yonuq") return "1-bosishdan keyin <code>yonuq</code> class qo'shilishi kerak (hozir: <code>" + h.v(P7.p1) + "</code>).";
        if (h.v(P7.p2) !== "") return "2-bosishda <code>yonuq</code> olib tashlanishi kerak (hozir: <code>" + h.v(P7.p2) + "</code>). <code>toggle</code> ni sinab ko'ring.";
        if (h.v(P7.p3) !== "yonuq") return "3-bosishda yana <code>yonuq</code> bo'lishi kerak.";
        return true;
      },
      success: "<code>toggle</code> — holatni eslab turmasdan almashtiradi."
    },
    {
      id: "todo",
      title: "To-do list: 1-qism",
      text: `<p>Hammasini birlashtiramiz. <code>#qosh</code> bosilganda inputdagi matn <code>li</code> bo'lib ro'yxatga qo'shilsin (bo'sh matn qo'shilmasin). Har bir <code>li</code> bosilganda unga <code>bajarilgan</code> classi <b>almashinib turadi</b> (<code>toggle</code>).</p>`,
      expect: "Non, Sut qo'shildi; 1-bosildi → Non .bajarilgan; yana bosildi → Non",
      starter: MODEL(_ELS_TODO) + _TODO_START,
      vars: [P8.a, P8.b, P8.c, P8.d],
      hint: `<p>Masala 4 (qo'shish) + masala 7 (toggle). <code>li</code> yasalganda: <code>li.addEventListener("click", () => { li.classList.toggle("bajarilgan"); });</code> Bo'sh matn uchun: <code>if (matn.value.trim() === "") return;</code></p>`,
      solution: MODEL(_ELS_TODO) + _TODO_START + `qosh.addEventListener("click", () => {\n  if (matn.value.trim() === "") return;\n  const li = document.createElement("li");\n  li.textContent = matn.value;\n  li.addEventListener("click", () => {\n    li.classList.toggle("bajarilgan");\n  });\n  royxat.append(li);\n  matn.value = "";\n});`,
      check(h){
        if (h.v(P8.a) !== "Non|Sut") return "Avval <code>Non|Sut</code> kutilgan edi, hozir: <code>" + h.v(P8.a) + "</code>.";
        if (h.v(P8.b) !== "Non .bajarilgan|Sut") return "Birinchi <code>li</code> bosilganda unga <code>bajarilgan</code> class qo'shilishi kerak (natija ko'rinishi: <code>Non .bajarilgan|Sut</code>, hozir: <code>" + h.v(P8.b) + "</code>).";
        if (h.v(P8.c) !== "Non|Sut .bajarilgan") return "Birinchisi yana bosilsa <code>bajarilgan</code> olib tashlanadi (<code>toggle</code>), ikkinchisi bosilsa qo'shiladi: <code>Non|Sut .bajarilgan</code>, hozir: <code>" + h.v(P8.c) + "</code>.";
        if (h.v(P8.d) !== "Non|Sut .bajarilgan") return "Bo'sh joylardan iborat matn ro'yxatga qo'shilmasligi kerak.";
        return true;
      },
      success: "To-do list ishlayapti! Keyingi darslarda forma va saqlash qo'shamiz."
    },
    {
      id: "bonus-hisob",
      title: "Bonus: qolgan vazifalar va tozalash",
      text: `<p>To-do listga qo'shing: <code>#hisob</code> da <code>Qolgan: N</code> (N — <b>bajarilmagan</b> vazifalar soni) har qo'shish va bosishdan keyin yangilansin. <code>#tozala</code> bosilsa, <code>bajarilgan</code> classi bor hamma <code>li</code> lar sahifadan o'chsin. Boshida <code>#hisob</code> da <code>Qolgan: 0</code>.</p>`,
      expect: "3 ta qo'shildi: Qolgan: 3; 1 ta bajarildi: 2; tozala → faqat bajarilmagan qoladi",
      starter: MODEL({ "#matn": { tag: "input" }, "#qosh": { tag: "button", text: "Qo'sh" }, "#tozala": { tag: "button", text: "Tozala" }, "#royxat": { tag: "ul" }, "#hisob": { tag: "p", text: "Qolgan: 0" } }) + `const matn = document.querySelector("#matn");\nconst qosh = document.querySelector("#qosh");\nconst tozala = document.querySelector("#tozala");\nconst royxat = document.querySelector("#royxat");\nconst hisob = document.querySelector("#hisob");\nlet hammasi = [];   // yasalgan li lar shu yerda saqlansin\n`,
      vars: [P9.init, P9.a, P9.b, P9.c, P9.d, P9.e, P9.f],
      hint: `<p>Hisoblash uchun alohida funksiya yozing: <code>hammasi.filter(li =&gt; !li.classList.contains("bajarilgan")).length</code>. Uni qo'shishdan va har bir toggle'dan keyin chaqiring. Tozalash: bajarilganlarga <code>remove()</code> qiling va <code>hammasi</code> dan ularni <code>filter</code> bilan chiqarib tashlang (massivni qayta o'zlashtirish uchun <code>const</code> o'rniga <code>let</code> kerak bo'ladi).</p>`,
      solution: MODEL({ "#matn": { tag: "input" }, "#qosh": { tag: "button", text: "Qo'sh" }, "#tozala": { tag: "button", text: "Tozala" }, "#royxat": { tag: "ul" }, "#hisob": { tag: "p", text: "Qolgan: 0" } }) + `const matn = document.querySelector("#matn");\nconst qosh = document.querySelector("#qosh");\nconst tozala = document.querySelector("#tozala");\nconst royxat = document.querySelector("#royxat");\nconst hisob = document.querySelector("#hisob");\nlet hammasi = [];   // yasalgan li lar shu yerda saqlansin\nconst yangila = () => {\n  const qolgan = hammasi.filter(li => !li.classList.contains("bajarilgan")).length;\n  hisob.textContent = "Qolgan: " + qolgan;\n};\nqosh.addEventListener("click", () => {\n  if (matn.value.trim() === "") return;\n  const li = document.createElement("li");\n  li.textContent = matn.value;\n  li.addEventListener("click", () => {\n    li.classList.toggle("bajarilgan");\n    yangila();\n  });\n  royxat.append(li);\n  hammasi.push(li);\n  matn.value = "";\n  yangila();\n});\ntozala.addEventListener("click", () => {\n  hammasi.filter(li => li.classList.contains("bajarilgan")).forEach(li => li.remove());\n  hammasi = hammasi.filter(li => !li.classList.contains("bajarilgan"));\n  yangila();\n});`,
      check(h){
        if (h.v(P9.init) !== "Qolgan: 0") return "Boshida <code>#hisob</code> da <code>Qolgan: 0</code> turishi kerak.";
        if (h.v(P9.a) !== "Qolgan: 3") return "3 ta vazifa qo'shilgach <code>Qolgan: 3</code> kutilgan edi, hozir: <code>" + h.v(P9.a) + "</code>. Qo'shgandan keyin hisobni yangilang.";
        if (h.v(P9.b) !== "Qolgan: 2") return "1-vazifa bosilgach (bajarildi) <code>Qolgan: 2</code> bo'lishi kerak, hozir: <code>" + h.v(P9.b) + "</code>.";
        if (h.v(P9.c) !== "Qolgan: 1") return "3-vazifa ham bosilgach <code>Qolgan: 1</code> bo'lishi kerak, hozir: <code>" + h.v(P9.c) + "</code>.";
        if (h.v(P9.d) !== "Sut|Qolgan: 1") return "<code>#tozala</code> bosilgach faqat bajarilmagan <code>Sut</code> qolishi kerak (<code>Sut|Qolgan: 1</code>), hozir: <code>" + h.v(P9.d) + "</code>.";
        if (h.v(P9.e) !== "Sut .bajarilgan|Qolgan: 0") return "Qolgan vazifa bosilsa <code>Sut .bajarilgan|Qolgan: 0</code> bo'lishi kerak, hozir: <code>" + h.v(P9.e) + "</code>. Tozalashdan keyin ham toggle ishlashi kerak.";
        if (h.v(P9.f) !== "0|Qolgan: 0") return "Yana <code>#tozala</code> bosilsa ro'yxat bo'sh bo'lishi kerak (<code>0|Qolgan: 0</code>), hozir: <code>" + h.v(P9.f) + "</code>.";
        return true;
      },
      success: "Bu haqiqiy to-do ilova mantig'i: yasash, o'zgartirish, hisoblash va tozalash!"
    }
  ]
};
