window.LAB = {
  mode: "amaliyot",
  storageKey: "rajs-d08-amaliyot-v1",
  pageTitle: "JS Laboratoriya · 8-dars",
  eyebrow: "8-dars · Amaliy mashg'ulot",
  title: "Sikllar chuqurroq: break, continue, ichma-ich sikllar",
  intro: "Kodni yozing, <b>▶ Ishga tushirish</b> tugmasini bosing (yoki <code>Ctrl + Enter</code>). Natija to'g'ri bo'lsa, masala yashil bo'ladi. Ishlaringiz shu brauzerda saqlanib qoladi.",
  tasks: [
    {
      id: "break-bosh",
      title: "4 da to'xta",
      text: `<p>Sikl 1 dan 10 gacha sanashi kerak, lekin <b>4 dan keyin to'xtasin</b>. Chiqishi kerak: <code>1, 2, 3, 4</code> (har biri alohida qatorda).</p>`,
      expect: "1\n2\n3\n4",
      starter: `for (let i = 1; i <= 10; i++) {\n  console.log(i);\n  // shu yerga if va break yozing\n}\n`,
      hint: `<p>Sonni chiqargandan keyin tekshiring: <code>if (i === 4) { break; }</code></p>`,
      solution: `for (let i = 1; i <= 10; i++) {\n  console.log(i);\n  if (i === 4) {\n    break;\n  }\n}`,
      check(h){
        if (!h.has(/\bbreak\b/)) return "<code>break</code> dan foydalaning.";
        if (h.logs.join(",") !== "1,2,3,4") return "Kutilgan: <code>1, 2, 3, 4</code> (har biri alohida qatorda).";
        return true;
      },
      success: "<code>break</code> siklni o'rtada to'xtatdi. Dastur sikldan keyingi qatorga o'tadi."
    },
    {
      id: "continue-bosh",
      title: "5 ni o'tkaz",
      text: `<p>1 dan 7 gacha sonlarni chiqaring, lekin <b>5 ni o'tkazib yuboring</b>: <code>1, 2, 3, 4, 6, 7</code>.</p>`,
      expect: "1\n2\n3\n4\n6\n7",
      starter: `for (let i = 1; i <= 7; i++) {\n  // 5 bo'lsa o'tkazib yuboring\n  console.log(i);\n}\n`,
      hint: `<p>Chiqarishdan <b>oldin</b>: <code>if (i === 5) { continue; }</code></p>`,
      solution: `for (let i = 1; i <= 7; i++) {\n  if (i === 5) {\n    continue;\n  }\n  console.log(i);\n}`,
      check(h){
        if (!h.has(/\bcontinue\b/)) return "<code>continue</code> dan foydalaning.";
        if (h.logs.join(",") !== "1,2,3,4,6,7") return "Kutilgan: <code>1, 2, 3, 4, 6, 7</code> (5 yo'q, 6 va 7 bor).";
        return true;
      },
      success: "<code>continue</code> faqat bitta aylanishni o'tkazdi, sikl davom etdi."
    },
    {
      id: "toq",
      title: "Faqat toq sonlar",
      text: `<p>1 dan 10 gacha <b>faqat toq</b> sonlarni chiqaring. <code>continue</code> ishlating: juft son bo'lsa o'tkazib yuboring.</p>
             <pre>1\n3\n5\n7\n9</pre>`,
      expect: "1\n3\n5\n7\n9",
      starter: `for (let i = 1; i <= 10; i++) {\n  \n}\n`,
      hint: `<p>Juft son — <code>i % 2 === 0</code> (qoldiq 0). Shunda <code>continue</code>.</p>`,
      solution: `for (let i = 1; i <= 10; i++) {\n  if (i % 2 === 0) {\n    continue;\n  }\n  console.log(i);\n}`,
      check(h){
        if (!h.has(/\bcontinue\b/)) return "<code>continue</code> dan foydalaning.";
        if (h.logs.join(",") !== "1,3,5,7,9") return "Kutilgan: <code>1, 3, 5, 7, 9</code>.";
        return true;
      },
      success: "Qoldiq <code>%</code> bilan juft-toqni ajratdingiz. Bu texnika juda ko'p ishlatiladi."
    },
    {
      id: "jamgarma",
      title: "Jamg'arma: while (true)",
      text: `<p>Siz har oy <code>40000</code> so'm yig'asiz. <code>while (true)</code> va <code>break</code> bilan hisoblang: necha oyda <b>200000</b> ga yetasiz? <code>oy</code> ga saqlang va chiqaring:</p>
             <pre>5 oy</pre>`,
      expect: "5 oy",
      starter: `let pul = 0;\nlet oy = 0;\n`,
      vars: ["oy", "pul"],
      hint: `<p>Siklda: <code>pul = pul + 40000;</code>, <code>oy = oy + 1;</code>. Keyin <code>if (pul &gt;= 200000) { break; }</code>.</p>`,
      solution: "let pul = 0;\nlet oy = 0;\nwhile (true) {\n  pul = pul + 40000;\n  oy = oy + 1;\n  if (pul >= 200000) {\n    break;\n  }\n}\nconsole.log(`${oy} oy`);",
      check(h){
        if (!h.has(/let\s+pul\s*=\s*0/) || !h.has(/let\s+oy\s*=\s*0/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (!h.has(/\bbreak\b/)) return "<code>break</code> dan foydalaning.";
        if (h.v("oy") !== 5) return "<code>oy</code> 5 bo'lishi kerak (200000 / 40000).";
        if (h.logs.length !== 1 || h.logs[0] !== "5 oy") return "Kutilgan qator: <code>5 oy</code>.";
        return true;
      },
      success: "<code>break</code> bo'lmasa, <code>while (true)</code> hech qachon tugamasdi!"
    },
    {
      id: "yigindi-skip",
      title: "Yig'indi: 3 ga bo'linuvchilarsiz",
      text: `<p>1 dan 10 gacha sonlar yig'indisini hisoblang, lekin <b>3 ga bo'linadigan sonlarni qo'shmang</b> (3, 6, 9). Natijani <code>jami</code> ga saqlang va chiqaring:</p>
             <pre>Jami: 37</pre>`,
      expect: "Jami: 37",
      starter: `let jami = 0;\n`,
      vars: ["jami"],
      hint: `<p>1+2+4+5+7+8+10 = 37. Siklda: <code>if (i % 3 === 0) { continue; }</code>, keyin <code>jami = jami + i;</code>.</p>`,
      solution: "let jami = 0;\nfor (let i = 1; i <= 10; i++) {\n  if (i % 3 === 0) {\n    continue;\n  }\n  jami = jami + i;\n}\nconsole.log(`Jami: ${jami}`);",
      check(h){
        if (!h.has(/\bfor\s*\(|\bwhile\s*\(/)) return "Sikl ishlating.";
        if (h.v("jami") !== 37) return "<code>jami</code> 37 bo'lishi kerak (1+2+4+5+7+8+10).";
        if (h.logs.length !== 1 || h.logs[0] !== "Jami: 37") return "Natijani bir marta, sikldan keyin chiqaring: <code>Jami: 37</code>.";
        return true;
      },
      success: "Siklda shart bo'yicha tanlash — dasturlashdagi eng keng tarqalgan usullardan biri."
    },
    {
      id: "ichma-ich",
      title: "Ichma-ich sikl: juftliklar",
      text: `<p>Ichma-ich sikl bilan quyidagini chiqaring (tashqi <code>i</code> 1 dan 2 gacha, ichki <code>j</code> 1 dan 3 gacha):</p>
             <pre>1-1\n1-2\n1-3\n2-1\n2-2\n2-3</pre>`,
      expect: "1-1\n1-2\n1-3\n2-1\n2-2\n2-3",
      starter: `for (let i = 1; i <= 2; i++) {\n  // bu yerga ichki sikl yozing (j bilan)\n}\n`,
      hint: `<p>Ichki sikl: <code>for (let j = 1; j &lt;= 3; j++) { console.log(i + "-" + j); }</code> — tashqi siklning <b>ichida</b>.</p>`,
      solution: `for (let i = 1; i <= 2; i++) {\n  for (let j = 1; j <= 3; j++) {\n    console.log(i + "-" + j);\n  }\n}`,
      check(h){
        if (h.count(/\bfor\s*\(/) < 2) return "Ikkita <code>for</code> kerak: biri ichida ikkinchisi.";
        if (h.logs.length !== 6) return "6 qator kutilgan edi, " + h.logs.length + " ta chiqdi.";
        if (h.logs.join(",") !== "1-1,1-2,1-3,2-1,2-2,2-3") return "Kutilgan: 1-1, 1-2, 1-3, 2-1, 2-2, 2-3.";
        return true;
      },
      success: "Tashqi 2 marta × ichki 3 marta = 6. Ichki sikl har safar yangidan boshlandi."
    },
    {
      id: "piramida",
      title: "Yulduzcha piramidasi",
      text: `<p>4 qatorli piramida chizing. <i>i</i>-qatorda <i>i</i> ta yulduzcha:</p>
             <pre>*\n**\n***\n****</pre>`,
      expect: "*\n**\n***\n****",
      starter: `for (let i = 1; i <= 4; i++) {\n  let qator = "";\n  // ichki sikl: qator ga i ta * qo'shing\n  console.log(qator);\n}\n`,
      hint: `<p>Ichki sikl: <code>for (let j = 1; j &lt;= i; j++) { qator = qator + "*"; }</code> — <code>console.log</code> dan <b>oldin</b>.</p>`,
      solution: `for (let i = 1; i <= 4; i++) {\n  let qator = "";\n  for (let j = 1; j <= i; j++) {\n    qator = qator + "*";\n  }\n  console.log(qator);\n}`,
      check(h){
        if (h.count(/\bfor\s*\(/) < 2) return "Ichma-ich sikl ishlating (ikkita <code>for</code>).";
        if (h.logs.length !== 4) return "4 qator kutilgan edi, " + h.logs.length + " ta chiqdi.";
        const k = ["*","**","***","****"];
        for (let n = 0; n < 4; n++) if (h.logs[n] !== k[n]) return (n+1) + "-qator: <code>" + k[n] + "</code> kutilgan edi.";
        return true;
      },
      success: "Piramida tayyor! <code>4</code> ni <code>10</code> ga o'zgartirib ko'ring."
    },
    {
      id: "fizzbuzz",
      title: "FizzBuzz",
      text: `<p>1 dan 15 gacha: 3 ga bo'linsa <code>Fizz</code>, 5 ga bo'linsa <code>Buzz</code>, ikkalasiga bo'linsa <code>FizzBuzz</code>, aks holda sonning o'zi. Har biri alohida qatorda:</p>
             <pre>1\n2\nFizz\n4\nBuzz\n...\nFizzBuzz</pre>`,
      expect: "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz",
      starter: ``,
      hint: `<p>Avval <b>15</b> ga bo'linishini tekshiring: <code>if (i % 15 === 0) ... else if (i % 3 === 0) ... else if (i % 5 === 0) ... else ...</code>. Tartib muhim!</p>`,
      solution: `for (let i = 1; i <= 15; i++) {\n  if (i % 15 === 0) {\n    console.log("FizzBuzz");\n  } else if (i % 3 === 0) {\n    console.log("Fizz");\n  } else if (i % 5 === 0) {\n    console.log("Buzz");\n  } else {\n    console.log(i);\n  }\n}`,
      check(h){
        if (!h.has(/\bfor\s*\(|\bwhile\s*\(/)) return "Sikl ishlating.";
        const k = [];
        for (let i = 1; i <= 15; i++) k.push(i % 15 === 0 ? "FizzBuzz" : i % 3 === 0 ? "Fizz" : i % 5 === 0 ? "Buzz" : String(i));
        if (h.logs.length !== 15) return "15 qator kutilgan edi, " + h.logs.length + " ta chiqdi.";
        for (let n = 0; n < 15; n++) if (h.logs[n] !== k[n]) return (n+1) + "-qator: <code>" + k[n] + "</code> kutilgan edi. 15 ni birinchi tekshirdingizmi?";
        return true;
      },
      success: "FizzBuzz — intervyularda so'raladigan mashhur masala. Endi siz uni yecha olasiz!"
    },
    {
      id: "bonus-tub",
      title: "Bonus: tub sonmi?",
      text: `<p><code>n = 29</code> berilgan. Tub son — faqat 1 ga va o'ziga bo'linadigan son. <code>tub</code> o'zgaruvchisini <code>true</code> yoki <code>false</code> qiling: 2 dan <code>n - 1</code> gacha bo'luvchi topilsa — <code>false</code> (va <code>break</code>). Chiqaring:</p>
             <pre>29 tub son</pre>`,
      expect: "29 tub son",
      starter: `const n = 29;\nlet tub = true;\n`,
      vars: ["tub"],
      hint: `<p><code>for (let i = 2; i &lt; n; i++)</code> — ichida: <code>if (n % i === 0) { tub = false; break; }</code>. Natijani sikldan keyin <code>if (tub)</code> bilan chiqaring.</p>`,
      solution: "const n = 29;\nlet tub = true;\nfor (let i = 2; i < n; i++) {\n  if (n % i === 0) {\n    tub = false;\n    break;\n  }\n}\nif (tub) {\n  console.log(`${n} tub son`);\n} else {\n  console.log(`${n} tub son emas`);\n}",
      check(h){
        if (!h.has(/const\s+n\s*=\s*29/)) return "<code>n</code> qatorini o'zgartirmang.";
        if (!h.has(/\bfor\s*\(|\bwhile\s*\(/)) return "Sikl ishlating.";
        if (h.v("tub") !== true) return "<code>tub</code> <code>true</code> bo'lishi kerak: 29 ga 2..28 hech biri bo'linmaydi.";
        if (h.logs.length !== 1 || h.logs[0] !== "29 tub son") return "Kutilgan qator: <code>29 tub son</code>.";
        return true;
      },
      success: "Zo'r! <code>n</code> ni 28 ga o'zgartirib ko'ring: <code>break</code> darrov to'xtatadi."
    }
  ]
};
