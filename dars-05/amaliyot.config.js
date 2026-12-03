window.LAB = {
  mode: "amaliyot",
  storageKey: "rajs-d05-amaliyot-v1",
  pageTitle: "JS Laboratoriya · 5-dars",
  eyebrow: "5-dars · Amaliy mashg'ulot",
  title: "Mantiqiy operatorlar",
  intro: "Kodni yozing, <b>▶ Ishga tushirish</b> tugmasini bosing (yoki <code>Ctrl + Enter</code>). Natija to'g'ri bo'lsa, masala yashil bo'ladi. Ishlaringiz shu brauzerda saqlanib qoladi.",
  tasks: [
    {
      id: "va",
      title: "&& — VA",
      text: `<p>Quyidagi to'rt ifodaning natijasini chiqaring (har biri alohida qatorda, shu tartibda):</p>
             <ol><li><code>true &amp;&amp; true</code></li><li><code>true &amp;&amp; false</code></li><li><code>false &amp;&amp; true</code></li><li><code>5 &gt; 3 &amp;&amp; 2 &gt; 1</code></li></ol>`,
      expect: "true\nfalse\nfalse\ntrue",
      starter: "console.log(true && true);\n// qolgan uchtasini o'zingiz yozing\n",
      hint: `<p><code>&amp;&amp;</code> faqat ikkala tomon <code>true</code> bo'lsagina <code>true</code> beradi. Har birini <code>console.log(...)</code> ichiga yozing.</p>`,
      solution: `console.log(true && true);\nconsole.log(true && false);\nconsole.log(false && true);\nconsole.log(5 > 3 && 2 > 1);`,
      check(h){
        if (h.logs.slice(0, 4).join(",") !== "true,false,false,true") return "Kutilgan natijalar: <code>true</code>, <code>false</code>, <code>false</code>, <code>true</code> (shu tartibda).";
        if (!h.has(/&&/)) return "<code>&&</code> operatoridan foydalaning.";
        return true;
      },
      success: "<code>&&</code> — ikkalasi ham kerak. Bittasi yo'q bo'lsa, natija <code>false</code>."
    },
    {
      id: "yoki-emas",
      title: "|| va ! — YOKI, EMAS",
      text: `<p>Quyidagi to'rt ifodaning natijasini chiqaring (shu tartibda):</p>
             <ol><li><code>false || true</code></li><li><code>false || false</code></li><li><code>!false</code></li><li><code>!(3 &gt; 5)</code></li></ol>`,
      expect: "true\nfalse\ntrue\ntrue",
      starter: "",
      hint: `<p><code>||</code> — bittasi <code>true</code> bo'lsa yetadi. <code>!</code> — teskarisi. Oxirgisida avval qavs ichi hisoblanadi: <code>3 &gt; 5</code> — <code>false</code>, uning teskarisi — <code>true</code>.</p>`,
      solution: `console.log(false || true);\nconsole.log(false || false);\nconsole.log(!false);\nconsole.log(!(3 > 5));`,
      check(h){
        if (h.logs.slice(0, 4).join(",") !== "true,false,true,true") return "Kutilgan natijalar: <code>true</code>, <code>false</code>, <code>true</code>, <code>true</code> (shu tartibda).";
        if (!h.has(/\|\|/) || !h.has(/!/)) return "<code>||</code> va <code>!</code> operatorlaridan foydalaning.";
        return true;
      },
      success: "<code>||</code> — bittasi yetadi, <code>!</code> — teskarisiga aylantiradi."
    },
    {
      id: "login",
      title: "Login va parol",
      text: `<p>Tizimga kirish uchun <b>login ham, parol ham</b> to'g'ri bo'lishi kerak. To'g'ri login: <code>ali</code>, parol: <code>js2026</code>. Ikkalasi mos kelsa <code>Xush kelibsiz!</code>, aks holda <code>Kirish rad etildi</code> deb chiqaring.</p>`,
      expect: "Xush kelibsiz!",
      starter: `const login = "ali";\nconst parol = "js2026";\n`,
      hint: `<p>Ikki shartni <code>&amp;&amp;</code> bilan bog'lang: <code>if (login === "ali" &amp;&amp; parol === "js2026") { ... } else { ... }</code></p>`,
      solution: `const login = "ali";\nconst parol = "js2026";\nif (login === "ali" && parol === "js2026") {\n  console.log("Xush kelibsiz!");\n} else {\n  console.log("Kirish rad etildi");\n}`,
      check(h){
        if (!h.has(/const\s+login\s*=\s*"ali"/) || !h.has(/const\s+parol\s*=\s*"js2026"/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (!h.has(/&&/)) return "Ikki shartni <code>&&</code> bilan bog'lang.";
        if (h.logs.length !== 1 || h.logs[0] !== "Xush kelibsiz!") return "Kutilgan qator: <code>Xush kelibsiz!</code>.";
        return true;
      },
      success: "<code>login</code> ni <code>\"vali\"</code> ga o'zgartirib sinang — <code>Kirish rad etildi</code> chiqadi."
    },
    {
      id: "dam-olish",
      title: "Dam olish kuni",
      text: `<p><code>kun = "yakshanba"</code> berilgan. Kun <code>"shanba"</code> <b>yoki</b> <code>"yakshanba"</code> bo'lsa <code>Dam olish kuni</code>, aks holda <code>Ish kuni</code> deb chiqaring.</p>`,
      expect: "Dam olish kuni",
      starter: `const kun = "yakshanba";\n`,
      hint: `<p>Har bir taqqoslash to'liq yoziladi: <code>kun === "shanba" || kun === "yakshanba"</code>. <code>kun === "shanba" || "yakshanba"</code> deb yozmang!</p>`,
      solution: `const kun = "yakshanba";\nif (kun === "shanba" || kun === "yakshanba") {\n  console.log("Dam olish kuni");\n} else {\n  console.log("Ish kuni");\n}`,
      check(h){
        if (!h.has(/const\s+kun\s*=\s*"yakshanba"/)) return "<code>kun</code> qatorini o'zgartirmang.";
        if (!h.has(/\|\|/)) return "<code>||</code> dan foydalaning.";
        if (h.logs.length !== 1 || h.logs[0] !== "Dam olish kuni") return "Kutilgan qator: <code>Dam olish kuni</code>.";
        return true;
      },
      success: "<code>kun</code> ni <code>\"seshanba\"</code> ga o'zgartirib sinang — <code>Ish kuni</code> chiqadi."
    },
    {
      id: "oraliq",
      title: "1 dan 10 gacha",
      text: `<p><code>son = 7</code> berilgan. Son <b>1 dan 10 gacha</b> (1 va 10 ham kiradi) bo'lsa <code>Oraliqda</code>, aks holda <code>Oraliqdan tashqarida</code> deb chiqaring.</p>`,
      expect: "Oraliqda",
      starter: `const son = 7;\n`,
      hint: `<p>Ikkita shart kerak: <code>son &gt;= 1</code> va <code>son &lt;= 10</code>. Ularni <code>&amp;&amp;</code> bilan bog'lang. <code>1 &lt;= son &lt;= 10</code> deb yozib bo'lmaydi.</p>`,
      solution: `const son = 7;\nif (son >= 1 && son <= 10) {\n  console.log("Oraliqda");\n} else {\n  console.log("Oraliqdan tashqarida");\n}`,
      check(h){
        if (!h.has(/const\s+son\s*=\s*7/)) return "<code>son</code> qatorini o'zgartirmang.";
        if (!h.has(/&&/)) return "Ikki shartni <code>&&</code> bilan bog'lang.";
        if (h.logs.length !== 1 || h.logs[0] !== "Oraliqda") return "7 soni 1 va 10 orasida, kutilgan qator: <code>Oraliqda</code>.";
        return true;
      },
      success: "<code>son</code> ni 15 va 0 ga o'zgartirib sinang — <code>Oraliqdan tashqarida</code> chiqadi."
    },
    {
      id: "truthy",
      title: "Truthy yoki falsy?",
      text: `<p>Quyidagi qiymatlarning <code>Boolean(...)</code> natijasini chiqaring (shu tartibda). Avval taxmin qiling!</p>
             <ol><li><code>0</code></li><li><code>"0"</code> (qo'shtirnoq ichida)</li><li><code>""</code> (bo'sh matn)</li><li><code>" "</code> (bitta bo'sh joy)</li><li><code>null</code></li></ol>`,
      expect: "false\ntrue\nfalse\ntrue\nfalse",
      starter: `console.log(Boolean(0));\n// qolgan to'rttasini o'zingiz yozing\n`,
      hint: `<p>Falsy faqat: <code>false</code>, <code>0</code>, <code>""</code>, <code>null</code>, <code>undefined</code>, <code>NaN</code>. <code>"0"</code> va <code>" "</code> — bo'sh emas matn, shuning uchun truthy.</p>`,
      solution: `console.log(Boolean(0));\nconsole.log(Boolean("0"));\nconsole.log(Boolean(""));\nconsole.log(Boolean(" "));\nconsole.log(Boolean(null));`,
      check(h){
        if (h.logs.slice(0, 5).join(",") !== "false,true,false,true,false") return "Kutilgan natijalar: <code>false</code>, <code>true</code>, <code>false</code>, <code>true</code>, <code>false</code> (shu tartibda).";
        return true;
      },
      success: "<code>\"0\"</code> va <code>\" \"</code> truthy — chunki ular matn va bo'sh emas. Falsy faqat 6 ta."
    },
    {
      id: "ternary",
      title: "Kino chiptasi (ternary)",
      text: `<p><code>yosh = 10</code> berilgan. Yosh <code>12</code> dan kichik bo'lsa bilet narxi <code>5000</code>, aks holda <code>10000</code>. Narxni <b>ternary</b> (<code>? :</code>) bilan <code>narx</code> o'zgaruvchisiga saqlang va chiqaring:</p>
             <pre>Bilet narxi: 5000</pre>`,
      expect: "Bilet narxi: 5000",
      starter: `const yosh = 10;\n`,
      vars: ["narx"],
      hint: `<p><code>const narx = yosh &lt; 12 ? 5000 : 10000;</code> Keyin: <code>console.log(\`Bilet narxi: \${narx}\`);</code></p>`,
      solution: "const yosh = 10;\nconst narx = yosh < 12 ? 5000 : 10000;\nconsole.log(`Bilet narxi: ${narx}`);",
      check(h){
        if (!h.has(/const\s+yosh\s*=\s*10/)) return "<code>yosh</code> qatorini o'zgartirmang.";
        if (h.v("narx") !== 5000) return "<code>narx</code> 5000 bo'lishi kerak (10 &lt; 12).";
        if (!h.has(/\?[^?]*:/)) return "Ternary (<code>shart ? a : b</code>) dan foydalaning.";
        if (h.logs.length !== 1 || h.logs[0] !== "Bilet narxi: 5000") return "Kutilgan qator: <code>Bilet narxi: 5000</code>.";
        return true;
      },
      success: "Ikki variantli tanlovda ternary qisqa va chiroyli. <code>yosh</code> ni 15 ga o'zgartirsangiz, narx 10000 bo'ladi."
    },
    {
      id: "switch-kun",
      title: "Hafta kuni (switch)",
      text: `<p><code>n</code> — hafta kunining raqami. <code>switch</code> yordamida kun nomini chiqaring: <code>1</code> — <code>Dushanba</code>, <code>2</code> — <code>Seshanba</code>, <code>3</code> — <code>Chorshanba</code>. Boshqa raqam uchun <code>Noma'lum kun</code>.</p>
             <p>Hozir <code>n = 3</code>.</p>`,
      expect: "Chorshanba",
      starter: `const n = 3;\n`,
      hint: `<p><code>switch (n) { case 1: console.log("Dushanba"); break; ... default: console.log("Noma'lum kun"); }</code> Har <code>case</code> oxirida <code>break</code> bo'lsin.</p>`,
      solution: `const n = 3;\nswitch (n) {\n  case 1:\n    console.log("Dushanba");\n    break;\n  case 2:\n    console.log("Seshanba");\n    break;\n  case 3:\n    console.log("Chorshanba");\n    break;\n  default:\n    console.log("Noma'lum kun");\n}`,
      check(h){
        if (!h.has(/const\s+n\s*=\s*3/)) return "<code>n</code> qatorini o'zgartirmang.";
        if (!h.has(/switch\s*\(/) || !h.has(/default/)) return "<code>switch</code> va <code>default</code> dan foydalaning.";
        if (h.logs.length !== 1) return h.logs.length > 1 ? "Bir nechta qator chiqdi. Har <code>case</code> oxirida <code>break</code> bormi?" : "Hech narsa chiqmadi.";
        if (h.logs[0] !== "Chorshanba") return "Kutilgan qator: <code>Chorshanba</code>.";
        return true;
      },
      success: "<code>n</code> ni 1 va 9 ga o'zgartirib sinang. <code>break</code> ni olib tashlasangiz nima bo'lishini ham ko'ring!"
    },
    {
      id: "fasl",
      title: "Bonus: Fasl aniqlovchi",
      text: `<p><code>oy</code> — oy raqami (1–12). <code>switch</code> bilan faslni chiqaring:</p>
             <ul><li>12, 1, 2 — <code>Qish</code></li><li>3, 4, 5 — <code>Bahor</code></li><li>6, 7, 8 — <code>Yoz</code></li><li>9, 10, 11 — <code>Kuz</code></li><li>boshqa raqam — <code>Noto'g'ri oy</code></li></ul>
             <p>Hozir <code>oy = 4</code>. Maslahat: bir nechta <code>case</code> ni ketma-ket yozib, bitta <code>break</code> bilan yoping.</p>`,
      expect: "Bahor",
      starter: `const oy = 4;\n`,
      hint: `<p><code>case 3:</code> <code>case 4:</code> <code>case 5:</code> ketma-ket yoziladi, keyin <code>console.log("Bahor"); break;</code>. Qolgan fasllar ham shunday.</p>`,
      solution: `const oy = 4;\nswitch (oy) {\n  case 12:\n  case 1:\n  case 2:\n    console.log("Qish");\n    break;\n  case 3:\n  case 4:\n  case 5:\n    console.log("Bahor");\n    break;\n  case 6:\n  case 7:\n  case 8:\n    console.log("Yoz");\n    break;\n  case 9:\n  case 10:\n  case 11:\n    console.log("Kuz");\n    break;\n  default:\n    console.log("Noto'g'ri oy");\n}`,
      check(h){
        if (!h.has(/const\s+oy\s*=\s*4/)) return "<code>oy</code> qatorini o'zgartirmang.";
        if (!h.has(/switch\s*\(/) || !h.has(/default/)) return "<code>switch</code> va <code>default</code> dan foydalaning.";
        if (h.count(/case\s+\d+/) < 12) return "12 ta oyning hammasi uchun <code>case</code> yozing (12, 1, 2, 3, ... 11).";
        if (h.logs.length !== 1) return h.logs.length > 1 ? "Bir nechta qator chiqdi. <code>break</code> o'z joyidami?" : "Hech narsa chiqmadi.";
        if (h.logs[0] !== "Bahor") return "4-oy — bahor. Kutilgan qator: <code>Bahor</code>.";
        return true;
      },
      success: "Ajoyib! Siz haqiqiy fasl aniqlovchi yozdingiz. <code>oy</code> ni 1, 7 va 10 ga o'zgartirib sinang."
    }
  ]
};
