window.LAB = {
  mode: "uyga-vazifa",
  storageKey: "rajs-d07-uv-v1",
  pageTitle: "JS Uyga vazifa · 7-dars",
  eyebrow: "7-dars · Uyga vazifa",
  title: "Sikllar: for va while",
  reportTitle: "JavaScript · 7-dars uyga vazifasi",
  intro: "Avval testni yeching (har bir savolga bitta urinish), keyin 6 ta masalani bajaring. Oxirida <b>Natija va yuborish</b> bo'limida natijani nusxalab, o'qituvchiga Telegram orqali yuboring.",
  quiz: [
    { q: "Bu sikl necha marta aylanadi?", code: "for (let i = 1; i <= 4; i++) {\n  console.log(i);\n}",
      options: ["3","4","5","Cheksiz"], answer: 1,
      explain: "<code>i</code> qiymatlari: 1, 2, 3, 4. <code>i &lt;= 4</code> da 4 ham kiradi. Jami 4 marta." },
    { q: "Bu kod nima chiqaradi?", code: "for (let i = 0; i < 3; i++) {\n  console.log(i);\n}",
      options: ["1, 2, 3","0, 1, 2, 3","1, 2","0, 1, 2"], answer: 3,
      explain: "<code>i</code> 0 dan boshlanadi. <code>i &lt; 3</code> da 3 kirmaydi: 0, 1, 2." },
    { q: "<code>for (boshlash; shart; qadam)</code> da <b>boshlash</b> qismi qachon bajariladi?",
      options: ["Faqat bir marta, eng boshida","Har aylanishda","Sikl tugagandan keyin","Hech qachon"], answer: 0,
      explain: "Boshlash (<code>let i = 1</code>) faqat 1 marta, eng boshida ishlaydi. Shart va qadam har aylanishda ishlatiladi." },
    { q: "Bu kod nima chiqaradi?", code: "let i = 5;\nwhile (i < 3) {\n  console.log(i);\n  i++;\n}\nconsole.log(\"Tugadi\");",
      options: ["5, Tugadi","Cheksiz sikl","Faqat Tugadi","3, Tugadi"], answer: 2,
      explain: "<code>5 &lt; 3</code> boshidanoq noto'g'ri. Sikl tanasi bir marta ham ishlamaydi, faqat <code>Tugadi</code> chiqadi." },
    { q: "Bu kod nima uchun xato?", code: "let i = 1;\nwhile (i <= 3) {\n  console.log(i);\n}",
      options: ["<code>i</code> ni <code>const</code> qilish kerak","<code>i</code> hech qachon o'zgarmaydi, sikl cheksiz","<code>while</code> o'rniga <code>for</code> yozish shart","<code>console.log</code> noto'g'ri yozilgan"], answer: 1,
      explain: "<code>i</code> doim 1 bo'lib qoladi, shart doim to'g'ri. Tanaga <code>i++</code> qo'shish kerak." },
    { q: "Bu kod nima chiqaradi?", code: "let jami = 0;\nfor (let i = 1; i <= 3; i++) {\n  jami = jami + i;\n}\nconsole.log(jami);",
      options: ["6","3","0","123"], answer: 0,
      explain: "<code>0 + 1 + 2 + 3 = 6</code>. Har aylanishda <code>i</code> yig'indiga qo'shiladi." },
    { q: "Bu kod nima chiqaradi?", code: "for (let i = 10; i > 0; i -= 5) {\n  console.log(i);\n}",
      options: ["10, 5, 0","5, 0","10","10, 5"], answer: 3,
      explain: "<code>i</code>: 10, keyin 5, keyin 0. Lekin <code>0 &gt; 0</code> noto'g'ri, shuning uchun 0 chiqmaydi. Natija: 10, 5." },
    { q: "<code>for (let i = 1; i &lt;= 3; i++);</code> — qatorning oxiridagi <code>;</code> nimaga olib keladi?",
      options: ["Hech narsaga","Sikl 3 marta emas, 4 marta aylanadi","Tana bo'sh bo'lib qoladi: sikl hech narsa chiqarmaydi","Kod ishlamaydi, xato chiqadi"], answer: 2,
      explain: "<code>;</code> — bo'sh tana. Sikl aylanadi, lekin hech narsa qilmaydi. Keyingi <code>{ ... }</code> qismi alohida bir marta ishlaydi." },
    { q: "Qaysi holatda <code>while</code> qulayroq?",
      options: ["10 marta salom chiqarish","1 dan 100 gacha sanash","Pul 1 000 000 ga yetguncha oylarni sanash (necha oy — noma'lum)","Ko'paytirish jadvali"], answer: 2,
      explain: "Necha marta aylanishi oldindan noma'lum bo'lsa, <code>while</code> qulay. Qolganlarida takrorlar soni ma'lum — <code>for</code>." },
    { q: "Bu kod nima chiqaradi?", code: "for (let i = 1; i <= 3; i++) {\n  let jami = 0;\n  jami = jami + i;\n  console.log(jami);\n}",
      options: ["1, 2, 3","1, 3, 6","6","0, 0, 0"], answer: 0,
      explain: "<code>let jami = 0</code> siklning ichida: har aylanishda yangidan 0 bo'ladi. Yig'indi yig'ilmaydi. Natija: 1, 2, 3." }
  ],
  tasks: [
    {
      id: "xato-top",
      title: "Xatoni top va tuzat",
      text: `<p>Bu kod 1 dan 5 gacha sonlar yig'indisini (<code>15</code>) chiqarishi kerak, lekin noto'g'ri ishlayapti. Xatoni toping, tuzating:</p>`,
      expect: "15",
      starter: `for (let i = 1; i <= 5; i++) {\n  let jami = 0;\n  jami = jami + i;\n}\nconsole.log(jami);\n`,
      vars: ["jami"],
      hint: `<p><code>jami</code> sikl ichida yaratilgan: har aylanishda 0 ga qaytadi va sikldan keyin ko'rinmaydi. Uni sikldan <b>oldin</b> yarating.</p>`,
      check(h){
        if (h.v("jami") !== 15) return "<code>jami</code> 15 bo'lishi kerak. <code>let jami = 0</code> qayerda turibdi?";
        if (h.logs.length !== 1 || h.logs[0] !== "15") return "Natija <code>15</code> chiqishi kerak (bir marta).";
        return true;
      }
    },
    {
      id: "yulduz",
      title: "Yulduzchalar",
      text: `<p>Bitta qatorda <b>7 ta yulduzcha</b> chiqaring (hammasi bitta qatorda, probelsiz). Ko'rsatma: matnga yopishtirib boring.</p>
             <pre>*******</pre>`,
      expect: "*******",
      starter: `let qator = "";\n`,
      vars: ["qator"],
      hint: `<p>Siklda: <code>qator = qator + "*";</code>. Sikl 7 marta aylansin. Sikldan keyin <code>console.log(qator)</code>.</p>`,
      check(h){
        if (!h.has(/\bfor\s*\(|\bwhile\s*\(/)) return "Sikl ishlating.";
        if (h.v("qator") !== "*******") return "<code>qator</code> 7 ta <code>*</code> dan iborat bo'lishi kerak.";
        if (h.logs.length !== 1 || h.logs[0] !== "*******") return "<code>qator</code> ni sikldan keyin, bir marta chiqaring.";
        return true;
      }
    },
    {
      id: "5-ga-karrali",
      title: "5 ga karrali sonlar",
      text: `<p>5 dan 50 gacha 5 ga karrali sonlarni chiqaring: <code>5, 10, 15, ... 50</code> (har biri alohida qatorda).</p>`,
      expect: "5\n10\n15\n...\n50",
      starter: ``,
      hint: `<p>Qadamni 5 qiling: <code>i += 5</code>.</p>`,
      check(h){
        if (!h.has(/\bfor\s*\(|\bwhile\s*\(/)) return "Sikl ishlating.";
        if (h.logs.length !== 10) return "10 qator kutilgan edi, " + h.logs.length + " ta chiqdi.";
        if (h.logs.join(",") !== "5,10,15,20,25,30,35,40,45,50") return "Kutilgan: 5, 10, 15, ... 50.";
        return true;
      }
    },
    {
      id: "chek",
      title: "Do'kon cheki",
      text: `<p>Kitob narxi <code>12000</code> so'm. 1 tadan 4 tagacha olsangiz, har bir holat uchun jami narxni chiqaring:</p>
             <pre>1 ta: 12000 so'm\n2 ta: 24000 so'm\n3 ta: 36000 so'm\n4 ta: 48000 so'm</pre>`,
      expect: "1 ta: 12000 so'm\n2 ta: 24000 so'm\n3 ta: 36000 so'm\n4 ta: 48000 so'm",
      starter: `const narx = 12000;\n`,
      hint: `<p><code>for (let soni = 1; soni &lt;= 4; soni++)</code> — ichida: <code>console.log(\`\${soni} ta: \${narx * soni} so'm\`);</code></p>`,
      check(h){
        if (!h.has(/const\s+narx\s*=\s*12000/)) return "<code>narx</code> qatorini o'zgartirmang.";
        if (!h.has(/\bfor\s*\(|\bwhile\s*\(/)) return "Sikl ishlating.";
        if (h.logs.length !== 4) return "4 qator kutilgan edi, " + h.logs.length + " ta chiqdi.";
        for (let k = 1; k <= 4; k++) if (h.logs[k-1] !== `${k} ta: ${12000*k} so'm`) return k + "-qator: <code>" + k + " ta: " + (12000*k) + " so'm</code> kutilgan edi.";
        return true;
      }
    },
    {
      id: "yosh",
      title: "Necha yildan keyin?",
      text: `<p>Sizning yoshingiz <code>yosh = 13</code>. Necha yildan keyin <b>18 yosh</b>ga to'lasiz? <code>while</code> sikli bilan hisoblang: har yilda <code>yosh</code> 1 ga oshadi, <code>yil</code> ham 1 ga oshadi. Natijani chiqaring:</p>
             <pre>5 yildan keyin</pre>`,
      expect: "5 yildan keyin",
      starter: `let yosh = 13;\nlet yil = 0;\n`,
      vars: ["yil", "yosh"],
      hint: `<p><code>while (yosh &lt; 18) { yosh++; yil++; }</code> — keyin <code>yil</code> ni chiqaring.</p>`,
      check(h){
        if (!h.has(/let\s+yosh\s*=\s*13/) || !h.has(/let\s+yil\s*=\s*0/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (!h.has(/\bwhile\s*\(/)) return "<code>while</code> siklidan foydalaning.";
        if (h.v("yil") !== 5 || h.v("yosh") !== 18) return "<code>yil</code> 5, <code>yosh</code> 18 bo'lishi kerak.";
        if (h.logs.length !== 1 || h.logs[0] !== "5 yildan keyin") return "Kutilgan qator: <code>5 yildan keyin</code>.";
        return true;
      }
    },
    {
      id: "kvadratlar",
      title: "Kvadratlar yig'indisi",
      text: `<p>1 dan 5 gacha sonlarning <b>kvadratlari yig'indisini</b> toping: <code>1×1 + 2×2 + 3×3 + 4×4 + 5×5</code>. <code>jami</code> ga saqlang va chiqaring:</p>
             <pre>Kvadratlar yig'indisi: 55</pre>`,
      expect: "Kvadratlar yig'indisi: 55",
      starter: ``,
      vars: ["jami"],
      hint: `<p>Sikldan oldin <code>let jami = 0;</code>. Siklda <code>jami = jami + i * i;</code>. Natijani sikldan keyin chiqaring.</p>`,
      check(h){
        if (!h.has(/\bfor\s*\(|\bwhile\s*\(/)) return "Sikl ishlating.";
        if (h.v("jami") !== 55) return "<code>jami</code> 55 bo'lishi kerak (1 + 4 + 9 + 16 + 25).";
        if (h.logs.length !== 1 || h.logs[0] !== "Kvadratlar yig'indisi: 55") return "Kutilgan qator: <code>Kvadratlar yig'indisi: 55</code>.";
        return true;
      }
    }
  ]
};
