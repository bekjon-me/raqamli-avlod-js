window.LAB = {
  mode: "amaliyot",
  storageKey: "rajs-d12-amaliyot-v1",
  pageTitle: "JS Laboratoriya · 12-dars",
  eyebrow: "12-dars · Amaliy mashg'ulot",
  title: "Mini-loyiha №2: \"Sonni top\" o'yini",
  intro: "Bugun o'yinni qadamma-qadam yig'amiz. Kodni yozing, <b>▶ Ishga tushirish</b> tugmasini bosing (yoki <code>Ctrl + Enter</code>). Natija to'g'ri bo'lsa, masala yashil bo'ladi. Ishlaringiz shu brauzerda saqlanib qoladi.",
  tasks: [
    {
      id: "floor",
      title: "Pastga yaxlitlash",
      text: `<p><code>x = 7.9</code> berilgan. <code>Math.floor</code> yordamida uni pastga yaxlitlab, natijani chiqaring:</p>
             <pre>7</pre>`,
      expect: "7",
      starter: `const x = 7.9;\n`,
      hint: `<p><code>console.log(Math.floor(x));</code></p>`,
      solution: "const x = 7.9;\nconsole.log(Math.floor(x));",
      check(h){
        if (!h.has(/const\s+x\s*=\s*7\.9/)) return "<code>x</code> qatorini o'zgartirmang.";
        if (h.logs.length !== 1 || h.logs[0] !== "7") return "Kutilgan natija: <code>7</code>. <code>Math.floor(x)</code> ni chiqaring.";
        return true;
      },
      success: "<code>Math.floor</code> doim pastga yaxlitlaydi. <code>x</code> ni 7.1 va 7.99 ga o'zgartirib ham sinab ko'ring."
    },
    {
      id: "kattami",
      title: "Kattaroqmi, kichikroqmi?",
      text: `<p>Yashirin son <code>maxfiy = 42</code>, sizning taxmin <code>taxmin = 30</code>. Taxmin yashirin sondan <b>kichik</b> bo'lsa <code>Kattaroq</code>, katta bo'lsa <code>Kichikroq</code>, teng bo'lsa <code>Topdingiz!</code> deb chiqaring. Hozirgi qiymatlar uchun natija:</p>
             <pre>Kattaroq</pre>`,
      expect: "Kattaroq",
      starter: `const maxfiy = 42;\nconst taxmin = 30;\n`,
      hint: `<p><code>if (taxmin &lt; maxfiy) { ... } else if (taxmin &gt; maxfiy) { ... } else { ... }</code>. Har blok ichida <code>console.log</code>.</p>`,
      solution: `const maxfiy = 42;\nconst taxmin = 30;\nif (taxmin < maxfiy) {\n  console.log("Kattaroq");\n} else if (taxmin > maxfiy) {\n  console.log("Kichikroq");\n} else {\n  console.log("Topdingiz!");\n}`,
      check(h){
        if (!h.has(/const\s+maxfiy\s*=\s*42/) || !h.has(/const\s+taxmin\s*=\s*30/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (h.logs.length !== 1 || h.logs[0] !== "Kattaroq") return "30 &lt; 42, demak kutilgan qator: <code>Kattaroq</code>.";
        return true;
      },
      success: "<code>taxmin</code> ni 50 va 42 ga o'zgartirib sinab ko'ring: <code>Kichikroq</code> va <code>Topdingiz!</code> chiqishi kerak."
    },
    {
      id: "maslahat",
      title: "maslahat funksiyasi",
      text: `<p><code>maslahat(taxmin, maxfiy)</code> arrow funksiyasini yozing: <code>"Kattaroq"</code>, <code>"Kichikroq"</code> yoki <code>"Topdingiz!"</code> qaytarsin. Keyin <code>maslahat(50, 42)</code> ni chiqaring:</p>
             <pre>Kichikroq</pre>`,
      expect: "Kichikroq",
      starter: ``,
      vars: ["maslahat(30, 42)", "maslahat(50, 42)", "maslahat(42, 42)", "maslahat(1, 100)"],
      hint: `<p>Funksiya ichida ikkita <code>if</code>, oxirida esa oddiy <code>return "Topdingiz!";</code>. Natijani <b>qaytaring</b> (<code>return</code>), chiqarmang.</p>`,
      solution: `const maslahat = (taxmin, maxfiy) => {\n  if (taxmin < maxfiy) { return "Kattaroq"; }\n  if (taxmin > maxfiy) { return "Kichikroq"; }\n  return "Topdingiz!";\n};\nconsole.log(maslahat(50, 42));`,
      check(h){
        if (!h.has(/=>/)) return "Arrow funksiya yozing.";
        if (h.v("maslahat(30, 42)") !== "Kattaroq" || h.v("maslahat(50, 42)") !== "Kichikroq" || h.v("maslahat(42, 42)") !== "Topdingiz!") return "<code>maslahat(30, 42)</code> = <code>Kattaroq</code>, <code>maslahat(50, 42)</code> = <code>Kichikroq</code>, <code>maslahat(42, 42)</code> = <code>Topdingiz!</code> bo'lishi kerak. Natijani <b>qaytaryapsizmi</b>?";
        if (h.logs.join(",") !== "Kichikroq") return "Oxirida <code>maslahat(50, 42)</code> ni chiqaring: <code>Kichikroq</code>.";
        return true;
      },
      success: "Bu o'yinning miyasi. Endi uni boshqa qismlar bilan bog'laymiz."
    },
    {
      id: "matn",
      title: "prompt matn beradi",
      text: `<p><code>maslahat</code> funksiyasi tayyor. <code>prompt</code> javobni matn qilib beradi. <code>tekshir(matn, maxfiy)</code> arrow funksiyasini yozing: matnni songa aylantirsin va <code>maslahat</code> natijasini qaytarsin. Keyin <code>tekshir("42", 42)</code> ni chiqaring:</p>
             <pre>Topdingiz!</pre>`,
      expect: "Topdingiz!",
      starter: `const maslahat = (taxmin, maxfiy) => {\n  if (taxmin < maxfiy) { return "Kattaroq"; }\n  if (taxmin > maxfiy) { return "Kichikroq"; }\n  return "Topdingiz!";\n};\n`,
      vars: ["tekshir('42', 42)", "tekshir('30', 42)", "tekshir('50', 42)", "tekshir('7', 7)"],
      hint: `<p><code>const tekshir = (matn, maxfiy) =&gt; { const taxmin = Number(matn); return maslahat(taxmin, maxfiy); };</code></p>`,
      solution: `const maslahat = (taxmin, maxfiy) => {\n  if (taxmin < maxfiy) { return "Kattaroq"; }\n  if (taxmin > maxfiy) { return "Kichikroq"; }\n  return "Topdingiz!";\n};\nconst tekshir = (matn, maxfiy) => {\n  const taxmin = Number(matn);\n  return maslahat(taxmin, maxfiy);\n};\nconsole.log(tekshir("42", 42));`,
      check(h){
        if (!h.has(/=>/) || !h.has(/const\s+maslahat/)) return "<code>maslahat</code> funksiyasini o'chirmang, <code>tekshir</code> ni arrow funksiya qilib yozing.";
        if (h.v("tekshir('42', 42)") !== "Topdingiz!" || h.v("tekshir('7', 7)") !== "Topdingiz!") return "<code>tekshir(\"42\", 42)</code> <code>Topdingiz!</code> qaytarishi kerak. Matn bilan son <code>===</code> da teng emas. <code>Number()</code> ishlatdingizmi?";
        if (h.v("tekshir('30', 42)") !== "Kattaroq" || h.v("tekshir('50', 42)") !== "Kichikroq") return "<code>tekshir(\"30\", 42)</code> = <code>Kattaroq</code>, <code>tekshir(\"50\", 42)</code> = <code>Kichikroq</code> bo'lishi kerak.";
        if (h.logs.join(",") !== "Topdingiz!") return "Oxirida <code>tekshir(\"42\", 42)</code> ni chiqaring.";
        return true;
      },
      success: "<code>Number()</code> — matn bilan son o'rtasidagi ko'prik."
    },
    {
      id: "tasodifiy",
      title: "Tasodifiy son",
      text: `<p><code>tasodifiy(min, max)</code> arrow funksiyasini yozing: <code>min</code> dan <code>max</code> gacha (ikkalasi ham kiradi) <b>butun</b> tasodifiy son qaytarsin. Keyin <code>tasodifiy(1, 6)</code> (zar) natijasi 1 dan 6 gacha ekanini tekshirib, <code>true</code> chiqaring:</p>
             <pre>true</pre>`,
      expect: "true",
      starter: ``,
      vars: [
        "(() => { let a = []; for (let i = 0; i < 800; i++) a.push(tasodifiy(1, 5)); return Math.min(...a) + ',' + Math.max(...a) + ',' + a.every(x => x === Math.floor(x)); })()",
        "(() => { let a = []; for (let i = 0; i < 200; i++) a.push(tasodifiy(3, 4)); return Math.min(...a) + ',' + Math.max(...a); })()",
        "tasodifiy(7, 7)"
      ],
      hint: `<p>Formula: <code>Math.floor(Math.random() * (max - min + 1)) + min</code>. Funksiya uni <code>return</code> qilsin. Oxirida: <code>const z = tasodifiy(1, 6); console.log(z &gt;= 1 &amp;&amp; z &lt;= 6);</code></p>`,
      solution: `const tasodifiy = (min, max) => {\n  return Math.floor(Math.random() * (max - min + 1)) + min;\n};\nconst z = tasodifiy(1, 6);\nconsole.log(z >= 1 && z <= 6);`,
      check(h){
        if (!h.has(/Math\.random/)) return "<code>Math.random()</code> dan foydalaning.";
        const a = h.v("(() => { let a = []; for (let i = 0; i < 800; i++) a.push(tasodifiy(1, 5)); return Math.min(...a) + ',' + Math.max(...a) + ',' + a.every(x => x === Math.floor(x)); })()");
        if (a === undefined) return "<code>tasodifiy</code> funksiyasi topilmadi yoki xato berdi.";
        if (a.endsWith("false")) return "Natija <b>butun</b> son bo'lishi kerak. <code>Math.floor</code> ishlatdingizmi?";
        if (!a.startsWith("1,5")) return "<code>tasodifiy(1, 5)</code> 800 marta chaqirilganda eng kichigi 1, eng kattasi 5 bo'lishi kerak. Siznikida: <code>" + a.replace(/,(true|false)$/, "").replace(",", " … ") + "</code>. <code>+ 1</code> va <code>+ min</code> ni tekshiring.";
        if (h.v("(() => { let a = []; for (let i = 0; i < 200; i++) a.push(tasodifiy(3, 4)); return Math.min(...a) + ',' + Math.max(...a); })()") !== "3,4") return "<code>tasodifiy(3, 4)</code> faqat 3 yoki 4 berishi kerak.";
        if (h.v("tasodifiy(7, 7)") !== 7) return "<code>tasodifiy(7, 7)</code> doim 7 bo'lishi kerak.";
        if (h.logs.join(",") !== "true") return "Oxirida <code>tasodifiy(1, 6)</code> 1 dan 6 gacha ekanini tekshirib <code>true</code> chiqaring.";
        return true;
      },
      success: "Endi kompyuter har safar boshqa son o'ylay oladi. Zar, lotereya, o'yin — hammasida shu formula ishlaydi."
    },
    {
      id: "urinish",
      title: "Necha urinishda topdi?",
      text: `<p><code>urinish(taxminlar, maxfiy)</code> arrow funksiyasini yozing. <code>taxminlar</code> — o'yinchi tartib bilan aytgan sonlar massivi. Funksiya <code>maxfiy</code> son birinchi marta aytilgan <b>urinish raqamini</b> qaytarsin (1 dan boshlab). Agar hech qachon aytilmagan bo'lsa — <code>-1</code>. Keyin <code>urinish([50, 30, 42, 10], 42)</code> ni chiqaring:</p>
             <pre>3</pre>`,
      expect: "3",
      starter: ``,
      vars: ["urinish([50, 30, 42, 10], 42)", "urinish([42], 42)", "urinish([1, 2, 3], 9)", "urinish([], 5)", "urinish([5, 5, 5], 5)"],
      hint: `<p><code>for</code> sikli bilan massivni aylaning. <code>taxminlar[i] === maxfiy</code> bo'lsa, <code>return i + 1;</code> (indeks 0 dan boshlanadi, urinish 1 dan). Sikldan keyin <code>return -1;</code></p>`,
      solution: `const urinish = (taxminlar, maxfiy) => {\n  for (let i = 0; i < taxminlar.length; i++) {\n    if (taxminlar[i] === maxfiy) {\n      return i + 1;\n    }\n  }\n  return -1;\n};\nconsole.log(urinish([50, 30, 42, 10], 42));`,
      check(h){
        if (!h.has(/=>/)) return "Arrow funksiya yozing.";
        if (h.v("urinish([50, 30, 42, 10], 42)") !== 3 || h.v("urinish([42], 42)") !== 1) return "<code>urinish([50, 30, 42, 10], 42)</code> = 3, <code>urinish([42], 42)</code> = 1 bo'lishi kerak. Indeks 0 dan, urinish 1 dan boshlanadi.";
        if (h.v("urinish([1, 2, 3], 9)") !== -1 || h.v("urinish([], 5)") !== -1) return "Maxfiy son aytilmagan bo'lsa, <code>-1</code> qaytaring. Bo'sh massiv uchun ham.";
        if (h.v("urinish([5, 5, 5], 5)") !== 1) return "<b>Birinchi</b> marta aytilgan urinish kerak: darhol <code>return</code> qiling.";
        if (h.logs.join(",") !== "3") return "Oxirida <code>urinish([50, 30, 42, 10], 42)</code> ni chiqaring: <code>3</code>.";
        return true;
      },
      success: "<code>return</code> funksiyani darhol to'xtatadi, sikl ham tugaydi."
    },
    {
      id: "oyin",
      title: "To'liq o'yin (simulyatsiya)",
      text: `<p><code>oyna(maxfiy, taxminlar)</code> arrow funksiyasini yozing. Taxminlarni tartib bilan ko'rib chiqsin va har biriga <code>maslahat</code> natijasini <b>massivga</b> yig'sin. <code>"Topdingiz!"</code> chiqqach to'xtasin (qolgan taxminlar ko'rilmaydi). Massivni qaytarsin. Keyin <code>oyna(42, [50, 30, 42, 10]).join(" | ")</code> ni chiqaring:</p>
             <pre>Kichikroq | Kattaroq | Topdingiz!</pre>`,
      expect: "Kichikroq | Kattaroq | Topdingiz!",
      starter: `const maslahat = (taxmin, maxfiy) => {\n  if (taxmin < maxfiy) { return "Kattaroq"; }\n  if (taxmin > maxfiy) { return "Kichikroq"; }\n  return "Topdingiz!";\n};\n`,
      vars: ["oyna(42, [50, 30, 42, 10]).join('|')", "oyna(7, [7, 1, 2]).join('|')", "oyna(10, [1, 2, 3]).join('|')", "oyna(5, []).length"],
      hint: `<p>Bo'sh massiv oching: <code>const javoblar = [];</code>. Sikl ichida <code>const j = maslahat(taxminlar[i], maxfiy); javoblar.push(j);</code>. Agar <code>j === "Topdingiz!"</code> bo'lsa — <code>break</code>. Oxirida <code>return javoblar;</code></p>`,
      solution: `const maslahat = (taxmin, maxfiy) => {\n  if (taxmin < maxfiy) { return "Kattaroq"; }\n  if (taxmin > maxfiy) { return "Kichikroq"; }\n  return "Topdingiz!";\n};\nconst oyna = (maxfiy, taxminlar) => {\n  const javoblar = [];\n  for (let i = 0; i < taxminlar.length; i++) {\n    const j = maslahat(taxminlar[i], maxfiy);\n    javoblar.push(j);\n    if (j === "Topdingiz!") { break; }\n  }\n  return javoblar;\n};\nconsole.log(oyna(42, [50, 30, 42, 10]).join(" | "));`,
      check(h){
        if (!h.has(/=>/) || !h.has(/const\s+maslahat/)) return "<code>maslahat</code> funksiyasini o'chirmang, <code>oyna</code> ni arrow funksiya qilib yozing.";
        if (h.v("oyna(42, [50, 30, 42, 10]).join('|')") !== "Kichikroq|Kattaroq|Topdingiz!") return "<code>oyna(42, [50, 30, 42, 10])</code> = <code>[\"Kichikroq\", \"Kattaroq\", \"Topdingiz!\"]</code> bo'lishi kerak. Topilgach <code>10</code> ko'rilmasligi kerak.";
        if (h.v("oyna(7, [7, 1, 2]).join('|')") !== "Topdingiz!") return "Birinchi taxmin to'g'ri bo'lsa, massivda faqat <code>Topdingiz!</code> bo'lishi kerak.";
        if (h.v("oyna(10, [1, 2, 3]).join('|')") !== "Kattaroq|Kattaroq|Kattaroq") return "Hech qachon topilmasa, hamma taxminga maslahat berilishi kerak.";
        if (h.v("oyna(5, []).length") !== 0) return "Taxmin bo'lmasa, bo'sh massiv qaytsin.";
        if (h.logs.join(",") !== "Kichikroq | Kattaroq | Topdingiz!") return "Oxirida <code>oyna(42, [50, 30, 42, 10]).join(\" | \")</code> ni chiqaring.";
        return true;
      },
      success: "Siz o'yinning butun mantiqini yozdingiz. <code>prompt</code> qo'shilsa, u jonli o'yinga aylanadi."
    },
    {
      id: "limit",
      title: "Urinishlar cheklangan",
      text: `<p><code>natija(maxfiy, taxminlar, limit)</code> arrow funksiyasini yozing. Faqat birinchi <code>limit</code> ta taxmin hisobga olinadi. Maxfiy son shu ichida topilsa <code>"Yutdingiz: N ta urinishda"</code>, topilmasa <code>"Yutqazdingiz! Son: X"</code> qaytarsin. Keyin <code>natija(42, [50, 30, 42], 7)</code> va <code>natija(42, [1, 2, 3], 7)</code> ni chiqaring:</p>
             <pre>Yutdingiz: 3 ta urinishda\nYutqazdingiz! Son: 42</pre>`,
      expect: "Yutdingiz: 3 ta urinishda\nYutqazdingiz! Son: 42",
      starter: ``,
      vars: ["natija(42, [50, 30, 42], 7)", "natija(42, [1, 2, 3], 7)", "natija(42, [1, 2, 42], 2)", "natija(5, [5], 1)", "natija(9, [], 3)"],
      hint: `<p>Sikl <code>i &lt; taxminlar.length &amp;&amp; i &lt; limit</code> sharti bilan aylansin. Topilsa <code>return \`Yutdingiz: \${i + 1} ta urinishda\`;</code>. Sikldan keyin yutqazish matnini qaytaring.</p>`,
      solution: "const natija = (maxfiy, taxminlar, limit) => {\n  for (let i = 0; i < taxminlar.length && i < limit; i++) {\n    if (taxminlar[i] === maxfiy) {\n      return `Yutdingiz: ${i + 1} ta urinishda`;\n    }\n  }\n  return `Yutqazdingiz! Son: ${maxfiy}`;\n};\nconsole.log(natija(42, [50, 30, 42], 7));\nconsole.log(natija(42, [1, 2, 3], 7));",
      check(h){
        if (!h.has(/=>/)) return "Arrow funksiya yozing.";
        if (h.v("natija(42, [50, 30, 42], 7)") !== "Yutdingiz: 3 ta urinishda" || h.v("natija(5, [5], 1)") !== "Yutdingiz: 1 ta urinishda") return "Topilganda: <code>Yutdingiz: 3 ta urinishda</code> ko'rinishida qaytaring (<code>N</code> — urinish raqami).";
        if (h.v("natija(42, [1, 2, 3], 7)") !== "Yutqazdingiz! Son: 42" || h.v("natija(9, [], 3)") !== "Yutqazdingiz! Son: 9") return "Topilmasa: <code>Yutqazdingiz! Son: 42</code> ko'rinishida qaytaring.";
        if (h.v("natija(42, [1, 2, 42], 2)") !== "Yutqazdingiz! Son: 42") return "<code>limit = 2</code> bo'lsa, 3-urinish hisobga olinmaydi. Sikl <code>limit</code> dan oshmasin.";
        if (h.logs.join("\n") !== "Yutdingiz: 3 ta urinishda\nYutqazdingiz! Son: 42") return "Chiqish ikki qator bo'lishi kerak: <code>Yutdingiz: 3 ta urinishda</code> va <code>Yutqazdingiz! Son: 42</code>.";
        return true;
      },
      success: "<code>&amp;&amp;</code> bilan sikl ikki shartda to'xtaydi: taxminlar tugadi yoki limit tugadi."
    },
    {
      id: "bonus-bot",
      title: "Bonus: aqlli bot",
      text: `<p><code>maslahat</code> tayyor. <code>bot(maxfiy)</code> arrow funksiyasini yozing: 1 dan 100 gacha <code>maxfiy</code> sonni <b>o'rtadan boshlab</b> topsin va <b>necha urinish kerak bo'lganini</b> qaytarsin. Qoida: har safar oraliqning o'rtasini (<code>Math.floor((quyi + yuqori) / 2)</code>) taxmin qiling. "Kattaroq" bo'lsa, quyi chegara ko'tariladi, "Kichikroq" bo'lsa — yuqori chegara tushadi. Ajoyib bot har qanday son uchun <b>7 urinishdan ko'p ketkazmaydi</b>. Oxirida <code>bot(42)</code> ni chiqaring (natija 7 dan oshmasin):</p>
             <pre>(7 yoki undan kam)</pre>`,
      expect: "(7 yoki undan kam)",
      starter: `const maslahat = (taxmin, maxfiy) => {\n  if (taxmin < maxfiy) { return "Kattaroq"; }\n  if (taxmin > maxfiy) { return "Kichikroq"; }\n  return "Topdingiz!";\n};\n`,
      vars: ["(() => { let m = 0; for (let s = 1; s <= 100; s++) { const u = bot(s); if (u > m) m = u; if (!(u >= 1)) return -1; } return m; })()", "bot(50)", "bot(1)"],
      hint: `<p><code>let quyi = 1, yuqori = 100, urinish = 0;</code> Keyin <code>while (true)</code>: <code>const taxmin = Math.floor((quyi + yuqori) / 2); urinish++; const j = maslahat(taxmin, maxfiy);</code>. <code>"Topdingiz!"</code> bo'lsa <code>return urinish</code>; <code>"Kattaroq"</code> bo'lsa <code>quyi = taxmin + 1</code>; aks holda <code>yuqori = taxmin - 1</code>.</p>`,
      solution: `const maslahat = (taxmin, maxfiy) => {\n  if (taxmin < maxfiy) { return "Kattaroq"; }\n  if (taxmin > maxfiy) { return "Kichikroq"; }\n  return "Topdingiz!";\n};\nconst bot = (maxfiy) => {\n  let quyi = 1;\n  let yuqori = 100;\n  let urinish = 0;\n  while (true) {\n    const taxmin = Math.floor((quyi + yuqori) / 2);\n    urinish++;\n    const j = maslahat(taxmin, maxfiy);\n    if (j === "Topdingiz!") { return urinish; }\n    if (j === "Kattaroq") { quyi = taxmin + 1; } else { yuqori = taxmin - 1; }\n  }\n};\nconsole.log(bot(42));`,
      check(h){
        if (!h.has(/=>/) || !h.has(/const\s+maslahat/)) return "<code>maslahat</code> ni o'chirmang, <code>bot</code> ni arrow funksiya qilib yozing.";
        const m = h.v("(() => { let m = 0; for (let s = 1; s <= 100; s++) { const u = bot(s); if (u > m) m = u; if (!(u >= 1)) return -1; } return m; })()");
        if (m === undefined || m === -1) return "<code>bot(son)</code> urinishlar sonini (1 yoki undan ko'p) <b>qaytarishi</b> kerak.";
        if (m > 7) return "Eng yomon holatda " + m + " urinish ketdi. Har safar oraliqning <b>o'rtasini</b> oling va oraliqni yarmiga qisqartiring: ko'pi bilan 7 urinish.";
        if (h.logs.length !== 1 || !(Number(h.logs[0]) >= 1 && Number(h.logs[0]) <= 7)) return "Oxirida <code>bot(42)</code> ni chiqaring (1 dan 7 gacha son).";
        return true;
      },
      success: "Bu usul \"ikkilik qidiruv\" deb ataladi. Har urinish variantlarni yarmiga qisqartiradi: 100 → 50 → 25 → ... Shuning uchun 7 urinish yetadi."
    }
  ]
};
