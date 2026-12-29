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

// Probalar (tartib muhim — holat to'planib boradi)
const P1 = { init: _N("#royxat"), a: _C(_B("#qosh"), _B("#qosh"), _K(_N("#royxat"), "a")) };
const P2 = { n: _N("#royxat"), t: "__teg(\"#royxat\")" };
const P3 = { n: _N("#royxat") };

const _TXT = _Q("#tugma") + ".textContent";
const P4 = { init: "__sinf(\"#sahifa\") + '|' + " + _TXT, p1: _C(_B("#tugma"), "__sinf(\"#sahifa\") + '|' + " + _TXT), p2: _C(_B("#tugma"), _K("__sinf(\"#sahifa\") + '|' + " + _TXT, 2)), p3: _C(_B("#tugma"), _K("__sinf(\"#sahifa\") + '|' + " + _TXT, 3)) };
const _SN = _Q("#soni") + ".textContent";
const P5 = {
  init: _SN,
  a: _C(_Y("#matn", "Non"), _B("#qosh"), _Y("#matn", "Sut"), _B("#qosh"), _SN + " + '|' + " + _N("#royxat")),
  b: _C(_Y("#matn", "  "), _B("#qosh"), _K(_SN + " + '|' + " + _N("#royxat"), "b")),
  c: _C(_B("#royxat>0"), _K(_SN + " + '|' + " + _N("#royxat"), "c")),
  d: _C(_B("#royxat>0"), _K(_SN + " + '|' + " + _N("#royxat"), "d"))
};
const _CH = "__sinf(\"#chiroq\")";
const P6 = { init: _CH, q: _C(_B("#qizil"), _CH + "/*q*/"), y: _C(_B("#yashil"), _CH + "/*y*/"), s: _C(_B("#sariq"), _CH + "/*s*/"), q2: _C(_B("#qizil"), _CH + "/*q2*/") };

window.LAB = {
  mode: "uyga-vazifa",
  storageKey: "rajs-d18-uv-v1",
  pageTitle: "JS Uyga vazifa · 18-dars",
  eyebrow: "18-dars · Uyga vazifa",
  title: "Element yaratish va classList",
  reportTitle: "JavaScript · 18-dars uyga vazifasi",
  intro: "Avval testni yeching (har bir savolga bitta urinish), keyin 6 ta masalani bajaring. Masalalarda haqiqiy sahifa o'rniga kichik <b>sahifa modeli</b> beriladi (kod boshidagi <code>// Sahifa modeli</code>, unga tegmang): tekshirish paytida u tugmalarni \"bosadi\", inputga matn yozadi va ro'yxatni o'qiydi. Oxirida <b>Natija va yuborish</b> bo'limida natijani nusxalab, o'qituvchiga Telegram orqali yuboring.",
  quiz: [
    { q: "<code>document.createElement(\"li\")</code> nima qiladi?",
      options: ["<code>li</code> ni sahifaga qo'shadi","sahifadagi <code>li</code> ni topadi","yangi <code>li</code> yasaydi, lekin sahifaga hali qo'shmaydi","<code>li</code> ni sahifadan o'chiradi"], answer: 2,
      explain: "U yangi elementni faqat xotirada yasaydi (qo'lingizdagi LEGO g'isht). Sahifada ko'rinishi uchun <code>append</code> kerak." },
    { q: "Tugma bosilganda sahifada hech narsa chiqmaydi, xato ham yo'q. Nega?", code: "qosh.addEventListener(\"click\", () => {\n  const li = document.createElement(\"li\");\n  li.textContent = \"Non\";\n});",
      options: ["<code>li</code> yasaldi, lekin <code>royxat.append(li)</code> yo'q — sahifaga ulanmadi","<code>textContent</code> li da ishlamaydi","<code>\"click\"</code> noto'g'ri yozilgan","<code>const</code> o'rniga <code>let</code> kerak"], answer: 0,
      explain: "Element yasaldi va matn berildi, lekin hech qaerga ulanmadi. Oxirida <code>royxat.append(li);</code> yozish kerak." },
    { q: "<code>royxat.append(li)</code> nima qiladi?",
      options: ["<code>li</code> ni <code>royxat</code> ning boshiga qo'yadi","<code>royxat</code> ni <code>li</code> ichiga soladi","<code>li</code> ning nusxasini yasaydi","<code>li</code> ni <code>royxat</code> ning oxiriga ulaydi"], answer: 3,
      explain: "<code>ota.append(bola)</code> — bolani otaning oxiriga ulaydi. Bola ota ichida turadi." },
    { q: "Bu kod bajarilgach <code>ul</code> ichida nechta <code>li</code> bo'ladi?", code: "const li = document.createElement(\"li\");\nfor (let i = 0; i < 3; i++) {\n  li.textContent = i;\n  ul.append(li);\n}",
      options: ["3 ta","0 ta","1 ta (matni <code>2</code>)","xato chiqadi"], answer: 2,
      explain: "Bitta element yasalgan. Uni qayta-qayta <code>append</code> qilsak, u shunchaki ko'chadi. 3 ta kerak bo'lsa, <code>createElement</code> ni sikl <b>ichiga</b> oling." },
    { q: "<code>li.remove()</code> nima qiladi?",
      options: ["<code>li</code> ning matnini o'chiradi","<code>li</code> ni sahifadan olib tashlaydi","<code>li</code> dan classlarni olib tashlaydi","butun ro'yxatni tozalaydi"], answer: 1,
      explain: "<code>remove()</code> elementning o'zini sahifadan olib tashlaydi (matnini emas, classlarini emas)." },
    { q: "<code>quti.classList.add(\"faol\")</code> nima qiladi?",
      options: ["<code>quti</code> ga <code>faol</code> classini qo'shadi","<code>faol</code> classini olib tashlaydi","<code>faol</code> class bormi-yo'qmi tekshiradi","<code>quti</code> matnini <code>faol</code> qiladi"], answer: 0,
      explain: "<code>add</code> — nishon taqish: element yangi class oladi, CSS shu class bo'yicha uni bezaydi." },
    { q: "<code>quti</code> da <code>a</code> classi yo'q. Quyidagi kod bajarilgach <code>a</code> class bormi?", code: "quti.classList.toggle(\"a\");\nquti.classList.toggle(\"a\");",
      options: ["bor, chunki 2 marta qo'shildi","xato chiqadi","bor, lekin ikki nusxada","yo'q: avval qo'shildi, keyin olib tashlandi"], answer: 3,
      explain: "<code>toggle</code> har chaqirilganda holatni almashtiradi: 1-chaqiruv qo'shadi, 2-chaqiruv olib tashlaydi." },
    { q: "Qaysi yozuv to'g'ri?",
      options: ["<code>quti.classList.add(\".faol\")</code>","<code>quti.classList.add(\"faol\")</code>","<code>quti.classList.add(faol)</code>","<code>quti.classList.add(\"bir ikki\")</code>"], answer: 1,
      explain: "Class nomi — matn, nuqtasiz va bo'sh joysiz. <code>\".faol\"</code> jim holda noto'g'ri nom beradi, <code>\"bir ikki\"</code> xato chiqaradi, qo'shtirnoqsiz <code>faol</code> — o'zgaruvchi qidiradi." },
    { q: "<code>const x = document.querySelector(\"#yoq\");</code> — bunday element yo'q. Keyin <code>x.append(li)</code> nima beradi?",
      options: ["jim o'tadi","<code>li</code> sahifaning boshiga tushadi","<code>TypeError</code>: <code>null</code> ning <code>append</code> ini o'qib bo'lmaydi","brauzer <code>#yoq</code> ni o'zi yaratadi"], answer: 2,
      explain: "<code>querySelector</code> topolmasa <code>null</code> beradi, <code>null</code> da <code>append</code> yo'q — <code>TypeError</code> (16-darsdagidek)." },
    { q: "<code>quti.classList.contains(\"faol\")</code> nimani qaytaradi?",
      options: ["<code>true</code> yoki <code>false</code>","matnni","elementning o'zini","sonni"], answer: 0,
      explain: "<code>contains</code> savolga javob beradi: class bormi? <code>true</code> yoki <code>false</code>. Uni <code>if</code> ichida ishlatamiz." }
  ],
  tasks: [
    {
      id: "xato-append",
      title: "Xatoni top: ulanmagan element",
      text: `<p><code>#qosh</code> bosilganda <code>#royxat</code> ga <code>Non</code> matnli <code>li</code> qo'shilishi kerak. Lekin bosganda hech narsa bo'lmayapti. Xatoni toping va tuzating (kodni qayta yozmang — faqat xatoni to'g'rilang).</p>`,
      expect: "ikki bosishdan keyin: Non | Non",
      starter: MODEL({ "#royxat": { tag: "ul" }, "#qosh": { tag: "button", text: "Qo'sh" } }) + `const royxat = document.querySelector("#royxat");\nconst qosh = document.querySelector("#qosh");\nqosh.addEventListener("click", () => {\n  const li = document.createElement("li");\n  li.textContent = "Non";\n});\n`,
      vars: [P1.init, P1.a],
      hint: `<p>Element yasaldi va matn berildi. Yana bitta qadam yetishmayapti: uni sahifaga <b>ulash</b>. Qaysi ota-elementga, qaysi usul bilan?</p>`,
      check(h){
        if (h.v(P1.init) !== "") return "Bosishdan oldin ro'yxat bo'sh bo'lishi kerak.";
        const a = h.v(P1.a);
        if (a === "" || a === undefined) return "Ikki marta bosilgandan keyin ro'yxat hali bo'sh. Yasalgan <code>li</code> ni <code>royxat</code> ga <code>append</code> qiling.";
        if (a !== "Non|Non") return "Kutilgan: <code>Non|Non</code> (2 bosish — 2 ta element), hozir: <code>" + a + "</code>.";
        return true;
      }
    },
    {
      id: "sonlar",
      title: "Sonlar ro'yxati",
      text: `<p><code>#royxat</code> ga 1 dan 5 gacha sonlarni <code>li</code> qilib qo'shing: <code>1</code>, <code>2</code>, <code>3</code>, <code>4</code>, <code>5</code>. Sikl ishlating. (Sahifa ochilganda darhol bajarilsin — tugma yo'q.)</p>`,
      expect: "5 ta li: 1 | 2 | 3 | 4 | 5",
      starter: MODEL({ "#royxat": { tag: "ul" } }) + `const royxat = document.querySelector("#royxat");\n`,
      vars: [P2.n, P2.t],
      hint: `<p><code>for (let i = 1; i &lt;= 5; i++)</code>. Ichida har aylanishda yangi <code>li</code> yasang: <code>createElement</code> → <code>textContent = i</code> → <code>append</code>.</p>`,
      check(h){
        const n = h.v(P2.n);
        if (n === "" || n === undefined) return "Ro'yxat bo'sh. <code>li</code> larni <code>royxat.append(li)</code> bilan ulang.";
        if (n !== "1|2|3|4|5") return "Kutilgan: <code>1|2|3|4|5</code>, hozir: <code>" + n + "</code>." + (String(n).split("|").length === 1 ? " Faqat bitta element qoldi — <code>createElement</code> ni sikl <b>ichiga</b> oling." : "");
        if (h.v(P2.t) !== "LI|LI|LI|LI|LI") return "Hamma elementlar <code>li</code> bo'lishi kerak.";
        return true;
      }
    },
    {
      id: "narxlar",
      title: "Do'kon narxlari",
      text: `<p><code>mahsulotlar</code> — obyektlar massivi. Har bir mahsulot uchun <code>li</code> yasab, <code>#royxat</code> ga qo'shing. Matn ko'rinishi: <code>non — 3000 so'm</code> (nom, bo'sh joy, uzun tire <code>—</code>, bo'sh joy, narx, <code>so'm</code>).</p>`,
      expect: "non — 3000 so'm | sut — 8000 so'm | tuxum — 12000 so'm",
      starter: MODEL({ "#royxat": { tag: "ul" } }) + `const royxat = document.querySelector("#royxat");\nconst mahsulotlar = [\n  { nom: "non", narx: 3000 },\n  { nom: "sut", narx: 8000 },\n  { nom: "tuxum", narx: 12000 }\n];\n`,
      vars: [P3.n],
      hint: `<p>Massiv bo'yicha aylaning (<code>for</code> yoki <code>forEach</code>). Matn: template literal — <code>\`\${m.nom} — \${m.narx} so'm\`</code>. Uzun tireni vazifa matnidan nusxalang.</p>`,
      check(h){
        const n = h.v(P3.n);
        if (n === "" || n === undefined) return "Ro'yxat bo'sh. Har bir <code>li</code> ni <code>append</code> qilishni unutmang.";
        if (n !== "non — 3000 so'm|sut — 8000 so'm|tuxum — 12000 so'm") return "Kutilgan: <code>non — 3000 so'm|sut — 8000 so'm|tuxum — 12000 so'm</code>, hozir: <code>" + n + "</code>.";
        return true;
      }
    },
    {
      id: "tun-rejimi",
      title: "Tun rejimi tugmasi",
      text: `<p><code>#tugma</code> da <code>Tunga o'tish</code> yozuvi turibdi. Bosilganda <code>#sahifa</code> ga <code>tun</code> classi qo'shilsin va tugma yozuvi <code>Kunga o'tish</code> bo'lsin. Yana bosilsa — <code>tun</code> class olib tashlansin va yozuv yana <code>Tunga o'tish</code> bo'lsin.</p>`,
      expect: "1: tun | Kunga o'tish; 2: (bo'sh) | Tunga o'tish; 3: tun | Kunga o'tish",
      starter: MODEL({ "#sahifa": {}, "#tugma": { tag: "button", text: "Tunga o'tish" } }) + `const sahifa = document.querySelector("#sahifa");\nconst tugma = document.querySelector("#tugma");\n`,
      vars: [P4.init, P4.p1, P4.p2, P4.p3],
      hint: `<p>Avval <code>sahifa.classList.toggle("tun");</code>. Keyin yozuvni tanlang: <code>if (sahifa.classList.contains("tun")) { ... } else { ... }</code> (<code>contains</code> — <code>true/false</code>).</p>`,
      check(h){
        if (h.v(P4.init) !== "|Tunga o'tish") return "Bosishdan oldin hech narsa o'zgarmasligi kerak.";
        if (h.v(P4.p1) !== "tun|Kunga o'tish") return "1-bosishdan keyin <code>tun</code> class va <code>Kunga o'tish</code> yozuvi kerak (format: class|yozuv), hozir: <code>" + h.v(P4.p1) + "</code>.";
        if (h.v(P4.p2) !== "|Tunga o'tish") return "2-bosishda <code>tun</code> olib tashlanib, yozuv <code>Tunga o'tish</code> bo'lishi kerak, hozir: <code>" + h.v(P4.p2) + "</code>.";
        if (h.v(P4.p3) !== "tun|Kunga o'tish") return "3-bosishda yana <code>tun|Kunga o'tish</code> bo'lishi kerak.";
        return true;
      }
    },
    {
      id: "hisoblagich",
      title: "Vazifalar soni",
      text: `<p>To-do list: <code>#qosh</code> bosilganda inputdagi matn <code>li</code> bo'lib <code>#royxat</code> ga qo'shilsin (bo'sh yoki faqat bo'sh joydan iborat matn qo'shilmasin), input bo'shatilsin. Har bir <code>li</code> bosilganda sahifadan o'chsin. <code>#soni</code> da doim <code>Vazifalar: N</code> ko'rinsin (N — ro'yxatdagi <code>li</code> lar soni). Boshida <code>Vazifalar: 0</code>.</p>`,
      expect: "Non, Sut qo'shildi: Vazifalar: 2; Non bosildi: Vazifalar: 1",
      starter: MODEL({ "#matn": { tag: "input" }, "#qosh": { tag: "button", text: "Qo'sh" }, "#royxat": { tag: "ul" }, "#soni": { tag: "p", text: "Vazifalar: 0" } }) + `const matn = document.querySelector("#matn");\nconst qosh = document.querySelector("#qosh");\nconst royxat = document.querySelector("#royxat");\nconst soni = document.querySelector("#soni");\n`,
      vars: [P5.init, P5.a, P5.b, P5.c, P5.d],
      hint: `<p>Sonni hisoblash: <code>royxat.children.length</code> (ro'yxatning bolalari soni, massivdagi <code>length</code> kabi). Uni yangilaydigan kichik funksiya yozing va ikki joyda chaqiring: element qo'shilgach va o'chirilgach (<code>li.remove()</code> dan <b>keyin</b>!).</p>`,
      check(h){
        if (h.v(P5.init) !== "Vazifalar: 0") return "Boshida <code>#soni</code> da <code>Vazifalar: 0</code> turishi kerak.";
        if (h.v(P5.a) !== "Vazifalar: 2|Non|Sut") return "Non va Sut qo'shilgach <code>Vazifalar: 2|Non|Sut</code> (hisob|ro'yxat) kutilgan edi, hozir: <code>" + h.v(P5.a) + "</code>.";
        if (h.v(P5.b) !== "Vazifalar: 2|Non|Sut") return "Bo'sh joylardan iborat matn qo'shilmasligi kerak, ro'yxat va hisob o'zgarmasligi kerak, hozir: <code>" + h.v(P5.b) + "</code>.";
        if (h.v(P5.c) !== "Vazifalar: 1|Sut") return "<code>Non</code> bosilganda u o'chishi va hisob <code>Vazifalar: 1</code> bo'lishi kerak, hozir: <code>" + h.v(P5.c) + "</code>. Hisobni <code>remove()</code> dan keyin yangilang.";
        if (h.v(P5.d) !== "Vazifalar: 0|") return "<code>Sut</code> ham bosilsa <code>Vazifalar: 0</code> va ro'yxat bo'sh bo'lishi kerak, hozir: <code>" + h.v(P5.d) + "</code>.";
        return true;
      }
    },
    {
      id: "svetofor",
      title: "Svetofor",
      text: `<p>Uchta tugma: <code>#qizil</code>, <code>#sariq</code>, <code>#yashil</code>. Har biri <code>#chiroq</code> ning classini o'zgartiradi: bosilgan tugmaning rangi (<code>qizil</code>, <code>sariq</code> yoki <code>yashil</code>) <b>yagona</b> class bo'lib qolsin — boshqa ranglar olib tashlansin. Boshida <code>#chiroq</code> da class yo'q.</p>`,
      expect: "qizil → qizil; yashil → yashil; sariq → sariq; qizil → qizil (har safar faqat bitta class)",
      starter: MODEL({ "#chiroq": {}, "#qizil": { tag: "button", text: "Qizil" }, "#sariq": { tag: "button", text: "Sariq" }, "#yashil": { tag: "button", text: "Yashil" } }) + `const chiroq = document.querySelector("#chiroq");\n`,
      vars: [P6.init, P6.q, P6.y, P6.s, P6.q2],
      hint: `<p>Funksiya ichida avval uchala rangni <code>remove</code> qiling (bitta chaqiruvda bir nechta nomni vergul bilan berish mumkin: <code>remove("a", "b")</code>) yoki uchta alohida qator. Keyin faqat kerakli rangni <code>add</code> qiling. Tugmalarni o'zingiz <code>querySelector</code> bilan toping.</p>`,
      check(h){
        if (h.v(P6.init) !== "") return "Boshida <code>#chiroq</code> da class bo'lmasligi kerak.";
        if (h.v(P6.q) !== "qizil") return "<code>#qizil</code> bosilganda <code>#chiroq</code> da faqat <code>qizil</code> class bo'lishi kerak, hozir: <code>" + h.v(P6.q) + "</code>.";
        if (h.v(P6.y) !== "yashil") return "Keyin <code>#yashil</code> bosilsa faqat <code>yashil</code> qolishi kerak (<code>qizil</code> olib tashlanishi kerak), hozir: <code>" + h.v(P6.y) + "</code>.";
        if (h.v(P6.s) !== "sariq") return "<code>#sariq</code> bosilganda faqat <code>sariq</code> bo'lishi kerak, hozir: <code>" + h.v(P6.s) + "</code>.";
        if (h.v(P6.q2) !== "qizil") return "<code>#qizil</code> yana bosilsa faqat <code>qizil</code> bo'lishi kerak, hozir: <code>" + h.v(P6.q2) + "</code>.";
        return true;
      }
    }
  ]
};
