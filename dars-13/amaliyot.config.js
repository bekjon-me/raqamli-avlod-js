window.LAB = {
  mode: "amaliyot",
  storageKey: "rajs-d13-amaliyot-v1",
  pageTitle: "JS Laboratoriya · 13-dars",
  eyebrow: "13-dars · Amaliy mashg'ulot",
  title: "Massiv metodlari",
  intro: "Kodni yozing, <b>▶ Ishga tushirish</b> tugmasini bosing (yoki <code>Ctrl + Enter</code>). Natija to'g'ri bo'lsa, masala yashil bo'ladi. Ishlaringiz shu brauzerda saqlanib qoladi.",
  tasks: [
    {
      id: "foreach-salom",
      title: "Hammaga salom",
      text: `<p><code>forEach</code> yordamida har bir ismga salom bering. Chiqishi kerak:</p>
             <pre>Salom, Ali\nSalom, Vali\nSalom, Madina</pre>`,
      expect: "Salom, Ali\nSalom, Vali\nSalom, Madina",
      starter: `const ismlar = ["Ali", "Vali", "Madina"];\n// shu yerdan pastga yozing\n`,
      hint: `<p><code>ismlar.forEach((ism) =&gt; { console.log("Salom, " + ism); });</code> — dars kodidan deyarli o'zi.</p>`,
      solution: `const ismlar = ["Ali", "Vali", "Madina"];\nismlar.forEach((ism) => {\n  console.log("Salom, " + ism);\n});`,
      check(h){
        if (!h.has(/forEach/)) return "<code>forEach</code> metodidan foydalaning.";
        if (h.logs.length !== 3) return "3 qator kutilgan edi, " + h.logs.length + " ta chiqdi.";
        if (h.logs.join("|") !== "Salom, Ali|Salom, Vali|Salom, Madina") return "Har bir qator <code>Salom, </code> va ism bo'lishi kerak: <code>Salom, Ali</code>.";
        return true;
      },
      success: "<code>forEach</code> — sikl yozmasdan, har bir element uchun ish qilish."
    },
    {
      id: "map-ikki",
      title: "Narxlar ikki baravar",
      text: `<p><code>map</code> yordamida har bir narxni 2 ga ko'paytirib, <code>yangi</code> nomli massivga saqlang va uni chiqaring. Eski <code>narx</code> o'zgarmasin. Chiqishi kerak:</p>
             <pre>[20000, 40000, 60000]</pre>`,
      expect: "[20000, 40000, 60000]",
      starter: `const narx = [10000, 20000, 30000];\n`,
      vars: ["JSON.stringify(narx)", "JSON.stringify(yangi)"],
      hint: `<p><code>const yangi = narx.map((n) =&gt; n * 2);</code> keyin <code>console.log(yangi);</code></p>`,
      solution: `const narx = [10000, 20000, 30000];\nconst yangi = narx.map((n) => n * 2);\nconsole.log(yangi);`,
      check(h){
        if (!h.has(/\.map\s*\(/)) return "<code>map</code> metodidan foydalaning.";
        if (h.v("JSON.stringify(narx)") !== "[10000,20000,30000]") return "Eski <code>narx</code> massivi o'zgarmasligi kerak. <code>map</code> yangi massiv beradi.";
        if (h.v("JSON.stringify(yangi)") !== "[20000,40000,60000]") return "<code>yangi</code> nomli massiv <code>[20000, 40000, 60000]</code> bo'lishi kerak. Natijani <code>const yangi</code> ga oldingizmi?";
        if (h.logs.join("|") !== "[20000, 40000, 60000]") return "Oxirida <code>yangi</code> ni chiqaring.";
        return true;
      },
      success: "<code>map</code> eski massivga tegmaydi, yangisini yasaydi."
    },
    {
      id: "filter-yaxshi",
      title: "Faqat a'lo va yaxshi",
      text: `<p><code>filter</code> yordamida <code>baholar</code> ichidan faqat <b>4 va 5</b> larni ajrating (<code>yaxshi</code> massivi) va chiqaring:</p>
             <pre>[5, 4, 5]</pre>`,
      expect: "[5, 4, 5]",
      starter: `const baholar = [5, 3, 4, 2, 5];\n`,
      vars: ["JSON.stringify(yaxshi)"],
      hint: `<p><code>const yaxshi = baholar.filter((b) =&gt; b &gt;= 4);</code> Funksiya <code>true</code> yoki <code>false</code> qaytaradi.</p>`,
      solution: `const baholar = [5, 3, 4, 2, 5];\nconst yaxshi = baholar.filter((b) => b >= 4);\nconsole.log(yaxshi);`,
      check(h){
        if (!h.has(/\.filter\s*\(/)) return "<code>filter</code> metodidan foydalaning.";
        if (h.v("JSON.stringify(yaxshi)") !== "[5,4,5]") return "<code>yaxshi</code> massivi <code>[5, 4, 5]</code> bo'lishi kerak. Shart: baho 4 yoki undan katta.";
        if (h.logs.join("|") !== "[5, 4, 5]") return "Oxirida <code>yaxshi</code> ni chiqaring.";
        return true;
      },
      success: "<code>filter</code> — elak: mos kelganlar o'tadi, qolganlari qoladi."
    },
    {
      id: "find-birinchi",
      title: "Birinchi katta son",
      text: `<p><code>find</code> yordamida <code>sonlar</code> ichidan <b>10 dan katta birinchi</b> sonni toping va chiqaring. Keyin <b>100 dan katta</b> birinchi sonni ham qidirib chiqaring. Chiqishi kerak:</p>
             <pre>12\nundefined</pre>`,
      expect: "12\nundefined",
      starter: `const sonlar = [7, 12, 3, 15, 9];\n`,
      hint: `<p><code>sonlar.find((x) =&gt; x &gt; 10)</code> — bitta element beradi. Topilmasa <code>undefined</code> chiqadi — bu xato emas.</p>`,
      solution: `const sonlar = [7, 12, 3, 15, 9];\nconsole.log(sonlar.find((x) => x > 10));\nconsole.log(sonlar.find((x) => x > 100));`,
      check(h){
        if (!h.has(/\.find\s*\(/)) return "<code>find</code> metodidan foydalaning.";
        if (h.logs.join("|") !== "12|undefined") return "Chiqish: <code>12</code> va <code>undefined</code> (alohida qatorlarda). <code>find</code> faqat <b>birinchi</b> mosini beradi.";
        return true;
      },
      success: "<code>find</code> topgach to'xtaydi. Topilmasa — <code>undefined</code>."
    },
    {
      id: "reduce-jami",
      title: "Chek yig'indisi",
      text: `<p>7–11 darslarda buni sikl bilan qilgan edik. Endi <code>reduce</code> bilan: <code>narxlar</code> yig'indisini chiqaring:</p>
             <pre>40000</pre>`,
      expect: "40000",
      starter: `const narxlar = [12000, 8000, 15000, 5000];\n`,
      hint: `<p><code>narxlar.reduce((yigilgan, n) =&gt; yigilgan + n, 0)</code> — natijani <code>console.log</code> bilan chiqaring. <code>0</code> — boshlang'ich qiymat.</p>`,
      solution: `const narxlar = [12000, 8000, 15000, 5000];\nconst jami = narxlar.reduce((yigilgan, n) => yigilgan + n, 0);\nconsole.log(jami);`,
      check(h){
        if (!h.has(/\.reduce\s*\(/)) return "<code>reduce</code> metodidan foydalaning.";
        if (h.logs.join("|") !== "40000") return "Chiqish: <code>40000</code>. Oxirida natijani chiqardingizmi? Funksiya <code>yigilgan + n</code> ni qaytarishi kerak.";
        return true;
      },
      success: "Sikl va <code>let jami = 0</code> o'rniga bitta qator. Bu <code>reduce</code>."
    },
    {
      id: "foreach-indeks",
      title: "Raqamlangan ro'yxat",
      text: `<p><code>forEach</code> ning ikkinchi parametri (indeks) yordamida ro'yxatni 1 dan boshlab raqamlang. Chiqishi kerak:</p>
             <pre>1) olma\n2) anor\n3) uzum</pre>`,
      expect: "1) olma\n2) anor\n3) uzum",
      starter: `const mevalar = ["olma", "anor", "uzum"];\n`,
      hint: `<p><code>mevalar.forEach((meva, i) =&gt; { ... })</code>. Indeks 0 dan boshlanadi, 1 dan ko'rsatish uchun <code>i + 1</code> yozing.</p>`,
      solution: `const mevalar = ["olma", "anor", "uzum"];\nmevalar.forEach((meva, i) => {\n  console.log((i + 1) + ") " + meva);\n});`,
      check(h){
        if (!h.has(/forEach/)) return "<code>forEach</code> dan foydalaning.";
        if (h.logs.join("|") !== "1) olma|2) anor|3) uzum") return "Chiqish: <code>1) olma</code>, <code>2) anor</code>, <code>3) uzum</code>. Indeks 0 dan boshlanishini unutmang: <code>i + 1</code>.";
        return true;
      },
      success: "Indeks (0 dan) + 1 = odamlar sanaydigan raqam."
    },
    {
      id: "zanjir-aksiya",
      title: "Aksiya: zanjir",
      text: `<p>Do'konda 10000 so'mdan <b>qimmat</b> mahsulotlarga 10% chegirma. Avval <code>filter</code> bilan qimmatlarini ajrating, keyin <code>map</code> bilan narxini 10% arzonlashtiring (<code>n - n / 10</code>). Natijani (<code>aksiya</code>) chiqaring:</p>
             <pre>[10800, 45000, 27000]</pre>`,
      expect: "[10800, 45000, 27000]",
      starter: `const narxlar = [12000, 8000, 50000, 30000, 9000];\n`,
      vars: ["JSON.stringify(aksiya)", "JSON.stringify(narxlar)"],
      hint: `<p>Zanjir: <code>narxlar.filter((n) =&gt; n &gt; 10000).map((n) =&gt; n - n / 10)</code>. Natijani <code>const aksiya</code> ga oling.</p>`,
      solution: `const narxlar = [12000, 8000, 50000, 30000, 9000];\nconst aksiya = narxlar\n  .filter((n) => n > 10000)\n  .map((n) => n - n / 10);\nconsole.log(aksiya);`,
      check(h){
        if (!h.has(/\.filter\s*\(/) || !h.has(/\.map\s*\(/)) return "<code>filter</code> va <code>map</code> ni birga ishlating.";
        if (h.v("JSON.stringify(narxlar)") !== "[12000,8000,50000,30000,9000]") return "Eski <code>narxlar</code> o'zgarmasligi kerak.";
        if (h.v("JSON.stringify(aksiya)") !== "[10800,45000,27000]") return "<code>aksiya</code> = <code>[10800, 45000, 27000]</code> bo'lishi kerak. Avval 10000 dan qimmatlarini ajrating, keyin 10% arzonlashtiring.";
        if (h.logs.join("|") !== "[10800, 45000, 27000]") return "Oxirida <code>aksiya</code> ni chiqaring.";
        return true;
      },
      success: "Zanjir: har bir stansiya o'z ishini qiladi — avval saralash, keyin o'zgartirish."
    },
    {
      id: "xato-return",
      title: "Xatoni top: return",
      text: `<p>Kod har bir bahoga 1 ball qo'shib, <code>yangi</code> massivni chiqarishi kerak, lekin <code>undefined</code> lar chiqyapti. Tuzating:</p>
             <pre>[4, 3, 5]</pre>`,
      expect: "[4, 3, 5]",
      starter: `const baholar = [3, 2, 4];\nconst yangi = baholar.map((b) => {\n  b + 1;\n});\nconsole.log(yangi);\n`,
      vars: ["JSON.stringify(yangi)"],
      hint: `<p><code>{ }</code> yozilsa, funksiya o'zi hech narsa qaytarmaydi (10-dars). Yo <code>return</code> yozing, yo <code>{ }</code> ni olib tashlang.</p>`,
      solution: `const baholar = [3, 2, 4];\nconst yangi = baholar.map((b) => {\n  return b + 1;\n});\nconsole.log(yangi);`,
      check(h){
        if (h.logs.join("|").includes("undefined")) return "Hali <code>undefined</code> chiqyapti. Funksiya <code>{ }</code> ichida bo'lsa, natijani <code>return</code> bilan qaytarish kerak.";
        if (h.v("JSON.stringify(yangi)") !== "[4,3,5]") return "<code>yangi</code> massivi <code>[4, 3, 5]</code> bo'lishi kerak.";
        if (h.logs.join("|") !== "[4, 3, 5]") return "Oxirida <code>yangi</code> ni chiqaring.";
        return true;
      },
      success: "Eng mashhur xato: <code>{}</code> bor, lekin <code>return</code> yo'q. Endi uni tanib olasiz."
    },
    {
      id: "bonus-ortacha",
      title: "Bonus: o'rtacha baho",
      text: `<p><code>ortacha(arr)</code> arrow funksiyasini yozing: massivdagi sonlarning <b>o'rtachasini</b> qaytarsin. Sikl emas, <code>reduce</code> ishlating. Keyin <code>ortacha([5, 4, 3, 4])</code> ni chiqaring:</p>
             <pre>4</pre>`,
      expect: "4",
      starter: ``,
      vars: ["ortacha([5, 4, 3, 4])", "ortacha([10])", "ortacha([2, 3])", "ortacha([0, 0, 6])"],
      hint: `<p>Avval yig'indi: <code>arr.reduce((a, x) =&gt; a + x, 0)</code>. Keyin uni <code>arr.length</code> ga bo'ling va <code>return</code> qiling (<code>{}</code> bor bo'lsa).</p>`,
      solution: `const ortacha = (arr) => {\n  const jami = arr.reduce((a, x) => a + x, 0);\n  return jami / arr.length;\n};\nconsole.log(ortacha([5, 4, 3, 4]));`,
      check(h){
        if (!h.has(/=>/)) return "Arrow funksiya (<code>=&gt;</code>) yozing.";
        if (!h.has(/\.reduce\s*\(/)) return "<code>reduce</code> ishlating.";
        if (h.v("ortacha([5, 4, 3, 4])") !== 4 || h.v("ortacha([10])") !== 10 || h.v("ortacha([2, 3])") !== 2.5 || h.v("ortacha([0, 0, 6])") !== 2) return "<code>ortacha([5, 4, 3, 4])</code> = 4, <code>ortacha([2, 3])</code> = 2.5 bo'lishi kerak. Natijani <b>qaytaryapsizmi</b>?";
        if (h.logs.join("|") !== "4") return "Oxirida <code>ortacha([5, 4, 3, 4])</code> ni chiqaring: <code>4</code>.";
        return true;
      },
      success: "Siz statistika yozdingiz: yig'indi ÷ soni. Ma'lumotlar bilan ishlashning boshlanishi!"
    }
  ]
};
