window.LAB = {
  mode: "amaliyot",
  storageKey: "rajs-d06-amaliyot-v1",
  pageTitle: "JS Laboratoriya · 6-dars",
  eyebrow: "6-dars · Amaliy mashg'ulot",
  title: "Mini-loyiha №1: Kino chiptasi kassasi",
  intro: "Bugun kino kassasini qadamma-qadam yig'amiz. Kodni yozing, <b>▶ Ishga tushirish</b> tugmasini bosing (yoki <code>Ctrl + Enter</code>). Natija to'g'ri bo'lsa, masala yashil bo'ladi. Ishlaringiz shu brauzerda saqlanib qoladi.",
  tasks: [
    {
      id: "chek",
      title: "Chipta cheki",
      text: `<p><code>film</code> va <code>narx</code> berilgan. Quyidagi qatorni chiqaring (template literal bilan):</p>
             <pre>Avatar: 30000 so'm</pre>`,
      expect: "Avatar: 30000 so'm",
      starter: `const film = "Avatar";\nconst narx = 30000;\n`,
      hint: `<p>Backtick ichida <code>\${...}</code> dan foydalaning: <code>console.log(\`\${film}: \${narx} so'm\`);</code></p>`,
      solution: "const film = \"Avatar\";\nconst narx = 30000;\nconsole.log(`${film}: ${narx} so'm`);",
      check(h){
        if (!h.has(/const\s+film\s*=\s*"Avatar"/) || !h.has(/const\s+narx\s*=\s*30000/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (h.logs.length !== 1 || h.logs[0] !== "Avatar: 30000 so'm") return "Kutilgan qator: <code>Avatar: 30000 so'm</code>.";
        return true;
      },
      success: "Template literal — matn ichiga qiymat qo'yishning qulay yo'li."
    },
    {
      id: "jami",
      title: "Bir nechta chipta",
      text: `<p>Do'stlar bilan <code>soni = 3</code> ta chipta olyapsiz, bittasi <code>narx = 30000</code>. Jami to'lovni <code>jami</code> o'zgaruvchisiga saqlang va chiqaring:</p>
             <pre>Jami: 90000</pre>`,
      expect: "Jami: 90000",
      starter: `const narx = 30000;\nconst soni = 3;\n`,
      vars: ["jami"],
      hint: `<p><code>const jami = narx * soni;</code> keyin <code>console.log(\`Jami: \${jami}\`);</code></p>`,
      solution: "const narx = 30000;\nconst soni = 3;\nconst jami = narx * soni;\nconsole.log(`Jami: ${jami}`);",
      check(h){
        if (!h.has(/const\s+narx\s*=\s*30000/) || !h.has(/const\s+soni\s*=\s*3/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (h.v("jami") !== 90000) return "<code>jami</code> 90000 bo'lishi kerak (30000 × 3).";
        if (h.logs.length !== 1 || h.logs[0] !== "Jami: 90000") return "Kutilgan qator: <code>Jami: 90000</code>.";
        return true;
      },
      success: "Ko'paytirish uchun <code>*</code> belgisi ishlatildi."
    },
    {
      id: "yosh-matn",
      title: "Yosh matn bo'lib keldi",
      text: `<p>Forma yoshni <b>matn</b> qilib berdi: <code>yoshMatn = "14"</code>. Uni songa aylantirib <code>yosh</code> ga saqlang. Keyin <code>yosh + 1</code> ni (kelasi yilgi yosh) chiqaring. Kutilgan natija: <code>15</code> (<code>141</code> emas!).</p>`,
      expect: "15",
      starter: `const yoshMatn = "14";\n`,
      vars: ["yosh"],
      hint: `<p><code>const yosh = Number(yoshMatn);</code> Keyin <code>console.log(yosh + 1);</code></p>`,
      solution: `const yoshMatn = "14";\nconst yosh = Number(yoshMatn);\nconsole.log(yosh + 1);`,
      check(h){
        if (!h.has(/const\s+yoshMatn\s*=\s*"14"/)) return "<code>yoshMatn</code> qatorini o'zgartirmang.";
        if (h.v("yosh") !== 14) return "<code>yosh</code> 14 (son) bo'lishi kerak. <code>Number(...)</code> dan foydalaning.";
        if (h.logs.length !== 1 || h.logs[0] !== "15") return h.logs[0] === "141" ? "<code>141</code> chiqdi — matn yopishib qoldi. Avval <code>Number()</code> bilan songa aylantiring." : "Kutilgan natija: <code>15</code>.";
        return true;
      },
      success: "<code>Number()</code> matnni songa aylantirdi. Aks holda <code>\"14\" + 1</code> = <code>\"141\"</code> bo'lardi."
    },
    {
      id: "bola-katta",
      title: "Bola yoki katta?",
      text: `<p><code>yosh = 9</code> berilgan. Yosh <code>12</code> dan kichik bo'lsa <code>Bola chiptasi</code>, aks holda <code>Katta chiptasi</code> deb chiqaring.</p>`,
      expect: "Bola chiptasi",
      starter: `const yosh = 9;\n`,
      hint: `<p><code>if (yosh &lt; 12) { ... } else { ... }</code> — ikkala blok ichida <code>console.log</code>.</p>`,
      solution: `const yosh = 9;\nif (yosh < 12) {\n  console.log("Bola chiptasi");\n} else {\n  console.log("Katta chiptasi");\n}`,
      check(h){
        if (!h.has(/const\s+yosh\s*=\s*9/)) return "<code>yosh</code> qatorini o'zgartirmang.";
        if (h.logs.length !== 1 || h.logs[0] !== "Bola chiptasi") return "9 yosh — bola. Kutilgan qator: <code>Bola chiptasi</code>.";
        return true;
      },
      success: "<code>yosh</code> ni 15 ga o'zgartirib sinang — <code>Katta chiptasi</code> chiqadi."
    },
    {
      id: "asosiy-narx",
      title: "Yoshga qarab narx",
      text: `<p><code>yosh = 65</code> berilgan. Qoida: 5 gacha — <code>0</code>; 6–11 — <code>15000</code>; 12–59 — <code>30000</code>; 60 va undan katta — <code>20000</code>. Narxni <code>narx</code> o'zgaruvchisiga saqlang va chiqaring:</p>
             <pre>Narx: 20000</pre>`,
      expect: "Narx: 20000",
      starter: `const yosh = 65;\nlet narx;\n`,
      vars: ["narx"],
      hint: `<p><code>if / else if / else</code> zanjiri. Kichigidan boshlang: <code>yosh &lt; 6</code>, keyin <code>yosh &lt; 12</code>, keyin <code>yosh &lt; 60</code>, qolgani — <code>else</code>.</p>`,
      solution: "const yosh = 65;\nlet narx;\nif (yosh < 6) {\n  narx = 0;\n} else if (yosh < 12) {\n  narx = 15000;\n} else if (yosh < 60) {\n  narx = 30000;\n} else {\n  narx = 20000;\n}\nconsole.log(`Narx: ${narx}`);",
      check(h){
        if (!h.has(/const\s+yosh\s*=\s*65/) || !h.has(/let\s+narx/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (!h.has(/else\s+if/)) return "<code>else if</code> zanjiridan foydalaning.";
        if (h.v("narx") !== 20000) return "<code>narx</code> 20000 bo'lishi kerak (65 yosh — 60 dan katta).";
        if (h.logs.length !== 1 || h.logs[0] !== "Narx: 20000") return "Kutilgan qator: <code>Narx: 20000</code>.";
        return true;
      },
      success: "<code>yosh</code> ni 4, 8, 30 ga o'zgartirib sinang: 0, 15000, 30000 chiqishi kerak."
    },
    {
      id: "talaba",
      title: "Talaba chegirmasi",
      text: `<p><code>talaba = true</code>, <code>narx = 30000</code>. Talaba <b>va</b> narx <code>20000</code> yoki undan ko'p bo'lsa — <b>20% chegirma</b> (narx × 0.8). Yakuniy narxni chiqaring:</p>
             <pre>To'lov: 24000</pre>`,
      expect: "To'lov: 24000",
      starter: `const talaba = true;\nlet narx = 30000;\n`,
      vars: ["narx"],
      hint: `<p><code>if (talaba &amp;&amp; narx &gt;= 20000) { narx = narx * 0.8; }</code> Keyin natijani chiqaring.</p>`,
      solution: "const talaba = true;\nlet narx = 30000;\nif (talaba && narx >= 20000) {\n  narx = narx * 0.8;\n}\nconsole.log(`To'lov: ${narx}`);",
      check(h){
        if (!h.has(/const\s+talaba\s*=\s*true/) || !h.has(/let\s+narx\s*=\s*30000/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (!h.has(/&&/)) return "Ikki shartni <code>&&</code> bilan bog'lang.";
        if (h.v("narx") !== 24000) return "<code>narx</code> 24000 bo'lishi kerak (30000 dan 20% chegirma).";
        if (h.logs.length !== 1 || h.logs[0] !== "To'lov: 24000") return "Kutilgan qator: <code>To'lov: 24000</code>.";
        return true;
      },
      success: "<code>talaba</code> ni <code>false</code> qilib sinang — chegirma bo'lmaydi."
    },
    {
      id: "promo",
      title: "Promo kod",
      text: `<p><code>promoKod = ""</code> (bo'sh) berilgan. Promo kod yozilgan bo'lsa <code>Promo kod qabul qilindi</code>, aks holda <code>Promo kod yo'q</code> chiqaring. (Maslahat: bo'sh matn — falsy.)</p>`,
      expect: "Promo kod yo'q",
      starter: `const promoKod = "";\n`,
      hint: `<p>Shartga shunchaki o'zgaruvchining o'zini yozing: <code>if (promoKod) { ... } else { ... }</code>. Bo'sh matn <code>""</code> falsy.</p>`,
      solution: `const promoKod = "";\nif (promoKod) {\n  console.log("Promo kod qabul qilindi");\n} else {\n  console.log("Promo kod yo'q");\n}`,
      check(h){
        if (!h.has(/const\s+promoKod\s*=\s*""/)) return "<code>promoKod</code> qatorini o'zgartirmang.";
        if (h.logs.length !== 1 || h.logs[0] !== "Promo kod yo'q") return "Promo kod bo'sh. Kutilgan qator: <code>Promo kod yo'q</code>.";
        return true;
      },
      success: "<code>promoKod</code> ni <code>\"KINO10\"</code> ga o'zgartirib sinang — <code>Promo kod qabul qilindi</code> chiqadi."
    },
    {
      id: "3d",
      title: "3D seans (ternary)",
      text: `<p><code>format3D = true</code> berilgan. 3D bo'lsa qo'shimcha <code>10000</code>, aks holda <code>0</code>. Ternary bilan <code>qoshimcha</code> ni toping va chiqaring:</p>
             <pre>Qo'shimcha: 10000</pre>`,
      expect: "Qo'shimcha: 10000",
      starter: `const format3D = true;\n`,
      vars: ["qoshimcha"],
      hint: `<p><code>const qoshimcha = format3D ? 10000 : 0;</code></p>`,
      solution: "const format3D = true;\nconst qoshimcha = format3D ? 10000 : 0;\nconsole.log(`Qo'shimcha: ${qoshimcha}`);",
      check(h){
        if (!h.has(/const\s+format3D\s*=\s*true/)) return "<code>format3D</code> qatorini o'zgartirmang.";
        if (h.v("qoshimcha") !== 10000) return "<code>qoshimcha</code> 10000 bo'lishi kerak.";
        if (!h.has(/\?[^?]*:/)) return "Ternary (<code>shart ? a : b</code>) dan foydalaning.";
        if (h.logs.length !== 1 || h.logs[0] !== "Qo'shimcha: 10000") return "Kutilgan qator: <code>Qo'shimcha: 10000</code>.";
        return true;
      },
      success: "<code>format3D</code> ni <code>false</code> qilsangiz, <code>qoshimcha</code> 0 bo'ladi."
    },
    {
      id: "dam-olish",
      title: "Dam olish kuni (switch)",
      text: `<p><code>kun = "shanba"</code> berilgan. <code>switch</code> bilan: <code>"shanba"</code> va <code>"yakshanba"</code> — <code>dam = 5000</code>, boshqa kunlar — <code>0</code>. <code>dam</code> ni chiqaring:</p>
             <pre>Dam olish kuni uchun: 5000</pre>`,
      expect: "Dam olish kuni uchun: 5000",
      starter: `const kun = "shanba";\nlet dam = 0;\n`,
      vars: ["dam"],
      hint: `<p>Ikki <code>case</code> ni ketma-ket yozing: <code>case "shanba": case "yakshanba": dam = 5000; break;</code></p>`,
      solution: "const kun = \"shanba\";\nlet dam = 0;\nswitch (kun) {\n  case \"shanba\":\n  case \"yakshanba\":\n    dam = 5000;\n    break;\n  default:\n    dam = 0;\n}\nconsole.log(`Dam olish kuni uchun: ${dam}`);",
      check(h){
        if (!h.has(/const\s+kun\s*=\s*"shanba"/) || !h.has(/let\s+dam\s*=\s*0/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (!h.has(/switch\s*\(/)) return "<code>switch</code> dan foydalaning.";
        if (h.v("dam") !== 5000) return "<code>dam</code> 5000 bo'lishi kerak.";
        if (h.logs.length !== 1 || h.logs[0] !== "Dam olish kuni uchun: 5000") return "Kutilgan qator: <code>Dam olish kuni uchun: 5000</code>.";
        return true;
      },
      success: "<code>kun</code> ni <code>\"yakshanba\"</code> va <code>\"dushanba\"</code> ga o'zgartirib sinang."
    },
    {
      id: "bonus",
      title: "Bonus: to'liq kassa",
      text: `<p>Hamma qadamni birlashtiring! Berilgan: <code>yosh = 70</code>, <code>talaba = true</code>, <code>format3D = true</code>, <code>kun = "shanba"</code>.</p>
             <ol><li>Yoshga qarab <code>narx</code> (5 gacha 0; 6–11: 15000; 12–59: 30000; 60+: 20000)</li><li>Talaba va narx ≥ 20000 bo'lsa — narx × 0.8</li><li>3D bo'lsa +10000</li><li>Shanba/yakshanba +5000</li></ol>
             <p>Natijani <code>jami</code> ga saqlab chiqaring: <code>Jami: 31000 so'm</code> (20000 → 16000, +10000, +5000).</p>`,
      expect: "Jami: 31000 so'm",
      starter: `const yosh = 70;\nconst talaba = true;\nconst format3D = true;\nconst kun = "shanba";\n`,
      vars: ["jami"],
      hint: `<p>Qadamma-qadam: (1) <code>let narx;</code> va <code>if / else if</code>; (2) <code>if (talaba &amp;&amp; narx &gt;= 20000)</code>; (3) <code>const qoshimcha = format3D ? 10000 : 0;</code>; (4) <code>switch (kun)</code> bilan <code>dam</code>; (5) <code>jami = narx + qoshimcha + dam</code>.</p>`,
      solution: "const yosh = 70;\nconst talaba = true;\nconst format3D = true;\nconst kun = \"shanba\";\n\nlet narx;\nif (yosh < 6) {\n  narx = 0;\n} else if (yosh < 12) {\n  narx = 15000;\n} else if (yosh < 60) {\n  narx = 30000;\n} else {\n  narx = 20000;\n}\n\nif (talaba && narx >= 20000) {\n  narx = narx * 0.8;\n}\n\nconst qoshimcha = format3D ? 10000 : 0;\n\nlet dam = 0;\nswitch (kun) {\n  case \"shanba\":\n  case \"yakshanba\":\n    dam = 5000;\n    break;\n}\n\nconst jami = narx + qoshimcha + dam;\nconsole.log(`Jami: ${jami} so'm`);",
      check(h){
        if (!h.has(/const\s+yosh\s*=\s*70/) || !h.has(/const\s+talaba\s*=\s*true/) || !h.has(/const\s+format3D\s*=\s*true/) || !h.has(/const\s+kun\s*=\s*"shanba"/)) return "Berilgan to'rt qatorni o'zgartirmang.";
        if (!h.has(/else\s+if/) || !h.has(/&&/) || !h.has(/switch\s*\(/)) return "<code>else if</code>, <code>&amp;&amp;</code> va <code>switch</code> — hammasidan foydalaning.";
        if (h.v("jami") !== 31000) return "<code>jami</code> 31000 bo'lishi kerak: 20000 × 0.8 = 16000, +10000, +5000.";
        if (h.logs.length !== 1 || h.logs[0] !== "Jami: 31000 so'm") return "Kutilgan qator: <code>Jami: 31000 so'm</code>.";
        return true;
      },
      success: "Ajoyib! Siz 1–5 darslarni birlashtirib to'liq kassa yozdingiz. Boshqa yosh va kunlar bilan sinab ko'ring!"
    }
  ]
};
