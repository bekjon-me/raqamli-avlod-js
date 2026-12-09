window.LAB = {
  mode: "uyga-vazifa",
  storageKey: "rajs-d08-uv-v1",
  pageTitle: "JS Uyga vazifa · 8-dars",
  eyebrow: "8-dars · Uyga vazifa",
  title: "Sikllar chuqurroq: break, continue, ichma-ich sikllar",
  reportTitle: "JavaScript · 8-dars uyga vazifasi",
  intro: "Avval testni yeching (har bir savolga bitta urinish), keyin 6 ta masalani bajaring. Oxirida <b>Natija va yuborish</b> bo'limida natijani nusxalab, o'qituvchiga Telegram orqali yuboring.",
  quiz: [
    { q: "Bu kod nima chiqaradi?", code: "for (let i = 1; i <= 5; i++) {\n  if (i === 3) break;\n  console.log(i);\n}",
      options: ["1, 2","1, 2, 3","1, 2, 4, 5","1, 2, 3, 4, 5"], answer: 0,
      explain: "<code>i</code> 3 bo'lganda <code>break</code> siklni tugatadi. 3 chiqmaydi. Natija: 1, 2." },
    { q: "Bu kod nima chiqaradi?", code: "for (let i = 1; i <= 5; i++) {\n  if (i === 3) continue;\n  console.log(i);\n}",
      options: ["1, 2","1, 2, 3, 4, 5","1, 2, 4, 5","4, 5"], answer: 2,
      explain: "<code>continue</code> faqat 3 ning aylanishini o'tkazadi. Sikl davom etadi: 1, 2, 4, 5." },
    { q: "<code>break</code> va <code>continue</code> ning farqi nima?",
      options: ["Farqi yo'q","<code>break</code> o'tkazadi, <code>continue</code> tugatadi","<code>break</code> siklni tugatadi, <code>continue</code> bitta aylanishni o'tkazadi","<code>continue</code> faqat <code>while</code> da ishlaydi"], answer: 2,
      explain: "<code>break</code> — siklni butunlay to'xtatadi. <code>continue</code> — joriy aylanishni o'tkazib, keyingisiga o'tadi." },
    { q: "Bu kod nima chiqaradi?", code: "let k = 10;\ndo {\n  console.log(k);\n  k++;\n} while (k < 5);",
      options: ["Hech narsa","10","10, 11","Cheksiz sikl"], answer: 1,
      explain: "<code>do...while</code> tanani avval bir marta bajaradi. Keyin <code>11 &lt; 5</code> noto'g'ri — sikl tugaydi. Faqat 10 chiqadi." },
    { q: "Bu kod nima chiqaradi?", code: "let k = 10;\nwhile (k < 5) {\n  console.log(k);\n  k++;\n}",
      options: ["10","Hech narsa","10, 11","Cheksiz sikl"], answer: 1,
      explain: "<code>while</code> avval shartni tekshiradi. <code>10 &lt; 5</code> noto'g'ri — tana bir marta ham ishlamaydi." },
    { q: "Bu kod nechta qator chiqaradi?", code: "for (let i = 1; i <= 3; i++) {\n  for (let j = 1; j <= 4; j++) {\n    console.log(i, j);\n  }\n}",
      options: ["7","3","4","12"], answer: 3,
      explain: "Tashqi sikl 3 marta, har safar ichki sikl 4 marta aylanadi. 3 × 4 = 12." },
    { q: "Bu kod <code>n</code> ni nechaga o'zgartiradi?", code: "let n = 0;\nfor (let i = 1; i <= 3; i++) {\n  for (let j = 1; j <= 3; j++) {\n    if (j === 2) break;\n    n++;\n  }\n}\nconsole.log(n);",
      options: ["9","3","1","6"], answer: 1,
      explain: "<code>break</code> faqat ichki siklni to'xtatadi. Har safar ichki sikl faqat <code>j = 1</code> da <code>n++</code> qiladi. Tashqi sikl 3 marta: n = 3." },
    { q: "Bu kod nima uchun xato?", code: "let i = 0;\nwhile (i < 5) {\n  if (i === 2) {\n    continue;\n  }\n  console.log(i);\n  i++;\n}",
      options: ["<code>continue</code> <code>while</code> da ishlamaydi","<code>i === 2</code> noto'g'ri yozilgan","<code>i++</code> ni olib tashlash kerak","<code>i</code> 2 da qotib qoladi, sikl cheksiz"], answer: 3,
      explain: "<code>i</code> 2 bo'lganda <code>continue</code> <code>i++</code> ga yetkazmaydi. <code>i</code> doim 2, sikl cheksiz. <code>i++</code> ni <code>continue</code> dan oldin yozish kerak." },
    { q: "Bu kod qanday natija beradi?", code: "for (let i = 1; i <= 3; i++) {\n  let qator = \"\";\n  for (let j = 1; j <= i; j++) {\n    qator = qator + \"*\";\n  }\n  console.log(qator);\n}",
      options: ["<code>*</code>, <code>**</code>, <code>***</code> (alohida qatorlarda)","<code>***</code> (3 marta)","<code>*  *  *</code> (bitta qatorda)","<code>***</code> (bir marta)"], answer: 0,
      explain: "<code>i</code>-qatorda ichki sikl <code>i</code> marta aylanadi. Shuning uchun 1, 2, 3 ta yulduzcha: piramida." },
    { q: "FizzBuzz da <code>i % 15 === 0</code> nega <b>birinchi</b> tekshiriladi?",
      options: ["15 eng katta son bo'lgani uchun","<code>%</code> faqat 15 bilan ishlaydi","Aks holda 15 uchun faqat <code>Fizz</code> chiqib qoladi","Tartibning ahamiyati yo'q"], answer: 2,
      explain: "15 ham 3 ga, ham 5 ga bo'linadi. Agar <code>i % 3</code> oldin tekshirilsa, <code>FizzBuzz</code> o'rniga <code>Fizz</code> chiqadi." }
  ],
  tasks: [
    {
      id: "xato-top",
      title: "Xatoni top va tuzat",
      text: `<p>Bu kod 1 dan 6 gacha sonlarni chiqarishi kerak, lekin <b>3 ni o'tkazib yuborishi</b> kerak: <code>1, 2, 4, 5, 6</code>. Hozir u noto'g'ri ishlayapti. Xatoni toping, tuzating:</p>`,
      expect: "1\n2\n4\n5\n6",
      starter: `for (let i = 1; i <= 6; i++) {\n  if (i === 3) {\n    break;\n  }\n  console.log(i);\n}\n`,
      hint: `<p>Biz 3 ni <b>o'tkazmoqchimiz</b>, siklni tugatmoqchi emasmiz. Qaysi so'z shuni qiladi?</p>`,
      check(h){
        if (h.logs.join(",") !== "1,2,4,5,6") return "Kutilgan: <code>1, 2, 4, 5, 6</code>. <code>break</code> hammasini to'xtatadi — o'tkazish uchun boshqa so'z kerak.";
        return true;
      }
    },
    {
      id: "uch-yulduz",
      title: "Teskari piramida",
      text: `<p>Teskari piramida chizing (4 qator):</p>
             <pre>****\n***\n**\n*</pre>`,
      expect: "****\n***\n**\n*",
      starter: ``,
      hint: `<p>Tashqi sikl <code>i</code> 4 dan 1 gacha kamaysin (<code>i--</code>). Ichki sikl <code>i</code> marta yulduzcha qo'shsin.</p>`,
      check(h){
        if (h.count(/\bfor\s*\(|\bwhile\s*\(/) < 2) return "Ichma-ich sikl ishlating (ikkita sikl).";
        const k = ["****","***","**","*"];
        if (h.logs.length !== 4) return "4 qator kutilgan edi, " + h.logs.length + " ta chiqdi.";
        for (let n = 0; n < 4; n++) if (h.logs[n] !== k[n]) return (n+1) + "-qator: <code>" + k[n] + "</code> kutilgan edi.";
        return true;
      }
    },
    {
      id: "birinchi-bolinuvchi",
      title: "Birinchi 7 ga bo'linadigan son",
      text: `<p>50 dan boshlab sonlarni tekshiring. <b>Birinchi</b> 7 ga qoldiqsiz bo'linadigan sonni toping (<code>break</code> bilan to'xtating), <code>son</code> ga saqlang va chiqaring:</p>
             <pre>56</pre>`,
      expect: "56",
      starter: `let son = 0;\n`,
      vars: ["son"],
      hint: `<p><code>for (let i = 50; i &lt;= 100; i++)</code>. Ichida: <code>if (i % 7 === 0) { son = i; break; }</code>. Natijani sikldan keyin chiqaring.</p>`,
      check(h){
        if (!h.has(/\bbreak\b/)) return "<code>break</code> dan foydalaning.";
        if (h.v("son") !== 56) return "<code>son</code> 56 bo'lishi kerak (50 dan keyingi birinchi: 7 × 8).";
        if (h.logs.length !== 1 || h.logs[0] !== "56") return "Natijani bir marta chiqaring: <code>56</code>.";
        return true;
      }
    },
    {
      id: "ko-jadval",
      title: "Kichik ko'paytirish jadvali",
      text: `<p>Ichma-ich sikl bilan 1 dan 3 gacha sonlarning ko'paytma jadvalini chiqaring. Har qator: <code>i x j = natija</code>. Jami 9 qator, birinchi 3 tasi:</p>
             <pre>1 x 1 = 1\n1 x 2 = 2\n1 x 3 = 3\n2 x 1 = 2\n...</pre>`,
      expect: "1 x 1 = 1\n1 x 2 = 2\n1 x 3 = 3\n2 x 1 = 2\n...\n3 x 3 = 9",
      starter: ``,
      hint: `<p>Tashqi <code>i</code> 1..3, ichki <code>j</code> 1..3. Ichida: <code>console.log(\`\${i} x \${j} = \${i * j}\`);</code></p>`,
      check(h){
        if (h.count(/\bfor\s*\(|\bwhile\s*\(/) < 2) return "Ichma-ich sikl ishlating.";
        if (h.logs.length !== 9) return "9 qator kutilgan edi, " + h.logs.length + " ta chiqdi.";
        let n = 0;
        for (let i = 1; i <= 3; i++) for (let j = 1; j <= 3; j++) {
          const k = `${i} x ${j} = ${i*j}`;
          if (h.logs[n] !== k) return (n+1) + "-qator: <code>" + k + "</code> kutilgan edi.";
          n++;
        }
        return true;
      }
    },
    {
      id: "avtobus",
      title: "Avtobus bekatlari",
      text: `<p>Avtobus 1 dan 8 gacha bekatlarda to'xtaydi, lekin <b>4-bekatda to'xtamaydi</b> (o'tkazib yuboradi). Har to'xtash uchun <code>Bekat 1</code>, <code>Bekat 2</code> ... shaklida chiqaring. <code>continue</code> ishlating:</p>
             <pre>Bekat 1\nBekat 2\nBekat 3\nBekat 5\n...\nBekat 8</pre>`,
      expect: "Bekat 1\nBekat 2\nBekat 3\nBekat 5\nBekat 6\nBekat 7\nBekat 8",
      starter: ``,
      hint: `<p>Siklda: <code>if (i === 4) { continue; }</code>, keyin <code>console.log("Bekat " + i);</code></p>`,
      check(h){
        if (!h.has(/\bcontinue\b/)) return "<code>continue</code> dan foydalaning.";
        if (h.logs.join("|") !== "Bekat 1|Bekat 2|Bekat 3|Bekat 5|Bekat 6|Bekat 7|Bekat 8") return "Kutilgan: <code>Bekat 1, 2, 3, 5, 6, 7, 8</code> (har biri alohida qatorda, 4 yo'q).";
        return true;
      }
    },
    {
      id: "sakkiz-satr",
      title: "Sonlar uchburchagi",
      text: `<p>Quyidagini chiqaring: <i>i</i>-qatorda <code>i</code> soni <i>i</i> marta, probel bilan ajratilgan:</p>
             <pre>1\n2 2\n3 3 3\n4 4 4 4</pre>`,
      expect: "1\n2 2\n3 3 3\n4 4 4 4",
      starter: ``,
      hint: `<p>Piramida kabi: ichki siklda <code>qator = qator + i + " ";</code> (har sondan keyin probel). Natijani chiqargandan keyin ortiqcha probel avtomatik olib tashlanadi.</p>`,
      check(h){
        if (h.count(/\bfor\s*\(|\bwhile\s*\(/) < 2) return "Ichma-ich sikl ishlating.";
        const k = ["1","2 2","3 3 3","4 4 4 4"];
        if (h.logs.length !== 4) return "4 qator kutilgan edi, " + h.logs.length + " ta chiqdi.";
        for (let n = 0; n < 4; n++) if (h.logs[n] !== k[n]) return (n+1) + "-qator: <code>" + k[n] + "</code> kutilgan edi.";
        return true;
      }
    }
  ]
};
