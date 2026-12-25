// Laboratoriya dvigateli kodni DOM'siz muhitda ishga tushiradi, shuning uchun
// har bir masalada kichik "sahifa modeli" (document.querySelector) beriladi.
const MODEL = (els) => "// ===== Sahifa modeli (tegmang) =====\nconst __sahifa = {\n" +
  Object.entries(els).map(([k, t]) => "  " + JSON.stringify(k) + ": { textContent: " + JSON.stringify(t) + ", innerHTML: " + JSON.stringify(t) + ", style: {} }").join(",\n") +
  "\n};\nconst document = { querySelector: (s) => __sahifa[s] || null };\n// ===== Shu yerdan pastga yozing =====\n";
const _Q = (s) => "document.querySelector('" + s + "')";

window.LAB = {
  mode: "amaliyot",
  storageKey: "rajs-d16-amaliyot-v1",
  pageTitle: "JS Laboratoriya · 16-dars",
  eyebrow: "16-dars · Amaliy mashg'ulot",
  title: "DOM: sahifani JavaScript bilan o'zgartiramiz",
  intro: "Kodni yozing, <b>▶ Ishga tushirish</b> tugmasini bosing (yoki <code>Ctrl + Enter</code>). Natija to'g'ri bo'lsa, masala yashil bo'ladi. Ishlaringiz shu brauzerda saqlanib qoladi.<br><br><b>Eslatma:</b> bu laboratoriyada haqiqiy sahifa o'rniga kichik <b>sahifa modeli</b> beriladi (kod boshidagi <code>// Sahifa modeli</code> qismi, unga tegmang). Sahifadagi elementlar: <code>h1</code>, <code>#narx</code>, <code>.xabar</code> va h.k. Siz yozadigan kod esa haqiqiy DOM kodining o'zi.",
  tasks: [
    {
      id: "oqish",
      title: "Sarlavhani o'qing",
      text: `<p>Sahifada <code>&lt;h1&gt;Mening sahifam&lt;/h1&gt;</code> bor. <code>querySelector</code> bilan uni toping va uning matnini (<code>textContent</code>) konsolga chiqaring:</p>
             <pre>Mening sahifam</pre>`,
      expect: "Mening sahifam",
      starter: MODEL({ "h1": "Mening sahifam" }) + `const sarlavha = document.querySelector("h1");\n`,
      hint: `<p>Element <code>sarlavha</code> o'zgaruvchisida turibdi. Obyektning katagini o'qiganingizdek: <code>sarlavha.textContent</code>.</p>`,
      solution: MODEL({ "h1": "Mening sahifam" }) + `const sarlavha = document.querySelector("h1");\nconsole.log(sarlavha.textContent);`,
      check(h){
        if (h.logs.length !== 1) return "1 qator kutilgan edi, " + h.logs.length + " ta chiqdi.";
        if (h.logs[0] !== "Mening sahifam") return "Chiqish: <code>Mening sahifam</code>. <code>sarlavha.textContent</code> ni <code>console.log</code> ichiga yozing.";
        return true;
      },
      success: "<code>querySelector</code> elementni topdi, <code>textContent</code> esa uning matnini berdi."
    },
    {
      id: "almashtir",
      title: "Sarlavhani almashtiring",
      text: `<p><code>h1</code> ning matnini <code>Salom, Raqamli Avlod!</code> ga o'zgartiring. (Haqiqiy sahifada u darhol o'zgarardi.)</p>`,
      expect: "h1 matni: Salom, Raqamli Avlod!",
      starter: MODEL({ "h1": "Mening sahifam" }) + `const sarlavha = document.querySelector("h1");\n`,
      vars: [_Q("h1") + ".textContent"],
      hint: `<p>Yozish — o'zlashtirish: <code>sarlavha.textContent = "yangi matn";</code></p>`,
      solution: MODEL({ "h1": "Mening sahifam" }) + `const sarlavha = document.querySelector("h1");\nsarlavha.textContent = "Salom, Raqamli Avlod!";`,
      check(h){
        const t = h.v(_Q("h1") + ".textContent");
        if (t !== "Salom, Raqamli Avlod!") return "<code>h1</code> matni hozir <code>" + t + "</code>. Kerak: <code>Salom, Raqamli Avlod!</code> (nuqta-vergullarigacha aniq). Yozish uchun: <code>element.textContent = \"...\"</code>.";
        return true;
      },
      success: "Shu bitta qator sahifadagi sarlavhani o'zgartirdi. Mana DOM'ning kuchi!"
    },
    {
      id: "narx-xabar",
      title: "Narxni xabarga yozing",
      text: `<p>Sahifada <code>id="narx"</code> li element (ichida <code>5000</code>) va <code>class="xabar"</code> li element bor. <code>#narx</code> ning matnini o'qing va <code>.xabar</code> ga <code>Narx: 5000 so'm</code> deb yozing. Narxni qo'lda yozmang — sahifadan o'qing! (Template literal ishlating.)</p>`,
      expect: ".xabar matni: Narx: 5000 so'm",
      starter: MODEL({ "#narx": "5000", ".xabar": "Salom" }),
      vars: [_Q(".xabar") + ".textContent"],
      hint: `<p><code>const narx = document.querySelector("#narx").textContent;</code> — keyin <code>.xabar</code> ni toping va <code>xabar.textContent = \`Narx: \${narx} so'm\`;</code> deb yozing.</p>`,
      solution: MODEL({ "#narx": "5000", ".xabar": "Salom" }) + `const narx = document.querySelector("#narx").textContent;\nconst xabar = document.querySelector(".xabar");\nxabar.textContent = \`Narx: \${narx} so'm\`;`,
      check(h){
        const t = h.v(_Q(".xabar") + ".textContent");
        if (t !== "Narx: 5000 so'm") return "<code>.xabar</code> matni hozir <code>" + t + "</code>. Kerak: <code>Narx: 5000 so'm</code>. Selektorlarda <code>#</code> (id) va <code>.</code> (class) belgilarini unutmang.";
        if (!h.has(/#narx/)) return "Narxni <code>#narx</code> elementidan o'qing.";
        return true;
      },
      success: "<code>#</code> — id, <code>.</code> — class. CSS'dagidek!"
    },
    {
      id: "inner-html",
      title: "innerHTML: qalin yozuv",
      text: `<p><code>#quti</code> elementiga <b>qalin</b> shriftli <code>Muhim!</code> yozing: ya'ni uning HTML'i <code>&lt;b&gt;Muhim!&lt;/b&gt;</code> bo'lsin. Matn ko'rinishidagi emas, haqiqiy teg bo'lishi kerak.</p>`,
      expect: "#quti ning innerHTML'i: <b>Muhim!</b>",
      starter: MODEL({ "#quti": "" }) + `const quti = document.querySelector("#quti");\n`,
      vars: [_Q("#quti") + ".innerHTML"],
      hint: `<p>Teglarni teg deb tushunadigan katak — <code>innerHTML</code>: <code>quti.innerHTML = "&lt;b&gt;Muhim!&lt;/b&gt;";</code></p>`,
      solution: MODEL({ "#quti": "" }) + `const quti = document.querySelector("#quti");\nquti.innerHTML = "<b>Muhim!</b>";`,
      check(h){
        const t = h.v(_Q("#quti") + ".innerHTML");
        if (String(t).replace(/\s+/g, "").toLowerCase() !== "<b>muhim!</b>") return "<code>#quti</code> ning <code>innerHTML</code>'i hozir <code>" + String(t).replace(/</g, "&lt;") + "</code>. Kerak: <code>&lt;b&gt;Muhim!&lt;/b&gt;</code>.";
        return true;
      },
      success: "<code>innerHTML</code> teglarni teg deb tushunadi. Faqat o'z kodingiz uchun ishlating!"
    },
    {
      id: "stil",
      title: "Kartochkani bo'yang",
      text: `<p><code>.xabar</code> elementiga uslub bering: matn rangi <code>white</code>, orqa fon <code>crimson</code>, shrift o'lchami <code>24px</code>. CSS'dagi <code>background-color</code> va <code>font-size</code> JS'da qanday yozilishini eslang.</p>`,
      expect: "color: white, backgroundColor: crimson, fontSize: 24px",
      starter: MODEL({ ".xabar": "Salom" }) + `const kartochka = document.querySelector(".xabar");\n`,
      vars: [_Q(".xabar") + ".style.color", _Q(".xabar") + ".style.backgroundColor", _Q(".xabar") + ".style.fontSize"],
      hint: `<p>Chiziqcha yo'qoladi, undan keyingi harf katta bo'ladi: <code>backgroundColor</code>, <code>fontSize</code>. Qiymat — matn: <code>"24px"</code>.</p>`,
      solution: MODEL({ ".xabar": "Salom" }) + `const kartochka = document.querySelector(".xabar");\nkartochka.style.color = "white";\nkartochka.style.backgroundColor = "crimson";\nkartochka.style.fontSize = "24px";`,
      check(h){
        const c = h.v(_Q(".xabar") + ".style.color"), b = h.v(_Q(".xabar") + ".style.backgroundColor"), f = h.v(_Q(".xabar") + ".style.fontSize");
        if (c !== "white") return "Matn rangi <code>white</code> bo'lishi kerak: <code>kartochka.style.color = \"white\";</code>";
        if (b !== "crimson") return "Orqa fon uchun <code>style.backgroundColor</code> (camelCase!) ga <code>\"crimson\"</code> yozing.";
        if (f !== "24px") return "O'lcham uchun <code>style.fontSize</code> ga <code>\"24px\"</code> yozing (matn, birligi bilan).";
        return true;
      },
      success: "<code>background-color</code> → <code>backgroundColor</code>. Chiziqcha yo'qoladi, keyingi harf katta bo'ladi."
    },
    {
      id: "uch-barobar",
      title: "Narxni 3 barobar oshiring",
      text: `<p><code>#narx</code> ichida <code>5000</code> turibdi. Uni <b>3 ga ko'paytirib</b>, natijani shu elementga qaytarib yozing (<code>15000</code>). Esda tuting: <code>textContent</code> — doim <b>matn</b>.</p>`,
      expect: "#narx matni: 15000",
      starter: MODEL({ "#narx": "5000" }),
      vars: [_Q("#narx") + ".textContent"],
      hint: `<p>Avval songa aylantiring: <code>Number(narx.textContent)</code>. Keyin <code>* 3</code> va natijani <code>narx.textContent = ...</code> ga yozing.</p>`,
      solution: MODEL({ "#narx": "5000" }) + `const narx = document.querySelector("#narx");\nnarx.textContent = Number(narx.textContent) * 3;`,
      check(h){
        const t = String(h.v(_Q("#narx") + ".textContent"));
        if (t !== "15000") return "<code>#narx</code> matni hozir <code>" + t + "</code>. Kerak: <code>15000</code>. Matnni <code>Number(...)</code> bilan songa aylantirib, 3 ga ko'paytiring.";
        return true;
      },
      success: "O'qi → songa aylantir → hisobla → qaytarib yoz. Dasturlarning ko'pi shunday ishlaydi."
    },
    {
      id: "yangila",
      title: "Funksiya: yangila",
      text: `<p><code>yangila(selektor, matn)</code> funksiyasini yozing: selektor bo'yicha elementni topib, uning matnini <code>matn</code> ga o'zgartirsin va <code>true</code> qaytarsin. Element <b>topilmasa</b> — xato chiqmasin, <code>false</code> qaytarsin. <code>yangila("h1", "Yangi sarlavha")</code> ning natijasini chiqaring:</p>
             <pre>true</pre>`,
      expect: "true",
      starter: MODEL({ "h1": "Mening sahifam", "#narx": "5000" }),
      vars: [_Q("h1") + ".textContent", "yangila('#yoq', 'x')", "yangila('#narx', '7000')", _Q("#narx") + ".textContent"],
      hint: `<p><code>const el = document.querySelector(selektor);</code> Topilmasa <code>el</code> — <code>null</code>. Avval tekshiring: <code>if (el === null) return false;</code></p>`,
      solution: MODEL({ "h1": "Mening sahifam", "#narx": "5000" }) + `const yangila = (selektor, matn) => {\n  const el = document.querySelector(selektor);\n  if (el === null) return false;\n  el.textContent = matn;\n  return true;\n};\nconsole.log(yangila("h1", "Yangi sarlavha"));`,
      check(h){
        if (!h.def("yangila('#yoq', 'x')")) return "Bor bo'lmagan element uchun xato chiqmasligi kerak. <code>querySelector</code> topolmasa <code>null</code> beradi — uning <code>textContent</code>iga yozib bo'lmaydi. Avval <code>null</code> ekanini tekshiring.";
        if (h.v("yangila('#yoq', 'x')") !== false) return "Element topilmasa <code>false</code> qaytsin.";
        if (h.v(_Q("h1") + ".textContent") !== "Yangi sarlavha") return "<code>yangila(\"h1\", \"Yangi sarlavha\")</code> <code>h1</code> matnini o'zgartirishi kerak.";
        if (h.v("yangila('#narx', '7000')") !== true || h.v(_Q("#narx") + ".textContent") !== "7000") return "Element topilsa — matnini o'zgartiring va <code>true</code> qaytaring.";
        if (h.logs.join("|") !== "true") return "Oxirida <code>yangila(\"h1\", \"Yangi sarlavha\")</code> natijasini chiqaring: <code>true</code>.";
        return true;
      },
      success: "<code>null</code> tekshiruvi — DOM bilan ishlashning eng muhim odati."
    },
    {
      id: "royxat",
      title: "Ro'yxat yasash",
      text: `<p><code>royxatYoz(ismlar)</code> funksiyasini yozing: massivdagi har bir ism uchun <code>&lt;li&gt;ism&lt;/li&gt;</code> yasab, hammasini <code>#royxat</code> ning <code>innerHTML</code>iga yozsin. Masalan <code>["Ali", "Vali"]</code> uchun: <code>&lt;li&gt;Ali&lt;/li&gt;&lt;li&gt;Vali&lt;/li&gt;</code>. Massiv bo'sh bo'lsa — <code>innerHTML</code> bo'sh matn bo'lsin. Oxirida <code>royxatYoz(["Ali", "Vali", "Madina"])</code> ni chaqiring.</p>`,
      expect: "#royxat: <li>Ali</li><li>Vali</li><li>Madina</li>",
      starter: MODEL({ "#royxat": "" }),
      vars: ["(royxatYoz(['A', 'B']), " + _Q("#royxat") + ".innerHTML)", "(royxatYoz([]), " + _Q("#royxat") + ".innerHTML)", "(royxatYoz(['Ali', 'Vali', 'Madina']), " + _Q("#royxat") + ".innerHTML)"],
      hint: `<p>Bo'sh matndan boshlang: <code>let html = "";</code> Massiv bo'ylab aylaning (<code>for...of</code> yoki <code>forEach</code>) va <code>html += "&lt;li&gt;" + ism + "&lt;/li&gt;";</code>. Oxirida <code>innerHTML = html</code>.</p>`,
      solution: MODEL({ "#royxat": "" }) + `const royxatYoz = (ismlar) => {\n  let html = "";\n  for (const ism of ismlar) {\n    html += "<li>" + ism + "</li>";\n  }\n  document.querySelector("#royxat").innerHTML = html;\n};\nroyxatYoz(["Ali", "Vali", "Madina"]);`,
      check(h){
        const n = s => String(s).replace(/>\s+</g, "><").trim();
        const a = h.v("(royxatYoz(['A', 'B']), " + _Q("#royxat") + ".innerHTML)");
        if (n(a) !== "<li>A</li><li>B</li>") return "<code>royxatYoz([\"A\", \"B\"])</code> dan keyin <code>#royxat</code> ning HTML'i <code>&lt;li&gt;A&lt;/li&gt;&lt;li&gt;B&lt;/li&gt;</code> bo'lishi kerak. Hozir: <code>" + String(a).replace(/</g, "&lt;") + "</code>.";
        if (n(h.v("(royxatYoz([]), " + _Q("#royxat") + ".innerHTML)")) !== "") return "Bo'sh massiv uchun <code>innerHTML</code> bo'sh bo'lishi kerak (eski ro'yxat o'chsin).";
        if (n(h.v("(royxatYoz(['Ali', 'Vali', 'Madina']), " + _Q("#royxat") + ".innerHTML)")) !== "<li>Ali</li><li>Vali</li><li>Madina</li>") return "Uch ismli massiv uchun <code>&lt;li&gt;Ali&lt;/li&gt;&lt;li&gt;Vali&lt;/li&gt;&lt;li&gt;Madina&lt;/li&gt;</code> chiqishi kerak.";
        return true;
      },
      success: "Massiv + sikl + <code>innerHTML</code> = ma'lumotlardan sahifa. Real saytlar shunday yasaladi!"
    },
    {
      id: "bonus-hisoblagich",
      title: "Bonus: hisoblagich",
      text: `<p><code>#son</code> ichida <code>0</code> turibdi. <code>oshir()</code> funksiyasini yozing: har chaqirilganda <code>#son</code> dagi sonni <b>1 ga oshirsin</b> (qiymat sahifaning o'zida saqlanadi!). Uni 3 marta chaqiring va <code>#son</code> ning matnini chiqaring:</p>
             <pre>3</pre>`,
      expect: "3",
      starter: MODEL({ "#son": "0" }),
      vars: [_Q("#son") + ".textContent", "(oshir(), " + _Q("#son") + ".textContent)", "(oshir(), oshir(), " + _Q("#son") + ".textContent)"],
      hint: `<p>Funksiya ichida: <code>const son = document.querySelector("#son");</code> keyin <code>son.textContent = Number(son.textContent) + 1;</code>. Aks holda <code>"0" + 1</code> = <code>"01"</code> bo'lib qoladi!</p>`,
      solution: MODEL({ "#son": "0" }) + `const oshir = () => {\n  const son = document.querySelector("#son");\n  son.textContent = Number(son.textContent) + 1;\n};\noshir();\noshir();\noshir();\nconsole.log(document.querySelector("#son").textContent);`,
      check(h){
        if (String(h.v(_Q("#son") + ".textContent")) !== "3") return "3 marta chaqirgandan keyin <code>#son</code> da <code>3</code> bo'lishi kerak. Matnni <code>Number(...)</code> bilan songa aylantiring: <code>\"0\" + 1</code> — bu <code>\"01\"</code>.";
        if (String(h.v("(oshir(), " + _Q("#son") + ".textContent)")) !== "4" || String(h.v("(oshir(), oshir(), " + _Q("#son") + ".textContent)")) !== "6") return "<code>oshir()</code> har chaqirilganda sonni aynan 1 ga oshirishi kerak.";
        if (h.logs.join("|") !== "3") return "Oxirida <code>#son</code> ning matnini chiqaring: <code>3</code>.";
        return true;
      },
      success: "Hisoblagich tayyor! Keyingi darsda uni tugma bosilganda ishlatamiz."
    }
  ]
};
