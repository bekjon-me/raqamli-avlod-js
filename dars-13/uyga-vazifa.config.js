window.LAB = {
  mode: "uyga-vazifa",
  storageKey: "rajs-d13-uv-v1",
  pageTitle: "JS Uyga vazifa · 13-dars",
  eyebrow: "13-dars · Uyga vazifa",
  title: "Massiv metodlari",
  reportTitle: "JavaScript · 13-dars uyga vazifasi",
  intro: "Avval testni yeching (har bir savolga bitta urinish), keyin 6 ta masalani bajaring. Oxirida <b>Natija va yuborish</b> bo'limida natijani nusxalab, o'qituvchiga Telegram orqali yuboring.",
  quiz: [
    { q: "<code>[1, 2, 3].map((x) =&gt; x * 10)</code> nima qaytaradi?",
      options: ["<code>[10, 20, 30]</code>","<code>60</code>","<code>undefined</code>","<code>[1, 2, 3]</code>"], answer: 0,
      explain: "<code>map</code> har bir elementni o'zgartirib, <b>yangi massiv</b> beradi: <code>[10, 20, 30]</code>." },
    { q: "Bu kod nima chiqaradi?", code: "const a = [1, 2, 3];\na.map((x) => x * 2);\nconsole.log(a);",
      options: ["<code>[2, 4, 6]</code>","<code>[1, 2, 3]</code>","<code>undefined</code>","<code>6</code>"], answer: 1,
      explain: "<code>map</code> eski massivni o'zgartirmaydi. Yangi massiv esa saqlanmadi (<code>const</code> ga olinmadi), shuning uchun yo'qoldi." },
    { q: "<code>[5, 2, 8, 1].filter((x) =&gt; x &gt; 4)</code> nima qaytaradi?",
      options: ["<code>5</code>","<code>[2, 1]</code>","<code>[5, 8]</code>","<code>true</code>"], answer: 2,
      explain: "<code>filter</code> shart <code>true</code> bo'lgan elementlardan <b>yangi massiv</b> yasaydi: 5 va 8." },
    { q: "Bu kod nima chiqaradi?", code: "const a = [1, 2, 3];\nconsole.log(a.filter((x) => x > 10));",
      options: ["<code>undefined</code>","<code>-1</code>","Xato xabari","<code>[]</code>"], answer: 3,
      explain: "Hech biri mos kelmasa, <code>filter</code> xato bermaydi — bo'sh massiv <code>[]</code> qaytaradi." },
    { q: "<code>[4, 9, 12].find((x) =&gt; x &gt; 5)</code> nima qaytaradi?",
      options: ["<code>[9, 12]</code>","<code>9</code>","<code>1</code>","<code>12</code>"], answer: 1,
      explain: "<code>find</code> <b>birinchi</b> mos elementning o'zini qaytaradi: 9 (12 ga yetmay to'xtaydi)." },
    { q: "<code>[4, 9, 12].find((x) =&gt; x &gt; 50)</code> nima qaytaradi?",
      options: ["<code>[]</code>","<code>-1</code>","<code>undefined</code>","<code>0</code>"], answer: 2,
      explain: "<code>find</code> topolmasa <code>undefined</code> qaytaradi. (<code>-1</code> ni <code>indexOf</code> va <code>findIndex</code> beradi.)" },
    { q: "Bu kod nima chiqaradi?", code: "const r = [1, 2, 3].forEach((x) => x * 2);\nconsole.log(r);",
      options: ["<code>[2, 4, 6]</code>","<code>6</code>","<code>[1, 2, 3]</code>","<code>undefined</code>"], answer: 3,
      explain: "<code>forEach</code> hech narsa qaytarmaydi, shuning uchun <code>r</code> — <code>undefined</code>. Natija kerak bo'lsa, <code>map</code> ishlating." },
    { q: "Bu kod nima chiqaradi?", code: "const a = [1, 2, 3];\nconsole.log(a.reduce((s, x) => s + x, 10));",
      options: ["<code>16</code>","<code>6</code>","<code>10</code>","<code>1</code>"], answer: 0,
      explain: "Boshlang'ich qiymat 10 dan boshlab qo'shiladi: 10 + 1 + 2 + 3 = 16." },
    { q: "Bu kod nima chiqaradi?", code: "const q = [1, 2].map((x) => { x * 2 });\nconsole.log(q);",
      options: ["<code>[2, 4]</code>","<code>[1, 2]</code>","<code>[undefined, undefined]</code>","<code>TypeError</code>"], answer: 2,
      explain: "<code>{ }</code> ichida <code>return</code> yo'q, shuning uchun funksiya <code>undefined</code> qaytaradi. To'g'risi: <code>return x * 2;</code> yoki <code>{ }</code> siz." },
    { q: "Bu kod nima beradi?", code: "const s = [];\nconsole.log(s.reduce((a, x) => a + x));",
      options: ["<code>0</code>","<code>undefined</code>","<code>[]</code>","<code>TypeError</code> (boshlang'ich qiymat yo'q)"], answer: 3,
      explain: "Bo'sh massivda boshlang'ich qiymatsiz <code>reduce</code> xato beradi. To'g'risi: <code>reduce(..., 0)</code>." }
  ],
  tasks: [
    {
      id: "xato-filter",
      title: "Xatoni top: filter",
      text: `<p>Kod <b>juft</b> sonlarni ajratishi kerak, lekin <code>[]</code> chiqyapti. Tuzating:</p>
             <pre>[2, 4, 6]</pre>`,
      expect: "[2, 4, 6]",
      starter: `const sonlar = [1, 2, 3, 4, 5, 6];\nconst juft = sonlar.filter((n) => {\n  n % 2 === 0;\n});\nconsole.log(juft);\n`,
      vars: ["JSON.stringify(juft)"],
      hint: `<p><code>{ }</code> ichida natijani <code>return</code> bilan qaytarish kerak. <code>filter</code> funksiyasi <code>true</code>/<code>false</code> qaytarishi shart.</p>`,
      check(h){
        if (h.v("JSON.stringify(juft)") !== "[2,4,6]") return "<code>juft</code> massivi <code>[2, 4, 6]</code> bo'lishi kerak. Funksiya <code>true</code>/<code>false</code> <b>qaytaryaptimi</b>?";
        if (h.logs.join("|") !== "[2, 4, 6]") return "Oxirida <code>juft</code> ni chiqaring: <code>[2, 4, 6]</code>.";
        return true;
      }
    },
    {
      id: "kvadratlar",
      title: "Kvadratlar",
      text: `<p><code>map</code> yordamida <code>sonlar</code> ning kvadratlaridan yangi massiv yasang va chiqaring:</p>
             <pre>[1, 4, 9, 16]</pre>`,
      expect: "[1, 4, 9, 16]",
      starter: `const sonlar = [1, 2, 3, 4];\n`,
      vars: ["JSON.stringify(sonlar)"],
      hint: `<p><code>sonlar.map((x) =&gt; x * x)</code> — natijani o'zgaruvchiga olib, chiqaring.</p>`,
      check(h){
        if (!h.has(/\.map\s*\(/)) return "<code>map</code> ishlating.";
        if (h.v("JSON.stringify(sonlar)") !== "[1,2,3,4]") return "Eski <code>sonlar</code> o'zgarmasligi kerak.";
        if (h.logs.join("|") !== "[1, 4, 9, 16]") return "Chiqish: <code>[1, 4, 9, 16]</code>.";
        return true;
      }
    },
    {
      id: "manfiy",
      title: "Birinchi manfiy son",
      text: `<p><code>find</code> yordamida <code>harorat</code> ichidan <b>birinchi manfiy</b> (0 dan kichik) sonni chiqaring. Keyin yana <code>filter</code> bilan <b>nechta</b> manfiy son borligini chiqaring:</p>
             <pre>-3\n2</pre>`,
      expect: "-3\n2",
      starter: `const harorat = [5, 2, -3, 7, -8];\n`,
      hint: `<p>Birinchisi: <code>harorat.find((t) =&gt; t &lt; 0)</code>. Soni: <code>harorat.filter((t) =&gt; t &lt; 0).length</code>.</p>`,
      check(h){
        if (!h.has(/\.find\s*\(/) || !h.has(/\.filter\s*\(/)) return "<code>find</code> va <code>filter</code> ni ishlating.";
        if (h.logs.join("|") !== "-3|2") return "Chiqish: <code>-3</code> va <code>2</code> (alohida qatorlarda).";
        return true;
      }
    },
    {
      id: "yigindi-juft",
      title: "Juftlar yig'indisi",
      text: `<p><code>filter</code> va <code>reduce</code> ni zanjirga ulang: <code>sonlar</code> ichidagi <b>juft</b> sonlarning yig'indisini chiqaring:</p>
             <pre>12</pre>`,
      expect: "12",
      starter: `const sonlar = [1, 2, 3, 4, 5, 6];\n`,
      hint: `<p>Avval juftlarni ajrating: <code>.filter((n) =&gt; n % 2 === 0)</code>, keyin zanjirni davom ettiring: <code>.reduce((a, n) =&gt; a + n, 0)</code>.</p>`,
      check(h){
        if (!h.has(/\.filter\s*\(/) || !h.has(/\.reduce\s*\(/)) return "<code>filter</code> va <code>reduce</code> ni birga ishlating.";
        if (h.logs.join("|") !== "12") return "Chiqish: <code>12</code> (2 + 4 + 6).";
        return true;
      }
    },
    {
      id: "nechtasi-otdi",
      title: "Nechta o'quvchi o'tdi?",
      text: `<p><code>otganlar(ballar)</code> arrow funksiyasini yozing: <code>ballar</code> massivida <b>60 va undan yuqori</b> ballar sonini qaytarsin. Keyin <code>otganlar([45, 78, 60, 92, 30])</code> ni chiqaring:</p>
             <pre>3</pre>`,
      expect: "3",
      starter: ``,
      vars: ["otganlar([45, 78, 60, 92, 30])", "otganlar([10, 20])", "otganlar([])", "otganlar([60])"],
      hint: `<p><code>filter</code> bilan mosini ajrating va <code>.length</code> ni qaytaring. <code>60</code> ham o'tadi (<code>&gt;=</code>).</p>`,
      check(h){
        if (!h.has(/=>/)) return "Arrow funksiya yozing.";
        if (h.v("otganlar([45, 78, 60, 92, 30])") !== 3 || h.v("otganlar([10, 20])") !== 0 || h.v("otganlar([])") !== 0 || h.v("otganlar([60])") !== 1) return "<code>otganlar([45, 78, 60, 92, 30])</code> = 3, <code>otganlar([10, 20])</code> = 0, <code>otganlar([60])</code> = 1 bo'lishi kerak. Natijani <b>qaytaryapsizmi</b>?";
        if (h.logs.join("|") !== "3") return "Oxirida <code>otganlar([45, 78, 60, 92, 30])</code> ni chiqaring: <code>3</code>.";
        return true;
      }
    },
    {
      id: "eng-katta-reduce",
      title: "Eng katta son (reduce)",
      text: `<p><code>engKatta(arr)</code> arrow funksiyasini yozing: <code>reduce</code> yordamida massivdagi eng katta sonni qaytarsin (<code>Math.max</code> ishlatmang). Keyin <code>engKatta([3, 17, 9, 4])</code> ni chiqaring:</p>
             <pre>17</pre>`,
      expect: "17",
      starter: ``,
      vars: ["engKatta([3, 17, 9, 4])", "engKatta([5])", "engKatta([-5, -2, -9])", "engKatta([1, 2, 3])"],
      hint: `<p>Boshlang'ich qiymat — massivning birinchi elementi: <code>arr[0]</code>. Funksiya ichida: agar element yig'ilgandan katta bo'lsa, uni qaytaring, aks holda yig'ilganni qaytaring.</p>`,
      check(h){
        if (!h.has(/=>/)) return "Arrow funksiya yozing.";
        if (!h.has(/\.reduce\s*\(/)) return "<code>reduce</code> ishlating.";
        if (h.has(/Math\.max/)) return "<code>Math.max</code> ishlatmang.";
        if (h.v("engKatta([3, 17, 9, 4])") !== 17 || h.v("engKatta([5])") !== 5 || h.v("engKatta([1, 2, 3])") !== 3) return "<code>engKatta([3, 17, 9, 4])</code> = 17 <b>qaytarishi</b> kerak.";
        if (h.v("engKatta([-5, -2, -9])") !== -2) return "Manfiy sonlarda xato: <code>engKatta([-5, -2, -9])</code> = -2 bo'lishi kerak. Boshlang'ich qiymat <code>0</code> emas, <code>arr[0]</code> bo'lsin.";
        if (h.logs.join("|") !== "17") return "Oxirida <code>engKatta([3, 17, 9, 4])</code> ni chiqaring: <code>17</code>.";
        return true;
      }
    }
  ]
};
