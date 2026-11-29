window.LAB = {
  mode: "amaliyot",
  storageKey: "rajs-d03-amaliyot-v1",
  pageTitle: "JS Laboratoriya · 3-dars",
  eyebrow: "3-dars · Amaliy mashg'ulot",
  title: "Operatorlar va matn bilan ishlash",
  intro: "Kodni yozing, <b>▶ Ishga tushirish</b> tugmasini bosing (yoki <code>Ctrl + Enter</code>). Natija to'g'ri bo'lsa, masala yashil bo'ladi. Ishlaringiz shu brauzerda saqlanib qoladi.",
  tasks: [
    {
      id: "arifmetika",
      title: "To'rt amal",
      text: `<p><code>12</code> va <code>8</code> sonlari ustida to'rt amalni bajaring va natijalarni chiqaring (har biri alohida qatorda, shu tartibda):</p>
             <ol><li>qo'shish</li><li>ayirish</li><li>ko'paytirish</li><li>bo'lish</li></ol>`,
      expect: "20\n4\n96\n1.5",
      starter: "console.log(12 + 8);\n// qolgan uchtasini o'zingiz yozing\n",
      hint: `<p>Belgilar: <code>+</code> <code>-</code> <code>*</code> <code>/</code>. Masalan: <code>console.log(12 * 8);</code> Bo'lishning natijasi kasr bo'lishi mumkin.</p>`,
      solution: `console.log(12 + 8);\nconsole.log(12 - 8);\nconsole.log(12 * 8);\nconsole.log(12 / 8);`,
      check(h){
        if (h.logs.slice(0, 4).join(",") !== "20,4,96,1.5") return "Kutilgan natijalar: <code>20</code>, <code>4</code>, <code>96</code>, <code>1.5</code> (shu tartibda).";
        return true;
      },
      success: "To'rt amal tayyor! JavaScript — sizning kalkulyatoringiz."
    },
    {
      id: "qoldiq",
      title: "Qoldiq va daraja",
      text: `<p>Quyidagilarni chiqaring (shu tartibda):</p>
             <ol><li><code>17</code> ni <code>5</code> ga bo'lgandagi <b>qoldiq</b></li><li><code>2</code> ning <code>5</code>-darajasi</li><li><code>10</code> ni <code>2</code> ga bo'lgandagi qoldiq</li></ol>`,
      expect: "2\n32\n0",
      starter: "",
      hint: `<p>Qoldiq — <code>%</code>, daraja — <code>**</code>. Masalan: <code>console.log(17 % 5);</code> va <code>console.log(2 ** 5);</code></p>`,
      solution: `console.log(17 % 5);\nconsole.log(2 ** 5);\nconsole.log(10 % 2);`,
      check(h){
        if (h.logs.slice(0, 3).join(",") !== "2,32,0") return "Kutilgan natijalar: <code>2</code>, <code>32</code>, <code>0</code> (shu tartibda).";
        if (!h.has(/%/) || !h.has(/\*\*/)) return "<code>%</code> va <code>**</code> operatorlaridan foydalaning.";
        return true;
      },
      success: "Qoldiq <code>0</code> chiqsa — son juft. Bu hiylani keyinroq ko'p ishlatamiz."
    },
    {
      id: "tartib",
      title: "Amallar tartibi",
      text: `<p>Uchta ifodaning natijasini chiqaring (shu tartibda):</p>
             <ol><li><code>2 + 3 * 4</code></li><li><code>(2 + 3) * 4</code></li><li><code>10 - 2 ** 3</code></li></ol>
             <p>Avval javobni o'zingiz taxmin qiling, keyin tekshiring.</p>`,
      expect: "14\n20\n2",
      starter: "",
      hint: `<p>Avval daraja, keyin ko'paytirish/bo'lish, oxirida qo'shish/ayirish. Qavs hammadan ustun. Har bir ifodani <code>console.log(...)</code> ichiga yozing.</p>`,
      solution: `console.log(2 + 3 * 4);\nconsole.log((2 + 3) * 4);\nconsole.log(10 - 2 ** 3);`,
      check(h){
        if (h.logs.slice(0, 3).join(",") !== "14,20,2") return "Kutilgan natijalar: <code>14</code>, <code>20</code>, <code>2</code> (shu tartibda).";
        return true;
      }
    },
    {
      id: "ball",
      title: "Ball yig'ish: +=",
      text: `<p>O'yinchining balli <code>10</code> dan boshlanadi. Kod bilan quyidagilarni bajaring:</p>
             <ol><li>ballga <code>5</code> qo'shing</li><li>keyin <code>3</code> ayiring</li><li>keyin <b>ikki baravar</b> qiling</li></ol>
             <p>Qisqa yozuvlardan (<code>+=</code>, <code>-=</code>, <code>*=</code>) foydalaning va oxirgi ballni chiqaring.</p>`,
      expect: "24",
      starter: "let ball = 10;\n",
      vars: ["ball"],
      hint: `<p><code>ball += 5;</code> — ballga 5 qo'shadi. Xuddi shunday <code>ball -= 3;</code> va <code>ball *= 2;</code>. Oxirida <code>console.log(ball);</code></p>`,
      solution: `let ball = 10;\nball += 5;\nball -= 3;\nball *= 2;\nconsole.log(ball);`,
      check(h){
        if (!h.has(/let\s+ball\s*=\s*10/)) return "Boshlang'ich <code>let ball = 10;</code> qatorini o'zgartirmang.";
        if (h.v("ball") !== 24) return "Oxirida <code>ball</code> 24 bo'lishi kerak: (10 + 5 - 3) * 2.";
        if (!h.has(/\+=/) || !h.has(/-=/) || !h.has(/\*=/)) return "<code>+=</code>, <code>-=</code> va <code>*=</code> dan foydalaning.";
        if (h.logs[h.logs.length - 1] !== "24") return "Oxirgi qatorda <code>ball</code> ni chiqaring.";
        return true;
      },
      success: "<code>+=</code> — \"ustiga qo'sh\". Kodingiz endi ancha qisqa."
    },
    {
      id: "hisoblagich",
      title: "Hisoblagich: ++ va --",
      text: `<p><code>soni</code> o'zgaruvchisi <code>0</code> dan boshlanadi. <code>++</code> bilan uch marta oshiring, keyin <code>--</code> bilan bir marta kamaytiring. Natijani chiqaring.</p>`,
      expect: "2",
      starter: "let soni = 0;\n",
      vars: ["soni"],
      hint: `<p><code>soni++;</code> — bittaga oshiradi, <code>soni--;</code> — bittaga kamaytiradi. Uch marta <code>soni++;</code> yozing, keyin bir marta <code>soni--;</code>, oxirida <code>console.log(soni);</code></p>`,
      solution: `let soni = 0;\nsoni++;\nsoni++;\nsoni++;\nsoni--;\nconsole.log(soni);`,
      check(h){
        if (h.v("soni") !== 2) return "Oxirida <code>soni</code> 2 bo'lishi kerak: 3 marta oshirildi, 1 marta kamaytirildi.";
        if (h.count(/\+\+/) < 3 || h.count(/--/) < 1) return "<code>++</code> dan uch marta, <code>--</code> dan bir marta foydalaning.";
        if (h.logs[h.logs.length - 1] !== "2") return "Oxirgi qatorda <code>soni</code> ni chiqaring.";
        return true;
      }
    },
    {
      id: "salom",
      title: "Template literal: salomlashish",
      text: `<p>Berilgan <code>ism</code> va <code>yosh</code> o'zgaruvchilaridan <b>template literal</b> (backtick va <code>\${}</code>) yordamida shu matnni chiqaring:</p>
             <p><code>Salom, Aziza! Siz 14 yoshdasiz.</code></p>`,
      expect: "Salom, Aziza! Siz 14 yoshdasiz.",
      starter: `const ism = "Aziza";\nconst yosh = 14;\n`,
      hint: `<p>Teskari tirnoq <code>\`</code> ichida yozing, qiymatlarni <code>\${ism}</code> va <code>\${yosh}</code> ko'rinishida qo'ying: <code>console.log(\`Salom, \${ism}! Siz \${yosh} yoshdasiz.\`);</code></p>`,
      solution: "const ism = \"Aziza\";\nconst yosh = 14;\nconsole.log(`Salom, ${ism}! Siz ${yosh} yoshdasiz.`);",
      check(h){
        if (!h.has(/const\s+ism\s*=\s*"Aziza"/) || !h.has(/const\s+yosh\s*=\s*14/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (!h.logHas("Salom, Aziza! Siz 14 yoshdasiz.")) return "Kutilgan qator: <code>Salom, Aziza! Siz 14 yoshdasiz.</code> (tinish belgilari va bo'sh joylarga e'tibor bering).";
        if (!h.has(/`[^`]*\$\{[^`]*`/)) return "Teskari tirnoq (backtick) va <code>\${}</code> dan foydalaning.";
        return true;
      },
      success: "Plyuslar chalkashligi tugadi. Template literal — eng qulay yo'l."
    },
    {
      id: "xarid",
      title: "${} ichida hisob",
      text: `<p>Mahsulot narxi <code>4500</code> so'm, soni <code>3</code> ta. Template literal yordamida shu qatorni chiqaring (jami <code>\${}</code> ichida hisoblansin):</p>
             <p><code>Jami: 13500 so'm</code></p>`,
      expect: "Jami: 13500 so'm",
      starter: `const narx = 4500;\nconst soni = 3;\n`,
      hint: `<p><code>\${narx * soni}</code> — figurali qavs ichida hisoblash ham mumkin. Butun qator: <code>\`Jami: \${narx * soni} so'm\`</code></p>`,
      solution: "const narx = 4500;\nconst soni = 3;\nconsole.log(`Jami: ${narx * soni} so'm`);",
      check(h){
        if (!h.has(/const\s+narx\s*=\s*4500/) || !h.has(/const\s+soni\s*=\s*3/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (!h.logHas("Jami: 13500 so'm")) return "Kutilgan qator: <code>Jami: 13500 so'm</code>.";
        if (!h.has(/`[^`]*\$\{[^`]*`/)) return "Template literal (backtick va <code>\${}</code>) dan foydalaning.";
        return true;
      }
    },
    {
      id: "alert",
      title: "alert va prompt",
      text: `<p>Foydalanuvchidan ismini <code>prompt</code> bilan so'rang, keyin <code>alert</code> bilan salom bering: <code>Salom, ...!</code></p>
             <p><b>Eslatma:</b> laboratoriyada <code>prompt</code> hech narsa so'ray olmaydi va <code>null</code> qaytaradi, <code>alert</code> esa natijani konsolda <code>[alert] ...</code> ko'rinishida ko'rsatadi. Shuning uchun bu yerda "null" chiqishi to'g'ri. Haqiqiy brauzerda esa oynalar chiqadi.</p>`,
      expect: "[alert] Salom, null!",
      starter: "",
      vars: ["ism"],
      hint: `<p><code>const ism = prompt("Ismingiz nima?");</code> keyin <code>alert(\`Salom, \${ism}!\`);</code> Oynalar uchun <code>console.log</code> kerak emas.</p>`,
      solution: "const ism = prompt(\"Ismingiz nima?\");\nalert(`Salom, ${ism}!`);",
      check(h){
        if (!h.has(/prompt\s*\(/)) return "Ismni <code>prompt()</code> bilan so'rang.";
        if (!h.has(/alert\s*\(/)) return "Salomni <code>alert()</code> bilan chiqaring.";
        if (!h.def("ism")) return "Javobni <code>ism</code> nomli o'zgaruvchiga saqlang.";
        if (!h.logHas("[alert] Salom, null!")) return "<code>alert</code> ichida <code>Salom, \${ism}!</code> matni bo'lishi kerak (laboratoriyada <code>null</code> chiqadi).";
        return true;
      },
      success: "Endi haqiqiy brauzerda sinab ko'ring: sahifaga <code>&lt;script&gt;</code> ulab, shu kodni yozing."
    },
    {
      id: "chek",
      title: "Bonus: Chek kalkulyatori",
      text: `<p>Kafe uchun chek chiqaring. Uchta mahsulot narxi berilgan. Hisoblang:</p>
             <ul><li><code>jami</code> — uchala narx yig'indisi</li><li><code>chegirma</code> — jamining 10% i</li><li><code>tolash</code> — jami minus chegirma</li></ul>
             <p>Template literal bilan to'rt qator chiqaring:</p>
             <pre>Jami: 36000 so'm
Chegirma: 3600 so'm
To'lash: 32400 so'm
Har biriga (4 kishi): 8100 so'm</pre>
             <p>Oxirgi qator uchun <code>tolash</code> ni 4 ga bo'ling.</p>`,
      expect: "Jami: 36000 so'm\nChegirma: 3600 so'm\nTo'lash: 32400 so'm\nHar biriga (4 kishi): 8100 so'm",
      starter: `const choy = 12000;\nconst somsa = 8500;\nconst salat = 15500;\n`,
      vars: ["jami", "chegirma", "tolash"],
      hint: `<p><code>const jami = choy + somsa + salat;</code> <code>const chegirma = jami / 10;</code> (yoki <code>jami * 0.1</code>) <code>const tolash = jami - chegirma;</code> So'ng har qator uchun: <code>console.log(\`Jami: \${jami} so'm\`);</code> Oxirgisi: <code>\${tolash / 4}</code>.</p>`,
      solution: "const choy = 12000;\nconst somsa = 8500;\nconst salat = 15500;\n\nconst jami = choy + somsa + salat;\nconst chegirma = jami / 10;\nconst tolash = jami - chegirma;\n\nconsole.log(`Jami: ${jami} so'm`);\nconsole.log(`Chegirma: ${chegirma} so'm`);\nconsole.log(`To'lash: ${tolash} so'm`);\nconsole.log(`Har biriga (4 kishi): ${tolash / 4} so'm`);",
      check(h){
        if (!h.has(/const\s+choy\s*=\s*12000/) || !h.has(/const\s+somsa\s*=\s*8500/) || !h.has(/const\s+salat\s*=\s*15500/)) return "Uchta narx qatoriga tegmang.";
        if (h.v("jami") !== 36000) return "<code>jami</code> 36000 bo'lishi kerak.";
        if (h.v("chegirma") !== 3600) return "<code>chegirma</code> 3600 bo'lishi kerak (jamining 10% i).";
        if (h.v("tolash") !== 32400) return "<code>tolash</code> 32400 bo'lishi kerak.";
        const want = ["Jami: 36000 so'm", "Chegirma: 3600 so'm", "To'lash: 32400 so'm", "Har biriga (4 kishi): 8100 so'm"];
        const got = h.logs.slice(-4);
        for (let i = 0; i < 4; i++) if (got[i] !== want[i]) return `${i + 1}-qator <code>${want[i]}</code> bo'lishi kerak.`;
        return true;
      },
      success: "Ajoyib! Siz haqiqiy chek kalkulyatorini yozdingiz. Keyingi darslarda unga shartlar qo'shamiz."
    }
  ]
};
