window.LAB = {
  mode: "amaliyot",
  storageKey: "rajs-d10-amaliyot-v1",
  pageTitle: "JS Laboratoriya · 10-dars",
  eyebrow: "10-dars · Amaliy mashg'ulot",
  title: "Arrow funksiyalar va scope",
  intro: "Kodni yozing, <b>▶ Ishga tushirish</b> tugmasini bosing (yoki <code>Ctrl + Enter</code>). Natija to'g'ri bo'lsa, masala yashil bo'ladi. Ishlaringiz shu brauzerda saqlanib qoladi.",
  tasks: [
    {
      id: "chaqir",
      title: "Arrow funksiyani chaqir",
      text: `<p>Arrow funksiya tayyor. Uni <code>"Aziz"</code> va <code>"Madina"</code> bilan chaqiring. Chiqishi kerak:</p>
             <pre>Salom, Aziz!\nSalom, Madina!</pre>`,
      expect: "Salom, Aziz!\nSalom, Madina!",
      starter: `const salom = (ism) => {\n  console.log("Salom, " + ism + "!");\n};\n// shu yerdan pastga chaqiring\n`,
      hint: `<p>Arrow funksiya ham oddiy funksiya kabi chaqiriladi: <code>salom("Aziz");</code></p>`,
      solution: `const salom = (ism) => {\n  console.log("Salom, " + ism + "!");\n};\nsalom("Aziz");\nsalom("Madina");`,
      check(h){
        if (!h.has(/=>/)) return "Arrow funksiya (<code>=&gt;</code>) o'chib ketmasin.";
        if (h.logs.length !== 2) return "2 qator kutilgan edi, " + h.logs.length + " ta chiqdi.";
        if (h.logs[0] !== "Salom, Aziz!" || h.logs[1] !== "Salom, Madina!") return "Kutilgan: <code>Salom, Aziz!</code> va <code>Salom, Madina!</code>.";
        return true;
      },
      success: "Arrow funksiya chaqirilishi oddiy funksiyadan farq qilmaydi. Farq faqat yozilishida."
    },
    {
      id: "arrowga-ogir",
      title: "Arrow'ga o'gir: kvadrat",
      text: `<p>Pastdagi funksiyani <b>arrow</b> ko'rinishida qayta yozing: <code>function</code> so'zi qolmasin. Keyin <code>kvadrat(8)</code> ni chiqaring:</p>
             <pre>64</pre>`,
      expect: "64",
      starter: `function kvadrat(son) {\n  return son * son;\n}\n`,
      vars: ["kvadrat(5)", "kvadrat(-3)"],
      hint: `<p><code>const kvadrat = (son) =&gt; son * son;</code> — <code>{}</code> yozmasangiz, <code>return</code> ham kerak emas.</p>`,
      solution: `const kvadrat = (son) => son * son;\nconsole.log(kvadrat(8));`,
      check(h){
        if (h.has(/\bfunction\b/)) return "<code>function</code> so'zi qolmasin: arrow (<code>=&gt;</code>) ishlating.";
        if (!h.has(/=>/)) return "Arrow funksiya yozing: <code>const kvadrat = (son) =&gt; ...</code>";
        if (h.v("kvadrat(5)") !== 25 || h.v("kvadrat(-3)") !== 9) return "<code>kvadrat(5)</code> = 25 va <code>kvadrat(-3)</code> = 9 bo'lishi kerak.";
        if (h.logs.join(",") !== "64") return "Oxirida <code>kvadrat(8)</code> ni chiqaring: <code>64</code>.";
        return true;
      },
      success: "To'rt qator bir qatorga aylandi. Yashirin <code>return</code> ishladi."
    },
    {
      id: "yarmi",
      title: "Yarmi",
      text: `<p><code>yarmi</code> nomli arrow funksiya yozing: bitta son oladi va uning <b>yarmini qaytaradi</b>. Keyin <code>yarmi(50)</code> ni chiqaring:</p>
             <pre>25</pre>`,
      expect: "25",
      starter: ``,
      vars: ["yarmi(10)", "yarmi(7)", "yarmi(0)"],
      hint: `<p><code>const yarmi = son =&gt; son / 2;</code> Bitta parametr bo'lsa, qavs shart emas.</p>`,
      solution: `const yarmi = son => son / 2;\nconsole.log(yarmi(50));`,
      check(h){
        if (!h.has(/=>/)) return "Arrow funksiya (<code>=&gt;</code>) yozing.";
        if (h.v("yarmi(10)") !== 5 || h.v("yarmi(7)") !== 3.5 || h.v("yarmi(0)") !== 0) return "<code>yarmi(10)</code> = 5, <code>yarmi(7)</code> = 3.5 bo'lishi kerak. Natijani <b>qaytaryapsizmi</b>?";
        if (h.logs.join(",") !== "25") return "Oxirida <code>yarmi(50)</code> ni chiqaring: <code>25</code>.";
        return true;
      },
      success: "Bitta parametr — qavs ixtiyoriy. Qisqa va tushunarli!"
    },
    {
      id: "chipta",
      title: "Chiptalar narxi",
      text: `<p><code>jamiNarx(narx, soni)</code> arrow funksiyasini yozing: bitta chipta narxi va chipta sonini ko'paytirib <b>qaytarsin</b>. Keyin <code>jamiNarx(15000, 4)</code> ni chiqaring:</p>
             <pre>60000</pre>`,
      expect: "60000",
      starter: ``,
      vars: ["jamiNarx(20000, 2)", "jamiNarx(5000, 0)", "jamiNarx(1, 1)"],
      hint: `<p>Ikki parametr — qavs shart: <code>(narx, soni) =&gt; narx * soni</code></p>`,
      solution: `const jamiNarx = (narx, soni) => narx * soni;\nconsole.log(jamiNarx(15000, 4));`,
      check(h){
        if (!h.has(/=>/)) return "Arrow funksiya (<code>=&gt;</code>) yozing.";
        if (h.v("jamiNarx(20000, 2)") !== 40000 || h.v("jamiNarx(5000, 0)") !== 0 || h.v("jamiNarx(1, 1)") !== 1) return "<code>jamiNarx(20000, 2)</code> = 40000 bo'lishi kerak.";
        if (h.logs.join(",") !== "60000") return "Oxirida <code>jamiNarx(15000, 4)</code> ni chiqaring: <code>60000</code>.";
        return true;
      },
      success: "Ikki parametr — qavs shart. Endi qavs qoidasini bilasiz."
    },
    {
      id: "xato-braces",
      title: "Xatoni top: {} bor, return yo'q",
      text: `<p>Kod <code>27</code> chiqarishi kerak, lekin <code>undefined</code> chiqyapti. Funksiya tanasi <code>{}</code> ichida — nima yetishmayapti? Tuzating:</p>
             <pre>27</pre>`,
      expect: "27",
      starter: `const kub = (x) => {\n  x * x * x;\n};\nconsole.log(kub(3));\n`,
      vars: ["kub(3)", "kub(2)"],
      hint: `<p><code>{}</code> yozilganda yashirin <code>return</code> o'chadi. Yo <code>return</code> yozing, yo <code>{}</code> ni olib tashlang.</p>`,
      solution: `const kub = (x) => {\n  return x * x * x;\n};\nconsole.log(kub(3));`,
      check(h){
        if (h.v("kub(3)") !== 27 || h.v("kub(2)") !== 8) return "<code>kub(3)</code> = 27 va <code>kub(2)</code> = 8 <b>qaytarishi</b> kerak.";
        if (h.logs.join(",") !== "27") return "Kutilgan chiqish: <code>27</code>.";
        return true;
      },
      success: "Eng ko'p uchraydigan arrow xatosini topdingiz: <code>{}</code> bor — <code>return</code> ham bo'lsin."
    },
    {
      id: "xato-scope",
      title: "Xatoni top: scope",
      text: `<p><code>jami</code> funksiya ichida yaratilgan, tashqarida ko'rinmaydi, shuning uchun xato chiqyapti. Kodni shunday tuzatingki, oxirida <code>7</code> chiqsin:</p>
             <pre>7</pre>`,
      expect: "7",
      starter: `const hisobla = (a, b) => {\n  let jami = a + b;\n};\nhisobla(3, 4);\nconsole.log(jami);\n`,
      vars: ["hisobla(3, 4)", "hisobla(10, 5)"],
      hint: `<p>Lokal o'zgaruvchi tashqariga chiqolmaydi, lekin funksiya natijani <b>qaytara</b> oladi. Natijani <code>console.log</code> ga qanday olib chiqasiz?</p>`,
      solution: `const hisobla = (a, b) => {\n  let jami = a + b;\n  return jami;\n};\nconsole.log(hisobla(3, 4));`,
      check(h){
        if (h.v("hisobla(3, 4)") !== 7 || h.v("hisobla(10, 5)") !== 15) return "<code>hisobla(3, 4)</code> = 7 <b>qaytarishi</b> kerak. Natijani <code>return</code> bilan chiqaring.";
        if (h.logs.join(",") !== "7") return "Kutilgan chiqish: <code>7</code>.";
        return true;
      },
      success: "Lokal o'zgaruvchi xonada qoladi. Natijani tashqariga <code>return</code> olib chiqadi."
    },
    {
      id: "hisoblagich",
      title: "Global hisoblagich",
      text: `<p><code>ball</code> global o'zgaruvchi (hovli). <code>ballQosh</code> arrow funksiyasini yozing: u har chaqirilganda <code>ball</code> ni <b>1 ga oshirsin</b>. Uni 3 marta chaqiring va <code>ball</code> ni chiqaring:</p>
             <pre>3</pre>`,
      expect: "3",
      starter: `let ball = 0;\n// ballQosh ni shu yerda yozing\n`,
      vars: ["ball"],
      hint: `<p>Funksiya ichida <code>let</code> yozmang: tashqaridagi <code>ball</code> ni o'zgartirmoqchisiz. <code>const ballQosh = () =&gt; { ball++; };</code></p>`,
      solution: `let ball = 0;\nconst ballQosh = () => {\n  ball++;\n};\nballQosh();\nballQosh();\nballQosh();\nconsole.log(ball);`,
      check(h){
        if (!h.has(/=>/)) return "<code>ballQosh</code> ni arrow funksiya qilib yozing.";
        if (h.v("ball") !== 3) return "Oxirida <code>ball</code> = 3 bo'lishi kerak. Funksiya ichida <code>let ball</code> yozmadingizmi? U yangi, alohida o'zgaruvchi yaratadi.";
        if (h.logs.join(",") !== "3") return "Oxirida <code>console.log(ball)</code> ni yozing: <code>3</code>.";
        return true;
      },
      success: "Funksiya ichidan global o'zgaruvchini o'zgartirdingiz. Derazadan hovlidagi narsaga tegdingiz!"
    },
    {
      id: "default",
      title: "Default parametr",
      text: `<p><code>salom</code> arrow funksiyasini yozing: ism berilsa — <code>"Salom, Ali!"</code>, berilmasa — <code>"Salom, do'st!"</code> <b>qaytarsin</b>. Default parametrdan foydalaning. Ikkalasini ham chiqaring (avval ismli, keyin ismsiz):</p>
             <pre>Salom, Ali!\nSalom, do'st!</pre>`,
      expect: "Salom, Ali!\nSalom, do'st!",
      starter: ``,
      vars: ["salom('Vali')", "salom()"],
      hint: `<p><code>const salom = (ism = "do'st") =&gt; "Salom, " + ism + "!";</code></p>`,
      solution: `const salom = (ism = "do'st") => "Salom, " + ism + "!";\nconsole.log(salom("Ali"));\nconsole.log(salom());`,
      check(h){
        if (!h.has(/=>/)) return "Arrow funksiya yozing.";
        if (h.v("salom('Vali')") !== "Salom, Vali!") return "<code>salom(\"Vali\")</code> = <code>Salom, Vali!</code> bo'lishi kerak. Natijani <b>qaytaring</b>.";
        if (h.v("salom()") !== "Salom, do'st!") return "Ism berilmasa: <code>Salom, do'st!</code> chiqishi kerak. Parametrga default qiymat bering: <code>(ism = \"do'st\")</code>.";
        if (h.logs.join("|") !== "Salom, Ali!|Salom, do'st!") return "Chiqish: <code>Salom, Ali!</code> va <code>Salom, do'st!</code> (alohida qatorlarda).";
        return true;
      },
      success: "Default parametr ishladi. Berilmasa — o'z qiymatingiz, berilsa — berilgani."
    },
    {
      id: "bonus-tolov",
      title: "Bonus: do'kon to'lovi",
      text: `<p><code>tolov(narx, soni, chegirma)</code> arrow funksiyasini yozing. <code>narx × soni</code> dan <code>chegirma</code> foizini ayirib <b>qaytarsin</b>. Default qiymatlar: <code>soni = 1</code>, <code>chegirma = 0</code>. Chiqaring:</p>
             <pre>tolov(10000)        → 10000\ntolov(10000, 3)     → 30000\ntolov(10000, 3, 10) → 27000</pre>
             <p>Uchalasini ketma-ket <code>console.log</code> bilan chiqaring.</p>`,
      expect: "10000\n30000\n27000",
      starter: ``,
      vars: ["tolov(5000)", "tolov(5000, 2)", "tolov(200, 5, 50)", "tolov(100, 1, 100)"],
      hint: `<p>Avval jami: <code>narx * soni</code>. Keyin undan <code>chegirma</code> foizini ayiring. Default'lar: <code>(narx, soni = 1, chegirma = 0)</code>.</p>`,
      solution: `const tolov = (narx, soni = 1, chegirma = 0) => narx * soni - narx * soni * chegirma / 100;\nconsole.log(tolov(10000));\nconsole.log(tolov(10000, 3));\nconsole.log(tolov(10000, 3, 10));`,
      check(h){
        if (!h.has(/=>/)) return "Arrow funksiya yozing.";
        if (h.v("tolov(5000)") !== 5000) return "<code>tolov(5000)</code> = 5000 bo'lishi kerak. <code>soni</code> berilmasa 1 bo'lsin.";
        if (h.v("tolov(5000, 2)") !== 10000) return "<code>tolov(5000, 2)</code> = 10000 bo'lishi kerak. <code>chegirma</code> berilmasa 0 bo'lsin.";
        if (h.v("tolov(200, 5, 50)") !== 500 || h.v("tolov(100, 1, 100)") !== 0) return "<code>tolov(200, 5, 50)</code> = 500 bo'lishi kerak.";
        if (h.logs.join(",") !== "10000,30000,27000") return "Chiqish: <code>10000</code>, <code>30000</code>, <code>27000</code> (har biri alohida qatorda).";
        return true;
      },
      success: "Uchta parametr, ikkitasi default bilan. Siz endi haqiqiy do'kon kassasini yozdingiz!"
    }
  ]
};
