window.LAB = {
  mode: "uyga-vazifa",
  storageKey: "rajs-d01-uv-v1",
  pageTitle: "JS Uyga vazifa · 1-dars",
  eyebrow: "1-dars · Uyga vazifa",
  title: "Tanishuv: console.log va o'zgaruvchilar",
  reportTitle: "JavaScript · 1-dars uyga vazifasi",
  intro: "Avval testni yeching (har bir savolga bitta urinish), keyin 6 ta masalani bajaring. Oxirida <b>Natija va yuborish</b> bo'limida natijani nusxalab, o'qituvchiga Telegram orqali yuboring.",
  quiz: [
    { q: "JavaScript'ni kim va qachon yaratgan?",
      options: ["Brendan Eich, 1995", "Bill Gates, 1985", "Guido van Rossum, 1991", "Mark Zuckerberg, 2004"], answer: 0,
      explain: "Brendan Eich JavaScript'ni 1995-yilda atigi 10 kunda yaratgan. Guido van Rossum esa Python muallifi." },
    { q: "Chrome'da (Windows) konsolni qaysi tugmalar ochadi?",
      options: ["<code>Ctrl + C</code>", "<code>Ctrl + Shift + J</code>", "<code>Alt + F4</code>", "<code>Ctrl + S</code>"], answer: 1,
      explain: "<code>Ctrl + Shift + J</code> yoki <code>F12</code> → Console." },
    { q: "Bu kod nima chiqaradi?", code: "console.log(4 + 6);",
      options: ["46", "10", "4 + 6", "Xato"], answer: 1,
      explain: "Qo'shtirnoqsiz yozilgan 4 va 6 sonlar, ular qo'shiladi." },
    { q: "Bu kod nima chiqaradi?", code: 'console.log("4" + "6");',
      options: ["10", "Xato", "46", "undefined"], answer: 2,
      explain: "Qo'shtirnoqdagi qiymatlar matn. Matnlar qo'shilmaydi, yopishtiriladi: \"46\"." },
    { q: "Qaysi qator JavaScript'dagi izoh?",
      options: ["<code>&lt;!-- salom --&gt;</code>", "<code># salom</code>", "<code>// salom</code>", "<code>** salom</code>"], answer: 2,
      explain: "<code>//</code> bir qatorli izoh. <code>&lt;!-- --&gt;</code> HTML'da, <code>#</code> Python'da ishlatiladi." },
    { q: "Qaysi o'zgaruvchi nomi to'g'ri?",
      options: ["<code>mening ismim</code>", "<code>2ism</code>", "<code>let</code>", "<code>meningIsmim</code>"], answer: 3,
      explain: "Nomda bo'sh joy bo'lmaydi, u raqam bilan boshlanmaydi, <code>let</code> esa band so'z. To'g'risi camelCase: <code>meningIsmim</code>." },
    { q: "Bu kod nima qiladi?", code: "const a = 5;\na = 7;\nconsole.log(a);",
      options: ["7 chiqaradi", "5 chiqaradi", "TypeError xatosi beradi", "12 chiqaradi"], answer: 2,
      explain: "<code>const</code> qiymatini o'zgartirib bo'lmaydi: TypeError: Assignment to constant variable." },
    { q: "Bu kod nima chiqaradi?", code: "let x = 3;\nx = x + 2;\nconsole.log(x);",
      options: ["5", "3", "32", "Xato"], answer: 0,
      explain: "<code>x = x + 2</code>: eski qiymat 3 ga 2 qo'shiladi va natija yana x ga yoziladi." },
    { q: "Bu kod nima qiladi?", code: 'let shahar = "Qarshi";\nconsole.log(Shahar);',
      options: ["Qarshi chiqaradi", "shahar chiqaradi", "ReferenceError xatosi beradi", "undefined chiqaradi"], answer: 2,
      explain: "<code>shahar</code> va <code>Shahar</code> ikki xil nom. <code>Shahar</code> yaratilmagan: ReferenceError: Shahar is not defined." },
    { q: "Qaysi biri uchun <code>const</code> ishlatgan to'g'ri?",
      options: ["O'yindagi ball", "Tug'ilgan yil", "Savatdagi mahsulotlar soni", "Taymerning soniyalari"], answer: 1,
      explain: "Tug'ilgan yil hech qachon o'zgarmaydi. Qolganlari o'zgaradi, ular uchun <code>let</code> kerak." }
  ],
  tasks: [
    {
      id: "vizitka",
      title: "Vizitka",
      text: `<p>O'zingizning vizitkangizni 4 qatorda chiqaring. Har bir qator aynan shu so'z bilan boshlansin:</p>
             <ul><li><code>Ism:</code></li><li><code>Familiya:</code></li><li><code>Maktab:</code></li><li><code>Sevimli fan:</code></li></ul>`,
      expect: "Ism: Aziza\nFamiliya: Karimova\nMaktab: 12-maktab\nSevimli fan: Matematika",
      starter: "",
      hint: `<p>Masalan: <code>console.log("Ism: Aziza");</code> Har bir qator uchun alohida <code>console.log</code> yozing.</p>`,
      check(h){
        for (const p of ["Ism:", "Familiya:", "Maktab:", "Sevimli fan:"])
          if (!h.logs.some(l => l.startsWith(p) && l.length > p.length + 1)) return `<code>${p}</code> bilan boshlanadigan qator topilmadi (yoki ma'lumot yozilmagan).`;
        return true;
      }
    },
    {
      id: "vaqt",
      title: "Vaqt hisobi",
      text: `<p>JavaScript yordamida hisoblang va chiqaring (natijani qo'lda yozmang):</p>
             <ul><li>Bir yilda necha soat bor: <code>365 * 24</code></li><li>Bir haftada necha daqiqa bor: <code>60 * 24 * 7</code></li><li>2 ning 8-darajasi: <code>2 ** 8</code></li></ul>`,
      expect: "8760\n10080\n256",
      starter: "",
      hint: `<p>Hisobni qo'shtirnoqsiz yozing: <code>console.log(365 * 24);</code></p>`,
      check(h){
        for (const n of ["8760", "10080", "256"]) if (!h.logHas(n)) return `<code>${n}</code> natijasi chiqmadi.`;
        if (!h.has(/365\s*\*\s*24/) || !h.has(/60\s*\*\s*24\s*\*\s*7/) || !h.has(/2\s*\*\*\s*8/)) return "Natijani qo'lda yozmang: hisobni JS bajarsin.";
        return true;
      }
    },
    {
      id: "tanishtiruv",
      title: "Kelasi yil",
      text: `<p>Uchta o'zgaruvchi yarating:</p>
             <ul><li><code>ism</code> — <code>const</code>, matn</li><li><code>shahar</code> — <code>const</code>, matn</li><li><code>yosh</code> — <code>let</code>, son</li></ul>
             <p>Ularni chiqaring. Keyin <code>yosh</code> ni 1 ga oshiring (kelasi yil) va yangi yoshni yana chiqaring.</p>`,
      expect: "Ism: Aziza\nShahar: Qarshi\nYosh: 14\nKelasi yil: 15",
      starter: "",
      vars: ["ism", "shahar", "yosh"],
      hint: `<p>Vergul bilan bir qatorda bir nechta qiymat chiqarish mumkin: <code>console.log("Yosh:", yosh);</code> Oshirish: <code>yosh = yosh + 1;</code></p>`,
      check(h){
        if (!h.has(/const\s+ism\s*=/) || !h.has(/const\s+shahar\s*=/)) return "<code>ism</code> va <code>shahar</code> <code>const</code> bilan yaratilsin.";
        if (!h.has(/let\s+yosh\s*=/)) return "<code>yosh</code> <code>let</code> bilan yaratilsin, chunki u o'zgaradi.";
        if (h.type("ism") !== "string" || h.type("shahar") !== "string") return "<code>ism</code> va <code>shahar</code> ichida matn bo'lsin.";
        if (h.type("yosh") !== "number") return "<code>yosh</code> son bo'lsin (qo'shtirnoqsiz).";
        if (!h.has(/yosh\s*(\+=|=\s*yosh\s*\+|\+\+)/) && !h.has(/\+\+\s*yosh/)) return "<code>yosh</code> ni 1 ga oshiring: <code>yosh = yosh + 1;</code>";
        const y = h.v("yosh");
        if (!h.logIncludes(y - 1) || !h.logIncludes(y)) return "Avval eski yoshni, keyin yangi yoshni chiqaring.";
        if (!h.logIncludes(h.v("ism"))) return "Ismni ham chiqaring.";
        return true;
      }
    },
    {
      id: "kvadrat",
      title: "Kvadrat",
      text: `<p>Kvadratning tomoni <code>tomon</code> o'zgaruvchisida. <code>yuza</code> va <code>perimetr</code> ni <b>formula bilan</b> hisoblab, chiqaring.</p>
             <ul><li>Yuza = tomon × tomon</li><li>Perimetr = 4 × tomon</li></ul>
             <p>Tekshirib ko'ring: <code>tomon</code> ni 10 ga o'zgartirsangiz, natijalar ham o'zgarishi kerak.</p>`,
      expect: "Yuza: 49\nPerimetr: 28",
      starter: "const tomon = 7;\n",
      vars: ["tomon", "yuza", "perimetr"],
      hint: `<p><code>const yuza = tomon * tomon;</code> Raqam emas, o'zgaruvchi nomi yoziladi. Shunda tomon o'zgarsa, javob ham o'zgaradi.</p>`,
      check(h){
        for (const n of ["tomon", "yuza", "perimetr"]) if (!h.def(n)) return `<code>${n}</code> o'zgaruvchisi topilmadi.`;
        const t = h.v("tomon");
        if (h.v("yuza") !== t * t) return `Yuza noto'g'ri: ${h.v("yuza")}, bo'lishi kerak ${t * t}.`;
        if (h.v("perimetr") !== 4 * t) return `Perimetr noto'g'ri: ${h.v("perimetr")}, bo'lishi kerak ${4 * t}.`;
        if (!h.has(/yuza\s*=\s*tomon\s*(\*\s*tomon|\*\*\s*2)/) || !h.has(/perimetr\s*=\s*(4\s*\*\s*tomon|tomon\s*\*\s*4|tomon\s*\+\s*tomon\s*\+\s*tomon\s*\+\s*tomon)/)) return "Formula ichida <code>tomon</code> o'zgaruvchisini ishlating, raqamni emas.";
        if (!h.logIncludes(t * t) || !h.logIncludes(4 * t)) return "Yuza va perimetrni chiqaring.";
        return true;
      }
    },
    {
      id: "almashtir",
      title: "Joy almashtirish",
      text: `<p><code>a</code> da 5, <code>b</code> da 9 bor. Ularning qiymatlarini almashtiring: oxirida <code>a</code> = 9, <code>b</code> = 5 bo'lsin.</p>
             <p><b>Shart:</b> 5 va 9 raqamlarini boshqa yozmang. Uchinchi "yordamchi quti" kerak bo'ladi. Ikki stakandagi choy va sutni almashtirishni tasavvur qiling.</p>`,
      expect: "a = 9\nb = 5",
      starter: `let a = 5;\nlet b = 9;\n\n// shu yerda almashtiring\n\nconsole.log("a =", a);\nconsole.log("b =", b);\n`,
      vars: ["a", "b"],
      hint: `<p>Uchinchi stakan oling: <code>let c = a;</code> Endi <code>a</code> ning qiymati <code>c</code> da saqlandi, <code>a</code> ga boshqa narsa yozsa bo'ladi...</p>`,
      check(h){
        if (h.count(/\b5\b/) > 1 || h.count(/\b9\b/) > 1) return "5 va 9 raqamlarini qayta yozmang, faqat o'zgaruvchilar bilan ishlang.";
        if (h.v("a") !== 9 || h.v("b") !== 5) return `Hozir a = ${h.v("a")}, b = ${h.v("b")}. Kerak: a = 9, b = 5.`;
        if (!h.logHas("a = 9") || !h.logHas("b = 5")) return "Oxirgi ikki <code>console.log</code> qatorini o'chirmang.";
        return true;
      }
    },
    {
      id: "uvdebug",
      title: "Xatolarni tuzating",
      text: `<p>Bu kodda <b>3 ta xato</b> bor. Ularni toping va tuzating. <code>soni = soni + 1;</code> qatori qolishi kerak: xaridor yana bitta daftar oldi.</p>`,
      expect: "Daftar\nJami: 15000 so'm",
      starter: `let mahsulot = "Daftar";\nconst narx = 3000;\nconst soni = 4;\nsoni = soni + 1;\nconst jami = narx * soni;\nconsole.log(Mahsulot);\nconsole.log("Jami:", jami "so'm");\n`,
      vars: ["soni", "jami"],
      hint: `<p>Xato xabarini o'qing va qator raqamiga qarang. Uchta xato: vergul, <code>const</code>, katta harf.</p>`,
      check(h){
        if (h.v("soni") !== 5) return "<code>soni = soni + 1;</code> ishlashi kerak. <code>soni</code> qanday yaratilishi kerak?";
        if (!h.logHas("Daftar")) return "Mahsulot nomi chiqmadi.";
        if (!h.logHas("Jami: 15000 so'm")) return "Kutilgan qator: <code>Jami: 15000 so'm</code>.";
        return true;
      }
    }
  ]
};
