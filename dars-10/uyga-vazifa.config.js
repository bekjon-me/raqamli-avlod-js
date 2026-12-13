window.LAB = {
  mode: "uyga-vazifa",
  storageKey: "rajs-d10-uv-v1",
  pageTitle: "JS Uyga vazifa · 10-dars",
  eyebrow: "10-dars · Uyga vazifa",
  title: "Arrow funksiyalar va scope",
  reportTitle: "JavaScript · 10-dars uyga vazifasi",
  intro: "Avval testni yeching (har bir savolga bitta urinish), keyin 6 ta masalani bajaring. Oxirida <b>Natija va yuborish</b> bo'limida natijani nusxalab, o'qituvchiga Telegram orqali yuboring.",
  quiz: [
    { q: "<code>const f = n =&gt; n * 3;</code> bo'lsa, <code>f(4)</code> nechaga teng?",
      options: ["12","undefined","7","Xato"], answer: 0,
      explain: "<code>{}</code> yo'q, shuning uchun <code>n * 3</code> o'zi qaytadi: <code>4 * 3 = 12</code>." },
    { q: "Bu kod nima chiqaradi?", code: "const f = n => { n * 3; };\nconsole.log(f(4));",
      options: ["12","3","Xato xabari","undefined"], answer: 3,
      explain: "<code>{}</code> yozildi, lekin <code>return</code> yo'q. Funksiya <code>undefined</code> qaytaradi." },
    { q: "Qaysi yozuv to'g'ri (ikki parametr)?",
      options: ["<code>const q = a, b =&gt; a + b;</code>","<code>const q = (a, b) =&gt; a + b;</code>","<code>const q = a b =&gt; a + b;</code>","<code>const q = (a; b) =&gt; a + b;</code>"], answer: 1,
      explain: "Ikki va undan ko'p parametr bo'lsa, qavs shart: <code>(a, b)</code>." },
    { q: "Qaysi arrow funksiya nol parametrli va to'g'ri yozilgan?",
      options: ["<code>const s = =&gt; \"Salom\";</code>","<code>const s = \"Salom\" =&gt; ();</code>","<code>const s = () =&gt; \"Salom\";</code>","<code>const s = ( =&gt; \"Salom\");</code>"], answer: 2,
      explain: "Parametr bo'lmasa ham bo'sh qavs <code>()</code> yoziladi." },
    { q: "Bu kod nima chiqaradi?", code: "function f() {\n  let x = 10;\n}\nf();\nconsole.log(x);",
      options: ["10","undefined","ReferenceError: x is not defined","0"], answer: 2,
      explain: "<code>x</code> funksiya ichida yaratilgan (lokal). Tashqarida u yo'q — xato." },
    { q: "Bu kod nima chiqaradi?", code: "let n = 1;\nfunction f() {\n  let n = 2;\n}\nf();\nconsole.log(n);",
      options: ["2","1","undefined","Xato"], answer: 1,
      explain: "Funksiya ichidagi <code>n</code> — alohida, yangi o'zgaruvchi. Tashqaridagi <code>n</code> o'zgarmadi: <code>1</code>." },
    { q: "Bu kod nima chiqaradi?", code: "let s = 0;\nconst oshir = () => { s = s + 5; };\noshir();\noshir();\nconsole.log(s);",
      options: ["5","0","Xato","10"], answer: 3,
      explain: "Funksiya ichida <code>let</code> yo'q, demak u global <code>s</code> ni o'zgartiradi. Ikki chaqiruv: <code>0 + 5 + 5 = 10</code>." },
    { q: "Bu kod nima chiqaradi?", code: "if (true) {\n  let a = 7;\n}\nconsole.log(a);",
      options: ["7","undefined","ReferenceError: a is not defined","true"], answer: 2,
      explain: "<code>if</code> ning <code>{ }</code> i ham scope yaratadi. <code>let a</code> faqat shu blok ichida yashaydi." },
    { q: "<code>const f = (x = 5) =&gt; x * 2;</code> bo'lsa, <code>f()</code> nechaga teng?",
      options: ["NaN","undefined","5","10"], answer: 3,
      explain: "Argument berilmadi, shuning uchun <code>x = 5</code> (default). <code>5 * 2 = 10</code>." },
    { q: "<code>const narx = (summa, foiz = 10) =&gt; summa - summa * foiz / 100;</code> bo'lsa, <code>narx(200, 50)</code> nechaga teng?",
      options: ["180","100","20","150"], answer: 1,
      explain: "Foiz berildi (50), default ishlamaydi. <code>200 - 200 * 50 / 100 = 100</code>." }
  ],
  tasks: [
    {
      id: "xato-top",
      title: "Xatoni top va tuzat",
      text: `<p><code>ikkilantir(6)</code> <code>12</code> qaytarishi kerak, lekin <code>undefined</code> qaytaryapti. Tuzating. Oxirida <code>12</code> chiqsin:</p>`,
      expect: "12",
      starter: `const ikkilantir = (son) => {\n  son * 2;\n};\nconsole.log(ikkilantir(6));\n`,
      vars: ["ikkilantir(6)", "ikkilantir(0)", "ikkilantir(-4)"],
      hint: `<p><code>{}</code> yozilganda yashirin <code>return</code> o'chadi. Nimani qo'shish yoki nimani olib tashlash kerak?</p>`,
      check(h){
        if (h.v("ikkilantir(6)") !== 12 || h.v("ikkilantir(0)") !== 0 || h.v("ikkilantir(-4)") !== -8) return "<code>ikkilantir(6)</code> = 12 va <code>ikkilantir(-4)</code> = -8 <b>qaytarishi</b> kerak.";
        if (h.logs.join(",") !== "12") return "Kutilgan chiqish: <code>12</code>.";
        return true;
      }
    },
    {
      id: "arrowga",
      title: "Arrow'ga o'gir: to'rtburchak yuzi",
      text: `<p>Funksiyani arrow ko'rinishida qayta yozing (<code>function</code> so'zi qolmasin). Keyin <code>yuza(5, 3)</code> ni chiqaring:</p>
             <pre>15</pre>`,
      expect: "15",
      starter: `function yuza(en, boy) {\n  return en * boy;\n}\n`,
      vars: ["yuza(5, 3)", "yuza(10, 10)", "yuza(7, 0)"],
      hint: `<p>Ikki parametr — qavs shart: <code>(en, boy) =&gt; en * boy</code>.</p>`,
      check(h){
        if (h.has(/\bfunction\b/)) return "<code>function</code> so'zi qolmasin.";
        if (!h.has(/=>/)) return "Arrow funksiya (<code>=&gt;</code>) yozing.";
        if (h.v("yuza(5, 3)") !== 15 || h.v("yuza(10, 10)") !== 100 || h.v("yuza(7, 0)") !== 0) return "<code>yuza(5, 3)</code> = 15, <code>yuza(10, 10)</code> = 100 bo'lishi kerak.";
        if (h.logs.join(",") !== "15") return "Oxirida <code>yuza(5, 3)</code> ni chiqaring: <code>15</code>.";
        return true;
      }
    },
    {
      id: "scope-tuzat",
      title: "Scope xatosini tuzat",
      text: `<p>Bu kod xato beradi, chunki <code>narx</code> funksiya ichida yaratilgan. Tuzating, oxirida <code>9000</code> chiqsin:</p>
             <pre>9000</pre>`,
      expect: "9000",
      starter: `const chegirmali = (summa) => {\n  let narx = summa - summa * 10 / 100;\n};\nchegirmali(10000);\nconsole.log(narx);\n`,
      vars: ["chegirmali(10000)", "chegirmali(500)"],
      hint: `<p>Lokal o'zgaruvchi tashqariga chiqolmaydi. Funksiya natijani qanday "uzatadi"?</p>`,
      check(h){
        if (h.v("chegirmali(10000)") !== 9000 || h.v("chegirmali(500)") !== 450) return "<code>chegirmali(10000)</code> = 9000 va <code>chegirmali(500)</code> = 450 <b>qaytarishi</b> kerak.";
        if (h.logs.join(",") !== "9000") return "Kutilgan chiqish: <code>9000</code>.";
        return true;
      }
    },
    {
      id: "default",
      title: "Default bilan manzil",
      text: `<p><code>xabar(ism, shahar)</code> arrow funksiyasini yozing: <code>"Ali Toshkentda yashaydi."</code> matnini <b>qaytarsin</b>. <code>shahar</code> berilmasa, <code>"Toshkent"</code> bo'lsin (default). Chiqaring:</p>
             <pre>Madina Samarqandda yashaydi.\nAli Toshkentda yashaydi.</pre>
             <p>Birinchi qator: <code>xabar("Madina", "Samarqand")</code>, ikkinchisi: <code>xabar("Ali")</code>. (Shahar nomiga <code>-da</code> qo'shing.)</p>`,
      expect: "Madina Samarqandda yashaydi.\nAli Toshkentda yashaydi.",
      starter: ``,
      vars: ["xabar('Vali', 'Buxoro')", "xabar('Vali')"],
      hint: `<p><code>(ism, shahar = "Toshkent") =&gt; ism + " " + shahar + "da yashaydi."</code></p>`,
      check(h){
        if (!h.has(/=>/)) return "Arrow funksiya yozing.";
        if (h.v("xabar('Vali', 'Buxoro')") !== "Vali Buxoroda yashaydi.") return "<code>xabar(\"Vali\", \"Buxoro\")</code> = <code>Vali Buxoroda yashaydi.</code> bo'lishi kerak. Natijani <b>qaytaring</b>.";
        if (h.v("xabar('Vali')") !== "Vali Toshkentda yashaydi.") return "<code>shahar</code> berilmasa, <code>Toshkent</code> bo'lishi kerak (default parametr).";
        if (h.logs.join("|") !== "Madina Samarqandda yashaydi.|Ali Toshkentda yashaydi.") return "Chiqish: <code>Madina Samarqandda yashaydi.</code> va <code>Ali Toshkentda yashaydi.</code>";
        return true;
      }
    },
    {
      id: "toifa",
      title: "Yosh toifasi",
      text: `<p><code>toifa(yosh)</code> arrow funksiyasini yozing (<code>{}</code> va <code>return</code> bilan):</p>
             <ul><li>12 va undan kichik — <code>"bola"</code></li><li>13 dan 17 gacha — <code>"o'smir"</code></li><li>18 va katta — <code>"katta"</code></li></ul>
             <p>Keyin <code>toifa(14)</code> ni chiqaring:</p>
             <pre>o'smir</pre>`,
      expect: "o'smir",
      starter: ``,
      vars: ["toifa(5)", "toifa(12)", "toifa(13)", "toifa(17)", "toifa(18)", "toifa(40)"],
      hint: `<p><code>if</code> ichida <code>return</code> ishlatasiz. Avval <code>yosh &lt;= 12</code>, keyin <code>yosh &lt;= 17</code>, oxirida <code>return "katta"</code>. Chegaralarga (12, 13, 17, 18) e'tibor bering.</p>`,
      check(h){
        if (!h.has(/=>/)) return "Arrow funksiya yozing.";
        const t = [[5,"bola"],[12,"bola"],[13,"o'smir"],[17,"o'smir"],[18,"katta"],[40,"katta"]];
        for (const [y, k] of t) if (h.v("toifa(" + y + ")") !== k) return "<code>toifa(" + y + ")</code> = <code>" + k + "</code> bo'lishi kerak.";
        if (h.logs.join(",") !== "o'smir") return "Oxirida <code>toifa(14)</code> ni chiqaring: <code>o'smir</code>.";
        return true;
      }
    },
    {
      id: "hisoblagich",
      title: "Global sanagich",
      text: `<p><code>sanoq</code> global o'zgaruvchi, boshida <code>0</code>. <code>bosish</code> arrow funksiyasini yozing: har chaqirilganda <code>sanoq</code> ni <b>1 ga oshirsin</b> va yangi qiymatni <b>qaytarsin</b>. Uni 4 marta chaqiring, har safar natijani <code>console.log</code> bilan chiqaring:</p>
             <pre>1\n2\n3\n4</pre>`,
      expect: "1\n2\n3\n4",
      starter: `let sanoq = 0;\n`,
      vars: ["sanoq"],
      hint: `<p>Funksiya ichida: <code>sanoq++;</code> keyin <code>return sanoq;</code>. Ichkarida <code>let sanoq</code> yozmang.</p>`,
      check(h){
        if (!h.has(/=>/)) return "<code>bosish</code> ni arrow funksiya qilib yozing.";
        if (!h.has(/bosish/)) return "<code>bosish</code> nomli funksiya yozing.";
        if (h.logs.join(",") !== "1,2,3,4") return "Chiqish: <code>1</code>, <code>2</code>, <code>3</code>, <code>4</code> (har biri alohida qatorda). Funksiya yangi qiymatni qaytarishi va siz uni chiqarishingiz kerak.";
        if (h.v("sanoq") !== 4) return "Oxirida global <code>sanoq</code> = 4 bo'lishi kerak. Funksiya ichida yangi <code>let sanoq</code> yaratmadingizmi?";
        return true;
      }
    }
  ]
};
