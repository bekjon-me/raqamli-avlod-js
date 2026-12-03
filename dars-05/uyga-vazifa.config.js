window.LAB = {
  mode: "uyga-vazifa",
  storageKey: "rajs-d05-uv-v1",
  pageTitle: "JS Uyga vazifa · 5-dars",
  eyebrow: "5-dars · Uyga vazifa",
  title: "Mantiqiy operatorlar",
  reportTitle: "JavaScript · 5-dars uyga vazifasi",
  intro: "Avval testni yeching (har bir savolga bitta urinish), keyin 6 ta masalani bajaring. Oxirida <b>Natija va yuborish</b> bo'limida natijani nusxalab, o'qituvchiga Telegram orqali yuboring.",
  quiz: [
    { q: "Bu kod nima chiqaradi?", code: "console.log(true && false);",
      options: ["<code>true</code>", "<code>false</code>", "<code>undefined</code>", "Xato"], answer: 1,
      explain: "<code>&amp;&amp;</code> faqat ikkala tomon <code>true</code> bo'lsagina <code>true</code> beradi. Bu yerda ikkinchisi <code>false</code>." },
    { q: "Bu kod nima chiqaradi?", code: "console.log(!(5 > 3));",
      options: ["<code>true</code>", "5", "3", "<code>false</code>"], answer: 3,
      explain: "<code>5 &gt; 3</code> — <code>true</code>. <code>!</code> uni teskarisiga aylantiradi: <code>false</code>." },
    { q: "Bu kod nima chiqaradi?", code: "const x = 7;\nconsole.log(x >= 1 && x <= 10);",
      options: ["<code>true</code>", "<code>false</code>", "7", "Xato"], answer: 0,
      explain: "<code>7 &gt;= 1</code> to'g'ri va <code>7 &lt;= 10</code> ham to'g'ri. Ikkalasi <code>true</code> bo'lgani uchun natija <code>true</code>." },
    { q: "Bu kod nima chiqaradi?", code: "console.log(Boolean(\"0\"));",
      options: ["<code>false</code>", "0", "<code>true</code>", "\"0\""], answer: 2,
      explain: "<code>\"0\"</code> — qo'shtirnoq ichida, ya'ni matn. Bo'sh bo'lmagan matn truthy, shuning uchun <code>true</code>. Falsy faqat son <code>0</code>." },
    { q: "Quyidagilardan qaysi biri <b>falsy</b> (yolg'on hisoblanadi)?",
      options: ["<code>0</code>", "<code>\"0\"</code>", "<code>\" \"</code> (bitta bo'sh joy)", "<code>\"false\"</code>"], answer: 0,
      explain: "Falsy: <code>false</code>, <code>0</code>, <code>\"\"</code>, <code>null</code>, <code>undefined</code>, <code>NaN</code>. Qolgan uchtasi bo'sh bo'lmagan matn, demak truthy." },
    { q: "Qaysi yozuv \"<code>x</code> 1 yoki 2 ga teng\" shartini <b>to'g'ri</b> tekshiradi?",
      options: ["<code>x === 1 || 2</code>", "<code>x === 1 || x === 2</code>", "<code>x === (1 &amp;&amp; 2)</code>", "<code>x = 1 || x = 2</code>"], answer: 1,
      explain: "Har bir taqqoslash to'liq yoziladi. <code>x === 1 || 2</code> da <code>2</code> o'zi truthy, shuning uchun shart doim to'g'ri bo'lib qoladi." },
    { q: "Bu kod nima chiqaradi?", code: "const t = 20 >= 18 ? \"Katta\" : \"Bola\";\nconsole.log(t);",
      options: ["<code>true</code>", "\"Bola\"", "18", "Katta"], answer: 3,
      explain: "<code>20 &gt;= 18</code> — <code>true</code>, shuning uchun <code>?</code> dan keyingi birinchi qiymat tanlanadi: <code>Katta</code>." },
    { q: "Bu kod nima chiqaradi?", code: "const n = 1;\nswitch (n) {\n  case 1:\n    console.log(\"A\");\n  case 2:\n    console.log(\"B\");\n    break;\n  default:\n    console.log(\"C\");\n}",
      options: ["Faqat A", "Faqat B", "A, keyin B", "A, B va C"], answer: 2,
      explain: "<code>case 1</code> da <code>break</code> yo'q, shuning uchun JS to'xtamay, <code>case 2</code> ni ham bajaradi. <code>break</code> ga yetgach to'xtaydi, <code>default</code> ga o'tmaydi." },
    { q: "Bu kod nima chiqaradi?", code: "const s = \"2\";\nswitch (s) {\n  case 2:\n    console.log(\"son\");\n    break;\n  default:\n    console.log(\"mos emas\");\n}",
      options: ["son", "mos emas", "2", "Xato"], answer: 1,
      explain: "<code>switch</code> qat'iy taqqoslaydi (<code>===</code>): <code>\"2\"</code> (matn) va <code>2</code> (son) teng emas. <code>default</code> ishlaydi." },
    { q: "Bu kod nima chiqaradi?", code: "console.log(true || false && false);",
      options: ["<code>false</code>", "<code>undefined</code>", "Xato", "<code>true</code>"], answer: 3,
      explain: "<code>&amp;&amp;</code> <code>||</code> dan oldin hisoblanadi: avval <code>false &amp;&amp; false</code> = <code>false</code>, keyin <code>true || false</code> = <code>true</code>." }
  ],
  tasks: [
    {
      id: "natijalar",
      title: "Mantiqiy natijalar",
      text: `<p><code>a = 12</code> va <code>b = 5</code> berilgan. Quyidagilarni chiqaring (har biri alohida qatorda, shu tartibda):</p>
             <ol><li><code>a</code> 10 dan katta <b>va</b> <code>b</code> 10 dan katta</li><li><code>a</code> 10 dan katta <b>yoki</b> <code>b</code> 10 dan katta</li><li><code>a</code> <code>b</code> dan katta <b>emas</b></li><li><code>a</code> 10 dan katta <b>va</b> <code>b</code> 10 dan kichik</li></ol>`,
      expect: "false\ntrue\nfalse\ntrue",
      starter: `const a = 12;\nconst b = 5;\n`,
      hint: `<p><code>console.log(a &gt; 10 &amp;&amp; b &gt; 10);</code> Uchinchisi uchun <code>!(a &gt; b)</code>.</p>`,
      check(h){
        if (!h.has(/const\s+a\s*=\s*12/) || !h.has(/const\s+b\s*=\s*5/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (h.logs.slice(-4).join(",") !== "false,true,false,true") return "Kutilgan natijalar: <code>false</code>, <code>true</code>, <code>false</code>, <code>true</code> (shu tartibda).";
        return true;
      }
    },
    {
      id: "xato-top",
      title: "Xatoni top va tuzat",
      text: `<p>Bu kod <code>son = 5</code> uchun <code>Boshqa son</code> chiqarishi kerak edi (son 1 yoki 2 bo'lsagina <code>Bir yoki ikki</code> chiqadi). Ammo kod noto'g'ri ishlayapti. Xatoni toping va tuzating.</p>`,
      expect: "Boshqa son",
      starter: `const son = 5;\nif (son === 1 || 2) {\n  console.log("Bir yoki ikki");\n} else {\n  console.log("Boshqa son");\n}\n`,
      hint: `<p><code>2</code> o'zi truthy, shuning uchun shart doim to'g'ri. Ikkinchi taqqoslashni ham to'liq yozing: <code>son === 2</code>.</p>`,
      check(h){
        if (!h.has(/const\s+son\s*=\s*5/)) return "<code>son</code> qatorini o'zgartirmang.";
        if (h.has(/\|\|\s*2\s*\)/)) return "Xato hamon shu yerda: <code>|| 2</code> — ikkinchi taqqoslash to'liq emas.";
        if (h.logs.length !== 1 || h.logs[0] !== "Boshqa son") return "5 soni 1 ham, 2 ham emas, kutilgan qator: <code>Boshqa son</code>.";
        return true;
      }
    },
    {
      id: "kino",
      title: "Kinoga kirish",
      text: `<p>Kinoga <b>16 yoshdan</b> kirish mumkin, yoki <b>kattalar bilan</b> kelgan bo'lsangiz. <code>yosh = 10</code> va <code>kattalarBilan = true</code> berilgan. Kirish mumkin bo'lsa <code>Kirish mumkin</code>, aks holda <code>Kirish mumkin emas</code> deb chiqaring.</p>`,
      expect: "Kirish mumkin",
      starter: `const yosh = 10;\nconst kattalarBilan = true;\n`,
      hint: `<p>Ikki yo'ldan bittasi yetadi — <code>||</code>: <code>if (yosh &gt;= 16 || kattalarBilan)</code>. <code>kattalarBilan</code> o'zi <code>true</code>/<code>false</code>, uni <code>=== true</code> bilan solishtirish shart emas.</p>`,
      check(h){
        if (!h.has(/const\s+yosh\s*=\s*10/) || !h.has(/const\s+kattalarBilan\s*=\s*true/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (!h.has(/\|\|/)) return "<code>||</code> dan foydalaning.";
        if (h.logs.length !== 1 || h.logs[0] !== "Kirish mumkin") return "Kattalar bilan kelgan, kutilgan qator: <code>Kirish mumkin</code>.";
        return true;
      }
    },
    {
      id: "ism",
      title: "Ismni tekshirish",
      text: `<p><code>ism = ""</code> (hech narsa yozilmagan) berilgan. <b>Ternary</b> (<code>? :</code>) yordamida <code>xabar</code> o'zgaruvchisini yarating: ism yozilgan bo'lsa <code>Salom, ...!</code> (ism bilan), yozilmagan bo'lsa <code>Ismingizni yozing</code>. <code>xabar</code> ni chiqaring.</p>`,
      expect: "Ismingizni yozing",
      starter: `const ism = "";\n`,
      vars: ["xabar"],
      hint: `<p>Bo'sh matn falsy, shuning uchun shartga shunchaki <code>ism</code> ni yozish mumkin: <code>const xabar = ism ? \`Salom, \${ism}!\` : "Ismingizni yozing";</code></p>`,
      check(h){
        if (!h.has(/const\s+ism\s*=\s*""/)) return "<code>ism</code> qatorini o'zgartirmang.";
        if (h.v("xabar") !== "Ismingizni yozing") return "<code>xabar</code> o'zgaruvchisi <code>Ismingizni yozing</code> bo'lishi kerak.";
        if (!h.has(/\?[^?]*:/)) return "Ternary (<code>shart ? a : b</code>) dan foydalaning.";
        if (h.logs.length !== 1 || h.logs[0] !== "Ismingizni yozing") return "<code>xabar</code> ni <code>console.log</code> bilan chiqaring.";
        return true;
      }
    },
    {
      id: "chegirma",
      title: "Talaba chegirmasi",
      text: `<p>Talabalarga <b>20% chegirma</b> beriladi, lekin faqat narx <b><code>10000</code> yoki undan yuqori</b> bo'lsagina. <code>talaba = true</code> va <code>narx = 20000</code> berilgan. Yakuniy to'lovni <code>tolov</code> o'zgaruvchisiga saqlang va chiqaring:</p>
             <pre>To'lov: 16000</pre>`,
      expect: "To'lov: 16000",
      starter: `const talaba = true;\nconst narx = 20000;\nlet tolov = narx;\n`,
      vars: ["tolov"],
      hint: `<p><code>if (talaba &amp;&amp; narx &gt;= 10000) { tolov = narx * 0.8; }</code> Keyin: <code>console.log(\`To'lov: \${tolov}\`);</code></p>`,
      check(h){
        if (!h.has(/const\s+talaba\s*=\s*true/) || !h.has(/const\s+narx\s*=\s*20000/) || !h.has(/let\s+tolov/)) return "Berilgan uch qatorni o'zgartirmang.";
        if (h.v("tolov") !== 16000) return "<code>tolov</code> 16000 bo'lishi kerak (20000 dan 20% chegirma).";
        if (!h.has(/&&/)) return "<code>&&</code> dan foydalaning.";
        if (!h.logHas("To'lov: 16000")) return "Kutilgan qator: <code>To'lov: 16000</code>.";
        return true;
      }
    },
    {
      id: "svetofor",
      title: "Svetofor",
      text: `<p><code>rang = "sariq"</code> berilgan. <code>switch</code> bilan chiqaring: <code>"qizil"</code> — <code>To'xta</code>, <code>"sariq"</code> — <code>Tayyor bo'ling</code>, <code>"yashil"</code> — <code>Yur</code>. Boshqa rang uchun — <code>Noma'lum rang</code>.</p>`,
      expect: "Tayyor bo'ling",
      starter: `const rang = "sariq";\n`,
      hint: `<p><code>switch (rang) { case "qizil": ... break; ... default: ... }</code> Har <code>case</code> oxirida <code>break</code> bo'lsin, aks holda bir nechta qator chiqadi.</p>`,
      check(h){
        if (!h.has(/const\s+rang\s*=\s*"sariq"/)) return "<code>rang</code> qatorini o'zgartirmang.";
        if (!h.has(/switch\s*\(/) || !h.has(/default/)) return "<code>switch</code> va <code>default</code> dan foydalaning.";
        if (h.logs.length > 1) return "Bir nechta qator chiqdi. Har <code>case</code> oxirida <code>break</code> bormi?";
        if (h.logs[0] !== "Tayyor bo'ling") return "Kutilgan qator: <code>Tayyor bo'ling</code>.";
        return true;
      }
    }
  ]
};
