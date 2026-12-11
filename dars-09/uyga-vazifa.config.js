window.LAB = {
  mode: "uyga-vazifa",
  storageKey: "rajs-d09-uv-v1",
  pageTitle: "JS Uyga vazifa · 9-dars",
  eyebrow: "9-dars · Uyga vazifa",
  title: "Funksiyalar: e'lon qilish, parametr, return",
  reportTitle: "JavaScript · 9-dars uyga vazifasi",
  intro: "Avval testni yeching (har bir savolga bitta urinish), keyin 6 ta masalani bajaring. Oxirida <b>Natija va yuborish</b> bo'limida natijani nusxalab, o'qituvchiga Telegram orqali yuboring.",
  quiz: [
    { q: "Bu kod nima chiqaradi?", code: "function salom() {\n  console.log(\"Salom\");\n}",
      options: ["Salom","Xato","undefined","Hech narsa: funksiya chaqirilmagan"], answer: 3,
      explain: "Funksiya faqat <b>e'lon qilingan</b>. Ishlashi uchun <code>salom()</code> deb chaqirish kerak." },
    { q: "Bu kod nechta qator chiqaradi?", code: "function salom() {\n  console.log(\"Salom\");\n}\nsalom();\nsalom();\nsalom;",
      options: ["3","2","1","0"], answer: 1,
      explain: "Oxirgi qatorda qavs yo'q, u funksiyani chaqirmaydi. Faqat ikki chaqiruv ishlaydi: 2 qator." },
    { q: "<code>qoshish(3, 4)</code> chaqiruvida <code>3</code> va <code>4</code> nima deb ataladi?",
      options: ["argumentlar","parametrlar","funksiya nomlari","o'zgaruvchilar"], answer: 0,
      explain: "Chaqirishda berilgan qiymatlar — <b>argument</b>. E'londagi nomlar (<code>a, b</code>) — parametr." },
    { q: "Bu kod nima chiqaradi?", code: "function kv(x) {\n  return x * x;\n}\nconsole.log(kv(6));",
      options: ["12","6","undefined","36"], answer: 3,
      explain: "<code>kv(6)</code> o'rnida <code>6 * 6 = 36</code> qaytadi." },
    { q: "Bu kod nima chiqaradi?", code: "function ikki(x) {\n  console.log(x * 2);\n}\nlet r = ikki(4);\nconsole.log(r);",
      options: ["8 va undefined","8 va 8","undefined va 8","faqat 8"], answer: 0,
      explain: "Funksiya ichida <code>8</code> chiqadi. Lekin <code>return</code> yo'q, shuning uchun <code>r</code> — <code>undefined</code>." },
    { q: "Bu kod nima chiqaradi?", code: "function f() {\n  return 1;\n  console.log(\"A\");\n}\nconsole.log(f());",
      options: ["A va 1","A","1","1 va A"], answer: 2,
      explain: "<code>return</code> funksiyani tugatadi. <code>console.log(\"A\")</code> ga navbat yetmaydi. Faqat <code>1</code>." },
    { q: "<code>console.log(kvadrat)</code> (qavssiz) nima qiladi?",
      options: ["Funksiyani ishga tushiradi","Xato beradi","Funksiyaning o'zini chiqaradi, natijani emas","0 chiqaradi"], answer: 2,
      explain: "Qavs yo'q — funksiya chaqirilmaydi. <code>kvadrat</code> funksiyaning o'zi, <code>kvadrat(5)</code> — natija." },
    { q: "Bu kod nima chiqaradi?", code: "function qosh(a, b) {\n  return a + b;\n}\nconsole.log(qosh(5));",
      options: ["5","undefined","Xato xabari","NaN"], answer: 3,
      explain: "<code>b</code> berilmadi — u <code>undefined</code>. <code>5 + undefined</code> = <code>NaN</code>. Xato xabari chiqmaydi." },
    { q: "Bu kod nima chiqaradi?", code: "function ayir(a, b) {\n  return a - b;\n}\nconsole.log(ayir(2, 10));",
      options: ["-8","8","12","NaN"], answer: 0,
      explain: "Birinchi argument <code>a = 2</code>, ikkinchisi <code>b = 10</code>. <code>2 - 10 = -8</code>. Tartib muhim." },
    { q: "Qaysi funksiya natijani o'zgaruvchiga saqlashga yaroqli?",
      options: ["<code>function f(x) { console.log(x + 1); }</code>","<code>function f(x) { x + 1; }</code>","<code>function f(x) { return x + 1; }</code>","<code>function f(x) { console.log(x); return; }</code>"], answer: 2,
      explain: "Faqat <code>return x + 1</code> qiymatni qaytaradi. Boshqalari <code>undefined</code> qaytaradi." }
  ],
  tasks: [
    {
      id: "xato-top",
      title: "Xatoni top va tuzat",
      text: `<p><code>kub(3)</code> <code>27</code> qaytarishi kerak, lekin <code>undefined</code> qaytaryapti. Xatoni toping va tuzating. Oxirida <code>27</code> chiqsin:</p>`,
      expect: "27",
      starter: `function kub(x) {\n  x * x * x;\n}\nconsole.log(kub(3));\n`,
      vars: ["kub(3)", "kub(2)"],
      hint: `<p>Funksiya hisoblayapti, lekin natijani hech kimga bermayapti. Qaysi so'z natijani qaytaradi?</p>`,
      check(h){
        if (h.v("kub(3)") !== 27 || h.v("kub(2)") !== 8) return "<code>kub(3)</code> = 27 va <code>kub(2)</code> = 8 <b>qaytarishi</b> kerak. Natijani qaytaradigan so'z yetishmayapti.";
        if (h.logs.join(",") !== "27") return "Kutilgan chiqish: <code>27</code>.";
        return true;
      }
    },
    {
      id: "yuza",
      title: "To'rtburchak yuzi",
      text: `<p><code>tortburchakYuzi(en, boy)</code> funksiyasini yozing: yuzani <b>qaytarsin</b>. Keyin <code>tortburchakYuzi(5, 3)</code> ni chiqaring:</p>
             <pre>15</pre>`,
      expect: "15",
      starter: ``,
      vars: ["tortburchakYuzi(5, 3)", "tortburchakYuzi(10, 10)", "tortburchakYuzi(7, 0)"],
      hint: `<p>Yuza = eni × bo'yi. <code>return en * boy;</code></p>`,
      check(h){
        if (!h.has(/function\s+tortburchakYuzi\s*\(/)) return "<code>function tortburchakYuzi(en, boy)</code> yozing.";
        if (h.v("tortburchakYuzi(5, 3)") !== 15 || h.v("tortburchakYuzi(10, 10)") !== 100 || h.v("tortburchakYuzi(7, 0)") !== 0) return "<code>tortburchakYuzi(5, 3)</code> = 15, <code>(10, 10)</code> = 100, <code>(7, 0)</code> = 0 bo'lishi kerak. <code>return</code> ishlatdingizmi?";
        if (h.logs.join(",") !== "15") return "Oxirida <code>tortburchakYuzi(5, 3)</code> ni chiqaring: <code>15</code>.";
        return true;
      }
    },
    {
      id: "eng-katta",
      title: "Uchtadan kattasi",
      text: `<p><code>engKatta(a, b, c)</code> funksiyasini yozing: uch sondan <b>eng kattasini qaytarsin</b>. Keyin <code>engKatta(4, 19, 7)</code> ni chiqaring:</p>
             <pre>19</pre>`,
      expect: "19",
      starter: ``,
      vars: ["engKatta(4, 19, 7)", "engKatta(30, 2, 5)", "engKatta(1, 2, 3)", "engKatta(6, 6, 6)", "engKatta(-5, -2, -9)"],
      hint: `<p>Avval <code>let eng = a;</code>. Keyin: <code>if (b &gt; eng) { eng = b; }</code>, <code>c</code> uchun ham shunday. Oxirida <code>return eng;</code></p>`,
      check(h){
        if (!h.has(/function\s+engKatta\s*\(/)) return "<code>function engKatta(a, b, c)</code> yozing.";
        const t = [["engKatta(4, 19, 7)",19],["engKatta(30, 2, 5)",30],["engKatta(1, 2, 3)",3],["engKatta(6, 6, 6)",6],["engKatta(-5, -2, -9)",-2]];
        for (const [e, k] of t) if (h.v(e) !== k) return "<code>" + e + "</code> = " + k + " bo'lishi kerak.";
        if (h.logs.join(",") !== "19") return "Oxirida <code>engKatta(4, 19, 7)</code> ni chiqaring: <code>19</code>.";
        return true;
      }
    },
    {
      id: "fahrenheit",
      title: "Selsiydan Farangeytga",
      text: `<p><code>fahrenheit(c)</code> funksiyasini yozing: Selsiy darajasini Farangeytga <b>aylantirib qaytarsin</b>. Formula: <code>c * 9 / 5 + 32</code>. Keyin <code>fahrenheit(20)</code> ni chiqaring:</p>
             <pre>68</pre>`,
      expect: "68",
      starter: ``,
      vars: ["fahrenheit(0)", "fahrenheit(100)", "fahrenheit(20)"],
      hint: `<p><code>return c * 9 / 5 + 32;</code>. <code>fahrenheit(0)</code> 32 bo'lishi kerak.</p>`,
      check(h){
        if (!h.has(/function\s+fahrenheit\s*\(/)) return "<code>function fahrenheit(c)</code> yozing.";
        if (h.v("fahrenheit(0)") !== 32 || h.v("fahrenheit(100)") !== 212 || h.v("fahrenheit(20)") !== 68) return "<code>fahrenheit(0)</code> = 32, <code>fahrenheit(100)</code> = 212, <code>fahrenheit(20)</code> = 68 bo'lishi kerak.";
        if (h.logs.join(",") !== "68") return "Oxirida <code>fahrenheit(20)</code> ni chiqaring: <code>68</code>.";
        return true;
      }
    },
    {
      id: "faktorial",
      title: "Faktorial",
      text: `<p><code>faktorial(n)</code> funksiyasini yozing: <code>1 × 2 × ... × n</code> ni sikl bilan hisoblab <b>qaytarsin</b>. Masalan, <code>faktorial(5)</code> = 120. <code>faktorial(1)</code> = 1. Keyin <code>faktorial(6)</code> ni chiqaring:</p>
             <pre>720</pre>`,
      expect: "720",
      starter: ``,
      vars: ["faktorial(5)", "faktorial(1)", "faktorial(3)", "faktorial(0)"],
      hint: `<p>Yig'indi kabi, lekin <code>let natija = 1;</code> dan boshlang va <code>*</code> bilan ko'paytiring. <code>return</code> sikldan keyin.</p>`,
      check(h){
        if (!h.has(/function\s+faktorial\s*\(/)) return "<code>function faktorial(n)</code> yozing.";
        if (!h.has(/\bfor\s*\(|\bwhile\s*\(/)) return "Sikl ishlating.";
        if (h.v("faktorial(5)") !== 120 || h.v("faktorial(3)") !== 6) return "<code>faktorial(5)</code> = 120 va <code>faktorial(3)</code> = 6 bo'lishi kerak. Boshlang'ich qiymat <code>1</code> ekanini unutmang.";
        if (h.v("faktorial(1)") !== 1 || h.v("faktorial(0)") !== 1) return "<code>faktorial(1)</code> = 1 va <code>faktorial(0)</code> = 1 bo'lishi kerak.";
        if (h.logs.join(",") !== "720") return "Oxirida <code>faktorial(6)</code> ni chiqaring: <code>720</code>.";
        return true;
      }
    },
    {
      id: "chipta",
      title: "Kino chiptasi narxi",
      text: `<p><code>chiptaNarxi(yosh)</code> funksiyasini yozing (narxni <b>qaytarsin</b>):</p>
             <ul><li>6 yoshgacha (6 ham) — <code>0</code> so'm</li><li>7 dan 16 gacha — <code>20000</code> so'm</li><li>17 va katta — <code>40000</code> so'm</li></ul>
             <p>Keyin <code>chiptaNarxi(13)</code> ni chiqaring:</p>
             <pre>20000</pre>`,
      expect: "20000",
      starter: ``,
      vars: ["chiptaNarxi(5)", "chiptaNarxi(6)", "chiptaNarxi(7)", "chiptaNarxi(16)", "chiptaNarxi(17)", "chiptaNarxi(40)"],
      hint: `<p><code>if (yosh &lt;= 6) { return 0; }</code>, keyin <code>if (yosh &lt;= 16) { return 20000; }</code>, oxirida <code>return 40000;</code>. Chegaralarga (6, 7, 16, 17) e'tibor bering.</p>`,
      check(h){
        if (!h.has(/function\s+chiptaNarxi\s*\(/)) return "<code>function chiptaNarxi(yosh)</code> yozing.";
        const t = [[5,0],[6,0],[7,20000],[16,20000],[17,40000],[40,40000]];
        for (const [y, k] of t) if (h.v("chiptaNarxi(" + y + ")") !== k) return "<code>chiptaNarxi(" + y + ")</code> = " + k + " bo'lishi kerak.";
        if (h.logs.join(",") !== "20000") return "Oxirida <code>chiptaNarxi(13)</code> ni chiqaring: <code>20000</code>.";
        return true;
      }
    }
  ]
};
