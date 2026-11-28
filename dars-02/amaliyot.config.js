window.LAB = {
  mode: "amaliyot",
  storageKey: "rajs-d02-amaliyot-v1",
  pageTitle: "JS Laboratoriya · 2-dars",
  eyebrow: "2-dars · Amaliy mashg'ulot",
  title: "Ma'lumot turlari va typeof",
  intro: "Kodni yozing, <b>▶ Ishga tushirish</b> tugmasini bosing (yoki <code>Ctrl + Enter</code>). Natija to'g'ri bo'lsa, masala yashil bo'ladi. Ishlaringiz shu brauzerda saqlanib qoladi.",
  tasks: [
    {
      id: "typeof1",
      title: "typeof bilan tanishuv",
      text: `<p>Quyidagi 5 ta qiymatning turini <code>typeof</code> yordamida chiqaring (har biri alohida qatorda, shu tartibda):</p>
             <ol><li><code>"Salom"</code></li><li><code>42</code></li><li><code>true</code></li><li><code>undefined</code></li><li><code>null</code></li></ol>`,
      expect: "string\nnumber\nboolean\nundefined\nobject",
      starter: "console.log(typeof \"Salom\");\n// qolgan to'rttasini o'zingiz yozing\n",
      hint: `<p><code>console.log(typeof 42);</code> — <code>typeof</code> dan keyin bo'sh joy va qiymat yoziladi. Oxirgisi g'alati: <code>typeof null</code> natijasi <code>object</code>. Bu JS'ning eski xatosi, hayron bo'lmang.</p>`,
      solution: `console.log(typeof "Salom");\nconsole.log(typeof 42);\nconsole.log(typeof true);\nconsole.log(typeof undefined);\nconsole.log(typeof null);`,
      check(h){
        if (h.count(/typeof/) < 5) return "Beshala qiymat uchun <code>typeof</code> ishlating.";
        const want = ["string", "number", "boolean", "undefined", "object"];
        for (let i = 0; i < 5; i++) if (h.logs[i] !== want[i]) return `${i + 1}-qator <code>${want[i]}</code> bo'lishi kerak.`;
        return true;
      },
      success: "typeof — qiymatning \"pasporti\". Endi har qanday qiymatning turini bila olasiz."
    },
    {
      id: "uchquti",
      title: "Uchta quti, uch xil tur",
      text: `<p>Uchta o'zgaruvchi yarating:</p>
             <ul><li><code>ism</code> — matn (ismingiz)</li><li><code>yosh</code> — son</li><li><code>oquvchiMi</code> — boolean (<code>true</code>)</li></ul>
             <p>Keyin har birining <b>turini</b> chiqaring.</p>`,
      expect: "string\nnumber\nboolean",
      starter: "",
      vars: ["ism", "yosh", "oquvchiMi"],
      hint: `<p><code>const ism = "Aziza";</code> <code>const yosh = 14;</code> <code>const oquvchiMi = true;</code> (<code>true</code> qo'shtirnoqsiz!) So'ng: <code>console.log(typeof ism);</code></p>`,
      solution: `const ism = "Aziza";\nconst yosh = 14;\nconst oquvchiMi = true;\nconsole.log(typeof ism);\nconsole.log(typeof yosh);\nconsole.log(typeof oquvchiMi);`,
      check(h){
        if (h.type("ism") !== "string") return "<code>ism</code> matn bo'lishi kerak.";
        if (h.type("yosh") !== "number") return "<code>yosh</code> son bo'lishi kerak (qo'shtirnoqsiz).";
        if (h.type("oquvchiMi") !== "boolean") return "<code>oquvchiMi</code> boolean bo'lishi kerak: qo'shtirnoqsiz <code>true</code> yoki <code>false</code>.";
        if (h.count(/typeof/) < 3) return "Uchalasining turini <code>typeof</code> bilan chiqaring.";
        if (h.logs.slice(-3).join(",") !== "string,number,boolean") return "Turlar <code>string, number, boolean</code> tartibida chiqsin.";
        return true;
      }
    },
    {
      id: "boshyoq",
      title: "Bo'sh va yo'q",
      text: `<p>Ikkita o'zgaruvchi yarating:</p>
             <ul><li><code>telefon</code> — qiymat <b>bermang</b> (faqat <code>let telefon;</code>)</li><li><code>pochta</code> — <code>const</code> bilan, qiymati ataylab <code>null</code></li></ul>
             <p>Ikkalasini chiqaring, keyin ikkalasining turini ham chiqaring.</p>`,
      expect: "undefined\nnull\nundefined\nobject",
      starter: "let telefon;\n",
      vars: ["telefon", "pochta"],
      hint: `<p><code>const pochta = null;</code> Chiqarish: <code>console.log(telefon);</code>, <code>console.log(pochta);</code>, so'ng <code>typeof</code> bilan ikkita qator. <code>typeof null</code> — <code>object</code> ekanini unutmang.</p>`,
      solution: `let telefon;\nconst pochta = null;\nconsole.log(telefon);\nconsole.log(pochta);\nconsole.log(typeof telefon);\nconsole.log(typeof pochta);`,
      check(h){
        if (h.type("telefon") !== "undefined") return "<code>telefon</code> ga qiymat bermang: u <code>undefined</code> bo'lishi kerak.";
        if (h.v("pochta") !== null || !h.def("pochta")) return "<code>pochta</code> ning qiymati <code>null</code> bo'lishi kerak.";
        if (h.logs.slice(-4).join(",") !== "undefined,null,undefined,object") return "Chiqish tartibi: <code>undefined, null, undefined, object</code>.";
        return true;
      },
      success: "<code>undefined</code> — JS qiymat bermagan. <code>null</code> — siz ataylab \"bo'sh\" degansiz."
    },
    {
      id: "yopish",
      title: "Matn yopishadi, son qo'shiladi",
      text: `<p>Formadan ikkita narx <b>matn</b> bo'lib keldi. Ularni qo'shsak <code>1020</code> chiqadi (yopishadi). Kod oxiriga yangi qator yozing: narxlarni <b>songa aylantirib</b> qo'shing va <code>30</code> chiqaring.</p>`,
      expect: "1020\n30",
      starter: `const a = "10";\nconst b = "20";\nconsole.log(a + b);\n\n// Endi 30 chiqaradigan qator yozing:\n`,
      hint: `<p><code>Number(a)</code> matnni songa aylantiradi. Demak: <code>console.log(Number(a) + Number(b));</code></p>`,
      solution: `const a = "10";\nconst b = "20";\nconsole.log(a + b);\n\nconsole.log(Number(a) + Number(b));`,
      check(h){
        if (h.logs[0] !== "1020") return "Birinchi qatorni o'zgartirmang: u <code>1020</code> chiqarishi kerak (solishtirish uchun).";
        if (h.logs[h.logs.length - 1] !== "30") return "Oxirgi qator <code>30</code> chiqarsin.";
        if (!h.has(/Number\s*\(/)) return "Matnni songa aylantirish uchun <code>Number()</code> dan foydalaning.";
        return true;
      },
      success: "Formadan kelgan ma'lumot doim matn. Hisoblashdan oldin <code>Number()</code>!"
    },
    {
      id: "aylantir",
      title: "Turni o'zgartirish",
      text: `<p>Uchta natijani chiqaring (har biri alohida qatorda):</p>
             <ol><li><code>"42"</code> matnini songa aylantirib, unga 8 qo'shing → <code>50</code></li>
             <li><code>15</code> va <code>3</code> sonlarini matnga aylantirib yopishtiring → <code>153</code></li>
             <li><code>String(5)</code> ning <b>turini</b> chiqaring → <code>string</code></li></ol>`,
      expect: "50\n153\nstring",
      starter: "",
      hint: `<p>1) <code>Number("42") + 8</code> &nbsp; 2) <code>String(15) + String(3)</code> &nbsp; 3) <code>typeof String(5)</code></p>`,
      solution: `console.log(Number("42") + 8);\nconsole.log(String(15) + String(3));\nconsole.log(typeof String(5));`,
      check(h){
        if (h.logs.slice(0, 3).join(",") !== "50,153,string") return "Kutilgan natijalar: <code>50</code>, <code>153</code>, <code>string</code> (shu tartibda).";
        if (!h.has(/Number\s*\(/) || h.count(/String\s*\(/) < 1) return "<code>Number()</code> va <code>String()</code> dan foydalaning.";
        return true;
      }
    },
    {
      id: "tugilgan",
      title: "Tug'ilgan yildan yosh",
      text: `<p>Foydalanuvchi tug'ilgan yilini kiritdi, u <b>matn</b> bo'lib keldi: <code>"2012"</code>. Kerak:</p>
             <ul><li><code>yosh</code> o'zgaruvchisini hisoblang: 2026 dan tug'ilgan yilni ayiring (avval songa aylantiring)</li><li><code>yosh</code> ni chiqaring, keyin uning turini chiqaring</li></ul>`,
      expect: "14\nnumber",
      starter: `const tugilganYil = "2012";\n`,
      vars: ["yosh"],
      hint: `<p><code>const yosh = 2026 - Number(tugilganYil);</code></p>`,
      solution: `const tugilganYil = "2012";\nconst yosh = 2026 - Number(tugilganYil);\nconsole.log(yosh);\nconsole.log(typeof yosh);`,
      check(h){
        if (!h.has(/const\s+tugilganYil\s*=\s*"2012"/)) return "<code>tugilganYil</code> qatorini o'zgartirmang.";
        if (h.v("yosh") !== 14) return "<code>yosh</code> 14 bo'lishi kerak.";
        if (!h.has(/Number\s*\(/)) return "<code>Number()</code> bilan aniq aylantiring.";
        if (h.logs.slice(-2).join(",") !== "14,number") return "Avval <code>yosh</code>, keyin uning turi chiqsin.";
        return true;
      }
    },
    {
      id: "nan",
      title: "NaN tuzog'i",
      text: `<p>Do'kondagi dastur ikkita qiymat oldi:</p>
             <ul><li><code>narx = "3500"</code> — to'g'ri son (matn ko'rinishida). <code>jami</code> o'zgaruvchisida narxni 3 ga ko'paytiring (avval songa aylantiring).</li><li><code>xato = Number("uch")</code> — songa aylanmaydi.</li></ul>
             <p>Chiqaring: <code>jami</code>, <code>xato</code> va <code>xato</code> ning turi.</p>`,
      expect: "10500\nNaN\nnumber",
      starter: `const narx = "3500";\n`,
      vars: ["jami", "xato"],
      hint: `<p><code>const jami = Number(narx) * 3;</code> va <code>const xato = Number("uch");</code> So'ng ketma-ket: <code>console.log(jami);</code> <code>console.log(xato);</code> <code>console.log(typeof xato);</code> Ha, <code>NaN</code> ning turi <code>number</code>!</p>`,
      solution: `const narx = "3500";\nconst jami = Number(narx) * 3;\nconst xato = Number("uch");\nconsole.log(jami);\nconsole.log(xato);\nconsole.log(typeof xato);`,
      check(h){
        if (h.v("jami") !== 10500) return "<code>jami</code> 10500 bo'lishi kerak.";
        if (!h.def("xato") || h.v("xato") === h.v("xato")) return "<code>xato</code> ga <code>Number(\"uch\")</code> ni bering: natija <code>NaN</code> bo'ladi.";
        if (h.logs.slice(-3).join(",") !== "10500,NaN,number") return "Chiqish tartibi: <code>10500</code>, <code>NaN</code>, <code>number</code>.";
        return true;
      },
      success: "<code>NaN</code> — \"son emas\", lekin turi <code>number</code>. JS'ning kulgili tomonlaridan biri."
    },
    {
      id: "boolean",
      title: "Rost va yolg'on",
      text: `<p><code>darsOldim</code> o'zgaruvchisi boshida <code>false</code>. Kodni shunday yozing:</p>
             <ol><li>uni chiqaring</li><li>qiymatini <code>true</code> ga o'zgartiring va yana chiqaring</li><li><code>true</code> va <code>false</code> ni songa aylantirib, ikkalasini chiqaring</li></ol>`,
      expect: "false\ntrue\n1\n0",
      starter: `let darsOldim = false;\n`,
      vars: ["darsOldim"],
      hint: `<p><code>darsOldim = true;</code> — qiymatni almashtirish. Songa aylantirish: <code>Number(true)</code> va <code>Number(false)</code>.</p>`,
      solution: `let darsOldim = false;\nconsole.log(darsOldim);\ndarsOldim = true;\nconsole.log(darsOldim);\nconsole.log(Number(true));\nconsole.log(Number(false));`,
      check(h){
        if (h.v("darsOldim") !== true) return "Oxirida <code>darsOldim</code> ning qiymati <code>true</code> bo'lishi kerak.";
        if (h.logs.slice(0, 4).join(",") !== "false,true,1,0") return "Chiqish tartibi: <code>false</code>, <code>true</code>, <code>1</code>, <code>0</code>.";
        if (!h.has(/Number\s*\(\s*true/) || !h.has(/Number\s*\(\s*false/)) return "<code>Number(true)</code> va <code>Number(false)</code> ni ishlating.";
        return true;
      }
    },
    {
      id: "chek",
      title: "Bonus: Xato chekni tuzating",
      text: `<p>Do'kon dasturida xato bor: narx va soni formadan <b>matn</b> bo'lib keldi, shuning uchun <code>narx + soni</code> yopishib qoldi. Tuzating:</p>
             <ul><li><code>jami</code> o'zgaruvchisi <b>son</b> bo'lsin: narx × soni</li><li>Chiqaring: <code>Jami: 36000 so'm</code></li><li>Keyin <code>jami</code> ning turini chiqaring</li></ul>
             <p>Boshlang'ich <code>narx</code> va <code>soni</code> qatorlarini o'zgartirmang.</p>`,
      expect: "Jami: 36000 so'm\nnumber",
      starter: `const narx = "12000";\nconst soni = "3";\nconst jami = narx + soni; // xato: yopishyapti\n\nconsole.log("Jami:", jami, "so'm");\n`,
      vars: ["jami"],
      hint: `<p>Ikkalasini ham songa aylantiring: <code>const jami = Number(narx) * Number(soni);</code> Oxirida <code>console.log(typeof jami);</code></p>`,
      solution: `const narx = "12000";\nconst soni = "3";\nconst jami = Number(narx) * Number(soni);\n\nconsole.log("Jami:", jami, "so'm");\nconsole.log(typeof jami);`,
      check(h){
        if (!h.has(/const\s+narx\s*=\s*"12000"/) || !h.has(/const\s+soni\s*=\s*"3"/)) return "<code>narx</code> va <code>soni</code> qatorlariga tegmang.";
        if (h.type("jami") !== "number") return "<code>jami</code> son bo'lishi kerak. Hozir: " + h.type("jami") + ".";
        if (h.v("jami") !== 36000) return "<code>jami</code> 36000 bo'lishi kerak.";
        if (!h.logHas("Jami: 36000 so'm")) return "Kutilgan qator: <code>Jami: 36000 so'm</code>.";
        if (h.logs[h.logs.length - 1] !== "number") return "Oxirgi qatorda <code>jami</code> ning turini chiqaring.";
        return true;
      },
      success: "Zo'r! Siz turlar bilan bog'liq eng ko'p uchraydigan xatoni tuzatdingiz."
    }
  ]
};
