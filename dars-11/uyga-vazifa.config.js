window.LAB = {
  mode: "uyga-vazifa",
  storageKey: "rajs-d11-uv-v1",
  pageTitle: "JS Uyga vazifa · 11-dars",
  eyebrow: "11-dars · Uyga vazifa",
  title: "Massivlar asoslari",
  reportTitle: "JavaScript · 11-dars uyga vazifasi",
  intro: "Avval testni yeching (har bir savolga bitta urinish), keyin 6 ta masalani bajaring. Oxirida <b>Natija va yuborish</b> bo'limida natijani nusxalab, o'qituvchiga Telegram orqali yuboring.",
  quiz: [
    { q: "<code>const a = [\"x\", \"y\", \"z\"];</code> bo'lsa, <code>a[0]</code> nima?",
      options: ["<code>\"x\"</code>","<code>\"y\"</code>","<code>undefined</code>","<code>0</code>"], answer: 0,
      explain: "Indeks <b>0</b> dan boshlanadi, shuning uchun <code>a[0]</code> — birinchi element: <code>\"x\"</code>." },
    { q: "<code>const a = [5, 6, 7, 8];</code> bo'lsa, <code>a.length</code> nechaga teng?",
      options: ["3","5","8","4"], answer: 3,
      explain: "<code>length</code> — elementlar soni: 4 ta. Oxirgi indeks esa 3." },
    { q: "Bu kod nima chiqaradi?", code: "const a = [10, 20, 30];\nconsole.log(a[3]);",
      options: ["30","Xato xabari (xato to'xtatadi)","undefined","0"], answer: 2,
      explain: "3-javon yo'q (indekslar 0, 1, 2). JavaScript xato bermaydi, <code>undefined</code> qaytaradi." },
    { q: "Massivning <b>oxirgi</b> elementiga qaysi yozuv to'g'ri murojaat qiladi?",
      options: ["<code>a[a.length]</code>","<code>a[length - 1]</code>","<code>a[a.length - 1]</code>","<code>a[-1]</code>"], answer: 2,
      explain: "Oxirgi indeks — <code>length - 1</code>. <code>a[a.length]</code> bitta oshib ketadi (<code>undefined</code>)." },
    { q: "Bu kod nima chiqaradi?", code: "const a = [\"a\", \"b\"];\na.push(\"c\");\nconsole.log(a.length);",
      options: ["2","\"c\"","3","Xato"], answer: 2,
      explain: "<code>push</code> oxiriga qo'shdi. Endi <code>[\"a\", \"b\", \"c\"]</code>, <code>length</code> = 3. <code>const</code> massivning ichini o'zgartirish mumkin." },
    { q: "Bu kod nima chiqaradi?", code: "const a = [1, 2, 3];\nconsole.log(a.pop());",
      options: ["<code>3</code>","<code>[1, 2]</code>","<code>2</code>","<code>1</code>"], answer: 0,
      explain: "<code>pop</code> oxirgi elementni olib tashlaydi va uni <b>qaytaradi</b>: <code>3</code>." },
    { q: "Qaysi metod massivning <b>boshiga</b> element qo'shadi?",
      options: ["<code>push</code>","<code>shift</code>","<code>pop</code>","<code>unshift</code>"], answer: 3,
      explain: "<code>unshift</code> — boshiga qo'shadi. <code>shift</code> esa boshidan olib tashlaydi." },
    { q: "Bu kod nima chiqaradi?", code: "const a = [\"olma\", \"anor\"];\nconsole.log(a.indexOf(\"nok\"));",
      options: ["0","undefined","false","-1"], answer: 3,
      explain: "<code>indexOf</code> topolmasa <code>-1</code> qaytaradi (<code>0</code> haqiqiy javon bo'lgani uchun)." },
    { q: "Bu kod nima chiqaradi?", code: "const a = [3, 4];\nconst x = a.push(5);\nconsole.log(x);",
      options: ["<code>3</code>","<code>5</code>","<code>[3, 4, 5]</code>","<code>undefined</code>"], answer: 0,
      explain: "<code>push</code> massivning <b>yangi uzunligini</b> qaytaradi: 3 ta element. <code>x</code> massiv emas, son." },
    { q: "Bu kod nima qiladi?", code: "const a = [1, 2];\na = [1, 2, 3];",
      options: ["<code>a</code> ni 3 elementli qiladi","<code>TypeError</code>: <code>const</code> ni qayta tayinlab bo'lmaydi","Hech narsa o'zgarmaydi","<code>a</code> ga 3 qo'shadi"], answer: 1,
      explain: "<code>const</code> o'zgaruvchiga yangi qiymat berib bo'lmaydi. Lekin <code>a.push(3)</code> ishlardi, chunki bu ichini o'zgartirish." }
  ],
  tasks: [
    {
      id: "xato-yigindi",
      title: "Xatoni top: NaN",
      text: `<p>Kod narxlar yig'indisini hisoblashi kerak, lekin <code>NaN</code> chiqyapti. Tuzating. Oxirida <code>9000</code> chiqsin:</p>
             <pre>9000</pre>`,
      expect: "9000",
      starter: `const narxlar = [2000, 3000, 4000];\nlet jami = 0;\nfor (let i = 0; i <= narxlar.length; i++) {\n  jami += narxlar[i];\n}\nconsole.log(jami);\n`,
      hint: `<p>3 ta element, indekslari 0, 1, 2. Sikl oxirgi qadamda <code>narxlar[3]</code> ni qo'shyapti. <code>undefined</code> ga son qo'shsangiz <code>NaN</code> chiqadi.</p>`,
      check(h){
        if (h.logs.includes("NaN")) return "Hali <code>NaN</code> chiqyapti. Sikl bitta ortiqcha qadam qilyapti.";
        if (h.logs.join(",") !== "9000") return "Kutilgan chiqish: <code>9000</code>.";
        return true;
      }
    },
    {
      id: "xato-oxirgi",
      title: "Xatoni top: oxirgi element",
      text: `<p>Kod oxirgi o'quvchini chiqarishi kerak, lekin <code>undefined</code> chiqyapti. Tuzating:</p>
             <pre>Zilola</pre>`,
      expect: "Zilola",
      starter: `const sinf = ["Ali", "Vali", "Madina", "Zilola"];\nconsole.log(sinf[sinf.length]);\n`,
      hint: `<p>4 ta o'quvchi: indekslari 0, 1, 2, 3. Oxirgisining indeksi <code>length</code> dan nechta kam?</p>`,
      check(h){
        if (h.logs.join(",") !== "Zilola") return "Kutilgan chiqish: <code>Zilola</code>. Oxirgi element indeksi: <code>length - 1</code>.";
        return true;
      }
    },
    {
      id: "fanlar",
      title: "Dars jadvali",
      text: `<p><code>fanlar</code> massivi tayyor. Unga oxiriga <code>"Fizika"</code> qo'shing, boshiga esa <code>"Matematika"</code> qo'shing. Keyin massivdagi fanlar sonini chiqaring:</p>
             <pre>4</pre>`,
      expect: "4",
      starter: `const fanlar = ["Ona tili", "Tarix"];\n`,
      vars: ["JSON.stringify(fanlar)"],
      hint: `<p>Oxiriga: <code>push</code>, boshiga: <code>unshift</code>. Oxirida <code>fanlar.length</code> ni chiqaring.</p>`,
      check(h){
        if (h.v("JSON.stringify(fanlar)") !== '["Matematika","Ona tili","Tarix","Fizika"]') return "Massiv <code>[\"Matematika\", \"Ona tili\", \"Tarix\", \"Fizika\"]</code> bo'lishi kerak. Qaysi biri boshiga, qaysi biri oxiriga qo'shiladi?";
        if (h.logs.join(",") !== "4") return "Oxirida <code>fanlar.length</code> ni chiqaring: <code>4</code>.";
        return true;
      }
    },
    {
      id: "ortacha",
      title: "O'rtacha baho",
      text: `<p><code>ortacha(arr)</code> arrow funksiyasini yozing: massivdagi sonlarning <b>o'rtachasini</b> (yig'indi ÷ soni) qaytarsin. Sikl ishlating. Keyin <code>ortacha([5, 4, 3, 4])</code> ni chiqaring:</p>
             <pre>4</pre>`,
      expect: "4",
      starter: ``,
      vars: ["ortacha([5, 4, 3, 4])", "ortacha([10])", "ortacha([2, 3])", "ortacha([0, 0, 6])"],
      hint: `<p>Avval <code>let jami = 0;</code>, sikl bilan hamma sonni qo'shing. Oxirida <code>return jami / arr.length;</code></p>`,
      check(h){
        if (!h.has(/=>/)) return "Arrow funksiya yozing.";
        if (h.v("ortacha([5, 4, 3, 4])") !== 4 || h.v("ortacha([10])") !== 10 || h.v("ortacha([2, 3])") !== 2.5 || h.v("ortacha([0, 0, 6])") !== 2) return "<code>ortacha([5, 4, 3, 4])</code> = 4, <code>ortacha([2, 3])</code> = 2.5 bo'lishi kerak. Natijani <b>qaytaryapsizmi</b>?";
        if (h.logs.join(",") !== "4") return "Oxirida <code>ortacha([5, 4, 3, 4])</code> ni chiqaring: <code>4</code>.";
        return true;
      }
    },
    {
      id: "necha",
      title: "Necha marta uchraydi?",
      text: `<p><code>necha(arr, x)</code> arrow funksiyasini yozing: <code>x</code> massivda <b>necha marta</b> uchrashini qaytarsin. Keyin <code>necha([2, 5, 2, 7, 2], 2)</code> ni chiqaring:</p>
             <pre>3</pre>`,
      expect: "3",
      starter: ``,
      vars: ["necha([2, 5, 2, 7, 2], 2)", "necha([1, 2, 3], 9)", "necha([], 1)", "necha(['a', 'b', 'a'], 'a')"],
      hint: `<p>Hisoblagich <code>let soni = 0;</code>. Sikl bilan har bir elementni <code>x</code> ga tenglang (<code>===</code>), teng bo'lsa <code>soni++</code>. Oxirida <code>return soni;</code></p>`,
      check(h){
        if (!h.has(/=>/)) return "Arrow funksiya yozing.";
        if (h.v("necha([2, 5, 2, 7, 2], 2)") !== 3 || h.v("necha([1, 2, 3], 9)") !== 0 || h.v("necha([], 1)") !== 0 || h.v("necha(['a', 'b', 'a'], 'a')") !== 2) return "<code>necha([2, 5, 2, 7, 2], 2)</code> = 3, <code>necha([1, 2, 3], 9)</code> = 0 bo'lishi kerak.";
        if (h.logs.join(",") !== "3") return "Oxirida <code>necha([2, 5, 2, 7, 2], 2)</code> ni chiqaring: <code>3</code>.";
        return true;
      }
    },
    {
      id: "teskari",
      title: "Teskari massiv",
      text: `<p><code>teskari(arr)</code> arrow funksiyasini yozing: <b>yangi</b> massiv qaytarsin, unda elementlar teskari tartibda bo'lsin (<code>reverse</code> ishlatmang). Masalan, <code>[1, 2, 3]</code> → <code>[3, 2, 1]</code>. Keyin <code>teskari([1, 2, 3])[0]</code> ni chiqaring:</p>
             <pre>3</pre>`,
      expect: "3",
      starter: ``,
      vars: ["JSON.stringify(teskari([1, 2, 3]))", "JSON.stringify(teskari(['a', 'b']))", "JSON.stringify(teskari([]))", "JSON.stringify(teskari([7]))"],
      hint: `<p>Bo'sh massiv oling: <code>const natija = [];</code>. Eski massivni aylanib chiqib, har bir elementni <code>natija.unshift(...)</code> bilan <b>boshiga</b> qo'shing. Oxirida <code>return natija;</code></p>`,
      check(h){
        if (!h.has(/=>/)) return "Arrow funksiya yozing.";
        if (h.has(/reverse/)) return "<code>reverse</code> ishlatmang: o'zingiz sikl yozing.";
        if (h.v("JSON.stringify(teskari([1, 2, 3]))") !== "[3,2,1]" || h.v("JSON.stringify(teskari(['a', 'b']))") !== '["b","a"]') return "<code>teskari([1, 2, 3])</code> = <code>[3, 2, 1]</code> bo'lishi kerak. Natijani <b>qaytaryapsizmi</b>?";
        if (h.v("JSON.stringify(teskari([]))") !== "[]" || h.v("JSON.stringify(teskari([7]))") !== "[7]") return "Bo'sh massiv <code>[]</code> va bitta elementli <code>[7]</code> ham to'g'ri ishlashi kerak.";
        if (h.logs.join(",") !== "3") return "Oxirida <code>teskari([1, 2, 3])[0]</code> ni chiqaring: <code>3</code>.";
        return true;
      }
    }
  ]
};
