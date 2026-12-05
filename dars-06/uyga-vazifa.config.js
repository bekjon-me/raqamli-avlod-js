window.LAB = {
  mode: "uyga-vazifa",
  storageKey: "rajs-d06-uv-v1",
  pageTitle: "JS Uyga vazifa · 6-dars",
  eyebrow: "6-dars · Uyga vazifa",
  title: "Mini-loyiha №1: takrorlash (1–5 darslar)",
  reportTitle: "JavaScript · 6-dars uyga vazifasi",
  intro: "Avval testni yeching (har bir savolga bitta urinish), keyin 6 ta masalani bajaring. Oxirida <b>Natija va yuborish</b> bo'limida natijani nusxalab, o'qituvchiga Telegram orqali yuboring.",
  quiz: [
    { q: "Bu kod nima chiqaradi?", code: "console.log(\"14\" + 1);",
      options: ["15", "141", "14", "Xato"], answer: 1,
      explain: "<code>\"14\"</code> — matn. Matn bilan son qo'shilsa, ular yopishadi: <code>\"141\"</code>. Son chiqishi uchun avval <code>Number(\"14\")</code>." },
    { q: "Bu kod nima chiqaradi?", code: "const yosh = 4;\nlet narx;\nif (yosh < 12) { narx = 15000; }\nelse if (yosh < 6) { narx = 0; }\nelse { narx = 30000; }\nconsole.log(narx);",
      options: ["0", "30000", "Hech narsa", "15000"], answer: 3,
      explain: "Shartlar tepadan pastga tekshiriladi. <code>4 &lt; 12</code> birinchi bo'lib to'g'ri chiqadi, pastdagilar tekshirilmaydi. Kichik shartni (<code>yosh &lt; 6</code>) tepaga yozish kerak edi." },
    { q: "Qaysi yozuv \"yosh 6 dan 11 gacha (6 va 11 ham kiradi)\" shartini <b>to'g'ri</b> tekshiradi?",
      options: ["<code>yosh &gt;= 6 &amp;&amp; yosh &lt;= 11</code>", "<code>yosh &gt;= 6 &amp;&amp; &lt;= 11</code>", "<code>6 &lt;= yosh &lt;= 11</code>", "<code>yosh = 6 &amp;&amp; yosh = 11</code>"], answer: 0,
      explain: "Har bir taqqoslash to'liq yoziladi: <code>yosh &gt;= 6</code> va <code>yosh &lt;= 11</code>. Qolgan variantlar xato beradi yoki noto'g'ri ishlaydi." },
    { q: "Bu kod nima chiqaradi?", code: "const talaba = true;\nconst narx = 15000;\nconsole.log(talaba && narx >= 20000);",
      options: ["<code>true</code>", "15000", "<code>false</code>", "20000"], answer: 2,
      explain: "<code>talaba</code> — <code>true</code>, lekin <code>15000 &gt;= 20000</code> — <code>false</code>. <code>&amp;&amp;</code> da ikkalasi ham kerak, shuning uchun natija <code>false</code>." },
    { q: "Bu kod nima chiqaradi?", code: "console.log(Boolean(\" \"));",
      options: ["<code>false</code>", "Xato", "<code>true</code>", "<code>undefined</code>"], answer: 2,
      explain: "<code>\" \"</code> — bitta bo'sh joy bor matn, ya'ni bo'sh emas. Falsy faqat bo'sh matn <code>\"\"</code>, shuning uchun bu truthy: <code>true</code>." },
    { q: "Bu kod nima chiqaradi?", code: "const format3D = true;\nconsole.log(format3D ? 10000 : 0);",
      options: ["10000", "0", "<code>true</code>", "format3D"], answer: 0,
      explain: "<code>format3D</code> — <code>true</code>, shuning uchun <code>?</code> dan keyingi birinchi qiymat tanlanadi: <code>10000</code>." },
    { q: "Bu kod nima chiqaradi?", code: "const kun = \"yakshanba\";\nlet dam = 0;\nswitch (kun) {\n  case \"shanba\":\n  case \"yakshanba\":\n    dam = 5000;\n    break;\n  default:\n    dam = 0;\n}\nconsole.log(dam);",
      options: ["0", "5000", "Xato", "yakshanba"], answer: 1,
      explain: "<code>\"yakshanba\"</code> ikkinchi <code>case</code> ga mos. Birinchi <code>case</code> da <code>break</code> yo'q, ikkalasi bitta ishni qiladi: <code>dam = 5000</code>." },
    { q: "Bu kodda nima xato? <code>if (talaba = true) { ... }</code>",
      options: ["Hech narsa xato emas", "<code>talaba</code> ni katta harf bilan yozish kerak", "<code>=</code> qiymat beradi, taqqoslamaydi. <code>===</code> yoki shunchaki <code>if (talaba)</code> kerak", "<code>if</code> da qavs ortiqcha"], answer: 2,
      explain: "Bitta <code>=</code> — qiymat berish. Shart doim <code>true</code> bo'lib qoladi va <code>talaba</code> o'zgarib ketadi. Taqqoslash uchun <code>===</code>." },
    { q: "Bu kod nima chiqaradi?", code: "const yosh = -3;\nconsole.log(yosh < 0 || yosh > 120);",
      options: ["<code>false</code>", "-3", "Xato", "<code>true</code>"], answer: 3,
      explain: "<code>-3 &lt; 0</code> to'g'ri. <code>||</code> da bittasi to'g'ri bo'lsa yetadi, natija <code>true</code>." },
    { q: "Bu kod nima chiqaradi?", code: "console.log(typeof Number(\"14\"));",
      options: ["string", "number", "NaN", "undefined"], answer: 1,
      explain: "<code>Number(\"14\")</code> matnni songa aylantiradi, <code>typeof</code> esa <code>number</code> deb javob beradi." }
  ],
  tasks: [
    {
      id: "xato-top",
      title: "Xatoni top va tuzat",
      text: `<p>Bu kod <code>yosh = 4</code> uchun <code>narx = 0</code> (5 yoshgacha bepul) berishi kerak edi, lekin noto'g'ri ishlayapti. Xatoni toping, tuzating va <code>narx</code> ni chiqaring.</p>`,
      expect: "0",
      starter: `const yosh = 4;\nlet narx;\nif (yosh < 12) {\n  narx = 15000;\n} else if (yosh < 6) {\n  narx = 0;\n} else {\n  narx = 30000;\n}\nconsole.log(narx);\n`,
      vars: ["narx"],
      hint: `<p>Shartlar tepadan pastga tekshiriladi. <code>yosh &lt; 6</code> ni <code>yosh &lt; 12</code> dan <b>oldin</b> yozing.</p>`,
      check(h){
        if (!h.has(/const\s+yosh\s*=\s*4/)) return "<code>yosh</code> qatorini o'zgartirmang.";
        if (h.v("narx") !== 0) return "<code>narx</code> 0 bo'lishi kerak. Shartlar tartibiga qarang: kichigi birinchi.";
        if (h.logs.length !== 1 || h.logs[0] !== "0") return "<code>narx</code> ni <code>console.log</code> bilan chiqaring (natija <code>0</code>).";
        return true;
      }
    },
    {
      id: "qalam",
      title: "Qalamlar do'koni",
      text: `<p>Qalam narxi <code>2500</code>. <code>dona = 12</code> ta olinyapti. Agar <b>10 tadan ko'p</b> olinsa — jami summadan <b>10% chegirma</b> (jami × 0.9). Jami to'lovni <code>jami</code> ga saqlang va chiqaring:</p>
             <pre>Jami: 27000</pre>`,
      expect: "Jami: 27000",
      starter: `const dona = 12;\nconst donaNarxi = 2500;\nlet jami = dona * donaNarxi;\n`,
      vars: ["jami"],
      hint: `<p><code>if (dona &gt; 10) { jami = jami * 0.9; }</code> Keyin <code>console.log(\`Jami: \${jami}\`);</code></p>`,
      check(h){
        if (!h.has(/const\s+dona\s*=\s*12/) || !h.has(/const\s+donaNarxi\s*=\s*2500/)) return "Berilgan qatorlarni o'zgartirmang.";
        if (h.v("jami") !== 27000) return "<code>jami</code> 27000 bo'lishi kerak (12 × 2500 = 30000, 10% chegirma).";
        if (h.logs.length !== 1 || h.logs[0] !== "Jami: 27000") return "Kutilgan qator: <code>Jami: 27000</code>.";
        return true;
      }
    },
    {
      id: "osmir",
      title: "O'smirmi?",
      text: `<p>Forma yoshni matn qilib berdi: <code>yoshMatn = "17"</code>. Uni songa aylantiring. Yosh <b>13 dan 18 gacha</b> (ikkalasi ham kiradi) bo'lsa <code>O'smir</code>, aks holda <code>Boshqa</code> deb chiqaring.</p>`,
      expect: "O'smir",
      starter: `const yoshMatn = "17";\n`,
      hint: `<p><code>const yosh = Number(yoshMatn);</code> keyin <code>if (yosh &gt;= 13 &amp;&amp; yosh &lt;= 18) { ... } else { ... }</code></p>`,
      check(h){
        if (!h.has(/const\s+yoshMatn\s*=\s*"17"/)) return "<code>yoshMatn</code> qatorini o'zgartirmang.";
        if (!h.has(/Number\s*\(/)) return "Avval <code>Number()</code> bilan matnni songa aylantiring.";
        if (!h.has(/&&/)) return "Ikki shartni <code>&&</code> bilan bog'lang.";
        if (h.logs.length !== 1 || h.logs[0] !== "O'smir") return "17 yosh — o'smir. Kutilgan qator: <code>O'smir</code>.";
        return true;
      }
    },
    {
      id: "salom",
      title: "Xayrli kun",
      text: `<p><code>soat = 14</code> berilgan. <b>Ternary</b> bilan <code>salom</code> o'zgaruvchisini yarating: soat <code>12</code> dan kichik bo'lsa <code>Xayrli tong</code>, aks holda <code>Xayrli kun</code>. <code>salom</code> ni chiqaring.</p>`,
      expect: "Xayrli kun",
      starter: `const soat = 14;\n`,
      vars: ["salom"],
      hint: `<p><code>const salom = soat &lt; 12 ? "Xayrli tong" : "Xayrli kun";</code></p>`,
      check(h){
        if (!h.has(/const\s+soat\s*=\s*14/)) return "<code>soat</code> qatorini o'zgartirmang.";
        if (h.v("salom") !== "Xayrli kun") return "<code>salom</code> o'zgaruvchisi <code>Xayrli kun</code> bo'lishi kerak.";
        if (!h.has(/\?[^?]*:/)) return "Ternary (<code>shart ? a : b</code>) dan foydalaning.";
        if (h.logs.length !== 1 || h.logs[0] !== "Xayrli kun") return "<code>salom</code> ni <code>console.log</code> bilan chiqaring.";
        return true;
      }
    },
    {
      id: "oy-kunlari",
      title: "Oyda necha kun?",
      text: `<p><code>oy = 9</code> berilgan. <code>switch</code> bilan oydagi kunlar sonini toping: 4, 6, 9, 11-oylarda <code>30</code>; 2-oyda <code>28</code>; boshqa oylarda <code>31</code>. Chiqaring:</p>
             <pre>Kunlar: 30</pre>`,
      expect: "Kunlar: 30",
      starter: `const oy = 9;\nlet kunlar = 31;\n`,
      vars: ["kunlar"],
      hint: `<p>Bir nechta <code>case</code> ni ketma-ket yozing: <code>case 4: case 6: case 9: case 11: kunlar = 30; break;</code> Alohida <code>case 2</code> — <code>28</code>.</p>`,
      check(h){
        if (!h.has(/const\s+oy\s*=\s*9/) || !h.has(/let\s+kunlar\s*=\s*31/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (!h.has(/switch\s*\(/)) return "<code>switch</code> dan foydalaning.";
        if (h.v("kunlar") !== 30) return "9-oyda 30 kun bor, <code>kunlar</code> 30 bo'lishi kerak.";
        if (h.logs.length !== 1 || h.logs[0] !== "Kunlar: 30") return "Kutilgan qator: <code>Kunlar: 30</code>.";
        return true;
      }
    },
    {
      id: "oila-chek",
      title: "Oilaviy kino cheki",
      text: `<p>Oila kinoga boryapti: <code>yosh = 10</code> (bola), <code>soni = 3</code> ta chipta, <code>format3D = true</code>. Qoida: yosh 12 dan kichik — <code>15000</code>, aks holda <code>30000</code>. 3D bo'lsa <b>har bir chipta</b>ga +10000. Jami to'lovni <code>jami</code> ga saqlang va chiqaring:</p>
             <pre>Jami: 75000</pre>`,
      expect: "Jami: 75000",
      starter: `const yosh = 10;\nconst soni = 3;\nconst format3D = true;\n`,
      vars: ["jami"],
      hint: `<p>(1) <code>let narx = yosh &lt; 12 ? 15000 : 30000;</code> (2) agar <code>format3D</code> bo'lsa, <code>narx</code> ga 10000 qo'shing; (3) <code>jami = narx * soni</code>.</p>`,
      check(h){
        if (!h.has(/const\s+yosh\s*=\s*10/) || !h.has(/const\s+soni\s*=\s*3/) || !h.has(/const\s+format3D\s*=\s*true/)) return "Berilgan uch qatorni o'zgartirmang.";
        if (h.v("jami") !== 75000) return "<code>jami</code> 75000 bo'lishi kerak: (15000 + 10000) × 3.";
        if (h.logs.length !== 1 || h.logs[0] !== "Jami: 75000") return "Kutilgan qator: <code>Jami: 75000</code>.";
        return true;
      }
    }
  ]
};
