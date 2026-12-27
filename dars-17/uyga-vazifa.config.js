// Dvigatel kodni DOM'siz muhitda ishga tushiradi: masalalarda "sahifa modeli" (soxta elementlar va __yoq hodisa yuboruvchisi) beriladi.
const MODEL = (els) => "// ===== Sahifa modeli (tegmang) =====\n" +
  "const __sahifa = {};\n" +
  "const __yasa = (t) => ({ textContent: t, innerHTML: t, value: '', style: {}, _h: {}, addEventListener(tur, fn) { if (typeof fn === 'function') (this._h[tur] = this._h[tur] || []).push(fn); } });\n" +
  Object.entries(els).map(([k, t]) => "__sahifa[" + JSON.stringify(k) + "] = __yasa(" + JSON.stringify(t) + ");\n").join("") +
  "const document = Object.assign(__yasa(''), { querySelector: (s) => __sahifa[s] || null });\n" +
  "const __yoq = (s, tur, q) => { const e = s === 'document' ? document : __sahifa[s]; if (q && q.value !== undefined) e.value = q.value; const ev = { type: tur, target: e, key: q && q.key }; (e._h[tur] || []).forEach(f => f(ev)); };\n" +
  "const __tut = (fn) => { const eski = console.log; const c = []; console.log = (...a) => c.push(a.join(' ')); try { fn(); } finally { console.log = eski; } return c.join('|'); };\n" +
  "// ===== Shu yerdan pastga yozing =====\n";
const _Q = (s) => "document.querySelector(" + JSON.stringify(s) + ")";
const _B = (s, tur, q) => "__yoq(" + JSON.stringify(s) + ", " + JSON.stringify(tur || "click") + (q ? ", " + JSON.stringify(q) : "") + ")";
const _C = (...a) => "(" + a.join(", ") + ")";               // ketma-ket bajarib, oxirgisini qaytaradi
const _bos = (s, n) => Array(n).fill(_B(s)).join(", ");       // s ni n marta bosish
const _T = (s) => _Q(s) + ".textContent";

// Probalar
const P1 = "__tut(() => { " + _B("#tugma") + "; })";
const P1i = _T("#xabar");
const P1b = _C(_B("#tugma"), _T("#xabar"));
const P2 = { init: _Q("#sahifa") + ".style.backgroundColor", tun: _C(_B("#tun"), _Q("#sahifa") + ".style.backgroundColor + '|' + " + _Q("#sahifa") + ".style.color"), kun: _C(_B("#kun"), _Q("#sahifa") + ".style.backgroundColor + '|' + " + _Q("#sahifa") + ".style.color") };
const P3 = { a: _C(_B("#matn", "input", { value: "salom" }), _T("#soni")), b: _C(_B("#matn", "input", { value: "" }), _T("#soni")), c: _C(_B("#matn", "input", { value: "Raqamli Avlod" }), _T("#soni")) };
const P4 = { a: _C(_B("#miqdor", "input", { value: "2" }), _T("#jami")), b: _C(_B("#miqdor", "input", { value: "10" }), _T("#jami")), c: _C(_B("#miqdor", "input", { value: "0" }), _T("#jami")) };
const _K = (k) => _C(_B("document", "keydown", { key: k }), _T("#son"));
const P5 = { init: _T("#son"), u3: _C(_B("document", "keydown", { key: "ArrowUp" }), _B("document", "keydown", { key: "ArrowUp" }), _K("ArrowUp")), d: _K("ArrowDown"), x: _K("x"), d3: _C(_B("document", "keydown", { key: "ArrowDown" }), _B("document", "keydown", { key: "ArrowDown" }), _K("ArrowDown")) };
const _SV = _T("#soni") + " + '|' + " + _T("#jami");
const P6 = { init: _SV, q2: _C(_bos("#qosh", 2), _SV), q3: _C(_B("#qosh"), _SV), t: _C(_B("#tozala"), _SV), q1: _C(_B("#qosh"), "(" + _SV + ")") };

window.LAB = {
  mode: "uyga-vazifa",
  storageKey: "rajs-d17-uv-v1",
  pageTitle: "JS Uyga vazifa · 17-dars",
  eyebrow: "17-dars · Uyga vazifa",
  title: "Hodisalar (events)",
  reportTitle: "JavaScript · 17-dars uyga vazifasi",
  intro: "Avval testni yeching (har bir savolga bitta urinish), keyin 6 ta masalani bajaring. Masalalarda haqiqiy sahifa o'rniga kichik <b>sahifa modeli</b> beriladi (kod boshidagi <code>// Sahifa modeli</code>, unga tegmang): tekshirish paytida u tugmalarni \"bosadi\" va inputlarga matn yozadi. Oxirida <b>Natija va yuborish</b> bo'limida natijani nusxalab, o'qituvchiga Telegram orqali yuboring.",
  quiz: [
    { q: "<code>addEventListener</code> nima qiladi?",
      options: ["hodisa bo'lganda ishlaydigan funksiyani o'rnatadi","funksiyani darhol ishga tushiradi","elementni sahifadan o'chiradi","elementning matnini o'zgartiradi"], answer: 0,
      explain: "U \"qo'ng'iroq o'rnatadi\": hodisa (masalan bosish) bo'lganda berilgan funksiya ishlaydi. O'rnatish paytida funksiya ishlamaydi." },
    { q: "Nega bu kod bosishni kutmay, darhol ishlab ketadi?", code: "tugma.addEventListener(\"click\", salom());",
      options: ["<code>\"click\"</code> noto'g'ri yozilgan","<code>tugma</code> topilmagan","<code>addEventListener</code> faqat bir marta ishlaydi","<code>salom()</code> funksiyani chaqirib yuboradi, <code>salom</code> bo'lishi kerak edi"], answer: 3,
      explain: "Qavs — \"hozir ishlat\" degani. Funksiyani faqat <b>nomi</b> bilan beramiz: <code>salom</code>, yoki <code>() =&gt; salom()</code>." },
    { q: "Qaysi hodisa nomi to'g'ri yozilgan?",
      options: ["<code>\"onclick\"</code>","<code>\"Click\"</code>","<code>\"click\"</code>","<code>click</code> (qo'shtirnoqsiz)"], answer: 2,
      explain: "Hodisa nomi — matn, kichik harflar bilan, <code>on</code>siz: <code>\"click\"</code>. Noto'g'ri nom xato bermaydi — jimgina ishlamaydi!" },
    { q: "Input ichiga yozilgan har bir harfni kuzatish uchun qaysi hodisa kerak?",
      options: ["<code>\"click\"</code>","<code>\"keyup\"</code> faqat bo'sh joyda","<code>\"submit\"</code>","<code>\"input\"</code>"], answer: 3,
      explain: "<code>\"input\"</code> maydondagi matn har o'zgarganda ishlaydi. <code>\"click\"</code> — bosish uchun." },
    { q: "Inputga <code>5</code> yozildi. Bu nima chiqaradi?", code: "inp.addEventListener(\"input\", (e) => {\n  console.log(e.target.value + 1);\n});",
      options: ["<code>6</code>","<code>\"51\"</code> (matn)","<code>NaN</code>","<code>TypeError</code>"], answer: 1,
      explain: "<code>value</code> doim matn. Matn + son = matnlar yopishadi: <code>\"51\"</code>. To'g'risi: <code>Number(e.target.value) + 1</code>." },
    { q: "<code>event.key</code> nimani beradi?",
      options: ["klaviaturada bosilgan tugma nomi (masalan <code>\"Enter\"</code>)","bosilgan elementning matnini","hodisa nechanchi marta bo'lganini","sichqoncha qayerda ekanini"], answer: 0,
      explain: "<code>keydown</code> hodisasida <code>event.key</code> bosilgan tugma nomi: <code>\"a\"</code>, <code>\"5\"</code>, <code>\"Enter\"</code>, <code>\"Escape\"</code>." },
    { q: "Hisoblagich nega har doim <code>1</code> da qotib qoladi?", code: "plus.addEventListener(\"click\", () => {\n  let son = 0;\n  son = son + 1;\n  korsat.textContent = son;\n});",
      options: ["<code>+</code> operatori noto'g'ri","<code>korsat</code> topilmagan","<code>let son = 0</code> funksiya ichida — har bosishda yangidan 0 bo'ladi","<code>textContent</code> songa ishlamaydi"], answer: 2,
      explain: "O'zgaruvchi funksiya ichida bo'lsa, har bosishda yangidan yaratiladi. Uni funksiyadan <b>tashqariga</b>, tepaga chiqaring." },
    { q: "<code>event.target</code> nima?",
      options: ["hodisa nomi","hodisa sodir bo'lgan element","bosilgan tugma","sahifaning manzili"], answer: 1,
      explain: "<code>event.target</code> — hodisa bo'lgan element. Inputda: <code>event.target.value</code> — shu inputdagi matn." },
    { q: "<code>const x = document.querySelector(\"#yoq\"); x.addEventListener(\"click\", f);</code> — element sahifada yo'q. Nima bo'ladi?",
      options: ["jim o'tadi, hech narsa bo'lmaydi","<code>TypeError</code>: <code>null</code> ning <code>addEventListener</code>'ini o'qib bo'lmaydi","<code>f</code> darhol ishlaydi","brauzer elementni o'zi yaratadi"], answer: 1,
      explain: "<code>querySelector</code> topolmasa <code>null</code> beradi. <code>null</code> ning ichidan <code>addEventListener</code> topib bo'lmaydi — <code>TypeError</code> (16-darsdagidek)." },
    { q: "Bitta tugmaga <code>click</code> uchun ikkita <code>addEventListener</code> qo'shildi. Bosilganda nima bo'ladi?",
      options: ["faqat birinchisi ishlaydi","faqat oxirgisi ishlaydi","xato chiqadi","ikkalasi ham ketma-ket ishlaydi"], answer: 3,
      explain: "Bir hodisaga bir nechta funksiya biriktirsa bo'ladi — hammasi qo'shilish tartibida ishlaydi (bitta eshikka ikkita qo'ng'iroq)." }
  ],
  tasks: [
    {
      id: "xato-qavs",
      title: "Xatoni top: qavs",
      text: `<p><code>#tugma</code> bosilganda <code>#xabar</code> da <code>Salom!</code> chiqishi kerak. Lekin sahifa ochilishi bilan xabar chiqib bo'ladi va bosganda hech narsa bo'lmaydi. Xatoni toping va tuzating (kodni qayta yozmang — faqat xatoni to'g'rilang).</p>`,
      expect: "ochilganda #xabar bo'sh; bosilgach: Salom!",
      starter: MODEL({ "#tugma": "Bos", "#xabar": "" }) + `const tugma = document.querySelector("#tugma");\nconst xabar = document.querySelector("#xabar");\nfunction salom() {\n  xabar.textContent = "Salom!";\n}\ntugma.addEventListener("click", salom());\n`,
      vars: [P1i, P1b],
      hint: `<p>Oxirgi qatorga qarang: <code>salom()</code> funksiyani <b>hozir</b> ishlatadi. Biz uni faqat bosilganda ishlatmoqchimiz — nomi qanday yoziladi?</p>`,
      check(h){
        if (h.v(P1i) !== "") return "Sahifa ochilishi bilan <code>#xabar</code> da <code>" + h.v(P1i) + "</code> turibdi — funksiya bosishsiz ishlab ketdi. <code>addEventListener</code> ga funksiyani <b>chaqirmasdan</b>, faqat nomini bering.";
        if (h.v(P1b) !== "Salom!") return "Tugma bosilgandan keyin <code>#xabar</code> da <code>Salom!</code> chiqishi kerak (hozir: <code>" + h.v(P1b) + "</code>).";
        return true;
      }
    },
    {
      id: "tun-kun",
      title: "Tun va kun rejimi",
      text: `<p><code>#tun</code> tugmasi bosilsa, <code>#sahifa</code> ning orqa foni <code>black</code>, matn rangi <code>white</code> bo'lsin. <code>#kun</code> bosilsa — orqa fon <code>white</code>, matn rangi <code>black</code>.</p>`,
      expect: "#tun → black/white; #kun → white/black",
      starter: MODEL({ "#sahifa": "", "#tun": "Tun", "#kun": "Kun" }),
      vars: [P2.init, P2.tun, P2.kun],
      hint: `<p>Ikkita tugma — ikkita <code>addEventListener</code>. Ichida <code>sahifa.style.backgroundColor</code> va <code>sahifa.style.color</code> ni yozing (camelCase, qiymat — matn).</p>`,
      check(h){
        if (h.v(P2.init)) return "Bosishdan oldin <code>#sahifa</code> ning rangi o'zgarmasligi kerak. Rangni funksiya <b>ichiga</b> yozing.";
        if (h.v(P2.tun) !== "black|white") return "<code>#tun</code> bosilganda orqa fon <code>black</code>, matn rangi <code>white</code> bo'lishi kerak (hozir: <code>" + h.v(P2.tun) + "</code> — orqa fon|rang).";
        if (h.v(P2.kun) !== "white|black") return "<code>#kun</code> bosilganda orqa fon <code>white</code>, matn rangi <code>black</code> bo'lishi kerak (hozir: <code>" + h.v(P2.kun) + "</code>).";
        return true;
      }
    },
    {
      id: "belgilar",
      title: "Belgilar hisoblagichi",
      text: `<p><code>#matn</code> inputiga yozilganda <code>#soni</code> da <code>Belgilar: N</code> chiqsin (<code>N</code> — yozilgan matn uzunligi). <code>salom</code> yozilsa: <code>Belgilar: 5</code>. Bo'sh bo'lsa: <code>Belgilar: 0</code>.</p>`,
      expect: "salom → Belgilar: 5",
      starter: MODEL({ "#matn": "", "#soni": "" }),
      vars: [P3.a, P3.b, P3.c],
      hint: `<p>Matnning uzunligi — <code>.length</code> (11-dars, massivlardagi kabi): <code>event.target.value.length</code>. Hodisa nomi <code>"input"</code>.</p>`,
      check(h){
        if (h.v(P3.a) !== "Belgilar: 5") return "<code>salom</code> yozilganda <code>Belgilar: 5</code> kutilgan edi, hozir <code>" + h.v(P3.a) + "</code>.";
        if (h.v(P3.b) !== "Belgilar: 0") return "Matn o'chirilganda <code>Belgilar: 0</code> bo'lishi kerak.";
        if (h.v(P3.c) !== "Belgilar: 13") return "<code>Raqamli Avlod</code> — 13 ta belgi (bo'sh joy ham sanaladi): <code>Belgilar: 13</code>.";
        return true;
      }
    },
    {
      id: "jami",
      title: "Do'kon: jami narx",
      text: `<p>Bitta non — <code>3000</code> so'm. <code>#miqdor</code> inputiga nechta non yozilsa, <code>#jami</code> da <code>Jami: X so'm</code> chiqsin. Masalan <code>2</code> yozilsa: <code>Jami: 6000 so'm</code>. Esda tuting: <code>value</code> — matn!</p>`,
      expect: "2 → Jami: 6000 so'm",
      starter: MODEL({ "#miqdor": "", "#jami": "" }) + `const NARX = 3000;\n`,
      vars: [P4.a, P4.b, P4.c],
      hint: `<p><code>Number(event.target.value) * NARX</code> — natijani template literal bilan yozing: <code>\`Jami: \${...} so'm\`</code>.</p>`,
      check(h){
        if (h.v(P4.a) !== "Jami: 6000 so'm") return "<code>2</code> yozilganda <code>Jami: 6000 so'm</code> kutilgan edi, hozir <code>" + h.v(P4.a) + "</code>.";
        if (h.v(P4.b) !== "Jami: 30000 so'm") return "<code>10</code> yozilganda <code>Jami: 30000 so'm</code> bo'lishi kerak.";
        if (h.v(P4.c) !== "Jami: 0 so'm") return "<code>0</code> yozilganda <code>Jami: 0 so'm</code> bo'lishi kerak.";
        return true;
      }
    },
    {
      id: "strelkalar",
      title: "Strelka tugmalari",
      text: `<p><code>#son</code> da <code>0</code> turibdi. Klaviaturada <code>ArrowUp</code> bosilsa son <b>1 ga oshsin</b>, <code>ArrowDown</code> bosilsa <b>1 ga kamaysin</b>. Boshqa tugmalar sonni o'zgartirmasin. (<code>keydown</code> ni <code>document</code> da kuzating.)</p>`,
      expect: "↑↑↑ → 3, ↓ → 2, x → 2, ↓↓↓ → -1",
      starter: MODEL({ "#son": "0" }) + `let son = 0;\nconst korsat = document.querySelector("#son");\n`,
      vars: [P5.init, P5.u3, P5.d, P5.x, P5.d3],
      hint: `<p><code>document.addEventListener("keydown", (event) => { ... })</code>. Ichida <code>if (event.key === "ArrowUp") ... else if (event.key === "ArrowDown") ...</code>. Matnni faqat sonni o'zgartirganda yangilash shart emas — oxirida yangilasangiz ham bo'ladi.</p>`,
      check(h){
        const g = k => String(h.v(P5[k]));
        if (g("init") !== "0") return "Hech narsa bosilmaguncha <code>#son</code> da <code>0</code> turishi kerak.";
        if (g("u3") !== "3") return "<code>ArrowUp</code> uch marta bosilgach <code>3</code> kutilgan edi, hozir <code>" + g("u3") + "</code>. Tugma nomi — <code>event.key === \"ArrowUp\"</code>.";
        if (g("d") !== "2") return "<code>ArrowDown</code> bosilganda son 1 ga kamayishi kerak: <code>2</code> (hozir: <code>" + g("d") + "</code>).";
        if (g("x") !== "2") return "Boshqa tugma (<code>x</code>) sonni o'zgartirmasligi kerak.";
        if (g("d3") !== "-1") return "Yana uch marta <code>ArrowDown</code> bosilsa <code>-1</code> bo'lishi kerak (hozir: <code>" + g("d3") + "</code>).";
        return true;
      }
    },
    {
      id: "savat",
      title: "Savat",
      text: `<p>Bitta olma — <code>5000</code> so'm. <code>#soni</code> da <code>0</code>, <code>#jami</code> da <code>0 so'm</code> turibdi. <code>#qosh</code> bosilganda savatdagi olma soni 1 ga oshsin: <code>#soni</code> — olmalar soni, <code>#jami</code> — <code>N so'm</code> (olmalar soni × 5000). <code>#tozala</code> bosilsa ikkalasi boshlang'ich holatga qaytsin. Masalan 2 marta bosilsa: <code>2</code> va <code>10000 so'm</code>.</p>`,
      expect: "2 marta: 2 | 10000 so'm; tozala: 0 | 0 so'm",
      starter: MODEL({ "#soni": "0", "#jami": "0 so'm", "#qosh": "Qo'sh", "#tozala": "Tozala" }) + `const NARX = 5000;\nlet soni = 0;\n`,
      vars: [P6.init, P6.q2, P6.q3, P6.t, P6.q1],
      hint: `<p>Ikki tugma — ikki <code>addEventListener</code>. <code>#qosh</code>: <code>soni = soni + 1</code>. <code>#tozala</code>: <code>soni = 0</code>. Ikkalasida ham ikkita elementning matnini yangilang: <code>#soni</code> ga <code>soni</code>, <code>#jami</code> ga \`\${soni * NARX} so'm\`. Takrorlanayotgan qismni funksiyaga chiqarsangiz qulay (9-dars).</p>`,
      check(h){
        const g = k => String(h.v(P6[k]));
        if (g("init") !== "0|0 so'm") return "Boshida <code>#soni</code> — <code>0</code>, <code>#jami</code> — <code>0 so'm</code> bo'lishi kerak. Matnni faqat bosilganda o'zgartiring.";
        if (g("q2") !== "2|10000 so'm") return "<code>#qosh</code> ikki marta bosilgach <code>2|10000 so'm</code> kutilgan edi (soni|jami), hozir <code>" + g("q2") + "</code>.";
        if (g("q3") !== "3|15000 so'm") return "Yana bir marta bosilsa <code>3|15000 so'm</code> bo'lishi kerak, hozir <code>" + g("q3") + "</code>.";
        if (g("t") !== "0|0 so'm") return "<code>#tozala</code> bosilganda <code>0|0 so'm</code> bo'lishi kerak, hozir <code>" + g("t") + "</code>. <code>soni</code> o'zgaruvchisini ham 0 qiling.";
        if (g("q1") !== "1|5000 so'm") return "Tozalagandan keyin <code>#qosh</code> bosilsa <code>1|5000 so'm</code> bo'lishi kerak (savat 0 dan boshlanadi), hozir <code>" + g("q1") + "</code>.";
        return true;
      }
    }
  ]
};
