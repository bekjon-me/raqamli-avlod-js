window.LAB = {
  mode: "amaliyot",
  storageKey: "rajs-d07-amaliyot-v1",
  pageTitle: "JS Laboratoriya · 7-dars",
  eyebrow: "7-dars · Amaliy mashg'ulot",
  title: "Sikllar: for va while",
  intro: "Kodni yozing, <b>▶ Ishga tushirish</b> tugmasini bosing (yoki <code>Ctrl + Enter</code>). Natija to'g'ri bo'lsa, masala yashil bo'ladi. Ishlaringiz shu brauzerda saqlanib qoladi.",
  tasks: [
    {
      id: "salom-for",
      title: "5 marta salom",
      text: `<p><code>for</code> sikli yordamida <code>Salom!</code> so'zini <b>5 marta</b> chiqaring (har biri alohida qatorda).</p>`,
      expect: "Salom!\nSalom!\nSalom!\nSalom!\nSalom!",
      starter: `for (let i = 1; i <= 3; i++) {\n  console.log("Salom!");\n}\n`,
      hint: `<p>Berilgan kod 3 marta ishlaydi. Shartdagi <code>3</code> ni o'zgartiring.</p>`,
      solution: `for (let i = 1; i <= 5; i++) {\n  console.log("Salom!");\n}`,
      check(h){
        if (!h.has(/\bfor\s*\(/)) return "<code>for</code> siklidan foydalaning.";
        if (h.logs.length !== 5) return "5 qator kutilgan edi, " + h.logs.length + " ta chiqdi.";
        if (h.logs.some(l => l !== "Salom!")) return "Har bir qator <code>Salom!</code> bo'lishi kerak.";
        return true;
      },
      success: "Bitta o'zgarish — 5 marta takror. <code>5</code> ni <code>100</code> ga o'zgartirib ko'ring!"
    },
    {
      id: "sanash",
      title: "1 dan 10 gacha sanash",
      text: `<p>1 dan 10 gacha (10 ham kiradi) sonlarni chiqaring, har biri alohida qatorda.</p>`,
      expect: "1\n2\n3\n...\n10",
      starter: `for (let i = 1; i < 10; i++) {\n  console.log(i);\n}\n`,
      hint: `<p>Hozir 9 gacha chiqadi. Sababi shartda: <code>&lt;</code> 10 ni kiritmaydi. Qaysi belgi 10 ni ham kiritadi?</p>`,
      solution: `for (let i = 1; i <= 10; i++) {\n  console.log(i);\n}`,
      check(h){
        if (!h.has(/\bfor\s*\(|\bwhile\s*\(/)) return "Sikl (<code>for</code> yoki <code>while</code>) ishlating.";
        if (h.logs.length !== 10) return "10 qator kutilgan edi, " + h.logs.length + " ta chiqdi.";
        if (h.logs.join(",") !== "1,2,3,4,5,6,7,8,9,10") return "Sonlar 1 dan 10 gacha, tartib bilan bo'lishi kerak.";
        return true;
      },
      success: "<code>&lt;=</code> — \"kichik yoki teng\". Chegarani kiritish uchun shu kerak."
    },
    {
      id: "teskari",
      title: "Teskari sanoq",
      text: `<p>Raketa uchishi: <code>5, 4, 3, 2, 1</code> raqamlarini chiqaring, oxirida <code>Uchdi!</code> yozing.</p>`,
      expect: "5\n4\n3\n2\n1\nUchdi!",
      starter: `// i = 5 dan boshlang, har safar 1 ga kamaytiring\nfor (let i = 5; ; ) {\n  console.log(i);\n}\n`,
      hint: `<p>Shart: <code>i &gt;= 1</code>. Qadam: <code>i--</code>. Uchala qism qavs ichida: <code>for (let i = 5; i &gt;= 1; i--)</code>. <code>Uchdi!</code> ni sikldan keyin yozing.</p>`,
      solution: `for (let i = 5; i >= 1; i--) {\n  console.log(i);\n}\nconsole.log("Uchdi!");`,
      check(h){
        if (!h.has(/\bfor\s*\(|\bwhile\s*\(/)) return "Sikl ishlating.";
        if (h.logs.join(",") !== "5,4,3,2,1,Uchdi!") return "Kutilgan: <code>5, 4, 3, 2, 1, Uchdi!</code> (har biri alohida qatorda).";
        return true;
      },
      success: "Orqaga sanash: <code>i--</code> va shart <code>&gt;=</code>. Raketa uchdi!"
    },
    {
      id: "jadval",
      title: "Ko'paytirish jadvali",
      text: `<p>7 ning ko'paytirish jadvalini chiqaring (1 dan 5 gacha):</p>
             <pre>7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35</pre>`,
      expect: "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35",
      starter: `for (let i = 1; i <= 5; i++) {\n  // shu yerga console.log yozing\n}\n`,
      hint: `<p>Backtick va <code>\${}</code> ishlating: <code>console.log(\`7 x \${i} = \${7 * i}\`);</code></p>`,
      solution: "for (let i = 1; i <= 5; i++) {\n  console.log(`7 x ${i} = ${7 * i}`);\n}",
      check(h){
        if (!h.has(/\bfor\s*\(|\bwhile\s*\(/)) return "Sikl ishlating.";
        const kutilgan = [1,2,3,4,5].map(i => `7 x ${i} = ${7*i}`);
        if (h.logs.length !== 5) return "5 qator kutilgan edi, " + h.logs.length + " ta chiqdi.";
        for (let k = 0; k < 5; k++) if (h.logs[k] !== kutilgan[k]) return (k+1) + "-qator: <code>" + kutilgan[k] + "</code> kutilgan edi.";
        return true;
      },
      success: "Jadval tayyor! <code>7</code> ni boshqa songa o'zgartirsangiz — boshqa jadval chiqadi."
    },
    {
      id: "juft",
      title: "Juft sonlar",
      text: `<p>2 dan 20 gacha <b>juft</b> sonlarni chiqaring: <code>2, 4, 6, ... 20</code> (har biri alohida qatorda).</p>`,
      expect: "2\n4\n6\n...\n20",
      starter: ``,
      hint: `<p>Ikkitalab sanang: <code>for (let i = 2; i &lt;= 20; i += 2)</code>.</p>`,
      solution: `for (let i = 2; i <= 20; i += 2) {\n  console.log(i);\n}`,
      check(h){
        if (!h.has(/\bfor\s*\(|\bwhile\s*\(/)) return "Sikl ishlating.";
        if (h.logs.length !== 10) return "10 qator kutilgan edi, " + h.logs.length + " ta chiqdi.";
        if (h.logs.join(",") !== "2,4,6,8,10,12,14,16,18,20") return "Kutilgan: 2, 4, 6, ... 20.";
        return true;
      },
      success: "<code>i += 2</code> — ikkitalab sanash. Qadam istalgan son bo'lishi mumkin."
    },
    {
      id: "yigindi",
      title: "Yig'indi",
      text: `<p>1 dan 10 gacha barcha sonlar yig'indisini hisoblang va <code>jami</code> ga saqlang. Chiqaring:</p>
             <pre>Jami: 55</pre>`,
      expect: "Jami: 55",
      starter: `let jami = 0;\n`,
      vars: ["jami"],
      hint: `<p>Siklda har safar qo'shing: <code>jami = jami + i;</code>. <code>let jami = 0</code> sikldan <b>oldin</b> turibdi. Natijani sikldan <b>keyin</b> chiqaring.</p>`,
      solution: "let jami = 0;\nfor (let i = 1; i <= 10; i++) {\n  jami = jami + i;\n}\nconsole.log(`Jami: ${jami}`);",
      check(h){
        if (!h.has(/\bfor\s*\(|\bwhile\s*\(/)) return "Sikl ishlating.";
        if (h.v("jami") !== 55) return "<code>jami</code> 55 bo'lishi kerak (1 + 2 + ... + 10).";
        if (h.logs.length !== 1 || h.logs[0] !== "Jami: 55") return "Natijani <b>bir marta</b>, sikldan keyin chiqaring: <code>Jami: 55</code>.";
        return true;
      },
      success: "Gauss ham bolaligida shuni 1 dan 100 gacha hisoblagan. Siz kompyuterga topshirdingiz!"
    },
    {
      id: "while-ikki",
      title: "while: ikkilanish",
      text: `<p><code>while</code> sikli bilan 1 dan boshlab sonni har safar <b>2 ga ko'paytiring</b>, to u <b>1000</b> dan oshmaguncha. Oxirgi qiymatni <code>son</code> ga saqlang va chiqaring:</p>
             <pre>1024</pre>`,
      expect: "1024",
      starter: `let son = 1;\n`,
      vars: ["son"],
      hint: `<p>Shart: <code>son &lt;= 1000</code>. Tanada: <code>son = son * 2;</code>. 1, 2, 4, ..., 512, 1024 — 1024 da shart noto'g'ri bo'lib sikl to'xtaydi.</p>`,
      solution: `let son = 1;\nwhile (son <= 1000) {\n  son = son * 2;\n}\nconsole.log(son);`,
      check(h){
        if (!h.has(/\bwhile\s*\(/)) return "<code>while</code> siklidan foydalaning.";
        if (h.v("son") !== 1024) return "<code>son</code> 1024 bo'lishi kerak (1000 dan keyingi birinchi ikkining darajasi).";
        if (h.logs.length !== 1 || h.logs[0] !== "1024") return "Natijani bir marta chiqaring: <code>1024</code>.";
        return true;
      },
      success: "Necha marta aylanishini oldindan bilmadik — bu <code>while</code> ning kuchi."
    },
    {
      id: "jamgarma",
      title: "Jamg'arma",
      text: `<p>Siz har oy <code>50000</code> so'm yig'asiz. Necha oyda <code>300000</code> so'mga yetasiz? <code>pul = 0</code> dan boshlang. Oylar sonini <code>oy</code> ga saqlang va chiqaring:</p>
             <pre>6 oy</pre>`,
      expect: "6 oy",
      starter: `let pul = 0;\nlet oy = 0;\n`,
      vars: ["oy", "pul"],
      hint: `<p><code>while (pul &lt; 300000)</code> — pul yetmaguncha. Tanada: <code>pul = pul + 50000;</code> va <code>oy = oy + 1;</code>.</p>`,
      solution: "let pul = 0;\nlet oy = 0;\nwhile (pul < 300000) {\n  pul = pul + 50000;\n  oy = oy + 1;\n}\nconsole.log(`${oy} oy`);",
      check(h){
        if (!h.has(/let\s+pul\s*=\s*0/) || !h.has(/let\s+oy\s*=\s*0/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (h.v("oy") !== 6) return "<code>oy</code> 6 bo'lishi kerak (300000 / 50000).";
        if (h.v("pul") !== 300000) return "<code>pul</code> 300000 da to'xtashi kerak.";
        if (h.logs.length !== 1 || h.logs[0] !== "6 oy") return "Kutilgan qator: <code>6 oy</code>.";
        return true;
      },
      success: "<code>pul</code> va <code>oy</code> birga o'zgardi. Sikl shart yolg'on bo'lganda to'xtadi."
    },
    {
      id: "bonus-faktorial",
      title: "Bonus: ko'paytma (faktorial)",
      text: `<p><code>n = 6</code> berilgan. <code>1 × 2 × 3 × 4 × 5 × 6</code> ko'paytmasini hisoblang, <code>natija</code> ga saqlang va chiqaring:</p>
             <pre>6! = 720</pre>
             <p>Maslahat: yig'indidagiga o'xshaydi, lekin qo'shish o'rniga ko'paytirasiz. Boshlang'ich qiymat <code>0</code> emas!</p>`,
      expect: "6! = 720",
      starter: `const n = 6;\n`,
      vars: ["natija"],
      hint: `<p><code>let natija = 1;</code> (nol bilan boshlasangiz hammasi 0 bo'ladi). Siklda <code>natija = natija * i;</code>. Natijani sikldan keyin chiqaring.</p>`,
      solution: "const n = 6;\nlet natija = 1;\nfor (let i = 1; i <= n; i++) {\n  natija = natija * i;\n}\nconsole.log(`${n}! = ${natija}`);",
      check(h){
        if (!h.has(/const\s+n\s*=\s*6/)) return "<code>n</code> qatorini o'zgartirmang.";
        if (!h.has(/\bfor\s*\(|\bwhile\s*\(/)) return "Sikl ishlating.";
        if (h.v("natija") !== 720) return "<code>natija</code> 720 bo'lishi kerak. Boshlang'ich qiymat <code>1</code> bo'lsin (0 emas).";
        if (h.logs.length !== 1 || h.logs[0] !== "6! = 720") return "Kutilgan qator: <code>6! = 720</code>.";
        return true;
      },
      success: "Zo'r! Faktorial matematikada ham shunday yoziladi: <code>6!</code>. <code>n</code> ni 10 ga o'zgartirib ko'ring."
    }
  ]
};
