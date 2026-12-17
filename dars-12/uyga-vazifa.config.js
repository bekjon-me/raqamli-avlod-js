window.LAB = {
  mode: "uyga-vazifa",
  storageKey: "rajs-d12-uv-v1",
  pageTitle: "JS Uyga vazifa · 12-dars",
  eyebrow: "12-dars · Uyga vazifa",
  title: "Takrorlash va \"Sonni top\"",
  reportTitle: "JavaScript · 12-dars uyga vazifasi",
  intro: "Avval testni yeching (har bir savolga bitta urinish), keyin 5 ta masalani bajaring. Oxirida <b>Natija va yuborish</b> bo'limida natijani nusxalab, o'qituvchiga Telegram orqali yuboring.",
  quiz: [
    { q: "<code>Math.random()</code> qanday son qaytaradi?",
      options: ["1 dan 100 gacha butun son","0 dan 1 gacha o'nli son (1 kirmaydi)","Faqat 0 yoki 1","0 dan 1 gacha o'nli son (1 ham kiradi)"], answer: 1,
      explain: "<code>Math.random()</code> 0 dan 1 gacha o'nli son beradi: 0 bo'lishi mumkin, 1 bo'lishi mumkin emas." },
    { q: "<code>Math.floor(7.9)</code> nechaga teng?",
      options: ["8","7.9","7","7.0 emas, xato beradi"], answer: 2,
      explain: "<code>Math.floor</code> doim pastga yaxlitlaydi: 7." },
    { q: "Qaysi ifoda 1 dan 10 gacha (ikkalasi ham kiradi) tasodifiy butun son beradi?",
      options: ["<code>Math.floor(Math.random() * 10)</code>","<code>Math.floor(Math.random()) + 10</code>","<code>Math.random() * 10 + 1</code>","<code>Math.floor(Math.random() * 10) + 1</code>"], answer: 3,
      explain: "<code>* 10</code> va <code>Math.floor</code> — 0 dan 9 gacha. <code>+ 1</code> uni 1 dan 10 gacha siljitadi. <code>Math.floor(Math.random() * 10)</code> faqat 0..9 beradi, <code>Math.random() * 10 + 1</code> esa butun son emas." },
    { q: "Bu kod nima chiqaradi?", code: "console.log(Math.floor(Math.random()) + 1);",
      options: ["Doim <code>1</code>","1 dan 100 gacha tasodifiy son","Doim <code>0</code>","Xato"], answer: 0,
      explain: "<code>Math.random()</code> 1 dan kichik, <code>Math.floor</code> uni 0 qiladi. Keyin <code>+ 1</code> = 1. Avval ko'paytirish kerak edi." },
    { q: "<code>prompt</code> orqali foydalanuvchi 42 yozdi. <code>const taxmin = prompt(\"?\");</code> bo'lsa, <code>taxmin === 42</code> nima beradi?",
      options: ["<code>true</code>","<code>undefined</code>","Xato xabari","<code>false</code>, chunki <code>taxmin</code> matn"], answer: 3,
      explain: "<code>prompt</code> javobni doim matn (<code>\"42\"</code>) qilib beradi. <code>===</code> turni ham tekshiradi, shuning uchun <code>false</code>. Avval <code>Number()</code> kerak." },
    { q: "Bu kod nima chiqaradi?", code: "let i = 1;\nwhile (i <= 5) {\n  if (i === 3) { break; }\n  i++;\n}\nconsole.log(i);",
      options: ["3","5","6","1"], answer: 0,
      explain: "<code>i</code> 1 → 2 → 3 bo'ladi. <code>i === 3</code> da <code>break</code> siklni to'xtatadi. <code>i</code> = 3." },
    { q: "Bu kod nima chiqaradi?", code: "const f = (x) => { x * 2; };\nconsole.log(f(5));",
      options: ["<code>10</code>","<code>5</code>","<code>undefined</code>, chunki <code>return</code> yo'q","Xato"], answer: 2,
      explain: "Figurali qavs ichida <code>return</code> yozilmasa, funksiya <code>undefined</code> qaytaradi." },
    { q: "<code>const a = [4, 5, 6];</code> bo'lsa, <code>a[a.length]</code> nima beradi?",
      options: ["<code>6</code>","<code>5</code>","<code>3</code>","<code>undefined</code>"], answer: 3,
      explain: "Indekslar 0, 1, 2. <code>a[3]</code> mavjud emas, shuning uchun <code>undefined</code>. Oxirgisi: <code>a[a.length - 1]</code>." },
    { q: "Bu kod nima chiqaradi?", code: "const yosh = 15;\nconsole.log(yosh > 12 && yosh < 14);",
      options: ["<code>true</code>","<code>15</code>","<code>false</code>","<code>undefined</code>"], answer: 2,
      explain: "<code>&&</code> uchun ikkala shart to'g'ri bo'lishi kerak. <code>15 &lt; 14</code> yolg'on, shuning uchun <code>false</code>." },
    { q: "Qaysi holatda <code>while</code> sikli cheksiz ketadi?",
      options: ["Sikl ichida <code>console.log</code> bor","Shartga ta'sir qiladigan o'zgaruvchi (masalan <code>i++</code>) o'zgarmaydi","Sikl ichida <code>if</code> bor","<code>let</code> o'rniga <code>const</code> yozilgan"], answer: 1,
      explain: "Shart hech qachon yolg'on bo'lmasa, sikl tugamaydi. Odatda <code>i++</code> yozish esdan chiqadi." }
  ],
  tasks: [
    {
      id: "xato-random",
      title: "Xatoni top: zar",
      text: `<p><code>zar()</code> funksiyasi 1 dan 6 gacha tasodifiy son qaytarishi kerak, lekin doim bir xil son beryapti. Tuzating. Oxirida <code>zar()</code> ni chiqarishning hojati yo'q: funksiyaning o'zi tekshiriladi, faqat <code>tayyor</code> so'zini chiqaring.</p>
             <pre>tayyor</pre>`,
      expect: "tayyor",
      starter: `const zar = () => {\n  return Math.floor(Math.random()) + 1;\n};\nconsole.log("tayyor");\n`,
      vars: ["(() => { let a = []; for (let i = 0; i < 800; i++) a.push(zar()); return Math.min(...a) + ',' + Math.max(...a) + ',' + a.every(x => x === Math.floor(x)); })()"],
      hint: `<p><code>Math.random()</code> 1 dan kichik, <code>Math.floor</code> uni 0 qiladi. Avval 6 ga <b>ko'paytiring</b>, keyin <code>Math.floor</code>, oxirida <code>+ 1</code>.</p>`,
      check(h){
        const a = h.v("(() => { let a = []; for (let i = 0; i < 800; i++) a.push(zar()); return Math.min(...a) + ',' + Math.max(...a) + ',' + a.every(x => x === Math.floor(x)); })()");
        if (a === undefined) return "<code>zar</code> funksiyasi topilmadi yoki xato berdi.";
        if (a !== "1,6,true") return "800 marta tashlaganda eng kichigi 1, eng kattasi 6 bo'lishi kerak va hammasi butun bo'lishi kerak. Siznikida: <code>" + a + "</code>.";
        if (h.logs.join(",") !== "tayyor") return "Oxirida <code>tayyor</code> so'zini chiqarish qolsin.";
        return true;
      }
    },
    {
      id: "xato-matn",
      title: "Xatoni top: matn va son",
      text: `<p>Foydalanuvchi to'g'ri son yozdi (<code>"42"</code>), lekin dastur <code>Xato</code> deyapti. Kodni tuzating, <code>Topdingiz!</code> chiqsin:</p>
             <pre>Topdingiz!</pre>`,
      expect: "Topdingiz!",
      starter: `const maxfiy = 42;\nconst taxminMatn = "42";\nif (taxminMatn === maxfiy) {\n  console.log("Topdingiz!");\n} else {\n  console.log("Xato");\n}\n`,
      hint: `<p><code>"42"</code> — matn, <code>42</code> — son. <code>===</code> turni ham tekshiradi. Matnni avval <code>Number()</code> bilan songa aylantiring.</p>`,
      check(h){
        if (!h.has(/maxfiy/) ) return "<code>maxfiy</code> o'zgaruvchisini saqlang.";
        if (h.logs.join(",") !== "Topdingiz!") return "Kutilgan chiqish: <code>Topdingiz!</code>. Matnni songa aylantirdingizmi?";
        if (h.has(/==\s*maxfiy/) && !h.has(/===\s*maxfiy/)) return "<code>==</code> ishlatmang: matnni <code>Number()</code> bilan songa aylantiring va <code>===</code> bilan solishtiring.";
        return true;
      }
    },
    {
      id: "xato-sikl",
      title: "Xatoni top: cheksiz sikl",
      text: `<p>Dastur 3 ta urinishni sanashi kerak, lekin to'xtamay qolyapti. Tuzating. Oxirida <code>3</code> chiqsin:</p>
             <pre>3</pre>`,
      expect: "3",
      starter: `let urinish = 0;\nwhile (urinish < 3) {\n  console.log("Taxmin qiling");\n}\nconsole.log(urinish);\n`,
      hint: `<p>Sikl sharti <code>urinish &lt; 3</code>. Lekin <code>urinish</code> hech qachon o'zgarmayapti. Sikl ichiga <code>urinish++;</code> qo'shing.</p>`,
      check(h){
        if (h.logs[h.logs.length - 1] !== "3") return "Oxirgi chiqish <code>3</code> bo'lishi kerak. Sikl 3 marta aylansin va tugasin.";
        if (h.logs.length !== 4) return "<code>Taxmin qiling</code> 3 marta, keyin <code>3</code> chiqishi kerak (jami 4 qator).";
        return true;
      }
    },
    {
      id: "yaqin",
      title: "Eng yaqin taxmin",
      text: `<p><code>yaqin(taxminlar, maxfiy)</code> arrow funksiyasini yozing: massivdagi sonlardan <code>maxfiy</code> ga <b>eng yaqinini</b> qaytarsin (farq = katta − kichik). Masalan, <code>yaqin([10, 50, 38, 70], 42)</code> = <code>38</code> (farqi 4). Bo'sh massiv uchun <code>-1</code>. <code>Math.abs</code> ishlatmang, farqni o'zingiz hisoblang. Oxirida <code>yaqin([10, 50, 38, 70], 42)</code> ni chiqaring.</p>
             <pre>38</pre>`,
      expect: "38",
      starter: ``,
      vars: ["yaqin([10, 50, 38, 70], 42)", "yaqin([100, 1, 90], 95)", "yaqin([42], 5)", "yaqin([], 5)", "yaqin([40, 44], 42) === 40 || yaqin([40, 44], 42) === 44"],
      hint: `<p>Eng yaxshi taxmin va eng kichik farqni eslab boring. Sikl ichida: <code>const farq = t &gt; maxfiy ? t - maxfiy : maxfiy - t;</code>. Farq kichikroq bo'lsa, eng yaxshi taxminni yangilang.</p>`,
      check(h){
        if (!h.has(/=>/)) return "Arrow funksiya yozing.";
        if (h.has(/Math\.abs/)) return "<code>Math.abs</code> ishlatmang: farqni <code>? :</code> yoki <code>if</code> bilan o'zingiz hisoblang.";
        if (h.v("yaqin([10, 50, 38, 70], 42)") !== 38) return "<code>yaqin([10, 50, 38, 70], 42)</code> = 38 bo'lishi kerak.";
        if (h.v("yaqin([100, 1, 90], 95)") !== 90 && h.v("yaqin([100, 1, 90], 95)") !== 100) return "<code>yaqin([100, 1, 90], 95)</code>: 100 va 90 ikkalasi ham 5 uzoqlikda, biri qaytsin (1 emas).";
        if (h.v("yaqin([42], 5)") !== 42) return "Bitta elementli massivda o'sha element qaytsin.";
        if (h.v("yaqin([], 5)") !== -1) return "Bo'sh massiv uchun <code>-1</code> qaytaring.";
        if (h.logs.join(",") !== "38") return "Oxirida <code>yaqin([10, 50, 38, 70], 42)</code> ni chiqaring: <code>38</code>.";
        return true;
      }
    },
    {
      id: "oyin-tarix",
      title: "O'yin hisoboti",
      text: `<p><code>hisobot(maxfiy, taxminlar)</code> arrow funksiyasini yozing: har bir taxmin uchun bitta qator qaytarsin: <code>"30: Kattaroq"</code>, <code>"50: Kichikroq"</code>, <code>"42: Topdingiz!"</code> (template literal bilan). Topilgach to'xtasin. Natija — qatorlar massivi. Keyin <code>hisobot(42, [30, 50, 42, 9]).join(" | ")</code> ni chiqaring:</p>
             <pre>30: Kattaroq | 50: Kichikroq | 42: Topdingiz!</pre>`,
      expect: "30: Kattaroq | 50: Kichikroq | 42: Topdingiz!",
      starter: ``,
      vars: ["hisobot(42, [30, 50, 42, 9]).join('|')", "hisobot(7, [7]).join('|')", "hisobot(7, [1, 2]).join('|')", "hisobot(7, []).length"],
      hint: `<p>Bo'sh massiv oching, sikl bilan taxminlarni aylaning. Har biri uchun maslahat so'zini aniqlang, <code>qatorlar.push(\`\${t}: \${soz}\`)</code>. Topilsa <code>break</code>. Oxirida <code>return</code>.</p>`,
      check(h){
        if (!h.has(/=>/)) return "Arrow funksiya yozing.";
        if (h.v("hisobot(42, [30, 50, 42, 9]).join('|')") !== "30: Kattaroq|50: Kichikroq|42: Topdingiz!") return "<code>hisobot(42, [30, 50, 42, 9])</code> = <code>[\"30: Kattaroq\", \"50: Kichikroq\", \"42: Topdingiz!\"]</code> bo'lishi kerak. Topilgach to'xtang (<code>9</code> ko'rilmasin).";
        if (h.v("hisobot(7, [7]).join('|')") !== "7: Topdingiz!") return "<code>hisobot(7, [7])</code> = <code>[\"7: Topdingiz!\"]</code>.";
        if (h.v("hisobot(7, [1, 2]).join('|')") !== "1: Kattaroq|2: Kattaroq") return "Topilmasa, hamma taxmin uchun qator bo'lishi kerak.";
        if (h.v("hisobot(7, []).length") !== 0) return "Bo'sh taxminlar uchun bo'sh massiv qaytsin.";
        if (h.logs.join(",") !== "30: Kattaroq | 50: Kichikroq | 42: Topdingiz!") return "Oxirida <code>hisobot(42, [30, 50, 42, 9]).join(\" | \")</code> ni chiqaring.";
        return true;
      }
    }
  ]
};
