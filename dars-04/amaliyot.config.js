window.LAB = {
  mode: "amaliyot",
  storageKey: "rajs-d04-amaliyot-v1",
  pageTitle: "JS Laboratoriya · 4-dars",
  eyebrow: "4-dars · Amaliy mashg'ulot",
  title: "Taqqoslash va if/else",
  intro: "Kodni yozing, <b>▶ Ishga tushirish</b> tugmasini bosing (yoki <code>Ctrl + Enter</code>). Natija to'g'ri bo'lsa, masala yashil bo'ladi. Ishlaringiz shu brauzerda saqlanib qoladi.",
  tasks: [
    {
      id: "taqqoslash",
      title: "Katta va kichik",
      text: `<p>Quyidagi to'rt taqqoslashning natijasini chiqaring (har biri alohida qatorda, shu tartibda):</p>
             <ol><li><code>5 &gt; 3</code></li><li><code>5 &lt; 3</code></li><li><code>7 &gt;= 7</code></li><li><code>4 &lt;= 3</code></li></ol>`,
      expect: "true\nfalse\ntrue\nfalse",
      starter: "console.log(5 > 3);\n// qolgan uchtasini o'zingiz yozing\n",
      hint: `<p>Taqqoslash natijasi <code>true</code> yoki <code>false</code> bo'ladi. Har birini <code>console.log(...)</code> ichiga yozing: <code>console.log(5 &lt; 3);</code></p>`,
      solution: `console.log(5 > 3);\nconsole.log(5 < 3);\nconsole.log(7 >= 7);\nconsole.log(4 <= 3);`,
      check(h){
        if (h.logs.slice(0, 4).join(",") !== "true,false,true,false") return "Kutilgan natijalar: <code>true</code>, <code>false</code>, <code>true</code>, <code>false</code> (shu tartibda).";
        return true;
      },
      success: "Taqqoslash — ha/yo'q savol. Javob doim <code>true</code> yoki <code>false</code>."
    },
    {
      id: "tenglik",
      title: "=== va !==",
      text: `<p>Quyidagilarning natijasini chiqaring (shu tartibda):</p>
             <ol><li><code>5</code> teng <code>5</code> ga (<code>===</code>)</li><li><code>5</code> teng <code>"5"</code> ga (<code>===</code>)</li><li><code>5</code> teng emas <code>6</code> ga (<code>!==</code>)</li><li><code>"olma"</code> teng <code>"Olma"</code> ga (<code>===</code>)</li></ol>`,
      expect: "true\nfalse\ntrue\nfalse",
      starter: "",
      hint: `<p><code>console.log(5 === 5);</code> Matnni qo'shtirnoq ichida yozing: <code>"5"</code>. Eslang: <code>5</code> (son) va <code>"5"</code> (matn) — turi boshqa. Katta-kichik harf ham farq qiladi.</p>`,
      solution: `console.log(5 === 5);\nconsole.log(5 === "5");\nconsole.log(5 !== 6);\nconsole.log("olma" === "Olma");`,
      check(h){
        if (h.logs.slice(0, 4).join(",") !== "true,false,true,false") return "Kutilgan natijalar: <code>true</code>, <code>false</code>, <code>true</code>, <code>false</code> (shu tartibda).";
        if (!h.has(/===/) || !h.has(/!==/)) return "<code>===</code> va <code>!==</code> operatorlaridan foydalaning.";
        return true;
      },
      success: "<code>===</code> qiymatni ham, turni ham tekshiradi. Shuning uchun <code>5</code> va <code>\"5\"</code> teng emas."
    },
    {
      id: "ikkitenglik",
      title: "== va === farqi",
      text: `<p>Quyidagi uch taqqoslashning natijasini chiqaring (shu tartibda):</p>
             <ol><li><code>"7" == 7</code></li><li><code>"7" === 7</code></li><li><code>"7" !== 7</code></li></ol>
             <p>Natijalarga qarab <code>==</code> va <code>===</code> farqini o'zingiz tushuntirib bering.</p>`,
      expect: "true\nfalse\ntrue",
      starter: "",
      hint: `<p><code>==</code> turini o'zgartirib taqqoslaydi (<code>"7"</code> ni songa aylantiradi), <code>===</code> esa turini ham tekshiradi. Uchalasini <code>console.log(...)</code> ichiga yozing.</p>`,
      solution: `console.log("7" == 7);\nconsole.log("7" === 7);\nconsole.log("7" !== 7);`,
      check(h){
        if (h.logs.slice(0, 3).join(",") !== "true,false,true") return "Kutilgan natijalar: <code>true</code>, <code>false</code>, <code>true</code> (shu tartibda).";
        return true;
      },
      success: "Shuning uchun doim <code>===</code> yozamiz: u kutilmagan \"sehr\" qilmaydi."
    },
    {
      id: "oddiy-if",
      title: "Birinchi if",
      text: `<p><code>yosh</code> berilgan. Agar yosh <code>14</code> yoki undan katta bo'lsa, <code>Kursga yozilishingiz mumkin</code> deb chiqaring. Aks holda hech narsa chiqmasin.</p>`,
      expect: "Kursga yozilishingiz mumkin",
      starter: "const yosh = 15;\n",
      hint: `<p>Shakli: <code>if (shart) { ... }</code>. Shart: <code>yosh &gt;= 14</code>. Figurali qavs ichiga <code>console.log("Kursga yozilishingiz mumkin");</code> yozing.</p>`,
      solution: `const yosh = 15;\nif (yosh >= 14) {\n  console.log("Kursga yozilishingiz mumkin");\n}`,
      check(h){
        if (!h.has(/const\s+yosh\s*=\s*15/)) return "<code>yosh</code> qatorini o'zgartirmang.";
        if (!h.has(/if\s*\(/)) return "<code>if (...) { ... }</code> dan foydalaning.";
        if (h.logs.length !== 1 || h.logs[0] !== "Kursga yozilishingiz mumkin") return "Kutilgan qator: <code>Kursga yozilishingiz mumkin</code>.";
        return true;
      },
      success: "Endi kodingiz qaror qabul qiladi. <code>yosh</code> ni 10 qilib sinab ko'ring — hech narsa chiqmaydi."
    },
    {
      id: "juft-toq",
      title: "Juft yoki toq",
      text: `<p><code>son = 7</code> berilgan. Son juft bo'lsa <code>Juft</code>, aks holda <code>Toq</code> deb chiqaring. Tekshirish uchun <code>%</code> dan foydalaning.</p>`,
      expect: "Toq",
      starter: "const son = 7;\n",
      hint: `<p>Juft son 2 ga qoldiqsiz bo'linadi: <code>son % 2 === 0</code>. <code>if (son % 2 === 0) { ... } else { ... }</code></p>`,
      solution: `const son = 7;\nif (son % 2 === 0) {\n  console.log("Juft");\n} else {\n  console.log("Toq");\n}`,
      check(h){
        if (!h.has(/const\s+son\s*=\s*7/)) return "<code>son</code> qatorini o'zgartirmang.";
        if (!h.has(/if\s*\(/) || !h.has(/else/)) return "<code>if</code> va <code>else</code> dan foydalaning.";
        if (!h.has(/%/)) return "Juft/toqni <code>%</code> bilan aniqlang.";
        if (h.logs.length !== 1 || h.logs[0] !== "Toq") return "7 — toq son, shuning uchun faqat <code>Toq</code> chiqishi kerak.";
        return true;
      },
      success: "<code>son</code> ni 10 ga o'zgartirsangiz, <code>Juft</code> chiqadi. Sinab ko'ring!"
    },
    {
      id: "parol",
      title: "Parol tekshirish",
      text: `<p>To'g'ri parol <code>js2026</code>. Foydalanuvchi <code>JS2026</code> kiritdi. Agar parollar teng bo'lsa <code>Xush kelibsiz!</code>, aks holda <code>Parol noto'g'ri</code> deb chiqaring.</p>
             <p>Natija qanday bo'lishini oldindan taxmin qiling.</p>`,
      expect: "Parol noto'g'ri",
      starter: `const togri = "js2026";\nconst kiritilgan = "JS2026";\n`,
      hint: `<p><code>if (kiritilgan === togri) { ... } else { ... }</code>. Harf kattaligi muhim, shuning uchun bu parollar teng emas.</p>`,
      solution: `const togri = "js2026";\nconst kiritilgan = "JS2026";\nif (kiritilgan === togri) {\n  console.log("Xush kelibsiz!");\n} else {\n  console.log("Parol noto'g'ri");\n}`,
      check(h){
        if (!h.has(/const\s+togri\s*=\s*"js2026"/) || !h.has(/const\s+kiritilgan\s*=\s*"JS2026"/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (!h.has(/if\s*\(/) || !h.has(/else/)) return "<code>if</code> va <code>else</code> dan foydalaning.";
        if (h.logs.length !== 1 || h.logs[0] !== "Parol noto'g'ri") return "Kutilgan qator: <code>Parol noto'g'ri</code> (<code>JS2026</code> va <code>js2026</code> teng emas).";
        return true;
      },
      success: "Harf kattaligi muhim! Haqiqiy saytlarda parol aynan shunday tekshiriladi."
    },
    {
      id: "harorat",
      title: "Nima kiyaman?",
      text: `<p><code>harorat</code> berilgan. Kod uch yo'ldan birini tanlasin:</p>
             <ul><li>25 va undan yuqori — <code>Yengil kiyim</code></li><li>10 va undan yuqori (lekin 25 dan past) — <code>Ko'ylak</code></li><li>qolgan hollarda — <code>Qalin kiyim</code></li></ul>`,
      expect: "Qalin kiyim",
      starter: "const harorat = 8;\n",
      hint: `<p>Uch yo'l uchun <code>if</code>, <code>else if</code>, <code>else</code>. Avval eng yuqori shartni tekshiring: <code>if (harorat &gt;= 25)</code>, keyin <code>else if (harorat &gt;= 10)</code>.</p>`,
      solution: `const harorat = 8;\nif (harorat >= 25) {\n  console.log("Yengil kiyim");\n} else if (harorat >= 10) {\n  console.log("Ko'ylak");\n} else {\n  console.log("Qalin kiyim");\n}`,
      check(h){
        if (!h.has(/const\s+harorat\s*=\s*8/)) return "<code>harorat</code> qatorini o'zgartirmang.";
        if (!h.has(/else\s+if\s*\(/)) return "<code>else if</code> dan foydalaning.";
        if (h.logs.length !== 1 || h.logs[0] !== "Qalin kiyim") return "8 daraja sovuq: faqat <code>Qalin kiyim</code> chiqishi kerak.";
        return true;
      },
      success: "Uch yo'l — <code>if / else if / else</code>. <code>harorat</code> ni 30 va 15 ga o'zgartirib sinang."
    },
    {
      id: "son-top",
      title: "Sonni top: ishora",
      text: `<p>Yashirin son <code>50</code>. Foydalanuvchi javobi <code>matn</code> o'zgaruvchisida <b>matn</b> ko'rinishida kelgan. Uni songa aylantirib (<code>taxmin</code>), quyidagicha ishora bering:</p>
             <ul><li>taxmin kichik bo'lsa — <code>Kichik</code></li><li>taxmin katta bo'lsa — <code>Katta</code></li><li>teng bo'lsa — <code>Topdingiz!</code></li></ul>`,
      expect: "Kichik",
      starter: `const yashirin = 50;\nconst matn = "42";\n`,
      vars: ["taxmin"],
      hint: `<p>Avval <code>const taxmin = Number(matn);</code> Keyin <code>if (taxmin &lt; yashirin) { ... } else if (taxmin &gt; yashirin) { ... } else { ... }</code></p>`,
      solution: `const yashirin = 50;\nconst matn = "42";\nconst taxmin = Number(matn);\nif (taxmin < yashirin) {\n  console.log("Kichik");\n} else if (taxmin > yashirin) {\n  console.log("Katta");\n} else {\n  console.log("Topdingiz!");\n}`,
      check(h){
        if (!h.has(/const\s+yashirin\s*=\s*50/) || !h.has(/const\s+matn\s*=\s*"42"/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (h.v("taxmin") !== 42 || h.type("taxmin") !== "number") return "<code>taxmin</code> — <code>Number(matn)</code> ya'ni son <code>42</code> bo'lishi kerak.";
        if (!h.has(/else\s+if\s*\(/)) return "<code>if / else if / else</code> dan foydalaning.";
        if (h.logs.length !== 1 || h.logs[0] !== "Kichik") return "42 &lt; 50, shuning uchun faqat <code>Kichik</code> chiqishi kerak.";
        return true;
      },
      success: "Mana \"Sonni top\" o'yinining yuragi! 12-darsda uni to'liq yozamiz."
    },
    {
      id: "baho",
      title: "Bonus: Baho hisoblagich",
      text: `<p>Test uchun <code>ball = 88</code>, eng yuqori ball <code>maks = 100</code>. Quyidagilarni bajaring:</p>
             <ol><li><code>foiz</code> ni hisoblang: <code>ball / maks * 100</code></li><li><code>foiz</code> bo'yicha <code>baho</code> o'zgaruvchisini aniqlang: <b>86 va undan yuqori — 5</b>, <b>71 dan — 4</b>, <b>55 dan — 3</b>, qolgan hollarda — <b>2</b></li><li>Ikki qator chiqaring:</li></ol>
             <pre>Foiz: 88%
Baho: 5</pre>`,
      expect: "Foiz: 88%\nBaho: 5",
      starter: `const ball = 88;\nconst maks = 100;\n`,
      vars: ["foiz", "baho"],
      hint: `<p><code>const foiz = ball / maks * 100;</code> Keyin <code>let baho;</code> yarating va <code>if (foiz &gt;= 86) { baho = 5; } else if (foiz &gt;= 71) { baho = 4; } ...</code> Oxirida: <code>console.log(\`Foiz: \${foiz}%\`);</code></p>`,
      solution: "const ball = 88;\nconst maks = 100;\nconst foiz = ball / maks * 100;\n\nlet baho;\nif (foiz >= 86) {\n  baho = 5;\n} else if (foiz >= 71) {\n  baho = 4;\n} else if (foiz >= 55) {\n  baho = 3;\n} else {\n  baho = 2;\n}\n\nconsole.log(`Foiz: ${foiz}%`);\nconsole.log(`Baho: ${baho}`);",
      check(h){
        if (!h.has(/const\s+ball\s*=\s*88/) || !h.has(/const\s+maks\s*=\s*100/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (h.v("foiz") !== 88) return "<code>foiz</code> 88 bo'lishi kerak: <code>ball / maks * 100</code>.";
        if (h.v("baho") !== 5) return "<code>baho</code> 5 bo'lishi kerak (88 &gt;= 86). <code>baho</code> o'zgaruvchisiga <b>son</b> bering.";
        if (!h.has(/else\s+if\s*\(/)) return "<code>if / else if / else</code> zanjiridan foydalaning.";
        const want = ["Foiz: 88%", "Baho: 5"];
        const got = h.logs.slice(-2);
        for (let i = 0; i < 2; i++) if (got[i] !== want[i]) return `${i + 1}-qator <code>${want[i]}</code> bo'lishi kerak.`;
        return true;
      },
      success: "Ajoyib! Siz haqiqiy baho hisoblagich yozdingiz. <code>ball</code> ni 60 va 40 ga o'zgartirib sinang."
    }
  ]
};
