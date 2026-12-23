window.LAB = {
  mode: "amaliyot",
  storageKey: "rajs-d15-amaliyot-v1",
  pageTitle: "JS Laboratoriya · 15-dars",
  eyebrow: "15-dars · Amaliy mashg'ulot",
  title: "Obyektlar massivi va matn metodlari: mahsulotlar katalogi",
  intro: "Kodni yozing, <b>▶ Ishga tushirish</b> tugmasini bosing (yoki <code>Ctrl + Enter</code>). Natija to'g'ri bo'lsa, masala yashil bo'ladi. Ishlaringiz shu brauzerda saqlanib qoladi.",
  tasks: [
    {
      id: "oqish",
      title: "Ikkinchi talaba",
      text: `<p>Massivdagi kartochkalardan: <b>ikkinchi</b> talabaning <code>ism</code>ini va <b>uchinchi</b> talabaning <code>yosh</code>ini alohida qatorlarda chiqaring:</p>
             <pre>Vali\n14</pre>`,
      expect: "Vali\n14",
      starter: `const talabalar = [\n  { ism: "Ali", yosh: 13 },\n  { ism: "Vali", yosh: 12 },\n  { ism: "Madina", yosh: 14 }\n];\n// shu yerdan pastga yozing\n`,
      hint: `<p>Avval indeks (u <b>0</b> dan boshlanadi), keyin nuqta: <code>talabalar[1].ism</code>.</p>`,
      solution: `const talabalar = [\n  { ism: "Ali", yosh: 13 },\n  { ism: "Vali", yosh: 12 },\n  { ism: "Madina", yosh: 14 }\n];\nconsole.log(talabalar[1].ism);\nconsole.log(talabalar[2].yosh);`,
      check(h){
        if (h.logs.join("|") !== "Vali|14") return "Chiqish: <code>Vali</code> va <code>14</code> (alohida qatorlarda). Indeks 0 dan boshlanadi: ikkinchi talaba — <code>talabalar[1]</code>.";
        if (!h.has(/talabalar\s*\[\s*1\s*\]\s*\.\s*ism|talabalar\s*\[\s*1\s*\]\s*\[/)) return "Ikki qadam: <code>talabalar[1]</code> (kartochka), keyin <code>.ism</code> (katak).";
        return true;
      },
      success: "Avval indeks, keyin nuqta: <code>massiv[i].kalit</code>."
    },
    {
      id: "harf",
      title: "Katta va kichik harf",
      text: `<p><code>shahar</code> o'zgaruvchisi berilgan. Uni <b>KATTA</b> harflarda, keyin <b>kichik</b> harflarda, keyin <b>asl holida</b> chiqaring (3 qator):</p>
             <pre>TOSHKENT\ntoshkent\nToshkent</pre>`,
      expect: "TOSHKENT\ntoshkent\nToshkent",
      starter: `const shahar = "Toshkent";\n`,
      hint: `<p><code>shahar.toUpperCase()</code> va <code>shahar.toLowerCase()</code>. Uchinchi qatorda <code>shahar</code> o'zgarmaganini ko'rasiz — matn o'zgarmaydi.</p>`,
      solution: `const shahar = "Toshkent";\nconsole.log(shahar.toUpperCase());\nconsole.log(shahar.toLowerCase());\nconsole.log(shahar);`,
      check(h){
        if (h.logs.length !== 3) return "3 qator kutilgan edi, " + h.logs.length + " ta chiqdi.";
        if (h.logs.join("|") !== "TOSHKENT|toshkent|Toshkent") return "Chiqish: <code>TOSHKENT</code>, <code>toshkent</code>, <code>Toshkent</code>. Metodlar: <code>toUpperCase()</code>, <code>toLowerCase()</code>.";
        return true;
      },
      success: "Metod yangi matn qaytardi, <code>shahar</code> esa joyida qoldi."
    },
    {
      id: "trim-uzunlik",
      title: "Bo'shliqlarni olib tashlang",
      text: `<p>Foydalanuvchi loginni bo'shliqlar bilan yozibdi. Tozalangan <code>login</code> ni va uning uzunligini chiqaring:</p>
             <pre>ali13\n5</pre>`,
      expect: "ali13\n5",
      starter: `let login = "   ali13  ";\n`,
      vars: ["login"],
      hint: `<p><code>trim()</code> yangi matn qaytaradi. Uni saqlang: <code>login = login.trim();</code></p>`,
      solution: `let login = "   ali13  ";\nlogin = login.trim();\nconsole.log(login);\nconsole.log(login.length);`,
      check(h){
        if (h.v("login") !== "ali13") return "<code>login</code> o'zgaruvchisi tozalanmagan. <code>trim()</code> natijasini o'zgaruvchiga yozing: <code>login = login.trim();</code>";
        if (h.logs.join("|") !== "ali13|5") return "Chiqish: <code>ali13</code> va <code>5</code> (alohida qatorlarda). <code>length</code> — qavssiz.";
        return true;
      },
      success: "<code>trim()</code> natijasini saqlash kerak — chunki matn o'zgarmaydi."
    },
    {
      id: "map-nom",
      title: "Mahsulot nomlari",
      text: `<p><code>map</code> yordamida faqat mahsulot <b>nomlari</b> massivini yarating (<code>nomlar</code>) va chiqaring:</p>
             <pre>["Non", "Sut", "Tuxum"]</pre>`,
      expect: '["Non", "Sut", "Tuxum"]',
      starter: `const katalog = [\n  { nom: "Non", narx: 4000 },\n  { nom: "Sut", narx: 9000 },\n  { nom: "Tuxum", narx: 12000 }\n];\n`,
      vars: ["JSON.stringify(nomlar)"],
      hint: `<p><code>katalog.map((m) =&gt; m.nom)</code> — <code>m</code> bitta kartochka.</p>`,
      solution: `const katalog = [\n  { nom: "Non", narx: 4000 },\n  { nom: "Sut", narx: 9000 },\n  { nom: "Tuxum", narx: 12000 }\n];\nconst nomlar = katalog.map((m) => m.nom);\nconsole.log(nomlar);`,
      check(h){
        if (!h.has(/\.map\s*\(/)) return "<code>map</code> dan foydalaning.";
        if (h.v("JSON.stringify(nomlar)") !== '["Non","Sut","Tuxum"]') return "<code>nomlar</code> = <code>[\"Non\", \"Sut\", \"Tuxum\"]</code> bo'lishi kerak. Har kartochkadan <code>m.nom</code> oling.";
        if (h.logs.join("|") !== '["Non", "Sut", "Tuxum"]') return "Oxirida <code>nomlar</code> ni chiqaring.";
        return true;
      },
      success: "<code>map</code> har kartochkadan bittadan narsa olib, yangi ro'yxat yasadi."
    },
    {
      id: "find-narx",
      title: "Narxni nom bo'yicha top",
      text: `<p><code>narxi(nom)</code> funksiyasini yozing: katalogdan shu nomli mahsulotni <code>find</code> bilan topib, uning <b>narxini</b> qaytarsin. Mahsulot yo'q bo'lsa — <code>undefined</code> qaytarsin (xato chiqmasin). <code>narxi("Sut")</code> ni chiqaring:</p>
             <pre>9000</pre>`,
      expect: "9000",
      starter: `const katalog = [\n  { nom: "Non", narx: 4000 },\n  { nom: "Sut", narx: 9000 },\n  { nom: "Tuxum", narx: 12000 }\n];\n`,
      vars: ["narxi('Non')", "narxi('Tuxum')", "narxi('Sut')", "narxi('Yo\\'q')"],
      hint: `<p><code>const m = katalog.find((x) =&gt; x.nom === nom);</code> Topilmasa <code>m</code> — <code>undefined</code>. Avval tekshiring: <code>if (m === undefined) return undefined;</code></p>`,
      solution: `const katalog = [\n  { nom: "Non", narx: 4000 },\n  { nom: "Sut", narx: 9000 },\n  { nom: "Tuxum", narx: 12000 }\n];\nconst narxi = (nom) => {\n  const m = katalog.find((x) => x.nom === nom);\n  if (m === undefined) return undefined;\n  return m.narx;\n};\nconsole.log(narxi("Sut"));`,
      check(h){
        if (h.v("narxi('Non')") !== 4000 || h.v("narxi('Tuxum')") !== 12000 || h.v("narxi('Sut')") !== 9000) return "<code>narxi(\"Non\")</code> = 4000, <code>narxi(\"Tuxum\")</code> = 12000 bo'lishi kerak. Natijani <b>qaytaryapsizmi</b> (<code>return</code>)?";
        if (!h.def("narxi('Yo\\'q')")) return "Bor bo'lmagan mahsulotda xato chiqmasligi kerak: <code>find</code> topolmasa <code>undefined</code> beradi, uning <code>.narx</code>i yo'q. Avval tekshiring.";
        if (h.v("narxi('Yo\\'q')") !== undefined) return "Bor bo'lmagan mahsulot uchun <code>undefined</code> qaytsin.";
        if (h.logs.join("|") !== "9000") return "Oxirida <code>narxi(\"Sut\")</code> ni chiqaring: <code>9000</code>.";
        return true;
      },
      success: "<code>find</code> topolmasa <code>undefined</code> beradi — uning ichiga kirishdan oldin tekshiring."
    },
    {
      id: "bosh-harf",
      title: "Ismni katta harf bilan boshlang",
      text: `<p><code>bosh(s)</code> funksiyasini yozing: matnning birinchi harfini katta qilib, qolganini o'zgartirmay qaytarsin. <code>bosh("madina")</code> ni chiqaring:</p>
             <pre>Madina</pre>`,
      expect: "Madina",
      starter: ``,
      vars: ["bosh('madina')", "bosh('ali')", "bosh('Vali')", "bosh('x')"],
      hint: `<p>Birinchi harf: <code>s[0].toUpperCase()</code>. Qolgani: <code>s.slice(1)</code>. Ikkisini <code>+</code> bilan qo'shing va <code>return</code> qiling.</p>`,
      solution: `const bosh = (s) => {\n  return s[0].toUpperCase() + s.slice(1);\n};\nconsole.log(bosh("madina"));`,
      check(h){
        if (h.v("bosh('madina')") !== "Madina" || h.v("bosh('ali')") !== "Ali" || h.v("bosh('Vali')") !== "Vali" || h.v("bosh('x')") !== "X") return "<code>bosh(\"madina\")</code> = <code>\"Madina\"</code>, <code>bosh(\"x\")</code> = <code>\"X\"</code> bo'lishi kerak. Birinchi harf: <code>s[0].toUpperCase()</code>, qolgani: <code>s.slice(1)</code>. <code>return</code> ni unutmang.";
        if (h.logs.join("|") !== "Madina") return "Oxirida <code>bosh(\"madina\")</code> ni chiqaring: <code>Madina</code>.";
        return true;
      },
      success: "<code>slice(1)</code> — 1-indeksdan oxirigacha. Endi har qanday ismni chiroyli yozasiz."
    },
    {
      id: "soz-soni",
      title: "Gapda nechta so'z?",
      text: `<p><code>sozSoni(gap)</code> funksiyasini yozing: gapdagi so'zlar sonini qaytarsin (so'zlar bitta bo'shliq bilan ajratilgan). <code>split</code> ishlating. <code>sozSoni("Men maktabga boraman")</code> ni chiqaring:</p>
             <pre>3</pre>`,
      expect: "3",
      starter: ``,
      vars: ["sozSoni('Men maktabga boraman')", "sozSoni('Salom')", "sozSoni('a b c d e')"],
      hint: `<p><code>gap.split(" ")</code> massiv beradi — so'zlar massivi. Massivning uzunligi nima edi?</p>`,
      solution: `const sozSoni = (gap) => {\n  return gap.split(" ").length;\n};\nconsole.log(sozSoni("Men maktabga boraman"));`,
      check(h){
        if (!h.has(/\.split\s*\(/)) return "<code>split</code> dan foydalaning.";
        if (h.v("sozSoni('Men maktabga boraman')") !== 3 || h.v("sozSoni('Salom')") !== 1 || h.v("sozSoni('a b c d e')") !== 5) return "<code>sozSoni(\"Men maktabga boraman\")</code> = 3, <code>sozSoni(\"Salom\")</code> = 1 bo'lishi kerak. <code>split(\" \")</code> massiv beradi, massivning <code>length</code>i — soni.";
        if (h.logs.join("|") !== "3") return "Oxirida <code>sozSoni(\"Men maktabga boraman\")</code> ni chiqaring: <code>3</code>.";
        return true;
      },
      success: "<code>split</code> matndan massiv yasadi, <code>length</code> esa sanadi."
    },
    {
      id: "qidiruv",
      title: "Qidiruv",
      text: `<p><code>qidir(sorov)</code> funksiyasini yozing: katalogdan nomida so'rov bo'lgan mahsulotlarning <b>nomlari</b> massivini qaytarsin. Katta-kichik harf va chetdagi bo'shliqlar hisobga olinmasin. <code>qidir("  SUT ")</code> ni chiqaring:</p>
             <pre>["Sut 1L", "Shokolad sut"]</pre>`,
      expect: '["Sut 1L", "Shokolad sut"]',
      starter: `const katalog = [\n  { nom: "Sut 1L", narx: 9000 },\n  { nom: "Non", narx: 4000 },\n  { nom: "Shokolad sut", narx: 15000 },\n  { nom: "Tuxum", narx: 12000 }\n];\n`,
      vars: ["JSON.stringify(qidir('  SUT '))", "JSON.stringify(qidir('non'))", "JSON.stringify(qidir('zzz'))", "JSON.stringify(qidir('U'))"],
      hint: `<p>Reja: <code>const q = sorov.trim().toLowerCase();</code> keyin <code>katalog.filter((m) =&gt; m.nom.toLowerCase().includes(q))</code>, keyin <code>.map((m) =&gt; m.nom)</code>.</p>`,
      solution: `const katalog = [\n  { nom: "Sut 1L", narx: 9000 },\n  { nom: "Non", narx: 4000 },\n  { nom: "Shokolad sut", narx: 15000 },\n  { nom: "Tuxum", narx: 12000 }\n];\nconst qidir = (sorov) => {\n  const q = sorov.trim().toLowerCase();\n  return katalog\n    .filter((m) => m.nom.toLowerCase().includes(q))\n    .map((m) => m.nom);\n};\nconsole.log(qidir("  SUT "));`,
      check(h){
        if (!h.has(/\.includes\s*\(/)) return "<code>includes</code> dan foydalaning.";
        if (h.v("JSON.stringify(qidir('  SUT '))") !== '["Sut 1L","Shokolad sut"]') return "<code>qidir(\"  SUT \")</code> = <code>[\"Sut 1L\", \"Shokolad sut\"]</code> bo'lishi kerak. So'rovni <code>trim()</code> va <code>toLowerCase()</code> qiling; mahsulot nomini ham kichik harfga o'tkazing. Nomlar massivini <b>qaytaryapsizmi</b>?";
        if (h.v("JSON.stringify(qidir('non'))") !== '["Non"]' || h.v("JSON.stringify(qidir('zzz'))") !== '[]' || h.v("JSON.stringify(qidir('U'))") !== '["Sut 1L","Shokolad sut","Tuxum"]') return "<code>qidir(\"non\")</code> = <code>[\"Non\"]</code>, <code>qidir(\"zzz\")</code> = <code>[]</code> bo'lishi kerak.";
        if (h.logs.join("|") !== '["Sut 1L", "Shokolad sut"]') return "Oxirida <code>qidir(\"  SUT \")</code> ni chiqaring.";
        return true;
      },
      success: "Qidiruv tayyor: <code>trim</code> → <code>toLowerCase</code> → <code>includes</code>. Haqiqiy saytlar ham shunday ishlaydi!"
    },
    {
      id: "bonus-initsial",
      title: "Bonus: bosh harflar",
      text: `<p><code>initsial(ism)</code> funksiyasini yozing: to'liq ismdagi har bir so'zning birinchi harfini <b>katta</b> qilib, nuqta bilan qaytarsin. <code>initsial("ali karimov")</code> ni chiqaring:</p>
             <pre>A.K.</pre>`,
      expect: "A.K.",
      starter: ``,
      vars: ["initsial('ali karimov')", "initsial('madina')", "initsial('Sardor Aliyev Olimovich')"],
      hint: `<p><code>ism.split(" ")</code> so'zlar massivini beradi. Unga <code>reduce</code> qo'llang: har so'zdan <code>s[0].toUpperCase() + "."</code> ni boshlang'ich qiymat <code>""</code> ga qo'shib boring.</p>`,
      solution: `const initsial = (ism) => {\n  return ism.split(" ").reduce((a, s) => a + s[0].toUpperCase() + ".", "");\n};\nconsole.log(initsial("ali karimov"));`,
      check(h){
        if (!h.has(/\.split\s*\(/)) return "<code>split</code> dan foydalaning.";
        if (h.v("initsial('ali karimov')") !== "A.K." || h.v("initsial('madina')") !== "M." || h.v("initsial('Sardor Aliyev Olimovich')") !== "S.A.O.") return "<code>initsial(\"ali karimov\")</code> = <code>\"A.K.\"</code>, <code>initsial(\"madina\")</code> = <code>\"M.\"</code> bo'lishi kerak. Natijani <b>qaytaryapsizmi</b>?";
        if (h.logs.join("|") !== "A.K.") return "Oxirida <code>initsial(\"ali karimov\")</code> ni chiqaring: <code>A.K.</code>";
        return true;
      },
      success: "<code>split</code>, <code>reduce</code>, <code>toUpperCase</code> — hammasi bir qatorda. Zo'r!"
    }
  ]
};
