window.LAB = {
  mode: "amaliyot",
  storageKey: "rajs-d09-amaliyot-v1",
  pageTitle: "JS Laboratoriya · 9-dars",
  eyebrow: "9-dars · Amaliy mashg'ulot",
  title: "Funksiyalar: e'lon qilish, parametr, return",
  intro: "Kodni yozing, <b>▶ Ishga tushirish</b> tugmasini bosing (yoki <code>Ctrl + Enter</code>). Natija to'g'ri bo'lsa, masala yashil bo'ladi. Ishlaringiz shu brauzerda saqlanib qoladi.",
  tasks: [
    {
      id: "chaqir",
      title: "Funksiyani chaqir",
      text: `<p>Funksiya tayyor, lekin u hali ishlamayapti (faqat e'lon qilingan). Uni <b>3 marta chaqiring</b>. Chiqishi kerak:</p>
             <pre>Salom, Raqamli Avlod!\nSalom, Raqamli Avlod!\nSalom, Raqamli Avlod!</pre>`,
      expect: "Salom, Raqamli Avlod!\nSalom, Raqamli Avlod!\nSalom, Raqamli Avlod!",
      starter: `function salom() {\n  console.log("Salom, Raqamli Avlod!");\n}\n// shu yerdan pastga chaqiring\n`,
      hint: `<p>Funksiyani chaqirish uchun nomidan keyin qavs yoziladi: <code>salom();</code>. Uch marta — uch qator.</p>`,
      solution: `function salom() {\n  console.log("Salom, Raqamli Avlod!");\n}\nsalom();\nsalom();\nsalom();`,
      check(h){
        if (!h.has(/function\s+salom\s*\(\s*\)/)) return "<code>salom</code> funksiyasini o'chirmang.";
        if (h.logs.length !== 3) return "3 qator kutilgan edi, " + h.logs.length + " ta chiqdi. <code>salom()</code> ni qavs bilan 3 marta yozing.";
        if (h.logs.some(l => l !== "Salom, Raqamli Avlod!")) return "Har qator: <code>Salom, Raqamli Avlod!</code>.";
        return true;
      },
      success: "Funksiya bir marta yozildi, uch marta ishladi. Retsept bitta — osh uchta!"
    },
    {
      id: "parametr",
      title: "Ism bilan salom",
      text: `<p>Funksiya endi <b>parametr</b> oladi. Uni 3 ta ism bilan chaqiring: <code>"Aziz"</code>, <code>"Madina"</code>, <code>"Sardor"</code>:</p>
             <pre>Salom, Aziz!\nSalom, Madina!\nSalom, Sardor!</pre>`,
      expect: "Salom, Aziz!\nSalom, Madina!\nSalom, Sardor!",
      starter: `function salom(ism) {\n  console.log("Salom, " + ism + "!");\n}\n// shu yerdan pastga chaqiring\n`,
      hint: `<p>Qavs ichiga argumentni yozing: <code>salom("Aziz");</code></p>`,
      solution: `function salom(ism) {\n  console.log("Salom, " + ism + "!");\n}\nsalom("Aziz");\nsalom("Madina");\nsalom("Sardor");`,
      check(h){
        const k = ["Salom, Aziz!","Salom, Madina!","Salom, Sardor!"];
        if (h.logs.length !== 3) return "3 qator kutilgan edi, " + h.logs.length + " ta chiqdi.";
        for (let n = 0; n < 3; n++) if (h.logs[n] !== k[n]) return (n+1) + "-qator: <code>" + k[n] + "</code> kutilgan edi.";
        return true;
      },
      success: "<code>ism</code> — parametr, <code>\"Aziz\"</code> — argument. Har chaqirishda parametr boshqa qiymat oladi."
    },
    {
      id: "ikkilantir",
      title: "O'z funksiyangiz: ikkilantir",
      text: `<p><code>ikkilantir</code> nomli funksiya yozing: u bitta <code>son</code> oladi va uning <b>ikki barobarini ekranga chiqaradi</b>. Keyin uni <code>4</code> va <code>10</code> bilan chaqiring:</p>
             <pre>8\n20</pre>`,
      expect: "8\n20",
      starter: ``,
      hint: `<p><code>function ikkilantir(son) { console.log(son * 2); }</code> — keyin <code>ikkilantir(4);</code> va <code>ikkilantir(10);</code></p>`,
      solution: `function ikkilantir(son) {\n  console.log(son * 2);\n}\nikkilantir(4);\nikkilantir(10);`,
      check(h){
        if (!h.has(/function\s+ikkilantir\s*\(/)) return "<code>function ikkilantir(...)</code> yozing.";
        if (h.logs.join(",") !== "8,20") return "Kutilgan: <code>8</code> va <code>20</code> (har biri alohida qatorda). Funksiyani <code>4</code> va <code>10</code> bilan chaqirdingizmi?";
        return true;
      },
      success: "Birinchi o'z funksiyangiz! Endi uni xohlagan songa ishlata olasiz."
    },
    {
      id: "kvadrat",
      title: "return: kvadrat",
      text: `<p><code>kvadrat(son)</code> funksiyasini yozing. U ekranga chiqarmasin, natijani <b>qaytarsin</b> (<code>return</code>). Keyin <code>kvadrat(9)</code> ni chiqaring:</p>
             <pre>81</pre>`,
      expect: "81",
      starter: ``,
      vars: ["kvadrat(7)", "kvadrat(12)", "kvadrat(-3)"],
      hint: `<p><code>function kvadrat(son) { return son * son; }</code>. Chiqarish: <code>console.log(kvadrat(9));</code></p>`,
      solution: `function kvadrat(son) {\n  return son * son;\n}\nconsole.log(kvadrat(9));`,
      check(h){
        if (!h.has(/function\s+kvadrat\s*\(/)) return "<code>function kvadrat(...)</code> yozing.";
        if (h.v("kvadrat(7)") !== 49) return "<code>kvadrat(7)</code> 49 qaytarishi kerak. <code>return</code> yozdingizmi (<code>console.log</code> emas)?";
        if (h.v("kvadrat(12)") !== 144 || h.v("kvadrat(-3)") !== 9) return "<code>kvadrat(12)</code> = 144, <code>kvadrat(-3)</code> = 9 bo'lishi kerak.";
        if (h.logs.join(",") !== "81") return "Oxirida <code>kvadrat(9)</code> ni chiqaring: <code>81</code>.";
        return true;
      },
      success: "<code>return</code> natijani qaytardi. <code>kvadrat(9)</code> o'rnida <code>81</code> turibdi."
    },
    {
      id: "juftmi",
      title: "Juftmi?",
      text: `<p><code>juftmi(n)</code> funksiyasini yozing: son juft bo'lsa <code>true</code>, toq bo'lsa <code>false</code> <b>qaytarsin</b>. Keyin <code>juftmi(10)</code> ni chiqaring:</p>
             <pre>true</pre>`,
      expect: "true",
      starter: ``,
      vars: ["juftmi(4)", "juftmi(7)", "juftmi(0)"],
      hint: `<p>Juft son — <code>n % 2 === 0</code>. Bu ifoda o'zi <code>true</code>/<code>false</code>: <code>return n % 2 === 0;</code></p>`,
      solution: `function juftmi(n) {\n  return n % 2 === 0;\n}\nconsole.log(juftmi(10));`,
      check(h){
        if (!h.has(/function\s+juftmi\s*\(/)) return "<code>function juftmi(...)</code> yozing.";
        if (h.v("juftmi(4)") !== true) return "<code>juftmi(4)</code> <code>true</code> qaytarishi kerak.";
        if (h.v("juftmi(7)") !== false) return "<code>juftmi(7)</code> <code>false</code> qaytarishi kerak.";
        if (h.v("juftmi(0)") !== true) return "<code>juftmi(0)</code> ham <code>true</code> (0 juft son).";
        if (h.logs.join(",") !== "true") return "Oxirida <code>juftmi(10)</code> ni chiqaring: <code>true</code>.";
        return true;
      },
      success: "Funksiya <code>true</code>/<code>false</code> ham qaytara oladi. Savol beruvchi funksiyalar shunday yoziladi."
    },
    {
      id: "chegirma",
      title: "Do'kon: chegirma",
      text: `<p><code>chegirma(narx, foiz)</code> funksiyasini yozing: chegirmadan keyingi narxni <b>qaytarsin</b>. Masalan, <code>200000</code> so'm va <code>10</code>% → <code>180000</code>. Keyin <code>chegirma(120000, 25)</code> ni chiqaring:</p>
             <pre>90000</pre>`,
      expect: "90000",
      starter: ``,
      vars: ["chegirma(200000, 10)", "chegirma(50000, 20)", "chegirma(100, 0)"],
      hint: `<p>Chegirma miqdori: <code>narx * foiz / 100</code>. Qaytariladigan narx: <code>narx - narx * foiz / 100</code>.</p>`,
      solution: `function chegirma(narx, foiz) {\n  return narx - narx * foiz / 100;\n}\nconsole.log(chegirma(120000, 25));`,
      check(h){
        if (!h.has(/function\s+chegirma\s*\(/)) return "<code>function chegirma(narx, foiz)</code> yozing.";
        if (h.v("chegirma(200000, 10)") !== 180000) return "<code>chegirma(200000, 10)</code> = 180000 bo'lishi kerak. <code>return</code> ishlatdingizmi?";
        if (h.v("chegirma(50000, 20)") !== 40000 || h.v("chegirma(100, 0)") !== 100) return "<code>chegirma(50000, 20)</code> = 40000 va <code>chegirma(100, 0)</code> = 100 bo'lishi kerak.";
        if (h.logs.join(",") !== "90000") return "Oxirida <code>chegirma(120000, 25)</code> ni chiqaring: <code>90000</code>.";
        return true;
      },
      success: "Ikki parametrli funksiya. Argumentlar tartibi parametrlar tartibi bilan bir xil bo'lishi muhim edi."
    },
    {
      id: "xato-top",
      title: "Xatoni top va tuzat",
      text: `<p>Bu kod <code>12</code> chiqarishi kerak (<code>ayirish(10, 4)</code> = 6, ikkilantirilsa 12). Lekin <code>NaN</code> chiqyapti. Xatoni toping:</p>
             <pre>12</pre>`,
      expect: "12",
      starter: `function ayirish(a, b) {\n  console.log(a - b);\n}\nlet natija = ayirish(10, 4);\nconsole.log(natija * 2);\n`,
      vars: ["ayirish(10, 4)"],
      hint: `<p><code>ayirish</code> natijani ekranga chiqaryapti, lekin <b>qaytarmayapti</b>. <code>natija</code> — <code>undefined</code>. Qaysi so'z kerak?</p>`,
      solution: `function ayirish(a, b) {\n  return a - b;\n}\nlet natija = ayirish(10, 4);\nconsole.log(natija * 2);`,
      check(h){
        if (h.v("ayirish(10, 4)") !== 6) return "<code>ayirish(10, 4)</code> 6 <b>qaytarishi</b> kerak. <code>console.log</code> o'rniga nima yozish kerak?";
        if (h.logs.length !== 1 || h.logs[0] !== "12") return "Faqat bitta qator kutilgan: <code>12</code>. Funksiya ichida <code>console.log</code> qolmasin.";
        return true;
      },
      success: "<code>console.log</code> ko'rsatadi, <code>return</code> qaytaradi. Eng ko'p uchraydigan funksiya xatosini topdingiz!"
    },
    {
      id: "katta",
      title: "Kattasini top",
      text: `<p><code>katta(a, b)</code> funksiyasini yozing: ikki sondan <b>kattasini qaytarsin</b>. Keyin <code>katta(14, 27)</code> ni chiqaring:</p>
             <pre>27</pre>`,
      expect: "27",
      starter: ``,
      vars: ["katta(3, 8)", "katta(9, 2)", "katta(5, 5)", "katta(-1, -7)"],
      hint: `<p><code>if (a &gt; b) { return a; }</code> — keyin oddiy <code>return b;</code>. Yoki <code>a &gt; b ? a : b</code>.</p>`,
      solution: `function katta(a, b) {\n  if (a > b) {\n    return a;\n  }\n  return b;\n}\nconsole.log(katta(14, 27));`,
      check(h){
        if (!h.has(/function\s+katta\s*\(/)) return "<code>function katta(a, b)</code> yozing.";
        if (h.v("katta(3, 8)") !== 8) return "<code>katta(3, 8)</code> = 8 bo'lishi kerak.";
        if (h.v("katta(9, 2)") !== 9) return "<code>katta(9, 2)</code> = 9 bo'lishi kerak.";
        if (h.v("katta(5, 5)") !== 5 || h.v("katta(-1, -7)") !== -1) return "<code>katta(5, 5)</code> = 5 va <code>katta(-1, -7)</code> = -1 bo'lishi kerak.";
        if (h.logs.join(",") !== "27") return "Oxirida <code>katta(14, 27)</code> ni chiqaring: <code>27</code>.";
        return true;
      },
      success: "<code>return</code> funksiyani tugatadi, shuning uchun <code>else</code> kerak bo'lmadi."
    },
    {
      id: "bonus-yigindi",
      title: "Bonus: 1 dan n gacha yig'indi",
      text: `<p><code>yigindi(n)</code> funksiyasini yozing: <code>1 + 2 + ... + n</code> ni sikl bilan hisoblab <b>qaytarsin</b>. Masalan, <code>yigindi(10)</code> = 55. Keyin <code>yigindi(100)</code> ni chiqaring:</p>
             <pre>5050</pre>`,
      expect: "5050",
      starter: ``,
      vars: ["yigindi(10)", "yigindi(1)", "yigindi(5)"],
      hint: `<p>Funksiya ichida: <code>let jami = 0;</code>, <code>for</code> sikli bilan qo'shing, <b>sikldan keyin</b> <code>return jami;</code>. (<code>return</code> sikl ichida bo'lsa, funksiya birinchi aylanishdayoq tugaydi!)</p>`,
      solution: `function yigindi(n) {\n  let jami = 0;\n  for (let i = 1; i <= n; i++) {\n    jami = jami + i;\n  }\n  return jami;\n}\nconsole.log(yigindi(100));`,
      check(h){
        if (!h.has(/function\s+yigindi\s*\(/)) return "<code>function yigindi(n)</code> yozing.";
        if (!h.has(/\bfor\s*\(|\bwhile\s*\(/)) return "Sikl ishlating.";
        if (h.v("yigindi(10)") !== 55) return "<code>yigindi(10)</code> = 55 bo'lishi kerak. <code>return</code> sikldan <b>keyin</b> turibdimi?";
        if (h.v("yigindi(1)") !== 1 || h.v("yigindi(5)") !== 15) return "<code>yigindi(1)</code> = 1 va <code>yigindi(5)</code> = 15 bo'lishi kerak.";
        if (h.logs.join(",") !== "5050") return "Oxirida <code>yigindi(100)</code> ni chiqaring: <code>5050</code>.";
        return true;
      },
      success: "Sikl + funksiya! Gauss 5050 ni 10 yoshida shunday topgan ekan — siz esa bir qatorda."
    }
  ]
};
