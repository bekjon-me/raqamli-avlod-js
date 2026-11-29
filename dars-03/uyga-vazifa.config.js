window.LAB = {
  mode: "uyga-vazifa",
  storageKey: "rajs-d03-uv-v1",
  pageTitle: "JS Uyga vazifa · 3-dars",
  eyebrow: "3-dars · Uyga vazifa",
  title: "Operatorlar, template literal, alert va prompt",
  reportTitle: "JavaScript · 3-dars uyga vazifasi",
  intro: "Avval testni yeching (har bir savolga bitta urinish), keyin 6 ta masalani bajaring. Oxirida <b>Natija va yuborish</b> bo'limida natijani nusxalab, o'qituvchiga Telegram orqali yuboring.",
  quiz: [
    { q: "Bu kod nima chiqaradi?", code: "console.log(17 % 5);",
      options: ["3", "3.4", "2", "12"], answer: 2,
      explain: "<code>%</code> — bo'lgandagi qoldiq. 17 = 5 * 3 + 2, qoldiq 2." },
    { q: "Bu kod nima chiqaradi?", code: "console.log(2 ** 4);",
      options: ["8", "16", "6", "24"], answer: 1,
      explain: "<code>**</code> — daraja: 2 * 2 * 2 * 2 = 16." },
    { q: "Bu kod nima chiqaradi?", code: "console.log(2 + 3 * 4);",
      options: ["20", "24", "9", "14"], answer: 3,
      explain: "Avval ko'paytirish: 3 * 4 = 12, keyin 2 + 12 = 14. Qavs ishlatilsa <code>(2 + 3) * 4</code> = 20 bo'lardi." },
    { q: "Bu kod nima chiqaradi?", code: "let x = 5;\nx += 3;\nconsole.log(x);",
      options: ["8", "53", "5", "3"], answer: 0,
      explain: "<code>x += 3</code> — <code>x = x + 3</code> bilan bir xil: 5 + 3 = 8." },
    { q: "Bu kod nima chiqaradi?", code: "let n = 0;\nn++;\nn++;\nn--;\nconsole.log(n);",
      options: ["0", "3", "2", "1"], answer: 3,
      explain: "0 → 1 → 2 → 1. <code>++</code> bittaga oshiradi, <code>--</code> bittaga kamaytiradi." },
    { q: "Bu kod nima chiqaradi?", code: "console.log(\"10\" - 4);",
      options: ["\"104\"", "NaN", "6", "Xato"], answer: 2,
      explain: "<code>-</code> matnni songa aylantirib hisoblaydi: 10 - 4 = 6. Faqat <code>+</code> yopishtiradi." },
    { q: "Bu kod nima chiqaradi?", code: "const a = 3;\nconsole.log(`${a} + ${a} = ${a + a}`);",
      options: ["<code>3 + 3 = 6</code>", "<code>a + a = 6</code>", "<code>3 + 3 = 33</code>", "<code>${a} + ${a} = ${a + a}</code>"], answer: 0,
      explain: "<code>${}</code> ichidagi ifodalar hisoblanib, qiymati matnga qo'yiladi: 3 + 3 = 6." },
    { q: "Template literal (<code>${}</code> ishlaydigan matn) qaysi belgilar bilan yoziladi?",
      options: ["Ikki tirnoq <code>\" \"</code>", "Bitta tirnoq <code>' '</code>", "Qavs <code>( )</code>", "Teskari tirnoq (backtick)"], answer: 3,
      explain: "Faqat backtick (<code>`</code>) ichida <code>${}</code> ishlaydi. Oddiy qo'shtirnoq ichida u oddiy matn bo'lib qoladi." },
    { q: "<code>prompt</code> foydalanuvchi yozgan javobni qaysi turda qaytaradi?",
      options: ["<code>number</code>", "<code>string</code>", "<code>boolean</code>", "Yozilgan narsaning turida"], answer: 1,
      explain: "<code>prompt</code> doim matn qaytaradi (bekor qilinsa — <code>null</code>). Hisoblashdan oldin <code>Number()</code> kerak." },
    { q: "HTML sahifaga tashqi <code>app.js</code> faylini qanday ulaymiz?",
      options: ["<code>&lt;link href=\"app.js\"&gt;</code>", "<code>&lt;js src=\"app.js\"&gt;</code>", "<code>&lt;script src=\"app.js\"&gt;&lt;/script&gt;</code>", "<code>&lt;import \"app.js\"&gt;</code>"], answer: 2,
      explain: "JS fayli <code>&lt;script src=\"...\"&gt;&lt;/script&gt;</code> tegi bilan ulanadi. <code>&lt;link&gt;</code> CSS uchun." }
  ],
  tasks: [
    {
      id: "soniya",
      title: "Soat va soniya",
      text: `<p>Film <code>2</code> soat <code>15</code> daqiqa davom etadi. Jami necha soniya? <code>soat</code> va <code>daqiqa</code> o'zgaruvchilaridan foydalanib <code>soniya</code> o'zgaruvchisini hisoblang va uni chiqaring.</p>`,
      expect: "8100",
      starter: `const soat = 2;\nconst daqiqa = 15;\n`,
      vars: ["soniya"],
      hint: `<p>1 soat = 60 daqiqa, 1 daqiqa = 60 soniya. Avval jami daqiqa: <code>soat * 60 + daqiqa</code>. Keyin 60 ga ko'paytiring. Qavsdan foydalaning.</p>`,
      check(h){
        if (!h.has(/const\s+soat\s*=\s*2/) || !h.has(/const\s+daqiqa\s*=\s*15/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (h.v("soniya") !== 8100) return "<code>soniya</code> 8100 bo'lishi kerak.";
        if (h.logs[h.logs.length - 1] !== "8100") return "Oxirgi qatorda <code>soniya</code> ni chiqaring.";
        return true;
      }
    },
    {
      id: "juftmi",
      title: "Qoldiq hiylalari",
      text: `<p><code>son = 47</code> berilgan. Ikki qator chiqaring:</p>
             <ol><li><code>son</code> ni 2 ga bo'lgandagi qoldiq (juft/toqni bildiradi)</li><li><code>son</code> ning <b>oxirgi raqami</b> (10 ga bo'lgandagi qoldiq)</li></ol>`,
      expect: "1\n7",
      starter: `const son = 47;\n`,
      hint: `<p>Qoldiq uchun <code>%</code>: <code>son % 2</code> va <code>son % 10</code>.</p>`,
      check(h){
        if (!h.has(/const\s+son\s*=\s*47/)) return "<code>son</code> qatorini o'zgartirmang.";
        if (h.logs.slice(-2).join(",") !== "1,7") return "Kutilgan: avval <code>1</code>, keyin <code>7</code>.";
        if (!h.has(/%/)) return "<code>%</code> operatoridan foydalaning.";
        return true;
      }
    },
    {
      id: "kub",
      title: "Kvadrat va kub",
      text: `<p>Kub qirrasi <code>tomon = 7</code>. Template literal yordamida shu qatorni chiqaring (yuza va hajmni <code>**</code> bilan hisoblang):</p>
             <p><code>Yuza: 49, Hajm: 343</code></p>`,
      expect: "Yuza: 49, Hajm: 343",
      starter: `const tomon = 7;\n`,
      hint: `<p>Kvadrat yuzi — <code>tomon ** 2</code>, kub hajmi — <code>tomon ** 3</code>. Matnni backtick ichiga yozing: <code>\`Yuza: \${...}, Hajm: \${...}\`</code></p>`,
      check(h){
        if (!h.has(/const\s+tomon\s*=\s*7/)) return "<code>tomon</code> qatorini o'zgartirmang.";
        if (!h.logHas("Yuza: 49, Hajm: 343")) return "Kutilgan qator: <code>Yuza: 49, Hajm: 343</code>.";
        return true;
      }
    },
    {
      id: "korsatish",
      title: "Maktab haqida gap",
      text: `<p>Berilgan uchta o'zgaruvchidan template literal bilan shu gapni chiqaring:</p>
             <p><code>Aziza 8-sinfda JavaScript o'rganadi.</code></p>`,
      expect: "Aziza 8-sinfda JavaScript o'rganadi.",
      starter: `const ism = "Aziza";\nconst sinf = 8;\nconst fan = "JavaScript";\n`,
      hint: `<p><code>\${ism}</code>, <code>\${sinf}</code>, <code>\${fan}</code> — shularni backtick ichiga qo'ying. Tire va nuqtani ham unutmang: <code>\${sinf}-sinfda</code>.</p>`,
      check(h){
        if (!h.has(/const\s+ism\s*=\s*"Aziza"/) || !h.has(/const\s+sinf\s*=\s*8/) || !h.has(/const\s+fan\s*=\s*"JavaScript"/)) return "Berilgan uch qatorni o'zgartirmang.";
        if (!h.logHas("Aziza 8-sinfda JavaScript o'rganadi.")) return "Kutilgan qator: <code>Aziza 8-sinfda JavaScript o'rganadi.</code>";
        if (!h.has(/`[^`]*\$\{[^`]*`/)) return "Template literal (backtick va <code>\${}</code>) dan foydalaning.";
        return true;
      }
    },
    {
      id: "pitsa",
      title: "Pitsa buyurtmasi",
      text: `<p>Formadan matn bo'lib kelgan ma'lumotlar: pitsa narxi <code>"25000"</code> va soni <code>"4"</code>. Ularni songa aylantirib, <code>jami</code> ni hisoblang va quyidagi qatorni chiqaring:</p>
             <p><code>Jami: 100000 so'm</code></p>
             <p>Keyin <code>jami</code> ning turini ham chiqaring.</p>`,
      expect: "Jami: 100000 so'm\nnumber",
      starter: `const narx = "25000";\nconst soni = "4";\n`,
      vars: ["jami"],
      hint: `<p><code>const jami = Number(narx) * Number(soni);</code> Matnlarni to'g'ridan-to'g'ri ko'paytirish ham ishlaydi, lekin <code>Number()</code> aniqroq. So'ng <code>console.log(typeof jami);</code></p>`,
      check(h){
        if (!h.has(/const\s+narx\s*=\s*"25000"/) || !h.has(/const\s+soni\s*=\s*"4"/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (h.type("jami") !== "number") return "<code>jami</code> son bo'lishi kerak. Hozir: " + h.type("jami") + ".";
        if (h.v("jami") !== 100000) return "<code>jami</code> 100000 bo'lishi kerak.";
        if (!h.logHas("Jami: 100000 so'm")) return "Kutilgan qator: <code>Jami: 100000 so'm</code>.";
        if (h.logs[h.logs.length - 1] !== "number") return "Oxirgi qatorda <code>jami</code> ning turini chiqaring.";
        return true;
      }
    },
    {
      id: "hisobot",
      title: "Ball hisobot",
      text: `<p><code>ball = 50</code> dan boshlab, qisqa yozuvlar (<code>+=</code>, <code>-=</code>, <code>*=</code>, <code>++</code>) yordamida shu amallarni ketma-ket bajaring:</p>
             <ol><li>20 qo'shing</li><li>10 ayiring</li><li>bittaga oshiring (<code>++</code>)</li><li>ikki baravar qiling</li></ol>
             <p>Natijani template literal bilan chiqaring: <code>Yakuniy ball: 122</code></p>`,
      expect: "Yakuniy ball: 122",
      starter: `let ball = 50;\n`,
      vars: ["ball"],
      hint: `<p>50 → 70 → 60 → 61 → 122. Amallar: <code>ball += 20;</code> <code>ball -= 10;</code> <code>ball++;</code> <code>ball *= 2;</code> So'ng <code>console.log(\`Yakuniy ball: \${ball}\`);</code></p>`,
      check(h){
        if (!h.has(/let\s+ball\s*=\s*50/)) return "<code>let ball = 50;</code> qatorini o'zgartirmang.";
        if (h.v("ball") !== 122) return "Oxirida <code>ball</code> 122 bo'lishi kerak: ((50 + 20 - 10) + 1) * 2.";
        if (!h.has(/\+=/) || !h.has(/-=/) || !h.has(/\+\+/) || !h.has(/\*=/)) return "<code>+=</code>, <code>-=</code>, <code>++</code> va <code>*=</code> dan foydalaning.";
        if (!h.logHas("Yakuniy ball: 122")) return "Kutilgan qator: <code>Yakuniy ball: 122</code>.";
        return true;
      }
    }
  ]
};
