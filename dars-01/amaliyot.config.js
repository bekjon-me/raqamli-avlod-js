window.LAB = {
  mode: "amaliyot",
  storageKey: "rajs-d01-amaliyot-v1",
  pageTitle: "JS Laboratoriya · 1-dars",
  eyebrow: "1-dars · Amaliy mashg'ulot",
  title: "Konsol, console.log va o'zgaruvchilar",
  intro: "Kodni yozing, <b>▶ Ishga tushirish</b> tugmasini bosing (yoki <code>Ctrl + Enter</code>). Natija to'g'ri bo'lsa, masala yashil bo'ladi. Ishlaringiz shu brauzerda saqlanib qoladi.",
  tasks: [
    {
      id: "salom",
      title: "Salom, dunyo!",
      text: `<p>Dunyodagi har bir dasturchining birinchi dasturi. Konsolga aynan quyidagi matnni chiqaring.</p>
             <p>Esingizda bo'lsin: matn qo'shtirnoq ichida yoziladi, <code>console.log( )</code> esa uni chiqaradi.</p>`,
      expect: "Salom, dunyo!",
      starter: "// Birinchi dasturingizni shu yerga yozing\n",
      hint: `<p>Shunday ko'rinishda yoziladi: <code>console.log("matn");</code></p>`,
      solution: `console.log("Salom, dunyo!");`,
      success: "Siz rasman dasturchisiz! Birinchi dastur yozildi.",
      check(h){
        if (h.logHas("Salom, dunyo!")) return true;
        if (h.logLike("Salom, dunyo!")) return "Deyarli! Katta-kichik harf, vergul va undov belgisini tekshiring: <code>Salom, dunyo!</code>";
        return null;
      }
    },
    {
      id: "ozim",
      title: "O'zim haqimda",
      text: `<p>Uchta <code>console.log</code> yordamida o'zingiz haqingizda <b>3 ta qator</b> chiqaring:</p>
             <ol><li>ismingiz</li><li>yoshingiz</li><li>yashaydigan shahringiz</li></ol>`,
      expect: "Mening ismim Aziza\nMen 14 yoshdaman\nMen Qarshida yashayman",
      starter: "",
      hint: `<p>Har bir qator uchun alohida <code>console.log("...");</code> yozing. Har bir buyruq yangi qatordan boshlanadi.</p>`,
      solution: `console.log("Mening ismim Aziza");\nconsole.log("Men 14 yoshdaman");\nconsole.log("Men Qarshida yashayman");`,
      check(h){
        if (h.count(/console\.log\s*\(/) < 3) return "Kamida 3 ta <code>console.log</code> kerak.";
        if (h.logs.filter(Boolean).length < 3) return "Konsolda 3 ta qator chiqishi kerak.";
        return true;
      }
    },
    {
      id: "kalk",
      title: "Konsol kalkulyator",
      text: `<p>JavaScript hisoblashni biladi. Natijani o'zingiz hisoblamang — kompyuter hisoblasin! Quyidagilarni chiqaring:</p>
             <ul><li><code>125 * 8</code> — 125 ning 8 ga ko'paytmasi</li><li><code>1000 - 375</code></li><li><code>2 ** 10</code> — 2 ning 10-darajasi</li></ul>`,
      expect: "1000\n625\n1024",
      starter: "console.log(125 * 8);\n// qolgan ikkitasini o'zingiz yozing\n",
      hint: `<p>Qavs ichiga hisob-kitobning o'zini yozing, qo'shtirnoqsiz: <code>console.log(1000 - 375);</code> Qo'shtirnoq ichida yozsangiz, JS uni matn deb biladi va hisoblamaydi.</p>`,
      solution: `console.log(125 * 8);\nconsole.log(1000 - 375);\nconsole.log(2 ** 10);`,
      check(h){
        for (const n of ["1000", "625", "1024"]) if (!h.logHas(n)) return `<code>${n}</code> natijasi chiqmadi.`;
        if (!h.has(/1000\s*-\s*375/) || !h.has(/2\s*\*\*\s*10/)) return "Natijani qo'lda yozmang — hisobni JS bajarsin: <code>console.log(1000 - 375)</code>.";
        return true;
      },
      success: "JS konsoli — eng kuchli kalkulyator."
    },
    {
      id: "matnson",
      title: "Son yoki matn?",
      text: `<p>Avval kodni o'zgartirmasdan <b>ishga tushiring</b> va natijaga qarang. Nega ikkinchi va uchinchi qatorda <code>73</code> chiqdi?</p>
             <p>Keyin <b>oxirgi qatorni</b> shunday tuzatingki, u <code>10</code> chiqarsin.</p>`,
      expect: "10\n73\n73\n10",
      starter: `console.log(7 + 3);\nconsole.log("7" + "3");\nconsole.log("7" + 3);\n\n// Bu qator 73 chiqaryapti. Uni 10 chiqaradigan qiling:\nconsole.log("7" + "3");\n`,
      hint: `<p>Qo'shtirnoq ichidagi <code>"7"</code> — matn. Matnlar qo'shilmaydi, yopishtiriladi: <code>"7" + "3"</code> → <code>"73"</code>. Son bo'lishi uchun qo'shtirnoqlarni olib tashlang.</p>`,
      solution: `console.log(7 + 3);\nconsole.log("7" + "3");\nconsole.log("7" + 3);\n\nconsole.log(7 + 3);`,
      check(h){
        if (h.logs.length < 4) return "Birinchi uchta qatorni o'chirmang, faqat oxirgisini tuzating.";
        if (h.logs[1] !== "73" || h.logs[2] !== "73") return "Birinchi uchta qatorni o'zgartirmang — ular solishtirish uchun kerak.";
        if (h.logs[h.logs.length - 1] !== "10") return "Oxirgi qator hali <code>10</code> chiqarmayapti.";
        return true;
      },
      success: "Esda tuting: <code>\"5\" + 5</code> → <code>\"55\"</code>. Bu JS'dagi eng mashhur tuzoq."
    },
    {
      id: "izoh",
      title: "Izoh bilan o'chirish",
      text: `<p>Ikkinchi qator JavaScript emas, shuning uchun dastur xato beradi. Uni <b>o'chirmang</b>, balki <b>izohga aylantiring</b>, shunda kompyuter uni o'qimaydi.</p>`,
      expect: "Dastur boshlandi\nIshladi!",
      starter: `console.log("Dastur boshlandi");\nbu qatorni kompyuter tushunmaydi\nconsole.log("Ishladi!");\n`,
      hint: `<p>Qator boshiga <code>//</code> qo'ying. Shunda u odam uchun yozilgan izohga aylanadi.</p>`,
      solution: `console.log("Dastur boshlandi");\n// bu qatorni kompyuter tushunmaydi\nconsole.log("Ishladi!");`,
      check(h){
        if (!/bu qatorni kompyuter tushunmaydi/.test(h.raw)) return "Qatorni o'chirib yubordingiz. Uni qaytaring (Boshidan tugmasi) va izohga aylantiring.";
        if (!h.logHas("Ishladi!")) return "<code>Ishladi!</code> chiqishi kerak.";
        return true;
      }
    },
    {
      id: "ozgaruvchi",
      title: "Birinchi o'zgaruvchilar",
      text: `<p>Ikkita o'zgaruvchi yarating:</p>
             <ul><li><code>ism</code> — ichida ismingiz (matn)</li><li><code>yosh</code> — ichida yoshingiz (son, qo'shtirnoqsiz)</li></ul>
             <p>Keyin ularni <code>console.log</code> bilan chiqaring. Qiymatni qayta yozmang, o'zgaruvchi <b>nomini</b> bering.</p>`,
      expect: "Aziza\n14",
      starter: "let ism = \n",
      vars: ["ism", "yosh"],
      hint: `<p><code>let ism = "Aziza";</code> — matn qo'shtirnoqda. <code>let yosh = 14;</code> — son qo'shtirnoqsiz. Chiqarish: <code>console.log(ism);</code> — bu yerda qo'shtirnoq <b>yo'q</b>, chunki biz o'zgaruvchi nomini beryapmiz.</p>`,
      solution: `let ism = "Aziza";\nlet yosh = 14;\nconsole.log(ism);\nconsole.log(yosh);`,
      check(h){
        if (!h.def("ism")) return "<code>ism</code> nomli o'zgaruvchi topilmadi.";
        if (!h.def("yosh")) return "<code>yosh</code> nomli o'zgaruvchi topilmadi.";
        if (h.type("ism") !== "string" || !String(h.v("ism")).trim()) return "<code>ism</code> ichida matn bo'lishi kerak: <code>\"Aziza\"</code>.";
        if (h.type("yosh") !== "number") return "<code>yosh</code> son bo'lishi kerak — qo'shtirnoqsiz yozing: <code>let yosh = 14;</code>";
        if (!h.has(/console\.log\s*\(\s*ism\b/) || !h.has(/console\.log\s*\([^)]*\byosh\b/)) return "Qiymatni qo'lda yozmang, o'zgaruvchi nomini chiqaring: <code>console.log(ism)</code>.";
        return true;
      },
      success: "O'zgaruvchi — nomi bor quti. Nom orqali ichidagini olamiz."
    },
    {
      id: "yoshhisob",
      title: "Yoshni hisoblang",
      text: `<p>Uchta <code>const</code> o'zgaruvchi yarating:</p>
             <ul><li><code>tugilganYil</code> — tug'ilgan yilingiz</li><li><code>joriyYil</code> — 2026</li><li><code>yosh</code> — <code>joriyYil</code> dan <code>tugilganYil</code> ni ayirib hisoblang</li></ul>
             <p>Oxirida <code>yosh</code> ni chiqaring.</p>`,
      expect: "14",
      starter: "const tugilganYil = \n",
      vars: ["tugilganYil", "joriyYil", "yosh"],
      hint: `<p>Hisoblashda raqamlarni emas, o'zgaruvchi nomlarini ishlating: <code>const yosh = joriyYil - tugilganYil;</code></p>`,
      solution: `const tugilganYil = 2012;\nconst joriyYil = 2026;\nconst yosh = joriyYil - tugilganYil;\nconsole.log(yosh);`,
      check(h){
        for (const n of ["tugilganYil", "joriyYil", "yosh"]) if (!h.def(n)) return `<code>${n}</code> o'zgaruvchisi topilmadi. Nomini harfma-harf tekshiring (katta <code>Y</code> ham muhim).`;
        if (!h.has(/const\s+tugilganYil/) || !h.has(/const\s+joriyYil/) || !h.has(/const\s+yosh/)) return "Uchalasini ham <code>const</code> bilan yarating.";
        if (h.v("joriyYil") !== 2026) return "<code>joriyYil</code> 2026 bo'lishi kerak.";
        if (!h.has(/joriyYil\s*-\s*tugilganYil/)) return "Yoshni raqam bilan emas, formula bilan hisoblang: <code>joriyYil - tugilganYil</code>.";
        if (!h.logHas(h.v("yosh"))) return "<code>yosh</code> ni chiqarishni unutmang.";
        return true;
      }
    },
    {
      id: "ball",
      title: "Ball yig'ish",
      text: `<p>O'yinda <code>ball</code> 0 dan boshlanadi. Izohlar o'rniga ikki qator kod yozing:</p>
             <ol><li>ballga <b>10</b> qo'shing</li><li>yana <b>5</b> qo'shing</li></ol>
             <p><code>let ball = 0;</code> qatorini o'zgartirmang. Ballni oshirish uchun <code>ball = ball + ...</code> yozing.</p>`,
      expect: "Boshida: 0\nOxirida: 15",
      starter: `let ball = 0;\nconsole.log("Boshida:", ball);\n\n// 1) ballga 10 qo'shing\n\n// 2) yana 5 qo'shing\n\nconsole.log("Oxirida:", ball);\n`,
      vars: ["ball"],
      hint: `<p><code>ball = ball + 10;</code> — "eski ballni ol, 10 qo'sh, natijani yana <code>ball</code> qutisiga sol". Bu yerda <code>let</code> qayta yozilmaydi, chunki quti allaqachon bor.</p>`,
      solution: `let ball = 0;\nconsole.log("Boshida:", ball);\n\nball = ball + 10;\n\nball = ball + 5;\n\nconsole.log("Oxirida:", ball);`,
      check(h){
        if (!h.has(/let\s+ball\s*=\s*0\s*;?/)) return "<code>let ball = 0;</code> qatori o'zgarmasligi kerak.";
        if (h.count(/ball\s*(\+=|=\s*ball\s*\+)/) < 2) return "Ballni ikki marta oshiring: <code>ball = ball + 10;</code> va <code>ball = ball + 5;</code>";
        if (h.v("ball") !== 15) return `Oxirida ball 15 bo'lishi kerak, sizda ${h.v("ball")}.`;
        if (!h.logHas("Oxirida: 15")) return "Oxirgi <code>console.log</code> qatorini o'chirmang.";
        return true;
      },
      success: "<code>let</code> qiymati o'zgaradigan narsalar uchun: ball, soni, taymer."
    },
    {
      id: "debug",
      title: "Xatolarni tuzating",
      text: `<p>Bu kodda <b>3 ta xato</b> bor. Ishga tushiring, xato xabarini o'qing, tuzating, yana ishga tushiring. Shunday qilib hammasini toping.</p>
             <p>Sotuvchi olma sonini 3 dan 5 ga o'zgartirmoqchi edi, shuning uchun <code>soni = 5;</code> qatori qolishi kerak.</p>`,
      expect: "Mevalar olami\nJami: 60000 so'm",
      starter: `const dokon = "Mevalar olami";\nconst olmaNarxi = 12000;\nconst soni = 3;\nsoni = 5;\nconst jami = olmaNarxi * Soni;\nconsole.log(dokon);\nconsole.log("Jami:", jami, "so'm);\n`,
      vars: ["soni", "jami"],
      hint: `<ul><li>Qo'shtirnoq ochilgan bo'lsa, yopilishi kerak.</li><li><code>const</code> qiymati o'zgarmaydi. O'zgarishi kerak bo'lsa?</li><li><code>soni</code> va <code>Soni</code> bir xilmi?</li></ul>`,
      solution: `const dokon = "Mevalar olami";\nconst olmaNarxi = 12000;\nlet soni = 3;\nsoni = 5;\nconst jami = olmaNarxi * soni;\nconsole.log(dokon);\nconsole.log("Jami:", jami, "so'm");`,
      check(h){
        if (h.v("soni") !== 5) return "<code>soni = 5;</code> qatori ishlashi kerak. Buning uchun <code>soni</code> qanday yaratilishi kerak?";
        if (!h.logHas("Mevalar olami")) return "Do'kon nomi chiqmadi.";
        if (!h.logHas("Jami: 60000 so'm")) return "Kutilgan qator: <code>Jami: 60000 so'm</code>.";
        return true;
      },
      success: "Siz endi xato xabarlarini o'qiy olasiz. Bu dasturchining eng muhim ko'nikmasi."
    },
    {
      id: "chek",
      title: "Bonus: Do'kon cheki",
      text: `<p>Do'konda <b>2 ta non</b> va <b>3 ta sut</b> sotib oldingiz. Shunday o'zgaruvchilar yarating:</p>
             <ul><li><code>nonNarxi</code>, <code>nonSoni</code></li><li><code>sutNarxi</code>, <code>sutSoni</code></li><li><code>jami</code> — umumiy summa, formula bilan</li></ul>
             <p>Narxlarni o'zingiz tanlang. Chekni kamida 3 qator qilib chiqaring: non, sut va jami.</p>`,
      expect: "Non: 2 x 4000 = 8000\nSut: 3 x 11000 = 33000\nJami: 41000 so'm",
      starter: "",
      vars: ["nonNarxi", "nonSoni", "sutNarxi", "sutSoni", "jami"],
      hint: `<p><code>const jami = nonNarxi * nonSoni + sutNarxi * sutSoni;</code> Bir qatorda bir nechta narsa chiqarish uchun vergul ishlating: <code>console.log("Non:", nonSoni, "x", nonNarxi, "=", nonNarxi * nonSoni);</code></p>`,
      solution: `const nonNarxi = 4000;\nconst nonSoni = 2;\nconst sutNarxi = 11000;\nconst sutSoni = 3;\nconst jami = nonNarxi * nonSoni + sutNarxi * sutSoni;\n\nconsole.log("Non:", nonSoni, "x", nonNarxi, "=", nonNarxi * nonSoni);\nconsole.log("Sut:", sutSoni, "x", sutNarxi, "=", sutNarxi * sutSoni);\nconsole.log("Jami:", jami, "so'm");`,
      check(h){
        for (const n of ["nonNarxi", "nonSoni", "sutNarxi", "sutSoni", "jami"]) if (!h.def(n)) return `<code>${n}</code> o'zgaruvchisi topilmadi.`;
        if (h.v("nonSoni") !== 2 || h.v("sutSoni") !== 3) return "Non soni 2, sut soni 3 bo'lishi kerak.";
        const want = h.v("nonNarxi") * h.v("nonSoni") + h.v("sutNarxi") * h.v("sutSoni");
        if (h.v("jami") !== want) return `<code>jami</code> noto'g'ri: ${h.v("jami")}, bo'lishi kerak: ${want}.`;
        if (!/[a-zA-Z]/.test(h.code.split(/jami\s*=/)[1] || "")) return "<code>jami</code> ni raqamlar bilan emas, o'zgaruvchilar bilan hisoblang.";
        if (h.logs.length < 3) return "Chek kamida 3 qatordan iborat bo'lsin.";
        if (!h.logIncludes(want)) return "Chekda jami summa ko'rinmayapti.";
        return true;
      },
      success: "Zo'r! Siz haqiqiy hisob-kitob dasturini yozdingiz."
    }
  ]
};
