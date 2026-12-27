// Laboratoriya dvigateli kodni DOM'siz muhitda ishga tushiradi, shuning uchun har bir masalada kichik
// "sahifa modeli" beriladi: elementlar, addEventListener va hodisani "yuboruvchi" __yoq(...) yordamchisi.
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

// Probalar (vars ham, check ham shulardan foydalanadi)
const P1 = "__tut(() => { " + _B("#tugma") + "; " + _B("#tugma") + "; })";
const P3 = { init: _T("#son"), b1: _C(_B("#plus"), _T("#son")), b3: _C(_bos("#plus", 2), _T("#son")) };
const P4 = { init: _T("#son"), p3: _C(_bos("#plus", 3), _T("#son")), m1: _C(_B("#minus"), _T("#son")), m3: _C(_bos("#minus", 3), _T("#son")) };
const P5 = { init: _Q("#quti") + ".style.backgroundColor", q: _C(_B("#qizil"), _Q("#quti") + ".style.backgroundColor"), y: _C(_B("#yashil"), _Q("#quti") + ".style.backgroundColor"), s: _C(_B("#sariq"), _Q("#quti") + ".style.backgroundColor") };
const P6 = { init: _T("#salom"), a: _C(_B("#ism", "input", { value: "Ali" }), _T("#salom")), v: _C(_B("#ism", "input", { value: "Vali" }), _T("#salom")) };
const P7 = { a: _C(_B("#yosh", "input", { value: "13" }), _T("#natija")), b: _C(_B("#yosh", "input", { value: "9" }), _T("#natija")) };
const P8 = { init: _T("#xabar"), e: _C(_B("document", "keydown", { key: "Enter" }), _T("#xabar")), a: _C(_B("document", "keydown", { key: "a" }), _T("#xabar")), esc: _C(_B("document", "keydown", { key: "Escape" }), _T("#xabar")) };
const _S = _Q("#son") + ".textContent + '|' + " + _Q("#son") + ".style.color";
const P9 = { m0: _C(_B("#minus"), _S), p3: _C(_bos("#plus", 3), _S), m3: _C(_bos("#minus", 3), _S), p12: _C(_bos("#plus", 12), _S), p13: _C(_B("#plus"), _S) };

window.LAB = {
  mode: "amaliyot",
  storageKey: "rajs-d17-amaliyot-v1",
  pageTitle: "JS Laboratoriya · 17-dars",
  eyebrow: "17-dars · Amaliy mashg'ulot",
  title: "Hodisalar: sahifa bosishga javob beradi",
  intro: "Kodni yozing, <b>▶ Ishga tushirish</b> tugmasini bosing (yoki <code>Ctrl + Enter</code>). Natija to'g'ri bo'lsa, masala yashil bo'ladi. Ishlaringiz shu brauzerda saqlanib qoladi.<br><br><b>Eslatma:</b> laboratoriyada haqiqiy bosish yo'q. Kod boshidagi <b>sahifa modeli</b> (<code>// Sahifa modeli</code>, unga tegmang) tekshirish paytida tugmalarni \"o'zi bosadi\" va matn yozadi. Siz yozadigan kod esa haqiqiy <code>addEventListener</code> kodining o'zi.",
  tasks: [
    {
      id: "bosildi",
      title: "Birinchi qo'ng'iroq",
      text: `<p>Sahifada <code>#tugma</code> bor. U bosilganda konsolga <code>Bosildi!</code> chiqsin. Diqqat: sahifa ochilganda hech narsa chiqmasin — faqat <b>bosilganda</b>! (Tekshirish paytida tugma ikki marta bosiladi.)</p>
             <pre>Bosildi!
Bosildi!</pre>`,
      expect: "ikki bosishda: Bosildi! ikki marta",
      starter: MODEL({ "#tugma": "Bos menga" }) + `const tugma = document.querySelector("#tugma");\n`,
      vars: [P1],
      hint: `<p><code>tugma.addEventListener("click", () => { ... });</code> — figurali qavs ichiga <code>console.log("Bosildi!")</code> yozing.</p>`,
      solution: MODEL({ "#tugma": "Bos menga" }) + `const tugma = document.querySelector("#tugma");\ntugma.addEventListener("click", () => {\n  console.log("Bosildi!");\n});`,
      check(h){
        if (h.logs.length > 0) return "Sahifa ochilganda hech narsa chiqmasligi kerak, lekin <code>" + h.logs[0] + "</code> chiqdi. Funksiyani <b>chaqirib</b> yubormadingizmi? Funksiya faqat bosilganda ishlashi kerak.";
        if (!h.has(/addEventListener\s*\(/)) return "<code>tugma.addEventListener(\"click\", ...)</code> yozing.";
        const t = h.v(P1);
        if (t !== "Bosildi!|Bosildi!") return "Tugma ikki marta bosilganda <code>Bosildi!</code> ikki marta chiqishi kerak, lekin chiqqan: <code>" + (t === "" ? "hech narsa" : t) + "</code>.";
        return true;
      },
      success: "Qo'ng'iroq o'rnatildi! Funksiya endi har bosilganda ishlaydi."
    },
    {
      id: "salom-matn",
      title: "Tugma xabar yozadi",
      text: `<p><code>#tugma</code> bosilganda <code>#xabar</code> elementining matni <code>Salom, dunyo!</code> bo'lsin. Bosishdan oldin esa matn bo'sh qolishi kerak.</p>`,
      expect: "bosilgach #xabar: Salom, dunyo!",
      starter: MODEL({ "#tugma": "Bos menga", "#xabar": "" }) + `const tugma = document.querySelector("#tugma");\nconst xabar = document.querySelector("#xabar");\n`,
      vars: [_T("#xabar"), _C(_B("#tugma"), _T("#xabar"))],
      hint: `<p>Funksiya ichida 16-darsdagidek yozing: <code>xabar.textContent = "Salom, dunyo!";</code></p>`,
      solution: MODEL({ "#tugma": "Bos menga", "#xabar": "" }) + `const tugma = document.querySelector("#tugma");\nconst xabar = document.querySelector("#xabar");\ntugma.addEventListener("click", () => {\n  xabar.textContent = "Salom, dunyo!";\n});`,
      check(h){
        if (h.v(_T("#xabar")) !== "") return "Sahifa ochilganda <code>#xabar</code> bo'sh bo'lishi kerak. Matnni funksiya <b>ichiga</b> yozing — shunda faqat bosilganda o'zgaradi.";
        const t = h.v(_C(_B("#tugma"), _T("#xabar")));
        if (t !== "Salom, dunyo!") return "Tugma bosilgandan keyin <code>#xabar</code> matni <code>" + t + "</code> bo'lib qoldi. Kerak: <code>Salom, dunyo!</code>.";
        return true;
      },
      success: "Hodisa + <code>textContent</code> — interaktiv sahifaning asosi."
    },
    {
      id: "plus",
      title: "Hisoblagich: +1",
      text: `<p><code>#son</code> da <code>0</code> turibdi. <code>#plus</code> bosilganda son <b>1 ga oshsin</b>: 1, 2, 3... Hisoblagich o'zgaruvchisini funksiyadan <b>tashqarida</b> e'lon qiling.</p>`,
      expect: "3 marta bosilgach: 3",
      starter: MODEL({ "#son": "0", "#plus": "+" }) + `let son = 0;\nconst korsat = document.querySelector("#son");\nconst plus = document.querySelector("#plus");\n`,
      vars: [P3.init, P3.b1, P3.b3],
      hint: `<p>Funksiya ichida: <code>son = son + 1;</code> keyin <code>korsat.textContent = son;</code>. <code>let son</code> allaqachon tepada turibdi — uni ichkariga qaytarmang.</p>`,
      solution: MODEL({ "#son": "0", "#plus": "+" }) + `let son = 0;\nconst korsat = document.querySelector("#son");\nconst plus = document.querySelector("#plus");\nplus.addEventListener("click", () => {\n  son = son + 1;\n  korsat.textContent = son;\n});`,
      check(h){
        if (String(h.v(P3.init)) !== "0") return "Bosishdan oldin <code>#son</code> da <code>0</code> turishi kerak.";
        if (String(h.v(P3.b1)) !== "1") return "Bir marta bosgandan keyin <code>1</code> kutilgan edi, hozir <code>" + h.v(P3.b1) + "</code>.";
        if (String(h.v(P3.b3)) !== "3") return "Uch marta bosgandan keyin <code>3</code> kutilgan edi, hozir <code>" + h.v(P3.b3) + "</code>. Hisoblagich o'zgaruvchisi funksiya <b>tashqarisida</b> bo'lsin — shunda bosishlar orasida eslab qoladi.";
        return true;
      },
      success: "Holat funksiyadan tashqarida saqlanadi — hisoblagich shunday ishlaydi."
    },
    {
      id: "plus-minus",
      title: "Hisoblagich: + va −",
      text: `<p>Endi ikkita tugma: <code>#plus</code> sonni 1 ga oshirsin, <code>#minus</code> 1 ga kamaytirsin. <code>#son</code> dagi son 0 dan boshlanadi. Manfiy songa ham tushishi mumkin: <code>-1</code>.</p>`,
      expect: "+++ → 3, − → 2, −−− → -1",
      starter: MODEL({ "#son": "0", "#plus": "+", "#minus": "-" }) + `let son = 0;\nconst korsat = document.querySelector("#son");\n`,
      vars: [P4.init, P4.p3, P4.m1, P4.m3],
      hint: `<p>Har tugmaga o'z <code>addEventListener</code> kerak. Ikkalasi ham bitta <code>son</code> ni o'zgartiradi. Tugmalarni o'zingiz <code>querySelector("#plus")</code> bilan toping.</p>`,
      solution: MODEL({ "#son": "0", "#plus": "+", "#minus": "-" }) + `let son = 0;\nconst korsat = document.querySelector("#son");\nconst plus = document.querySelector("#plus");\nconst minus = document.querySelector("#minus");\nplus.addEventListener("click", () => {\n  son = son + 1;\n  korsat.textContent = son;\n});\nminus.addEventListener("click", () => {\n  son = son - 1;\n  korsat.textContent = son;\n});`,
      check(h){
        const g = k => String(h.v(P4[k]));
        if (g("p3") !== "3") return "<code>#plus</code> uch marta bosilgach <code>3</code> kutilgan edi, hozir <code>" + g("p3") + "</code>.";
        if (g("m1") !== "2") return "Keyin <code>#minus</code> bir marta bosilsa <code>2</code> bo'lishi kerak, hozir <code>" + g("m1") + "</code>.";
        if (g("m3") !== "-1") return "Yana uch marta <code>#minus</code> bosilsa <code>-1</code> bo'lishi kerak, hozir <code>" + g("m3") + "</code>.";
        return true;
      },
      success: "Ikki qo'ng'iroq, bitta umumiy o'zgaruvchi. Hisoblagich tayyor!"
    },
    {
      id: "rang",
      title: "Rang almashtirgich",
      text: `<p>Uchta tugma bor: <code>#qizil</code>, <code>#yashil</code>, <code>#sariq</code>. Ular <code>#quti</code> ning orqa fonini (<code>backgroundColor</code>) mos ravishda <code>crimson</code>, <code>green</code>, <code>gold</code> qilsin.</p>`,
      expect: "#qizil → crimson, #yashil → green, #sariq → gold",
      starter: MODEL({ "#quti": "", "#qizil": "Qizil", "#yashil": "Yashil", "#sariq": "Sariq" }) + `const quti = document.querySelector("#quti");\n`,
      vars: [P5.init, P5.q, P5.y, P5.s],
      hint: `<p>Har tugma uchun: tugmani toping, <code>addEventListener("click", ...)</code>, ichida <code>quti.style.backgroundColor = "...";</code> (camelCase!).</p>`,
      solution: MODEL({ "#quti": "", "#qizil": "Qizil", "#yashil": "Yashil", "#sariq": "Sariq" }) + `const quti = document.querySelector("#quti");\nconst qizil = document.querySelector("#qizil");\nconst yashil = document.querySelector("#yashil");\nconst sariq = document.querySelector("#sariq");\nqizil.addEventListener("click", () => {\n  quti.style.backgroundColor = "crimson";\n});\nyashil.addEventListener("click", () => {\n  quti.style.backgroundColor = "green";\n});\nsariq.addEventListener("click", () => {\n  quti.style.backgroundColor = "gold";\n});`,
      check(h){
        if (h.v(P5.init)) return "Bosishdan oldin <code>#quti</code> rangi o'zgarmasligi kerak. Rangni funksiya <b>ichiga</b> yozing.";
        if (h.v(P5.q) !== "crimson") return "<code>#qizil</code> bosilganda <code>#quti</code> orqa foni <code>crimson</code> bo'lishi kerak (hozir: <code>" + h.v(P5.q) + "</code>).";
        if (h.v(P5.y) !== "green") return "<code>#yashil</code> bosilganda orqa fon <code>green</code> bo'lishi kerak.";
        if (h.v(P5.s) !== "gold") return "<code>#sariq</code> bosilganda orqa fon <code>gold</code> bo'lishi kerak.";
        return true;
      },
      success: "Hodisa + <code>style</code>. Bunday tugmalar har bir saytda bor."
    },
    {
      id: "input-salom",
      title: "Yozganingiz darhol ko'rinsin",
      text: `<p><code>#ism</code> — input maydon. Unga yozilgan har bir o'zgarishda (<code>"input"</code> hodisasi) <code>#salom</code> matni <code>Salom, ISM!</code> bo'lsin. Masalan "Ali" yozilsa: <code>Salom, Ali!</code>.</p>`,
      expect: "Ali yozilsa #salom: Salom, Ali!",
      starter: MODEL({ "#ism": "", "#salom": "" }) + `const ism = document.querySelector("#ism");\nconst salom = document.querySelector("#salom");\n`,
      vars: [P6.init, P6.a, P6.v],
      hint: `<p><code>ism.addEventListener("input", (event) => { ... })</code>. Ichida yozilgan matn: <code>event.target.value</code> (yoki <code>ism.value</code>). Template literal: <code>\`Salom, \${...}!\`</code>.</p>`,
      solution: MODEL({ "#ism": "", "#salom": "" }) + `const ism = document.querySelector("#ism");\nconst salom = document.querySelector("#salom");\nism.addEventListener("input", (event) => {\n  salom.textContent = \`Salom, \${event.target.value}!\`;\n});`,
      check(h){
        if (h.v(P6.init) !== "") return "Yozishdan oldin <code>#salom</code> bo'sh bo'lishi kerak.";
        if (h.v(P6.a) !== "Salom, Ali!") return "\"Ali\" yozilganda <code>Salom, Ali!</code> kutilgan edi, hozir <code>" + h.v(P6.a) + "</code>. Hodisa nomi <code>\"input\"</code>, matn esa <code>event.target.value</code> da.";
        if (h.v(P6.v) !== "Salom, Vali!") return "\"Vali\" yozilganda <code>Salom, Vali!</code> bo'lishi kerak.";
        return true;
      },
      success: "<code>\"input\"</code> hodisasi har harfda ishlaydi — jonli yangilanish shunday yasaladi."
    },
    {
      id: "yosh",
      title: "Keyingi yil necha yosh?",
      text: `<p><code>#yosh</code> inputiga yosh yozilganda <code>#natija</code> da <code>Keyingi yil: N yosh</code> chiqsin (<code>N</code> — yozilgan yosh + 1). <code>13</code> yozilsa: <code>Keyingi yil: 14 yosh</code>. Esda tuting: <code>value</code> — matn!</p>`,
      expect: "13 → Keyingi yil: 14 yosh",
      starter: MODEL({ "#yosh": "", "#natija": "" }) + `const yosh = document.querySelector("#yosh");\nconst natija = document.querySelector("#natija");\n`,
      vars: [P7.a, P7.b],
      hint: `<p><code>"13" + 1</code> — bu <code>"131"</code>! Avval <code>Number(event.target.value)</code> bilan songa aylantiring, keyin <code>+ 1</code>.</p>`,
      solution: MODEL({ "#yosh": "", "#natija": "" }) + `const yosh = document.querySelector("#yosh");\nconst natija = document.querySelector("#natija");\nyosh.addEventListener("input", (event) => {\n  const n = Number(event.target.value);\n  natija.textContent = \`Keyingi yil: \${n + 1} yosh\`;\n});`,
      check(h){
        if (h.v(P7.a) !== "Keyingi yil: 14 yosh") return "13 yozilganda <code>Keyingi yil: 14 yosh</code> kutilgan edi, hozir <code>" + h.v(P7.a) + "</code>. <code>input.value</code> matn — <code>Number(...)</code> bilan songa aylantirdingizmi?";
        if (h.v(P7.b) !== "Keyingi yil: 10 yosh") return "9 yozilganda <code>Keyingi yil: 10 yosh</code> bo'lishi kerak.";
        return true;
      },
      success: "<code>value</code> ham, <code>textContent</code> ham — doim matn. <code>Number(...)</code> esingizda bo'lsin."
    },
    {
      id: "enter",
      title: "Qaysi tugma bosildi?",
      text: `<p>Butun sahifa uchun <code>"keydown"</code> hodisasini kuzating (<code>document.addEventListener</code>). <code>Enter</code> bosilsa <code>#xabar</code> da <code>Enter bosildi!</code> chiqsin. Boshqa tugma bosilsa: <code>Boshqa tugma: TUGMA</code> (masalan <code>Boshqa tugma: a</code>). Bosilgan tugma nomi — <code>event.key</code>.</p>`,
      expect: "Enter → Enter bosildi!; a → Boshqa tugma: a",
      starter: MODEL({ "#xabar": "" }) + `const xabar = document.querySelector("#xabar");\n`,
      vars: [P8.init, P8.e, P8.a, P8.esc],
      hint: `<p><code>document.addEventListener("keydown", (event) => { ... })</code>. Ichida <code>if (event.key === "Enter") { ... } else { ... }</code> (4-dars).</p>`,
      solution: MODEL({ "#xabar": "" }) + `const xabar = document.querySelector("#xabar");\ndocument.addEventListener("keydown", (event) => {\n  if (event.key === "Enter") {\n    xabar.textContent = "Enter bosildi!";\n  } else {\n    xabar.textContent = "Boshqa tugma: " + event.key;\n  }\n});`,
      check(h){
        if (h.v(P8.init) !== "") return "Hech narsa bosilmaguncha <code>#xabar</code> bo'sh bo'lishi kerak.";
        if (h.v(P8.e) !== "Enter bosildi!") return "<code>Enter</code> bosilganda <code>Enter bosildi!</code> kutilgan edi, hozir <code>" + h.v(P8.e) + "</code>. <code>event.key === \"Enter\"</code> deb tekshiring.";
        if (h.v(P8.a) !== "Boshqa tugma: a") return "<code>a</code> bosilganda <code>Boshqa tugma: a</code> bo'lishi kerak (hozir: <code>" + h.v(P8.a) + "</code>).";
        if (h.v(P8.esc) !== "Boshqa tugma: Escape") return "<code>Escape</code> bosilganda <code>Boshqa tugma: Escape</code> bo'lishi kerak.";
        return true;
      },
      success: "<code>event.key</code> — klaviatura bilan boshqariladigan o'yin va ilovalarning asosi."
    },
    {
      id: "bonus-chegara",
      title: "Bonus: chegarali hisoblagich",
      text: `<p><code>#plus</code> va <code>#minus</code> yordamida <code>#son</code> ni o'zgartiring, lekin son <b>0 dan past</b> va <b>10 dan baland</b> bo'lmasin. Rang (<code>style.color</code>): son <code>0</code> bo'lsa <code>gray</code>, <code>10</code> bo'lsa <code>red</code>, qolgan hollarda <code>black</code>. Rang va son har bosishdan keyin yangilansin. 0 da <code>#minus</code> bosilsa — son 0 da qoladi (rangi <code>gray</code>).</p>`,
      expect: "0 da − → 0|gray; +++ → 3|black; 10 da + → 10|red",
      starter: MODEL({ "#son": "0", "#plus": "+", "#minus": "-" }) + `let son = 0;\nconst korsat = document.querySelector("#son");\n`,
      vars: [P9.m0, P9.p3, P9.m3, P9.p12, P9.p13],
      hint: `<p>Funksiya ichida: avval <code>if (son &lt; 10) { son = son + 1; }</code>. Keyin alohida <code>if / else if / else</code> bilan rangni tanlang va <code>korsat.textContent</code>, <code>korsat.style.color</code> ni yozing. Ikkala tugma ham shu yangilashni qilsin.</p>`,
      solution: MODEL({ "#son": "0", "#plus": "+", "#minus": "-" }) + `let son = 0;\nconst korsat = document.querySelector("#son");\nconst plus = document.querySelector("#plus");\nconst minus = document.querySelector("#minus");\nconst yangila = () => {\n  korsat.textContent = son;\n  if (son === 0) {\n    korsat.style.color = "gray";\n  } else if (son === 10) {\n    korsat.style.color = "red";\n  } else {\n    korsat.style.color = "black";\n  }\n};\nplus.addEventListener("click", () => {\n  if (son < 10) {\n    son = son + 1;\n  }\n  yangila();\n});\nminus.addEventListener("click", () => {\n  if (son > 0) {\n    son = son - 1;\n  }\n  yangila();\n});`,
      check(h){
        const g = k => String(h.v(P9[k]));
        if (g("m0") !== "0|gray") return "Son <code>0</code> bo'lganda <code>#minus</code> bosilsa son <code>0</code> da qolishi va rangi <code>gray</code> bo'lishi kerak (hozir: <code>" + g("m0") + "</code>).";
        if (g("p3") !== "3|black") return "3 marta <code>#plus</code> dan keyin <code>3|black</code> kutilgan edi (son va rang), hozir <code>" + g("p3") + "</code>.";
        if (g("m3") !== "0|gray") return "3 marta <code>#minus</code> dan keyin <code>0|gray</code> kutilgan edi, hozir <code>" + g("m3") + "</code>.";
        if (g("p12") !== "10|red") return "12 marta <code>#plus</code> dan keyin son <code>10</code> da to'xtashi va rangi <code>red</code> bo'lishi kerak (hozir: <code>" + g("p12") + "</code>).";
        if (g("p13") !== "10|red") return "10 dan keyin yana <code>#plus</code> bosilsa son oshmasligi kerak.";
        return true;
      },
      success: "Hodisa + shart + holat: o'yin va ilovalarning asosiy uchligi!"
    }
  ]
};
