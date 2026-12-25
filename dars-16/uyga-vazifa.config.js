// Dvigatel kodni DOM'siz muhitda ishga tushiradi, shuning uchun masalalarda "sahifa modeli" beriladi.
const MODEL = (els) => "// ===== Sahifa modeli (tegmang) =====\nconst __sahifa = {\n" +
  Object.entries(els).map(([k, t]) => "  " + JSON.stringify(k) + ": { textContent: " + JSON.stringify(t) + ", innerHTML: " + JSON.stringify(t) + ", style: {} }").join(",\n") +
  "\n};\nconst document = { querySelector: (s) => __sahifa[s] || null };\n// ===== Shu yerdan pastga yozing =====\n";
const _Q = (s) => "document.querySelector('" + s + "')";

window.LAB = {
  mode: "uyga-vazifa",
  storageKey: "rajs-d16-uv-v1",
  pageTitle: "JS Uyga vazifa · 16-dars",
  eyebrow: "16-dars · Uyga vazifa",
  title: "DOM bilan tanishuv",
  reportTitle: "JavaScript · 16-dars uyga vazifasi",
  intro: "Avval testni yeching (har bir savolga bitta urinish), keyin 6 ta masalani bajaring. Masalalarda haqiqiy sahifa o'rniga kichik <b>sahifa modeli</b> beriladi (kod boshidagi <code>// Sahifa modeli</code>, unga tegmang). Oxirida <b>Natija va yuborish</b> bo'limida natijani nusxalab, o'qituvchiga Telegram orqali yuboring.",
  quiz: [
    { q: "<code>document.querySelector(\"#yoq\")</code> hech narsa topmasa, nima qaytaradi?",
      options: ["<code>undefined</code>","<code>null</code>","<code>false</code>","<code>\"\"</code> (bo'sh matn)"], answer: 1,
      explain: "<code>querySelector</code> topolmasa <code>null</code> qaytaradi. Uning ichiga (<code>.textContent</code>) kirsangiz, <code>TypeError</code> chiqadi." },
    { q: "<code>document.querySelector(\"narx\")</code> nimani qidiradi?",
      options: ["<code>id=\"narx\"</code> li elementni","<code>class=\"narx\"</code> li elementni","<code>&lt;narx&gt;</code> degan tegni","ichida <code>narx</code> so'zi bor matnni"], answer: 2,
      explain: "<code>#</code> va <code>.</code> bo'lmasa, selektor teg nomi deb o'qiladi. Id uchun <code>#narx</code>, class uchun <code>.narx</code>." },
    { q: "<code>el.textContent = \"&lt;b&gt;Hi&lt;/b&gt;\"</code> sahifada nima ko'rsatadi?",
      options: ["qalin harfda <b>Hi</b>","xato beradi","hech narsa","<code>&lt;b&gt;Hi&lt;/b&gt;</code> — teg belgilari bilan, oddiy matn"], answer: 3,
      explain: "<code>textContent</code> hamma narsani oddiy matn deb oladi. Teg sifatida tushunishi uchun <code>innerHTML</code> kerak." },
    { q: "CSS'dagi <code>font-size</code> JS'da qanday yoziladi?",
      options: ["<code>el.style.fontSize</code>","<code>el.style.font-size</code>","<code>el.style.fontsize</code>","<code>el.style[\"size\"]</code>"], answer: 0,
      explain: "Chiziqcha yo'qoladi, undan keyingi harf katta bo'ladi: <code>fontSize</code>. <code>font-size</code> JS'da \"font minus size\" bo'lib qoladi." },
    { q: "<code>#son</code> ichida <code>\"5\"</code> bor. Bu nima beradi?", code: "const son = document.querySelector(\"#son\");\nconsole.log(son.textContent + 1);",
      options: ["<code>6</code>","<code>\"51\"</code> (matn)","<code>NaN</code>","<code>TypeError</code>"], answer: 1,
      explain: "<code>textContent</code> doim matn. Matn + son = matnlar yopishadi: <code>\"51\"</code>. To'g'risi: <code>Number(son.textContent) + 1</code>." },
    { q: "Foydalanuvchi yozgan matnni sahifaga chiqarish uchun qaysi biri xavfsizroq?",
      options: ["<code>innerHTML</code>","ikkalasi bir xil","<code>textContent</code>","<code>style</code>"], answer: 2,
      explain: "<code>innerHTML</code> ga qo'yilgan matndagi teglar ishga tushadi — foydalanuvchi zararli teg yashirishi mumkin. Oddiy matn uchun <code>textContent</code>." },
    { q: "<code>&lt;script&gt;</code> ni nega odatda <code>&lt;/body&gt;</code> dan oldin yozamiz?",
      options: ["shunda sahifa tezroq yopiladi","JavaScript faqat shu yerda ishlaydi","<code>&lt;head&gt;</code> da yozish taqiqlangan","shunda skript ishlaganda elementlar allaqachon sahifada bo'ladi"], answer: 3,
      explain: "Brauzer sahifani tepadan pastga o'qiydi. Skript elementdan oldin tursa, <code>querySelector</code> uni topolmaydi (<code>null</code>)." },
    { q: "Bu kod sahifada nima ko'rsatadi?", code: "const h = document.querySelector(\"h1\");\nh.textContent = \"A\";\nh.textContent = h.textContent + \"B\";",
      options: ["<code>AB</code>","<code>B</code>","<code>A</code>","<code>null</code>"], answer: 0,
      explain: "Avval <code>A</code> yozildi. Keyin eski matn (<code>A</code>) ga <code>B</code> qo'shib, qayta yozildi: <code>AB</code>." },
    { q: "<code>el.style.fontsize = \"20px\"</code> (kichik <code>s</code> bilan) nima qiladi?",
      options: ["shrift 20px bo'ladi","xato bermaydi, lekin hech narsa o'zgarmaydi","<code>SyntaxError</code> beradi","shrift ikki baravar kattalashadi"], answer: 1,
      explain: "Harf kattaligi muhim. <code>fontsize</code> — bunday xossa yo'q, brauzer buni e'tiborsiz qoldiradi, xato ham bermaydi. To'g'risi: <code>fontSize</code>." },
    { q: "DOM nima?",
      options: ["JavaScript'ning yangi turi","CSS'ning bir qismi","brauzer HTML'dan yasagan sahifa obyektlari daraxti","sahifa joylashgan server"], answer: 2,
      explain: "Brauzer HTML'ni o'qib, har bir teg uchun obyekt yasaydi. Shu obyektlar daraxti DOM. JavaScript uni <code>document</code> orqali o'zgartiradi." }
  ],
  tasks: [
    {
      id: "xato-selektor",
      title: "Xatoni top: element topilmayapti",
      text: `<p>Kod <code>#narx</code> elementining matnini <code>9000</code> ga o'zgartirishi kerak, lekin xato chiqyapti. Xatoni toping va tuzating (kodni qayta yozmang — faqat xatoni to'g'rilang).</p>`,
      expect: "#narx matni: 9000",
      starter: MODEL({ "#narx": "5000" }) + `const narx = document.querySelector("narx");\nnarx.textContent = "9000";\n`,
      vars: [_Q("#narx") + ".textContent"],
      hint: `<p>Konsoldagi xabarga qarang: element <code>null</code>. Id'ni qidirganda selektorda qaysi belgi bo'lishi kerak?</p>`,
      check(h){
        if (String(h.v(_Q("#narx") + ".textContent")) !== "9000") return "<code>#narx</code> matni hali <code>9000</code> emas. <code>querySelector</code> ichida id'ni qidirganda nima yozilishi kerak? (<code>#</code> belgisi.)";
        return true;
      }
    },
    {
      id: "salom-ism",
      title: "Salomlashish",
      text: `<p><code>salom(ism)</code> funksiyasini yozing: <code>h1</code> ning matnini <code>Salom, ISM!</code> ga o'zgartirsin (<code>ISM</code> — berilgan ism). <code>salom("Madina")</code> ni chaqiring.</p>`,
      expect: "h1 matni: Salom, Madina!",
      starter: MODEL({ "h1": "Salom, mehmon!" }),
      vars: [_Q("h1") + ".textContent", "(salom('Ali'), " + _Q("h1") + ".textContent)", "(salom('Vali'), " + _Q("h1") + ".textContent)"],
      hint: `<p>Funksiya ichida <code>h1</code> ni toping va <code>textContent</code> ga template literal yozing: <code>\`Salom, \${ism}!\`</code>.</p>`,
      check(h){
        if (h.v("(salom('Ali'), " + _Q("h1") + ".textContent)") !== "Salom, Ali!" || h.v("(salom('Vali'), " + _Q("h1") + ".textContent)") !== "Salom, Vali!") return "<code>salom(\"Ali\")</code> dan keyin <code>h1</code> matni <code>Salom, Ali!</code> bo'lishi kerak.";
        if (h.v(_Q("h1") + ".textContent") !== "Salom, Madina!") return "Oxirida <code>salom(\"Madina\")</code> ni chaqiring: <code>h1</code> matni <code>Salom, Madina!</code> bo'lishi kerak.";
        return true;
      }
    },
    {
      id: "uslub",
      title: "Ogohlantirish kartochkasi",
      text: `<p><code>.ogoh</code> elementiga uslub bering: orqa fon <code>gold</code>, matn rangi <code>black</code>, shrift o'lchami <code>20px</code>, chegara rangi (<code>borderColor</code>) <code>red</code>. Matni esa <code>Diqqat!</code> bo'lsin.</p>`,
      expect: "uslub va matn o'rnatilgan",
      starter: MODEL({ ".ogoh": "" }),
      vars: [_Q(".ogoh") + ".textContent", _Q(".ogoh") + ".style.backgroundColor", _Q(".ogoh") + ".style.color", _Q(".ogoh") + ".style.fontSize", _Q(".ogoh") + ".style.borderColor"],
      hint: `<p>Hammasi <code>element.style.</code> dan keyin, camelCase bilan: <code>backgroundColor</code>, <code>fontSize</code>, <code>borderColor</code>. Qiymatlar — matn.</p>`,
      check(h){
        if (h.v(_Q(".ogoh") + ".textContent") !== "Diqqat!") return "<code>.ogoh</code> matni <code>Diqqat!</code> bo'lishi kerak.";
        if (h.v(_Q(".ogoh") + ".style.backgroundColor") !== "gold") return "Orqa fon: <code>style.backgroundColor = \"gold\"</code>.";
        if (h.v(_Q(".ogoh") + ".style.color") !== "black") return "Matn rangi: <code>style.color = \"black\"</code>.";
        if (h.v(_Q(".ogoh") + ".style.fontSize") !== "20px") return "O'lcham: <code>style.fontSize = \"20px\"</code>.";
        if (h.v(_Q(".ogoh") + ".style.borderColor") !== "red") return "Chegara rangi: <code>style.borderColor = \"red\"</code>.";
        return true;
      }
    },
    {
      id: "narx-oshir",
      title: "Narxni foizga oshirish",
      text: `<p><code>#narx</code> ichida <code>5000</code> turibdi. <code>narxOshir(foiz)</code> funksiyasini yozing: narxni shuncha foizga oshirib, yangi narxni <code>#narx</code> ga yozsin. Masalan <code>narxOshir(10)</code> → <code>5500</code>. Oxirida <code>narxOshir(10)</code> ni bir marta chaqiring.</p>`,
      expect: "#narx matni: 5500",
      starter: MODEL({ "#narx": "5000" }),
      vars: [_Q("#narx") + ".textContent", "(narxOshir(20), " + _Q("#narx") + ".textContent)", "(narxOshir(0), " + _Q("#narx") + ".textContent)"],
      hint: `<p>Matn → son: <code>Number(narx.textContent)</code>. Foizga oshirish: <code>narx + narx * foiz / 100</code>. Natijani <code>textContent</code> ga yozing.</p>`,
      check(h){
        if (String(h.v(_Q("#narx") + ".textContent")) !== "5500") return "<code>narxOshir(10)</code> dan keyin <code>#narx</code> da <code>5500</code> bo'lishi kerak. Matnni avval <code>Number(...)</code> bilan songa aylantiring.";
        if (String(h.v("(narxOshir(20), " + _Q("#narx") + ".textContent)")) !== "6600") return "5500 ni 20% ga oshirsangiz <code>6600</code> bo'ladi. Funksiya <code>#narx</code> dagi joriy qiymatdan hisoblasin.";
        if (String(h.v("(narxOshir(0), " + _Q("#narx") + ".textContent)")) !== "6600") return "<code>narxOshir(0)</code> narxni o'zgartirmasligi kerak.";
        return true;
      }
    },
    {
      id: "baho",
      title: "Natijani ko'rsatish",
      text: `<p><code>natijaKorsat(ball)</code> funksiyasini yozing. U <code>#natija</code> elementiga baho yozsin: <code>ball &gt;= 86</code> — <code>A'lo</code>, <code>71</code> dan — <code>Yaxshi</code>, <code>56</code> dan — <code>Qoniqarli</code>, qolgani — <code>Qoniqarsiz</code>. Matn rangi: <code>56</code> va undan yuqori ballda <code>green</code>, aks holda <code>red</code>. Oxirida <code>natijaKorsat(90)</code> ni chaqiring.</p>`,
      expect: "#natija: A'lo, rangi green",
      starter: MODEL({ "#natija": "" }),
      vars: [_Q("#natija") + ".textContent", _Q("#natija") + ".style.color",
        "(natijaKorsat(75), " + _Q("#natija") + ".textContent + '|' + " + _Q("#natija") + ".style.color)",
        "(natijaKorsat(60), " + _Q("#natija") + ".textContent + '|' + " + _Q("#natija") + ".style.color)",
        "(natijaKorsat(30), " + _Q("#natija") + ".textContent + '|' + " + _Q("#natija") + ".style.color)",
        "(natijaKorsat(86), " + _Q("#natija") + ".textContent)", "(natijaKorsat(56), " + _Q("#natija") + ".textContent)"],
      hint: `<p><code>if / else if / else</code> bilan baho matnini tanlang. Rangni alohida <code>if</code> bilan: <code>ball &gt;= 56</code> bo'lsa <code>green</code>, bo'lmasa <code>red</code>.</p>`,
      check(h){
        if (h.v(_Q("#natija") + ".textContent") !== "A'lo" || h.v(_Q("#natija") + ".style.color") !== "green") return "<code>natijaKorsat(90)</code> dan keyin <code>#natija</code> matni <code>A'lo</code>, rangi <code>green</code> bo'lishi kerak.";
        if (h.v("(natijaKorsat(75), " + _Q("#natija") + ".textContent + '|' + " + _Q("#natija") + ".style.color)") !== "Yaxshi|green") return "75 ball: <code>Yaxshi</code>, rang <code>green</code>.";
        if (h.v("(natijaKorsat(60), " + _Q("#natija") + ".textContent + '|' + " + _Q("#natija") + ".style.color)") !== "Qoniqarli|green") return "60 ball: <code>Qoniqarli</code>, rang <code>green</code>.";
        if (h.v("(natijaKorsat(30), " + _Q("#natija") + ".textContent + '|' + " + _Q("#natija") + ".style.color)") !== "Qoniqarsiz|red") return "30 ball: <code>Qoniqarsiz</code>, rang <code>red</code>.";
        if (h.v("(natijaKorsat(86), " + _Q("#natija") + ".textContent)") !== "A'lo" || h.v("(natijaKorsat(56), " + _Q("#natija") + ".textContent)") !== "Qoniqarli") return "Chegaralarni tekshiring: 86 — <code>A'lo</code>, 56 — <code>Qoniqarli</code> (<code>&gt;=</code>).";
        return true;
      }
    },
    {
      id: "ro-yxat-soni",
      title: "Ro'yxat va soni",
      text: `<p><code>royxatQil(narsalar)</code> funksiyasini yozing: massivdagi har bir narsa uchun <code>&lt;li&gt;narsa&lt;/li&gt;</code> yasab, hammasini <code>#royxat</code> ning <code>innerHTML</code>iga yozsin. Shu bilan birga <code>#soni</code> ning matnini <code>Jami: N</code> qilsin (<code>N</code> — massivdagi narsalar soni). Oxirida <code>royxatQil(["non", "sut", "tuxum"])</code> ni chaqiring.</p>`,
      expect: "#royxat: <li>non</li><li>sut</li><li>tuxum</li>, #soni: Jami: 3",
      starter: MODEL({ "#royxat": "", "#soni": "" }),
      vars: [_Q("#royxat") + ".innerHTML", _Q("#soni") + ".textContent",
        "(royxatQil(['a']), " + _Q("#royxat") + ".innerHTML + '|' + " + _Q("#soni") + ".textContent)",
        "(royxatQil([]), " + _Q("#royxat") + ".innerHTML + '|' + " + _Q("#soni") + ".textContent)"],
      hint: `<p>Bo'sh <code>let html = "";</code> dan boshlang, sikl ichida <code>html += "&lt;li&gt;" + narsa + "&lt;/li&gt;";</code>. Sonni <code>narsalar.length</code> beradi.</p>`,
      check(h){
        const n = s => String(s).replace(/>\s+</g, "><").trim();
        if (n(h.v(_Q("#royxat") + ".innerHTML")) !== "<li>non</li><li>sut</li><li>tuxum</li>") return "<code>royxatQil([\"non\", \"sut\", \"tuxum\"])</code> dan keyin <code>#royxat</code> HTML'i <code>&lt;li&gt;non&lt;/li&gt;&lt;li&gt;sut&lt;/li&gt;&lt;li&gt;tuxum&lt;/li&gt;</code> bo'lishi kerak.";
        if (h.v(_Q("#soni") + ".textContent") !== "Jami: 3") return "<code>#soni</code> matni <code>Jami: 3</code> bo'lishi kerak.";
        if (n(h.v("(royxatQil(['a']), " + _Q("#royxat") + ".innerHTML + '|' + " + _Q("#soni") + ".textContent)")) !== "<li>a</li>|Jami: 1") return "Bitta narsa uchun: <code>&lt;li&gt;a&lt;/li&gt;</code> va <code>Jami: 1</code>.";
        if (n(h.v("(royxatQil([]), " + _Q("#royxat") + ".innerHTML + '|' + " + _Q("#soni") + ".textContent)")) !== "|Jami: 0") return "Bo'sh massiv uchun ro'yxat bo'sh va <code>Jami: 0</code> bo'lishi kerak.";
        return true;
      }
    }
  ]
};
