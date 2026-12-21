window.LAB = {
  mode: "amaliyot",
  storageKey: "rajs-d14-amaliyot-v1",
  pageTitle: "JS Laboratoriya · 14-dars",
  eyebrow: "14-dars · Amaliy mashg'ulot",
  title: "Obyektlar: talaba kartochkasi",
  intro: "Kodni yozing, <b>▶ Ishga tushirish</b> tugmasini bosing (yoki <code>Ctrl + Enter</code>). Natija to'g'ri bo'lsa, masala yashil bo'ladi. Ishlaringiz shu brauzerda saqlanib qoladi.",
  tasks: [
    {
      id: "oqish",
      title: "Kartochkani o'qing",
      text: `<p>Obyekt tayyor. Nuqta yordamida <code>ism</code> va <code>yosh</code> ni alohida qatorlarda chiqaring:</p>
             <pre>Ali\n13</pre>`,
      expect: "Ali\n13",
      starter: `const talaba = { ism: "Ali", yosh: 13, sinf: 7 };\n// shu yerdan pastga yozing\n`,
      hint: `<p><code>console.log(talaba.ism);</code> — obyekt, nuqta, kalit.</p>`,
      solution: `const talaba = { ism: "Ali", yosh: 13, sinf: 7 };\nconsole.log(talaba.ism);\nconsole.log(talaba.yosh);`,
      check(h){
        if (h.logs.join("|") !== "Ali|13") return "Chiqish: <code>Ali</code> va <code>13</code> (alohida qatorlarda). Yozilishi: <code>talaba.ism</code>.";
        if (!h.has(/talaba\s*\.\s*ism/) && !h.has(/talaba\s*\[/)) return "Qiymatni obyektdan oling: <code>talaba.ism</code>.";
        return true;
      },
      success: "<code>obyekt.kalit</code> — kartochkadagi katakni o'qish."
    },
    {
      id: "ozgartir-qosh",
      title: "O'zgartiring va qo'shing",
      text: `<p>Ali bir yosh katta bo'ldi: <code>yosh</code> ni <b>14</b> qiling. Va <code>sinf</code> katagini qo'shing: <b>8</b>. Keyin <code>yosh</code> va <code>sinf</code> ni chiqaring:</p>
             <pre>14\n8</pre>`,
      expect: "14\n8",
      starter: `const talaba = { ism: "Ali", yosh: 13 };\n`,
      vars: ["JSON.stringify(talaba)"],
      hint: `<p><code>talaba.yosh = 14;</code> va <code>talaba.sinf = 8;</code>. Obyekt <code>const</code> bo'lsa ham ichi o'zgaradi.</p>`,
      solution: `const talaba = { ism: "Ali", yosh: 13 };\ntalaba.yosh = 14;\ntalaba.sinf = 8;\nconsole.log(talaba.yosh);\nconsole.log(talaba.sinf);`,
      check(h){
        const o = h.v("JSON.stringify(talaba)");
        if (o === undefined) return "<code>talaba</code> obyekti topilmadi.";
        const t = JSON.parse(o);
        if (t.yosh !== 14) return "<code>talaba.yosh</code> 14 bo'lishi kerak: <code>talaba.yosh = 14;</code>";
        if (t.sinf !== 8) return "Yangi katak kerak: <code>talaba.sinf = 8;</code>";
        if (t.ism !== "Ali") return "<code>ism</code> o'zgarmasligi kerak.";
        if (h.logs.join("|") !== "14|8") return "Chiqish: <code>14</code> va <code>8</code> (alohida qatorlarda).";
        return true;
      },
      success: "Kalit bo'lsa — qiymat almashadi, bo'lmasa — yangi katak paydo bo'ladi."
    },
    {
      id: "oz-kartochka",
      title: "O'z kartochkangiz",
      text: `<p><code>men</code> nomli obyekt yarating. Unda uchta katak bo'lsin: <code>ism</code> (matn), <code>yosh</code> (son), <code>sevimli</code> (sevimli faningiz, matn). Keyin <code>ism</code> ni chiqaring.</p>`,
      expect: "(sizning ismingiz)",
      starter: `// const men = { ... };\n`,
      vars: ["typeof men.ism", "typeof men.yosh", "typeof men.sevimli", "Object.keys(men).length"],
      hint: `<p><code>const men = { ism: "...", yosh: 13, sevimli: "..." };</code> — kataklar vergul bilan ajratiladi, oxirgisidan keyin vergul shart emas.</p>`,
      solution: `const men = { ism: "Madina", yosh: 13, sevimli: "matematika" };\nconsole.log(men.ism);`,
      check(h){
        if (!h.def("typeof men.ism") && h.type("typeof men.ism") === "yo'q") return "<code>men</code> nomli obyekt yarating: <code>const men = { ... };</code>";
        if (h.v("typeof men.ism") !== "string" || h.v("typeof men.sevimli") !== "string") return "<code>ism</code> va <code>sevimli</code> matn bo'lishi kerak (qo'shtirnoq ichida).";
        if (h.v("typeof men.yosh") !== "number") return "<code>yosh</code> son bo'lishi kerak (qo'shtirnoqsiz).";
        if (h.logs.length !== 1 || h.logs[0] === "" ) return "Oxirida <code>men.ism</code> ni chiqaring.";
        return true;
      },
      success: "Siz birinchi obyektingizni yasadingiz!"
    },
    {
      id: "delete-masala",
      title: "Parolni o'chiring",
      text: `<p>Foydalanuvchi ma'lumotidan <code>parol</code> katagini <code>delete</code> bilan o'chiring. Keyin qolgan <b>kataklar sonini</b> chiqaring (<code>Object.keys</code> yordamida). Ham <code>"parol" in user</code> natijasini chiqaring:</p>
             <pre>2\nfalse</pre>`,
      expect: "2\nfalse",
      starter: `const user = { login: "ali13", parol: "12345", yosh: 13 };\n`,
      vars: ["JSON.stringify(user)"],
      hint: `<p><code>delete user.parol;</code>. Sonini bilish: <code>Object.keys(user).length</code>. Bormi? <code>"parol" in user</code>.</p>`,
      solution: `const user = { login: "ali13", parol: "12345", yosh: 13 };\ndelete user.parol;\nconsole.log(Object.keys(user).length);\nconsole.log("parol" in user);`,
      check(h){
        if (h.v("JSON.stringify(user)") !== '{"login":"ali13","yosh":13}') return "<code>user</code> da faqat <code>login</code> va <code>yosh</code> qolishi kerak. <code>delete user.parol;</code>";
        if (h.logs.join("|") !== "2|false") return "Chiqish: <code>2</code> va <code>false</code> (alohida qatorlarda).";
        return true;
      },
      success: "<code>delete</code> katakni butunlay olib tashlaydi. <code>in</code> esa bor-yo'qligini aytadi."
    },
    {
      id: "qavs-narx",
      title: "Narxni nom bo'yicha top",
      text: `<p><code>narxi(nom)</code> funksiyasini yozing: <code>narx</code> obyektidan shu nomli mahsulotning narxini qaytarsin. Keyin <code>narxi("non")</code> va <code>narxi("sut")</code> ni chiqaring:</p>
             <pre>4000\n9000</pre>
             <p>Eslatma: <code>nom</code> — o'zgaruvchi, shuning uchun qavs kerak.</p>`,
      expect: "4000\n9000",
      starter: `const narx = { olma: 12000, non: 4000, sut: 9000 };\n`,
      vars: ["narxi('non')", "narxi('olma')", "narxi('sut')", "narxi('yo\\'q')"],
      hint: `<p><code>narx.nom</code> ishlamaydi — u aynan <code>nom</code> degan katakni qidiradi. Yozing: <code>narx[nom]</code> va <code>return</code> qiling.</p>`,
      solution: `const narx = { olma: 12000, non: 4000, sut: 9000 };\nconst narxi = (nom) => {\n  return narx[nom];\n};\nconsole.log(narxi("non"));\nconsole.log(narxi("sut"));`,
      check(h){
        if (h.v("narxi('non')") !== 4000 || h.v("narxi('olma')") !== 12000 || h.v("narxi('sut')") !== 9000) return "<code>narxi(\"non\")</code> 4000 <b>qaytarishi</b> kerak. Kalit o'zgaruvchida bo'lsa: <code>narx[nom]</code>.";
        if (h.v("narxi('yo\\'q')") !== undefined) return "Bor bo'lmagan mahsulotda <code>undefined</code> qaytishi kerak.";
        if (h.logs.join("|") !== "4000|9000") return "Oxirida <code>narxi(\"non\")</code> va <code>narxi(\"sut\")</code> ni chiqaring.";
        return true;
      },
      success: "Kalit o'zgaruvchida turganda — faqat qavs <code>obyekt[o'zgaruvchi]</code>."
    },
    {
      id: "keys-chop",
      title: "Kartochkani chop eting",
      text: `<p><code>Object.keys</code> va <code>forEach</code> bilan kartochkadagi har bir katakni <code>kalit: qiymat</code> ko'rinishida chiqaring:</p>
             <pre>ism: Vali\nyosh: 12\nsinf: 6</pre>`,
      expect: "ism: Vali\nyosh: 12\nsinf: 6",
      starter: `const kartochka = { ism: "Vali", yosh: 12, sinf: 6 };\n`,
      hint: `<p><code>Object.keys(kartochka).forEach((k) =&gt; { ... })</code>. Ichida: <code>k + ": " + kartochka[k]</code> — bu yerda qavs shart.</p>`,
      solution: `const kartochka = { ism: "Vali", yosh: 12, sinf: 6 };\nObject.keys(kartochka).forEach((k) => {\n  console.log(k + ": " + kartochka[k]);\n});`,
      check(h){
        if (!h.has(/Object\s*\.\s*(keys|entries)/)) return "<code>Object.keys</code> dan foydalaning.";
        if (h.logs.length !== 3) return "3 qator kutilgan edi, " + h.logs.length + " ta chiqdi.";
        if (h.logs.join("|") !== "ism: Vali|yosh: 12|sinf: 6") return "Har qator <code>kalit: qiymat</code> ko'rinishida bo'lsin: <code>ism: Vali</code>. <code>kartochka.k</code> emas, <code>kartochka[k]</code> yozing.";
        return true;
      },
      success: "<code>Object.keys</code> oddiy massiv beradi, shuning uchun <code>forEach</code> ishlaydi."
    },
    {
      id: "metod-this",
      title: "O'zini tanishtiradigan talaba",
      text: `<p><code>talaba</code> obyektiga <code>tanishtir</code> metodini qo'shing. U <code>this</code> orqali chiqarsin: <code>Men Ali, 13 yoshdaman</code>. Keyin metodni chaqiring:</p>
             <pre>Men Ali, 13 yoshdaman</pre>`,
      expect: "Men Ali, 13 yoshdaman",
      starter: `const talaba = {\n  ism: "Ali",\n  yosh: 13,\n  // shu yerga metod yozing\n};\n`,
      vars: ["typeof talaba.tanishtir"],
      hint: `<p>Katak ichida: <code>tanishtir() { console.log("Men " + this.ism + ", " + this.yosh + " yoshdaman"); }</code>. Katakdan keyin vergul. Chaqirish: <code>talaba.tanishtir();</code></p>`,
      solution: `const talaba = {\n  ism: "Ali",\n  yosh: 13,\n  tanishtir() {\n    console.log("Men " + this.ism + ", " + this.yosh + " yoshdaman");\n  }\n};\ntalaba.tanishtir();`,
      check(h){
        if (h.v("typeof talaba.tanishtir") !== "function") return "<code>talaba</code> ichida <code>tanishtir</code> metodi bo'lishi kerak.";
        if (!h.has(/this\s*\./)) return "Ism va yoshni <code>this.ism</code>, <code>this.yosh</code> orqali oling.";
        if (h.logs.join("|") !== "Men Ali, 13 yoshdaman") return "Chiqish: <code>Men Ali, 13 yoshdaman</code>. Metodni chaqirdingizmi: <code>talaba.tanishtir();</code>?";
        return true;
      },
      success: "<code>this</code> — metodni chaqirgan obyektning o'zi."
    },
    {
      id: "xato-arrow-this",
      title: "Xatoni top: arrow metod",
      text: `<p>Kod <code>Men Madina</code> chiqarishi kerak, lekin <code>Men undefined</code> chiqyapti. Tuzating:</p>
             <pre>Men Madina</pre>`,
      expect: "Men Madina",
      starter: `const talaba = {\n  ism: "Madina",\n  salom: () => {\n    console.log("Men " + this.ism);\n  }\n};\ntalaba.salom();\n`,
      hint: `<p>Obyekt metodida arrow funksiya <code>this</code> ni obyektga bog'lamaydi. <code>salom: () =&gt; { }</code> o'rniga <code>salom() { }</code> yozing.</p>`,
      solution: `const talaba = {\n  ism: "Madina",\n  salom() {\n    console.log("Men " + this.ism);\n  }\n};\ntalaba.salom();`,
      check(h){
        if (h.logs.join("|").includes("undefined")) return "Hali <code>undefined</code> chiqyapti. Metodni arrow qilib emas, <code>salom() { ... }</code> ko'rinishida yozing.";
        if (!h.has(/this\s*\./)) return "<code>this.ism</code> ni saqlab qoling.";
        if (h.logs.join("|") !== "Men Madina") return "Chiqish: <code>Men Madina</code>.";
        return true;
      },
      success: "Qoida: obyekt metodlarida arrow emas, oddiy <code>nom() { }</code> yozamiz."
    },
    {
      id: "bonus-ortacha",
      title: "Bonus: o'rtacha baho",
      text: `<p><code>ortacha(talaba)</code> funksiyasini yozing: talaba obyektidagi <code>baholar</code> massivining o'rtachasini qaytarsin (<code>reduce</code> ishlating). Keyin <code>ortacha(ali)</code> ni chiqaring:</p>
             <pre>4</pre>`,
      expect: "4",
      starter: `const ali = { ism: "Ali", baholar: [5, 4, 3, 4] };\n`,
      vars: ["ortacha(ali)", "ortacha({ baholar: [5, 4] })", "ortacha({ ism: 'X', baholar: [2] })", "ortacha({ baholar: [3, 3, 4] })"],
      hint: `<p>Obyekt ichidagi massiv: <code>talaba.baholar</code>. Unga 13-darsdagi <code>reduce</code> ni qo'llang va <code>talaba.baholar.length</code> ga bo'ling.</p>`,
      solution: `const ali = { ism: "Ali", baholar: [5, 4, 3, 4] };\nconst ortacha = (talaba) => {\n  const jami = talaba.baholar.reduce((a, b) => a + b, 0);\n  return jami / talaba.baholar.length;\n};\nconsole.log(ortacha(ali));`,
      check(h){
        if (!h.has(/\.reduce\s*\(/)) return "<code>reduce</code> ishlating.";
        if (h.v("ortacha(ali)") !== 4 || h.v("ortacha({ baholar: [5, 4] })") !== 4.5 || h.v("ortacha({ ism: 'X', baholar: [2] })") !== 2) return "<code>ortacha(ali)</code> = 4, <code>ortacha({ baholar: [5, 4] })</code> = 4.5 bo'lishi kerak. Natijani <b>qaytaryapsizmi</b>? Massiv: <code>talaba.baholar</code>.";
        if (h.logs.join("|") !== "4") return "Oxirida <code>ortacha(ali)</code> ni chiqaring: <code>4</code>.";
        return true;
      },
      success: "Obyekt ichida massiv, massivda <code>reduce</code> — endi ma'lumotlar bilan haqiqiy ishlayapsiz!"
    }
  ]
};
