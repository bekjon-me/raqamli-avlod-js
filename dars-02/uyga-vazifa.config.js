window.LAB = {
  mode: "uyga-vazifa",
  storageKey: "rajs-d02-uv-v1",
  pageTitle: "JS Uyga vazifa · 2-dars",
  eyebrow: "2-dars · Uyga vazifa",
  title: "Ma'lumot turlari: typeof, Number, String",
  reportTitle: "JavaScript · 2-dars uyga vazifasi",
  intro: "Avval testni yeching (har bir savolga bitta urinish), keyin 6 ta masalani bajaring. Oxirida <b>Natija va yuborish</b> bo'limida natijani nusxalab, o'qituvchiga Telegram orqali yuboring.",
  quiz: [
    { q: "Quyidagilardan qaysi biri <code>number</code> turiga kiradi?",
      options: ["<code>\"15\"</code>", "<code>true</code>", "<code>15</code>", "<code>null</code>"], answer: 2,
      explain: "Qo'shtirnoqsiz yozilgan 15 — son. <code>\"15\"</code> esa matn." },
    { q: "Bu kod nima chiqaradi?", code: "console.log(typeof \"true\");",
      options: ["string", "boolean", "true", "undefined"], answer: 0,
      explain: "<code>\"true\"</code> qo'shtirnoq ichida, demak bu matn. Faqat qo'shtirnoqsiz <code>true</code> boolean bo'ladi." },
    { q: "Bu kod nima chiqaradi?", code: "console.log(\"8\" + 2);",
      options: ["10", "Xato", "NaN", "82"], answer: 3,
      explain: "Matn bilan <code>+</code> ishlatilsa, qiymatlar yopishtiriladi: \"82\"." },
    { q: "Bu kod nima chiqaradi?", code: "console.log(Number(\"8\") + 2);",
      options: ["82", "10", "\"10\"", "NaN"], answer: 1,
      explain: "<code>Number(\"8\")</code> matnni songa aylantiradi: 8 + 2 = 10." },
    { q: "Bu kod nima chiqaradi?", code: "let natija;\nconsole.log(natija);",
      options: ["null", "0", "undefined", "Xato"], answer: 2,
      explain: "O'zgaruvchi yaratilgan, lekin qiymat berilmagan, shuning uchun <code>undefined</code>." },
    { q: "<code>typeof null</code> nima beradi?",
      options: ["null", "object", "undefined", "number"], answer: 1,
      explain: "Bu JavaScript'ning 1995-yildan beri tuzatilmagan mashhur xatosi: <code>typeof null</code> → \"object\"." },
    { q: "Bu kod nima chiqaradi?", code: "console.log(Number(\"salom\"));",
      options: ["0", "salom", "Xato", "NaN"], answer: 3,
      explain: "Matnni songa aylantirib bo'lmasa, natija <code>NaN</code> (Not a Number) bo'ladi." },
    { q: "Qaysi biri kasr sonni to'g'ri yozilgan?",
      options: ["<code>3,14</code>", "<code>3.14</code>", "<code>\"3.14\"</code> (son sifatida)", "<code>3..14</code>"], answer: 1,
      explain: "JavaScript'da kasr nuqta bilan yoziladi: <code>3.14</code>. Qo'shtirnoqdagi <code>\"3.14\"</code> esa matn." },
    { q: "Formadan olingan qiymat qaysi turda bo'ladi?",
      options: ["Doim <code>string</code>", "Doim <code>number</code>", "Doim <code>boolean</code>", "Har xil, o'zi aniqlanadi"], answer: 0,
      explain: "Formadan va <code>prompt</code> dan kelgan qiymat har doim matn. Hisoblashdan oldin <code>Number()</code> bilan songa aylantiring." },
    { q: "<code>undefined</code> va <code>null</code> farqi nima?",
      options: ["Farqi yo'q, ikkalasi bir xil", "<code>null</code> — JS beradi, <code>undefined</code> — dasturchi yozadi", "<code>undefined</code> — qiymat berilmagan, <code>null</code> — dasturchi ataylab bo'sh qo'ygan", "<code>undefined</code> faqat sonlar uchun"], answer: 2,
      explain: "<code>undefined</code> — qiymat hali berilmagan (JS beradi). <code>null</code> — dasturchi ataylab \"bo'sh\" deb yozadi." }
  ],
  tasks: [
    {
      id: "turlar",
      title: "Pasport",
      text: `<p>Uchta <code>const</code> o'zgaruvchi yarating:</p>
             <ul><li><code>ism</code> — matn</li><li><code>yosh</code> — son</li><li><code>maktabdaOqiydi</code> — boolean</li></ul>
             <p>Har birining qiymatini, keyin turini chiqaring (jami 6 qator: avval uch qiymat, keyin uch tur).</p>`,
      expect: "Aziza\n14\ntrue\nstring\nnumber\nboolean",
      starter: "",
      vars: ["ism", "yosh", "maktabdaOqiydi"],
      hint: `<p>Qiymatlar: <code>console.log(ism);</code> Turlar: <code>console.log(typeof ism);</code>. <code>true</code> qo'shtirnoqsiz yoziladi.</p>`,
      check(h){
        if (h.type("ism") !== "string" || h.type("yosh") !== "number" || h.type("maktabdaOqiydi") !== "boolean") return "Turlar: <code>ism</code> — matn, <code>yosh</code> — son, <code>maktabdaOqiydi</code> — boolean bo'lsin.";
        if (!h.has(/const\s+ism/) || !h.has(/const\s+yosh/) || !h.has(/const\s+maktabdaOqiydi/)) return "Uchalasini <code>const</code> bilan yarating.";
        if (h.logs.length < 6) return "6 ta qator chiqishi kerak: 3 ta qiymat va 3 ta tur.";
        if (h.logs.slice(-3).join(",") !== "string,number,boolean") return "Oxirgi uch qator turlar bo'lsin: <code>string, number, boolean</code>.";
        if (h.count(/typeof/) < 3) return "Turlarni <code>typeof</code> bilan chiqaring.";
        return true;
      }
    },
    {
      id: "yigindi",
      title: "Matn narxlar",
      text: `<p>Ikkita narx matn bo'lib keldi. Ularning <b>yig'indisini</b> (son sifatida) hisoblab, <code>yigindi</code> o'zgaruvchisiga saqlang va chiqaring. Keyin <code>yigindi</code> ning turini ham chiqaring.</p>`,
      expect: "4000\nnumber",
      starter: `const birinchi = "2500";\nconst ikkinchi = "1500";\n`,
      vars: ["yigindi"],
      hint: `<p>Matnlarni qo'shsangiz yopishadi ("25001500"). Avval <code>Number()</code> bilan aylantiring.</p>`,
      check(h){
        if (!h.has(/const\s+birinchi\s*=\s*"2500"/) || !h.has(/const\s+ikkinchi\s*=\s*"1500"/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (h.type("yigindi") !== "number") return "<code>yigindi</code> son bo'lishi kerak. Hozir: " + h.type("yigindi") + ".";
        if (h.v("yigindi") !== 4000) return "<code>yigindi</code> 4000 bo'lishi kerak.";
        if (h.logs.slice(-2).join(",") !== "4000,number") return "Avval <code>4000</code>, keyin <code>number</code> chiqsin.";
        return true;
      }
    },
    {
      id: "aylantirish",
      title: "Number() sinovi",
      text: `<p>Quyidagi to'rtta ifodaning natijasini <code>console.log</code> bilan chiqaring (shu tartibda):</p>
             <ol><li><code>Number("")</code> (bo'sh matn)</li><li><code>Number(true)</code></li><li><code>Number(null)</code></li><li><code>Number(undefined)</code></li></ol>
             <p>Natijalarni avval o'zingiz taxmin qiling, keyin tekshiring.</p>`,
      expect: "0\n1\n0\nNaN",
      starter: "",
      hint: `<p>Har bir qator: <code>console.log(Number(true));</code> Bo'sh matn — qo'shtirnoq ichi bo'sh: <code>""</code>.</p>`,
      check(h){
        if (h.count(/Number\s*\(/) < 4) return "To'rttasi uchun ham <code>Number()</code> ishlating.";
        if (h.logs.slice(0, 4).join(",") !== "0,1,0,NaN") return "Kutilgan natija: <code>0, 1, 0, NaN</code> (shu tartibda).";
        return true;
      }
    },
    {
      id: "bosh",
      title: "Bo'sh qutilar",
      text: `<p>Ikkita o'zgaruvchi yarating:</p>
             <ul><li><code>telefon</code> — qiymat <b>bermasdan</b> (<code>let</code>)</li><li><code>manzil</code> — <code>const</code>, qiymati <code>null</code></li></ul>
             <p>Chiqaring: <code>telefon</code>, <code>manzil</code>, so'ng ikkalasining turi.</p>`,
      expect: "undefined\nnull\nundefined\nobject",
      starter: "",
      vars: ["telefon", "manzil"],
      hint: `<p><code>let telefon;</code> va <code>const manzil = null;</code>. Eslang: <code>typeof null</code> — <code>"object"</code>.</p>`,
      check(h){
        if (!h.has(/let\s+telefon\s*;/)) return "<code>telefon</code> ni <code>let telefon;</code> deb yarating (qiymatsiz).";
        if (h.v("manzil") !== null || !h.def("manzil")) return "<code>manzil</code> ning qiymati <code>null</code> bo'lsin.";
        if (h.logs.slice(-4).join(",") !== "undefined,null,undefined,object") return "Kutilgan: <code>undefined, null, undefined, object</code>.";
        return true;
      }
    },
    {
      id: "sinf",
      title: "Sinf nomi va yig'indi",
      text: `<p><code>yosh = 14</code> va <code>sinf = 8</code> berilgan. Ikki marta chiqaring:</p>
             <ol><li>ikkalasini <b>matn sifatida yopishtirib</b>: <code>148</code> (<code>String()</code> yordamida)</li><li>ikkalasini <b>son sifatida qo'shib</b>: <code>22</code></li></ol>`,
      expect: "148\n22",
      starter: `const yosh = 14;\nconst sinf = 8;\n`,
      hint: `<p><code>String(yosh) + String(sinf)</code> yopishtiradi. <code>yosh + sinf</code> esa ikki son bo'lgani uchun qo'shadi.</p>`,
      check(h){
        if (!h.has(/const\s+yosh\s*=\s*14/) || !h.has(/const\s+sinf\s*=\s*8/)) return "Berilgan ikki qatorni o'zgartirmang.";
        if (h.logs.slice(-2).join(",") !== "148,22") return "Kutilgan: avval <code>148</code>, keyin <code>22</code>.";
        if (!h.has(/String\s*\(/)) return "Birinchisi uchun <code>String()</code> dan foydalaning.";
        return true;
      }
    },
    {
      id: "bashorat",
      title: "Tur bashorati",
      text: `<p>Quyidagi uchta ifodaning <b>turini</b> <code>typeof</code> bilan chiqaring (ifodani qavsga oling):</p>
             <ol><li><code>10 + 5</code></li><li><code>"10" + 5</code></li><li><code>"10" * 5</code></li></ol>
             <p>Kodni yozishdan oldin javobni o'zingiz taxmin qiling.</p>`,
      expect: "number\nstring\nnumber",
      starter: "",
      hint: `<p>Qavs kerak, chunki <code>typeof</code> ifodaning faqat birinchi qismiga ta'sir qiladi: <code>console.log(typeof (10 + 5));</code> <code>+</code> matn bilan yopishtiradi, <code>*</code> esa hisoblaydi.</p>`,
      check(h){
        if (h.count(/typeof/) < 3) return "Uchala ifoda uchun ham <code>typeof</code> ishlating.";
        if (h.logs.slice(0, 3).join(",") !== "number,string,number") return "Kutilgan natija: <code>number, string, number</code>. Eslang: <code>\"10\" + 5</code> yopishtiradi, <code>\"10\" * 5</code> hisoblaydi.";
        return true;
      }
    }
  ]
};
