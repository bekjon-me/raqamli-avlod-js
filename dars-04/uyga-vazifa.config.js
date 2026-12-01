window.LAB = {
  mode: "uyga-vazifa",
  storageKey: "rajs-d04-uv-v1",
  pageTitle: "JS Uyga vazifa · 4-dars",
  eyebrow: "4-dars · Uyga vazifa",
  title: "Taqqoslash va if/else",
  reportTitle: "JavaScript · 4-dars uyga vazifasi",
  intro: "Avval testni yeching (har bir savolga bitta urinish), keyin 6 ta masalani bajaring. Oxirida <b>Natija va yuborish</b> bo'limida natijani nusxalab, o'qituvchiga Telegram orqali yuboring.",
  quiz: [
    { q: "Bu kod nima chiqaradi?", code: "console.log(8 >= 8);",
      options: ["<code>false</code>", "8", "<code>true</code>", "Xato"], answer: 2,
      explain: "<code>&gt;=</code> — \"katta yoki teng\". 8 va 8 teng, shuning uchun <code>true</code>." },
    { q: "Bu kod nima chiqaradi?", code: "console.log(5 === \"5\");",
      options: ["<code>false</code>", "<code>true</code>", "5", "<code>undefined</code>"], answer: 0,
      explain: "<code>===</code> turini ham tekshiradi: <code>5</code> — son, <code>\"5\"</code> — matn. Shuning uchun <code>false</code>." },
    { q: "Bu kod nima chiqaradi?", code: "console.log(5 == \"5\");",
      options: ["<code>false</code>", "<code>NaN</code>", "55", "<code>true</code>"], answer: 3,
      explain: "<code>==</code> turini o'zgartirib taqqoslaydi: <code>\"5\"</code> songa aylanadi va <code>true</code> chiqadi. Shuning uchun doim <code>===</code> yozing." },
    { q: "Bu kod nima chiqaradi?", code: "console.log(\"Olma\" === \"olma\");",
      options: ["<code>true</code>", "<code>false</code>", "\"olma\"", "Xato"], answer: 1,
      explain: "Matnlarni taqqoslashda harf kattaligi muhim: <code>O</code> va <code>o</code> har xil belgilar." },
    { q: "Bu kod nima chiqaradi?", code: "const x = 4;\nif (x > 5) {\n  console.log(\"A\");\n} else {\n  console.log(\"B\");\n}",
      options: ["B", "A", "A va B", "Hech narsa chiqmaydi"], answer: 0,
      explain: "<code>4 &gt; 5</code> — <code>false</code>, shuning uchun <code>else</code> bloki ishlaydi va <code>B</code> chiqadi." },
    { q: "Bu kod nima chiqaradi?", code: "const n = 12;\nif (n % 2 === 0) {\n  console.log(\"Juft\");\n} else {\n  console.log(\"Toq\");\n}",
      options: ["Toq", "Juft", "12", "<code>true</code>"], answer: 1,
      explain: "<code>12 % 2</code> — 0, ya'ni <code>0 === 0</code> to'g'ri. Son juft." },
    { q: "Bu kod nima chiqaradi?", code: "const ball = 90;\nif (ball >= 55) {\n  console.log(\"3\");\n} else if (ball >= 86) {\n  console.log(\"5\");\n}",
      options: ["5", "3 va 5", "Hech narsa", "3"], answer: 3,
      explain: "Shartlar yuqoridan pastga tekshiriladi. <code>90 &gt;= 55</code> birinchi to'g'ri kelib, <code>3</code> chiqadi. Eng qattiq shartni birinchi yozish kerak edi." },
    { q: "Qaysi satr qiymatni <b>taqqoslaydi</b> (o'zgartirmaydi)?",
      options: ["<code>a === 5</code>", "<code>a = 5</code>", "<code>a += 5</code>", "<code>a++</code>"], answer: 0,
      explain: "<code>===</code> — taqqoslash (savol). Qolgan uchtasi <code>a</code> ning qiymatini o'zgartiradi." },
    { q: "Bu kod nima chiqaradi?", code: "const a = 10;\nconst b = 20;\nconsole.log(a !== b);",
      options: ["<code>false</code>", "10", "<code>true</code>", "20"], answer: 2,
      explain: "<code>!==</code> — \"teng emas\". 10 va 20 teng emas, shuning uchun <code>true</code>." },
    { q: "Foydalanuvchi <code>prompt</code> ga <code>15</code> yozdi: <code>const y = prompt(\"Yosh?\");</code> Qaysi taqqoslash <code>true</code> beradi?",
      options: ["<code>y === 15</code>", "<code>y === \"15\"</code>", "<code>typeof y === \"number\"</code>", "<code>y &gt; 15</code>"], answer: 1,
      explain: "<code>prompt</code> doim matn qaytaradi, shuning uchun <code>y</code> — <code>\"15\"</code>. Son bilan solishtirish uchun avval <code>Number(y)</code> qilish kerak." }
  ],
  tasks: [
    {
      id: "natijalar",
      title: "Taqqoslash natijalari",
      text: `<p><code>a = 15</code> va <code>b = 9</code> berilgan. Quyidagilarni chiqaring (har biri alohida qatorda, shu tartibda):</p>
             <ol><li><code>a</code> katta <code>b</code> dan</li><li><code>a</code> teng <code>b</code> ga</li><li><code>a</code> teng emas <code>b</code> ga</li><li><code>a % b</code> teng <code>6</code> ga</li></ol>`,
      expect: "true\nfalse\ntrue\ntrue",
      starter: `const a = 15;\nconst b = 9;\n`,
      hint: `<p><code>console.log(a &gt; b);</code> Tenglik uchun <code>===</code>, tengsizlik uchun <code>!==</code>. Oxirgisi: <code>a % b === 6</code>.</p>`,
      check(h){
        if (!h.has(/const\s+a\s*=\s*15/) || !h.has(/const\s+b\s*=\s*9/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (h.logs.slice(-4).join(",") !== "true,false,true,true") return "Kutilgan natijalar: <code>true</code>, <code>false</code>, <code>true</code>, <code>true</code> (shu tartibda).";
        return true;
      }
    },
    {
      id: "ishora",
      title: "Musbat, manfiy yoki nol",
      text: `<p><code>son = -4</code> berilgan. Son noldan katta bo'lsa <code>Musbat</code>, noldan kichik bo'lsa <code>Manfiy</code>, aks holda <code>Nol</code> deb chiqaring.</p>`,
      expect: "Manfiy",
      starter: `const son = -4;\n`,
      hint: `<p>Uch yo'l: <code>if (son &gt; 0)</code>, <code>else if (son &lt; 0)</code>, <code>else</code>.</p>`,
      check(h){
        if (!h.has(/const\s+son\s*=\s*-4/)) return "<code>son</code> qatorini o'zgartirmang.";
        if (!h.has(/else\s+if\s*\(/)) return "<code>if / else if / else</code> dan foydalaning.";
        if (h.logs.length !== 1 || h.logs[0] !== "Manfiy") return "Kutilgan qator: <code>Manfiy</code>.";
        return true;
      }
    },
    {
      id: "salomlashuv",
      title: "Xayrli kun",
      text: `<p><code>soat = 14</code> berilgan. Soatga qarab salom bering:</p>
             <ul><li>12 dan kichik — <code>Xayrli tong</code></li><li>12 dan boshlab 18 gacha (18 kirmaydi) — <code>Xayrli kun</code></li><li>qolgan hollarda — <code>Xayrli kech</code></li></ul>`,
      expect: "Xayrli kun",
      starter: `const soat = 14;\n`,
      hint: `<p>Avval <code>if (soat &lt; 12)</code> — tong. Keyin <code>else if (soat &lt; 18)</code> — kun. Oxirida <code>else</code> — kech. 12 dan kichik bo'lmasa, bu allaqachon kamida 12 ekanini bildiradi.</p>`,
      check(h){
        if (!h.has(/const\s+soat\s*=\s*14/)) return "<code>soat</code> qatorini o'zgartirmang.";
        if (!h.has(/else\s+if\s*\(/)) return "<code>if / else if / else</code> dan foydalaning.";
        if (h.logs.length !== 1 || h.logs[0] !== "Xayrli kun") return "Kutilgan qator: <code>Xayrli kun</code> (14:00 — tushdan keyin).";
        return true;
      }
    },
    {
      id: "katta-son",
      title: "Qaysi biri katta?",
      text: `<p><code>a = 17</code> va <code>b = 23</code> berilgan. <code>if / else</code> yordamida ulardan kattasini <code>katta</code> o'zgaruvchisiga saqlang va quyidagicha chiqaring:</p>
             <p><code>Katta son: 23</code></p>`,
      expect: "Katta son: 23",
      starter: `const a = 17;\nconst b = 23;\nlet katta;\n`,
      vars: ["katta"],
      hint: `<p><code>if (a &gt; b) { katta = a; } else { katta = b; }</code> Keyin: <code>console.log(\`Katta son: \${katta}\`);</code></p>`,
      check(h){
        if (!h.has(/const\s+a\s*=\s*17/) || !h.has(/const\s+b\s*=\s*23/) || !h.has(/let\s+katta/)) return "Berilgan uch qatorni o'zgartirmang.";
        if (h.v("katta") !== 23) return "<code>katta</code> 23 bo'lishi kerak.";
        if (!h.has(/if\s*\(/) || !h.has(/else/)) return "<code>if</code> va <code>else</code> dan foydalaning.";
        if (!h.logHas("Katta son: 23")) return "Kutilgan qator: <code>Katta son: 23</code>.";
        return true;
      }
    },
    {
      id: "juft-xabar",
      title: "Juftmi, toqmi?",
      text: `<p><code>son = 38</code> berilgan. Template literal yordamida son juft bo'lsa <code>38 soni juft</code>, toq bo'lsa <code>38 soni toq</code> deb chiqaring (son <code>\${}</code> bilan qo'yilsin).</p>`,
      expect: "38 soni juft",
      starter: `const son = 38;\n`,
      hint: `<p><code>if (son % 2 === 0) { console.log(\`\${son} soni juft\`); } else { console.log(\`\${son} soni toq\`); }</code></p>`,
      check(h){
        if (!h.has(/const\s+son\s*=\s*38/)) return "<code>son</code> qatorini o'zgartirmang.";
        if (!h.has(/if\s*\(/) || !h.has(/else/)) return "<code>if</code> va <code>else</code> dan foydalaning.";
        if (!h.has(/%/)) return "Juft/toqni <code>%</code> bilan aniqlang.";
        if (h.logs.length !== 1 || h.logs[0] !== "38 soni juft") return "Kutilgan qator: <code>38 soni juft</code>.";
        if (!h.has(/`[^`]*\$\{[^`]*`/)) return "Template literal (backtick va <code>\${}</code>) dan foydalaning.";
        return true;
      }
    },
    {
      id: "kurs-yoshi",
      title: "Kursga necha yildan keyin?",
      text: `<p>Kursga <code>14</code> yoshdan qabul qilinadi. Formadan yosh <b>matn</b> bo'lib keldi: <code>"13"</code>. Uni songa aylantirib (<code>yosh</code>) tekshiring:</p>
             <ul><li>14 va undan katta — <code>Kursga xush kelibsiz!</code></li><li>kichik bo'lsa — <code>Yana 1 yil kuting</code> (yil sonini hisoblab chiqaring: <code>14 - yosh</code>)</li></ul>`,
      expect: "Yana 1 yil kuting",
      starter: `const yoshMatn = "13";\n`,
      vars: ["yosh"],
      hint: `<p><code>const yosh = Number(yoshMatn);</code> Keyin <code>if (yosh &gt;= 14) { ... } else { console.log(\`Yana \${14 - yosh} yil kuting\`); }</code></p>`,
      check(h){
        if (!h.has(/const\s+yoshMatn\s*=\s*"13"/)) return "<code>yoshMatn</code> qatorini o'zgartirmang.";
        if (h.v("yosh") !== 13 || h.type("yosh") !== "number") return "<code>yosh</code> — <code>Number(yoshMatn)</code> ya'ni son <code>13</code> bo'lishi kerak.";
        if (!h.has(/if\s*\(/) || !h.has(/else/)) return "<code>if</code> va <code>else</code> dan foydalaning.";
        if (h.logs.length !== 1 || h.logs[0] !== "Yana 1 yil kuting") return "Kutilgan qator: <code>Yana 1 yil kuting</code>.";
        return true;
      }
    }
  ]
};
