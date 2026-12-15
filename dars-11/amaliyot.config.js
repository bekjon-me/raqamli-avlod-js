window.LAB = {
  mode: "amaliyot",
  storageKey: "rajs-d11-amaliyot-v1",
  pageTitle: "JS Laboratoriya · 11-dars",
  eyebrow: "11-dars · Amaliy mashg'ulot",
  title: "Massivlar asoslari",
  intro: "Kodni yozing, <b>▶ Ishga tushirish</b> tugmasini bosing (yoki <code>Ctrl + Enter</code>). Natija to'g'ri bo'lsa, masala yashil bo'ladi. Ishlaringiz shu brauzerda saqlanib qoladi.",
  tasks: [
    {
      id: "birinchi-oxirgi",
      title: "Birinchi va oxirgi",
      text: `<p>Meva massivi tayyor. Birinchi va oxirgi elementini chiqaring. Chiqishi kerak:</p>
             <pre>olma\nuzum</pre>`,
      expect: "olma\nuzum",
      starter: `const mevalar = ["olma", "anor", "uzum"];\n// shu yerdan pastga yozing\n`,
      hint: `<p>Birinchi javon raqami <code>0</code>. Oxirgisi: <code>mevalar[2]</code>. Har birini alohida <code>console.log</code> bilan chiqaring.</p>`,
      solution: `const mevalar = ["olma", "anor", "uzum"];\nconsole.log(mevalar[0]);\nconsole.log(mevalar[2]);`,
      check(h){
        if (h.logs.length !== 2) return "2 qator kutilgan edi, " + h.logs.length + " ta chiqdi.";
        if (h.logs[0] !== "olma") return "Birinchi qator <code>olma</code> bo'lishi kerak. Sanash <b>0</b> dan boshlanishini unutmang.";
        if (h.logs[1] !== "uzum") return "Ikkinchi qator <code>uzum</code> bo'lishi kerak. Oxirgi element indeksi nechta?";
        return true;
      },
      success: "Indeks 0 dan boshlanadi. Bu massivlarning eng muhim qoidasi!"
    },
    {
      id: "almashtir",
      title: "Javonni almashtir",
      text: `<p><code>sinf</code> massivida <code>"Vali"</code> o'rniga <code>"Zilola"</code> bo'lsin (massivning o'zini o'zgartiring). Keyin <code>sinf[1]</code> ni chiqaring:</p>
             <pre>Zilola</pre>`,
      expect: "Zilola",
      starter: `const sinf = ["Ali", "Vali", "Madina"];\n`,
      vars: ["JSON.stringify(sinf)"],
      hint: `<p><code>sinf[1] = "Zilola";</code> — 1-javondagi narsani almashtiradi. <code>const</code> massivning ichini o'zgartirish mumkin.</p>`,
      solution: `const sinf = ["Ali", "Vali", "Madina"];\nsinf[1] = "Zilola";\nconsole.log(sinf[1]);`,
      check(h){
        if (h.v("JSON.stringify(sinf)") !== '["Ali","Zilola","Madina"]') return "Massiv <code>[\"Ali\", \"Zilola\", \"Madina\"]</code> bo'lishi kerak. Boshqa elementlar o'zgarmasin.";
        if (h.logs.join(",") !== "Zilola") return "Oxirida <code>sinf[1]</code> ni chiqaring: <code>Zilola</code>.";
        return true;
      },
      success: "Javonni almashtirdingiz. <code>const</code> shkafni emas, ichidagini o'zgartirishga ruxsat beradi."
    },
    {
      id: "length",
      title: "Nechta element?",
      text: `<p><code>sonlar</code> massivida nechta element borligini va <b>oxirgi</b> elementini chiqaring (<code>length</code> dan foydalaning, <code>[4]</code> deb yozmang). Chiqishi kerak:</p>
             <pre>5\n50</pre>`,
      expect: "5\n50",
      starter: `const sonlar = [10, 20, 30, 40, 50];\n`,
      hint: `<p>Soni: <code>sonlar.length</code>. Oxirgi element: <code>sonlar[sonlar.length - 1]</code>.</p>`,
      solution: `const sonlar = [10, 20, 30, 40, 50];\nconsole.log(sonlar.length);\nconsole.log(sonlar[sonlar.length - 1]);`,
      check(h){
        if (!h.has(/\.length/)) return "<code>length</code> dan foydalaning.";
        if (h.logs.join(",") !== "5,50") return "Chiqish: <code>5</code> va <code>50</code> (alohida qatorlarda).";
        return true;
      },
      success: "<code>length - 1</code> — oxirgi javon. Massiv uzunligi o'zgarsa ham kod ishlaydi."
    },
    {
      id: "push-pop",
      title: "Navbat: push va pop",
      text: `<p>Navbatda <code>"Ali"</code> va <code>"Vali"</code> bor. Oxiriga <code>"Madina"</code> va <code>"Zilola"</code> turdi (<code>push</code>). Keyin eng oxirgi odam ketib qoldi (<code>pop</code>). Navbatdagi odamlar sonini chiqaring:</p>
             <pre>3</pre>`,
      expect: "3",
      starter: `const navbat = ["Ali", "Vali"];\n`,
      vars: ["JSON.stringify(navbat)"],
      hint: `<p><code>navbat.push("Madina");</code> keyin <code>navbat.push("Zilola");</code> keyin <code>navbat.pop();</code> Oxirida <code>navbat.length</code> ni chiqaring.</p>`,
      solution: `const navbat = ["Ali", "Vali"];\nnavbat.push("Madina");\nnavbat.push("Zilola");\nnavbat.pop();\nconsole.log(navbat.length);`,
      check(h){
        if (h.v("JSON.stringify(navbat)") !== '["Ali","Vali","Madina"]') return "Navbat <code>[\"Ali\", \"Vali\", \"Madina\"]</code> bo'lishi kerak. <code>push</code> oxiriga qo'shadi, <code>pop</code> oxirgisini oladi.";
        if (h.logs.join(",") !== "3") return "Oxirida <code>navbat.length</code> ni chiqaring: <code>3</code>.";
        return true;
      },
      success: "<code>push</code> — navbat oxiriga turish, <code>pop</code> — oxirgisi ketib qolishi."
    },
    {
      id: "shift-unshift",
      title: "Navbat: shift va unshift",
      text: `<p>Navbat: <code>"Ali"</code>, <code>"Vali"</code>, <code>"Madina"</code>. Birinchi odam (Ali) non olib ketdi (<code>shift</code>). Zilola esa navbat <b>boshiga</b> o'tib oldi (<code>unshift</code>). Navbatdagi birinchi odamni va umumiy sonni chiqaring:</p>
             <pre>Zilola\n3</pre>`,
      expect: "Zilola\n3",
      starter: `const navbat = ["Ali", "Vali", "Madina"];\n`,
      vars: ["JSON.stringify(navbat)"],
      hint: `<p><code>navbat.shift();</code> birinchisini olib tashlaydi. <code>navbat.unshift("Zilola");</code> boshiga qo'shadi. Birinchi odam — <code>navbat[0]</code>.</p>`,
      solution: `const navbat = ["Ali", "Vali", "Madina"];\nnavbat.shift();\nnavbat.unshift("Zilola");\nconsole.log(navbat[0]);\nconsole.log(navbat.length);`,
      check(h){
        if (h.v("JSON.stringify(navbat)") !== '["Zilola","Vali","Madina"]') return "Navbat <code>[\"Zilola\", \"Vali\", \"Madina\"]</code> bo'lishi kerak.";
        if (h.logs.join(",") !== "Zilola,3") return "Chiqish: <code>Zilola</code> va <code>3</code> (alohida qatorlarda).";
        return true;
      },
      success: "Endi to'rtala metodni bilasiz: <code>push</code>, <code>pop</code>, <code>unshift</code>, <code>shift</code>."
    },
    {
      id: "includes-indexof",
      title: "Savatda bormi?",
      text: `<p>Savat massivida: <code>"tuz"</code> bormi, <code>"go'sht"</code> bormi, <code>"sut"</code> nechanchi javonda? Uch qiymatni ketma-ket chiqaring:</p>
             <pre>true\nfalse\n1</pre>`,
      expect: "true\nfalse\n1",
      starter: `const savat = ["non", "sut", "tuz"];\n`,
      hint: `<p><code>savat.includes("tuz")</code> — <code>true/false</code> beradi. <code>savat.indexOf("sut")</code> — javon raqamini beradi.</p>`,
      solution: `const savat = ["non", "sut", "tuz"];\nconsole.log(savat.includes("tuz"));\nconsole.log(savat.includes("go'sht"));\nconsole.log(savat.indexOf("sut"));`,
      check(h){
        if (!h.has(/includes/)) return "<code>includes</code> ishlating.";
        if (!h.has(/indexOf/)) return "<code>indexOf</code> ishlating.";
        if (h.logs.join(",") !== "true,false,1") return "Chiqish: <code>true</code>, <code>false</code>, <code>1</code> (har biri alohida qatorda).";
        return true;
      },
      success: "<code>includes</code> — bor-yo'qligini, <code>indexOf</code> — qayerdaligini aytadi."
    },
    {
      id: "yigindi",
      title: "Chek yig'indisi",
      text: `<p><code>narxlar</code> massividagi hamma narxni <b>sikl</b> bilan qo'shing va jami summani chiqaring:</p>
             <pre>40000</pre>`,
      expect: "40000",
      starter: `const narxlar = [12000, 8000, 15000, 5000];\nlet jami = 0;\n`,
      hint: `<p><code>for (let i = 0; i &lt; narxlar.length; i++) { jami += narxlar[i]; }</code> Sikldan keyin <code>jami</code> ni chiqaring.</p>`,
      solution: `const narxlar = [12000, 8000, 15000, 5000];\nlet jami = 0;\nfor (let i = 0; i < narxlar.length; i++) {\n  jami += narxlar[i];\n}\nconsole.log(jami);`,
      check(h){
        if (!h.has(/\b(for|while)\b/)) return "Sikl (<code>for</code>) ishlating.";
        if (h.logs.join(",") !== "40000") return "Chiqish: <code>40000</code>. Hamma narxni qo'shdingizmi? Oxirida <code>jami</code> ni chiqaring.";
        return true;
      },
      success: "Massiv + sikl — eng ko'p ishlatiladigan juftlik."
    },
    {
      id: "xato-sikl",
      title: "Xatoni top: ortiqcha qadam",
      text: `<p>Kod ismlarni chiqarishi kerak, lekin oxirida <code>undefined</code> ham chiqyapti. Tuzating:</p>
             <pre>Ali\nVali\nMadina</pre>`,
      expect: "Ali\nVali\nMadina",
      starter: `const ismlar = ["Ali", "Vali", "Madina"];\nfor (let i = 0; i <= ismlar.length; i++) {\n  console.log(ismlar[i]);\n}\n`,
      hint: `<p>3 ta element, indekslari 0, 1, 2. Sikl <code>i = 3</code> da ham ishlayapti. Qaysi belgini o'zgartirish kerak?</p>`,
      solution: `const ismlar = ["Ali", "Vali", "Madina"];\nfor (let i = 0; i < ismlar.length; i++) {\n  console.log(ismlar[i]);\n}`,
      check(h){
        if (h.logs.includes("undefined")) return "Hali <code>undefined</code> chiqyapti. Sikl bitta ortiqcha qadam qilyapti: <code>&lt;=</code> o'rniga nima yozish kerak?";
        if (h.logs.join(",") !== "Ali,Vali,Madina") return "Chiqish: <code>Ali</code>, <code>Vali</code>, <code>Madina</code> (alohida qatorlarda).";
        return true;
      },
      success: "Eng mashhur massiv xatosi — off-by-one (bitta xato). Endi uni ko'rsangiz tanib olasiz."
    },
    {
      id: "bonus-eng-katta",
      title: "Bonus: eng katta son",
      text: `<p><code>engKatta(arr)</code> arrow funksiyasini yozing: massivdagi <b>eng katta</b> sonni qaytarsin (<code>Math.max</code> ishlatmang, sikl yozing). Keyin <code>engKatta([3, 17, 9, 4])</code> ni chiqaring:</p>
             <pre>17</pre>`,
      expect: "17",
      starter: ``,
      vars: ["engKatta([3, 17, 9, 4])", "engKatta([5])", "engKatta([-5, -2, -9])", "engKatta([1, 2, 3])"],
      hint: `<p>Avval <code>let eng = arr[0];</code> deb oling. Keyin sikl bilan har bir elementni <code>eng</code> bilan solishtiring: kattaroq bo'lsa, <code>eng</code> ni almashtiring. Oxirida <code>return eng;</code> (<code>{}</code> bor, demak <code>return</code> kerak).</p>`,
      solution: `const engKatta = (arr) => {\n  let eng = arr[0];\n  for (let i = 1; i < arr.length; i++) {\n    if (arr[i] > eng) {\n      eng = arr[i];\n    }\n  }\n  return eng;\n};\nconsole.log(engKatta([3, 17, 9, 4]));`,
      check(h){
        if (!h.has(/=>/)) return "Arrow funksiya (<code>=&gt;</code>) yozing.";
        if (h.has(/Math\.max/)) return "<code>Math.max</code> ishlatmang: o'zingiz sikl yozing.";
        if (h.v("engKatta([3, 17, 9, 4])") !== 17 || h.v("engKatta([5])") !== 5 || h.v("engKatta([1, 2, 3])") !== 3) return "<code>engKatta([3, 17, 9, 4])</code> = 17 <b>qaytarishi</b> kerak.";
        if (h.v("engKatta([-5, -2, -9])") !== -2) return "Manfiy sonlarda xato: <code>engKatta([-5, -2, -9])</code> = -2 bo'lishi kerak. Boshlang'ich qiymat <code>0</code> bo'lmasin — massivning birinchi elementidan boshlang.";
        if (h.logs.join(",") !== "17") return "Oxirida <code>engKatta([3, 17, 9, 4])</code> ni chiqaring: <code>17</code>.";
        return true;
      },
      success: "Siz massivdan eng kattani izlovchi algoritm yozdingiz. Haqiqiy dasturchilar ham shunday qiladi!"
    }
  ]
};
