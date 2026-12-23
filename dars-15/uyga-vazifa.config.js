window.LAB = {
  mode: "uyga-vazifa",
  storageKey: "rajs-d15-uv-v1",
  pageTitle: "JS Uyga vazifa · 15-dars",
  eyebrow: "15-dars · Uyga vazifa",
  title: "Obyektlar massivi va matn metodlari",
  reportTitle: "JavaScript · 15-dars uyga vazifasi",
  intro: "Avval testni yeching (har bir savolga bitta urinish), keyin 6 ta masalani bajaring. Oxirida <b>Natija va yuborish</b> bo'limida natijani nusxalab, o'qituvchiga Telegram orqali yuboring.",
  quiz: [
    { q: "Bu kod nima chiqaradi?", code: "const t = [{ ism: \"Ali\" }, { ism: \"Vali\" }];\nconsole.log(t[1].ism);",
      options: ["<code>Ali</code>","<code>undefined</code>","<code>{ ism: \"Vali\" }</code>","<code>Vali</code>"], answer: 3,
      explain: "Avval indeks: <code>t[1]</code> — ikkinchi kartochka. Keyin nuqta: <code>.ism</code> — <code>Vali</code>." },
    { q: "Bu kod nima chiqaradi?", code: "let s = \"salom\";\ns.toUpperCase();\nconsole.log(s);",
      options: ["<code>SALOM</code>","<code>undefined</code>","<code>salom</code>","<code>Salom</code>"], answer: 2,
      explain: "Matn o'zgarmaydi. <code>toUpperCase()</code> yangi matn qaytaradi, lekin uni hech qayerga saqlamadik. To'g'risi: <code>s = s.toUpperCase();</code>" },
    { q: "Bu kod nima chiqaradi?", code: "console.log(\"  Ali \".trim().length);",
      options: ["<code>6</code>","<code>3</code>","<code>4</code>","<code>5</code>"], answer: 1,
      explain: "<code>trim()</code> boshi va oxiridagi bo'shliqlarni olib tashlaydi: <code>\"Ali\"</code>. Uning uzunligi — 3." },
    { q: "Bu kod nima chiqaradi?", code: "console.log(\"Toshkent\".slice(0, 3));",
      options: ["<code>Tos</code>","<code>Tosh</code>","<code>Toshkent</code>","<code>osh</code>"], answer: 0,
      explain: "<code>slice(0, 3)</code> — 0, 1, 2-indekslar. Oxirgi (3) indeks kirmaydi." },
    { q: "Bu kod nima chiqaradi?", code: "console.log(\"Sut\".includes(\"sut\"));",
      options: ["<code>true</code>","<code>undefined</code>","<code>\"sut\"</code>","<code>false</code>"], answer: 3,
      explain: "<code>includes</code> katta-kichik harfni farqlaydi: <code>S</code> va <code>s</code> boshqa harflar." },
    { q: "<code>\"5,3\".split(\",\")</code> nima qaytaradi?",
      options: ["<code>8</code>","<code>[\"5\", \"3\"]</code>","<code>[5, 3]</code>","<code>\"53\"</code>"], answer: 1,
      explain: "<code>split</code> massiv qaytaradi. Bo'laklar matn bo'lib qoladi: <code>\"5\"</code> va <code>\"3\"</code>, son emas." },
    { q: "Bu kod nima beradi?", code: "console.log(\"Ali\".length());",
      options: ["<code>3</code>","<code>undefined</code>","<code>TypeError</code>: <code>length</code> funksiya emas","<code>\"Ali\"</code>"], answer: 2,
      explain: "<code>length</code> — katak (xossa), funksiya emas. Qavssiz yoziladi: <code>\"Ali\".length</code>." },
    { q: "Bu kod nima chiqaradi?", code: "const t = [{ n: 1 }, { n: 2 }];\nconsole.log(t.find((x) => x.n === 3));",
      options: ["<code>undefined</code>","<code>null</code>","<code>[]</code>","<code>false</code>"], answer: 0,
      explain: "<code>find</code> mos kartochkani topolmasa, <code>undefined</code> qaytaradi. (<code>filter</code> esa bo'sh massiv <code>[]</code> beradi.)" },
    { q: "Bu kod nima chiqaradi?", code: "console.log(\"Toshkent\".slice(-3));",
      options: ["<code>Tos</code>","<code>Tosh</code>","<code>kent</code>","<code>ent</code>"], answer: 3,
      explain: "Minus indeks oxiridan sanaladi: <code>-3</code> — oxirgi 3 ta harf, <code>ent</code>." },
    { q: "Bu kod nima chiqaradi?", code: "const k = [\n  { nom: \"Non\", narx: 4000 },\n  { nom: \"Sut\", narx: 9000 },\n  { nom: \"Tuxum\", narx: 12000 }\n];\nconsole.log(k.filter((m) => m.narx < 10000).map((m) => m.nom));",
      options: ["<code>[\"Non\", \"Sut\"]</code>","<code>[4000, 9000]</code>","<code>[\"Non\", \"Sut\", \"Tuxum\"]</code>","<code>[\"Tuxum\"]</code>"], answer: 0,
      explain: "<code>filter</code> narxi 10000 dan kichik kartochkalarni qoldiradi (Non, Sut). <code>map</code> ulardan nomlarni oladi." }
  ],
  tasks: [
    {
      id: "xato-trim",
      title: "Xatoni top: tozalash",
      text: `<p><code>tozala(s)</code> funksiyasi chetdagi bo'shliqlarni olib tashlashi kerak, lekin matn o'zgarmay qaytyapti. Tuzating:</p>
             <pre>ali\n3</pre>`,
      expect: "ali\n3",
      starter: `const tozala = (s) => {\n  s.trim();\n  return s;\n};\nconst x = tozala("  ali ");\nconsole.log(x);\nconsole.log(x.length);\n`,
      vars: ["tozala('  ali ')", "tozala('  a b  ')", "tozala('x')"],
      hint: `<p>Matn o'zgarmaydi. <code>trim()</code> yangi matn qaytaradi — uni <code>return</code> qiling yoki o'zgaruvchiga saqlang.</p>`,
      check(h){
        if (h.v("tozala('  ali ')") !== "ali" || h.v("tozala('  a b  ')") !== "a b" || h.v("tozala('x')") !== "x") return "<code>tozala(\"  ali \")</code> = <code>\"ali\"</code> bo'lishi kerak. <code>trim()</code> natijasini qaytaring.";
        if (h.logs.join("|") !== "ali|3") return "Chiqish: <code>ali</code> va <code>3</code> (alohida qatorlarda).";
        return true;
      }
    },
    {
      id: "yangi-kartochka",
      title: "Yangi talaba qo'shing",
      text: `<p><code>talabalar</code> massiviga yangi talabani qo'shing: <code>{ ism: "Sardor", yosh: 13 }</code>. Keyin massivdagi talabalar sonini va <b>oxirgi</b> talabaning ismini chiqaring:</p>
             <pre>3\nSardor</pre>`,
      expect: "3\nSardor",
      starter: `const talabalar = [\n  { ism: "Ali", yosh: 13 },\n  { ism: "Vali", yosh: 12 }\n];\n`,
      vars: ["JSON.stringify(talabalar)"],
      hint: `<p><code>talabalar.push({ ... })</code>. Oxirgi element indeksi: <code>talabalar.length - 1</code>.</p>`,
      check(h){
        if (h.v("JSON.stringify(talabalar)") !== '[{"ism":"Ali","yosh":13},{"ism":"Vali","yosh":12},{"ism":"Sardor","yosh":13}]') return "<code>talabalar</code> oxirida <code>{ ism: \"Sardor\", yosh: 13 }</code> bo'lishi kerak. <code>push</code> dan foydalaning.";
        if (h.logs.join("|") !== "3|Sardor") return "Chiqish: <code>3</code> va <code>Sardor</code> (alohida qatorlarda).";
        return true;
      }
    },
    {
      id: "katta-talabalar",
      title: "13 yosh va undan kattalar",
      text: `<p><code>kattalar</code> o'zgaruvchisiga yoshi <b>13 yoki undan katta</b> talabalarning <b>ismlari</b> massivini yozing (<code>filter</code> va <code>map</code>). Uni chiqaring:</p>
             <pre>["Ali", "Madina", "Sardor"]</pre>`,
      expect: '["Ali", "Madina", "Sardor"]',
      starter: `const talabalar = [\n  { ism: "Ali", yosh: 13 },\n  { ism: "Vali", yosh: 12 },\n  { ism: "Madina", yosh: 14 },\n  { ism: "Sardor", yosh: 15 }\n];\n`,
      vars: ["JSON.stringify(kattalar)"],
      hint: `<p>Avval <code>filter((t) =&gt; t.yosh &gt;= 13)</code>, keyin natijaga <code>.map((t) =&gt; t.ism)</code>.</p>`,
      check(h){
        if (!h.has(/\.filter\s*\(/) || !h.has(/\.map\s*\(/)) return "<code>filter</code> va <code>map</code> dan foydalaning.";
        if (h.v("JSON.stringify(kattalar)") !== '["Ali","Madina","Sardor"]') return "<code>kattalar</code> = <code>[\"Ali\", \"Madina\", \"Sardor\"]</code> bo'lishi kerak: avval yoshi bo'yicha ajrating, keyin ismlarini oling.";
        if (h.logs.join("|") !== '["Ali", "Madina", "Sardor"]') return "Oxirida <code>kattalar</code> ni chiqaring.";
        return true;
      }
    },
    {
      id: "qisqa-kod",
      title: "Shahar kodi",
      text: `<p><code>kod(shahar)</code> funksiyasini yozing: shahar nomining <b>dastlabki 3 harfini KATTA harflarda</b> qaytarsin. <code>kod("Samarqand")</code> ni chiqaring:</p>
             <pre>SAM</pre>`,
      expect: "SAM",
      starter: ``,
      vars: ["kod('Samarqand')", "kod('toshkent')", "kod('Buxoro')", "kod('Ur')"],
      hint: `<p><code>slice(0, 3)</code> dastlabki 3 harfni oladi, <code>toUpperCase()</code> katta qiladi. Ikkalasini ketma-ket yozish mumkin.</p>`,
      check(h){
        if (h.v("kod('Samarqand')") !== "SAM" || h.v("kod('toshkent')") !== "TOS" || h.v("kod('Buxoro')") !== "BUX" || h.v("kod('Ur')") !== "UR") return "<code>kod(\"Samarqand\")</code> = <code>\"SAM\"</code>, <code>kod(\"toshkent\")</code> = <code>\"TOS\"</code> bo'lishi kerak. Natijani <b>qaytaryapsizmi</b>?";
        if (h.logs.join("|") !== "SAM") return "Oxirida <code>kod(\"Samarqand\")</code> ni chiqaring: <code>SAM</code>.";
        return true;
      }
    },
    {
      id: "nechta-topildi",
      title: "Ism bo'yicha qidiruv",
      text: `<p><code>nechta(sorov)</code> funksiyasini yozing: ismida so'rov bo'lgan talabalar <b>sonini</b> qaytarsin. Katta-kichik harf va chetdagi bo'shliqlar hisobga olinmasin. <code>nechta(" AL ")</code> ni chiqaring:</p>
             <pre>2</pre>`,
      expect: "2",
      starter: `const talabalar = [\n  { ism: "Ali", yosh: 13 },\n  { ism: "Valijon", yosh: 12 },\n  { ism: "Madina", yosh: 14 }\n];\n`,
      vars: ["nechta(' AL ')", "nechta('mad')", "nechta('zzz')", "nechta('A')"],
      hint: `<p><code>sorov.trim().toLowerCase()</code> bilan tozalang. <code>filter</code> da ismni ham <code>toLowerCase()</code> qilib <code>includes</code> bilan solishtiring. Soni — natija massivining <code>length</code>i.</p>`,
      check(h){
        if (!h.has(/\.includes\s*\(/)) return "<code>includes</code> dan foydalaning.";
        if (h.v("nechta(' AL ')") !== 2 || h.v("nechta('mad')") !== 1 || h.v("nechta('zzz')") !== 0 || h.v("nechta('A')") !== 3) return "<code>nechta(\" AL \")</code> = 2 (Ali, Valijon), <code>nechta(\"zzz\")</code> = 0 bo'lishi kerak. So'rovni <code>trim</code> va <code>toLowerCase</code> qiling, ismni ham kichik harfga o'tkazing.";
        if (h.logs.join("|") !== "2") return "Oxirida <code>nechta(\" AL \")</code> ni chiqaring: <code>2</code>.";
        return true;
      }
    },
    {
      id: "yigindi-matn",
      title: "Matndagi sonlar yig'indisi",
      text: `<p><code>jami(matn)</code> funksiyasini yozing. Matnda sonlar vergul bilan ajratilgan, masalan <code>"5,3,4"</code>. Ularning <b>yig'indisini</b> (son sifatida) qaytarsin. <code>split</code>, <code>Number</code> va <code>reduce</code> ishlating. <code>jami("5,3,4")</code> ni chiqaring:</p>
             <pre>12</pre>`,
      expect: "12",
      starter: ``,
      vars: ["jami('5,3,4')", "jami('10')", "jami('1,1,1,1')", "jami('2,8')"],
      hint: `<p><code>matn.split(",")</code> — matnlar massivi (<code>["5", "3", "4"]</code>). Ularni yig'ishda <code>Number(b)</code> bilan songa aylantiring, aks holda <code>"5" + "3"</code> = <code>"53"</code> bo'lib qoladi.</p>`,
      check(h){
        if (!h.has(/\.split\s*\(/)) return "<code>split</code> dan foydalaning.";
        if (h.v("jami('5,3,4')") !== 12 || h.v("jami('10')") !== 10 || h.v("jami('1,1,1,1')") !== 4 || h.v("jami('2,8')") !== 10) return "<code>jami(\"5,3,4\")</code> = <b>12</b> (son) bo'lishi kerak. Bo'laklar matn: <code>Number(...)</code> bilan songa aylantiring. <code>return</code> ni unutmang.";
        if (h.logs.join("|") !== "12") return "Oxirida <code>jami(\"5,3,4\")</code> ni chiqaring: <code>12</code>.";
        return true;
      }
    }
  ]
};
