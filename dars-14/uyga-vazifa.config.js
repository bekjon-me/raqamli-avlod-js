window.LAB = {
  mode: "uyga-vazifa",
  storageKey: "rajs-d14-uv-v1",
  pageTitle: "JS Uyga vazifa · 14-dars",
  eyebrow: "14-dars · Uyga vazifa",
  title: "Obyektlar",
  reportTitle: "JavaScript · 14-dars uyga vazifasi",
  intro: "Avval testni yeching (har bir savolga bitta urinish), keyin 6 ta masalani bajaring. Oxirida <b>Natija va yuborish</b> bo'limida natijani nusxalab, o'qituvchiga Telegram orqali yuboring.",
  quiz: [
    { q: "Obyektda ma'lumot qanday yoziladi?",
      options: ["<code>[ism, yosh]</code>","<code>{ ism: \"Ali\", yosh: 13 }</code>","<code>( ism = \"Ali\" )</code>","<code>ism: \"Ali\"; yosh: 13</code>"], answer: 1,
      explain: "Obyekt figurali qavs <code>{ }</code> ichida, <code>kalit: qiymat</code> juftliklari vergul bilan ajratib yoziladi." },
    { q: "Bu kod nima chiqaradi?", code: "const t = { ism: \"Ali\", yosh: 13 };\nconsole.log(t.yosh);",
      options: ["<code>yosh</code>","<code>undefined</code>","<code>Ali</code>","<code>13</code>"], answer: 3,
      explain: "<code>t.yosh</code> — <code>yosh</code> katagidagi qiymat: 13." },
    { q: "Bu kod nima chiqaradi?", code: "const t = { ism: \"Ali\" };\nconsole.log(t.sinf);",
      options: ["<code>undefined</code>","Xato xabari","<code>null</code>","<code>0</code>"], answer: 0,
      explain: "Bor bo'lmagan katakni o'qisak, xato chiqmaydi — natija <code>undefined</code>." },
    { q: "Bu kod nima chiqaradi?", code: "const t = { yosh: 13 };\nconst k = \"yosh\";\nconsole.log(t.k);",
      options: ["<code>13</code>","<code>\"yosh\"</code>","<code>ReferenceError</code>","<code>undefined</code>"], answer: 3,
      explain: "<code>t.k</code> aynan <code>k</code> nomli katakni qidiradi. O'zgaruvchidagi kalit uchun <code>t[k]</code> yozish kerak." },
    { q: "Bu kod nima chiqaradi?", code: "const t = { a: 1 };\nt.b = 2;\nconsole.log(Object.keys(t).length);",
      options: ["<code>1</code>","<code>3</code>","<code>2</code>","<code>undefined</code>"], answer: 2,
      explain: "<code>t.b = 2</code> yangi katak qo'shadi. Endi kalitlar: <code>a</code> va <code>b</code> — 2 ta." },
    { q: "Bu kod nima chiqaradi?", code: "const t = { ism: \"Ali\", yosh: 13 };\nt.yosh = 14;\nconsole.log(t.yosh);",
      options: ["<code>13</code>","<code>TypeError</code> (<code>const</code> o'zgarmaydi)","<code>undefined</code>","<code>14</code>"], answer: 3,
      explain: "<code>const</code> o'zgaruvchi boshqa obyektga o'tmaydi, lekin obyektning ichi o'zgaradi." },
    { q: "<code>Object.values({ a: 5, b: 7 })</code> nima qaytaradi?",
      options: ["<code>[5, 7]</code>","<code>[\"a\", \"b\"]</code>","<code>12</code>","<code>{ a: 5, b: 7 }</code>"], answer: 0,
      explain: "<code>Object.values</code> — qiymatlar massivi. Kalitlar massivi uchun <code>Object.keys</code>." },
    { q: "Bu kod nima chiqaradi?", code: "const t = { ism: \"Ali\" };\nconsole.log(\"ism\" in t, \"yosh\" in t);",
      options: ["<code>true true</code>","<code>false true</code>","<code>false false</code>","<code>true false</code>"], answer: 3,
      explain: "<code>\"kalit\" in obyekt</code> — katak bormi, shuni tekshiradi. <code>ism</code> bor, <code>yosh</code> yo'q." },
    { q: "Bu kod nima chiqaradi?", code: "const t = {\n  ism: \"Ali\",\n  salom: () => console.log(\"Men \" + this.ism)\n};\nt.salom();",
      options: ["<code>Men Ali</code>","<code>Men undefined</code>","<code>Men</code>","<code>TypeError</code>"], answer: 1,
      explain: "Arrow funksiyada <code>this</code> obyektni bildirmaydi. Metodni <code>salom() { ... }</code> shaklida yozing." },
    { q: "Bu kod nima beradi?", code: "const t = { ism: \"Ali\" };\nconsole.log(t.manzil.shahar);",
      options: ["<code>undefined</code>","<code>TypeError</code>: <code>undefined</code> ning ichini o'qib bo'lmaydi","<code>null</code>","<code>\"shahar\"</code>"], answer: 1,
      explain: "<code>t.manzil</code> — <code>undefined</code>. <code>undefined</code> ichidagi <code>shahar</code> ni o'qishga urinish xato beradi." }
  ],
  tasks: [
    {
      id: "xato-kalit",
      title: "Xatoni top: o'zgaruvchidagi kalit",
      text: `<p><code>qiymat(obj, kalit)</code> funksiyasi obyektdan shu kalitdagi qiymatni qaytarishi kerak, lekin <code>undefined</code> qaytaryapti. Tuzating:</p>
             <pre>13\nAli</pre>`,
      expect: "13\nAli",
      starter: `const qiymat = (obj, kalit) => {\n  return obj.kalit;\n};\nconst t = { ism: "Ali", yosh: 13 };\nconsole.log(qiymat(t, "yosh"));\nconsole.log(qiymat(t, "ism"));\n`,
      vars: ["qiymat({ a: 1, b: 2 }, 'b')"],
      hint: `<p>Kalit o'zgaruvchida turibdi. Nuqta emas, qavs kerak.</p>`,
      check(h){
        if (h.v("qiymat({ a: 1, b: 2 }, 'b')") !== 2) return "<code>qiymat({ a: 1, b: 2 }, \"b\")</code> 2 qaytarishi kerak. O'zgaruvchidagi kalit uchun qavs ishlatiladi.";
        if (h.logs.join("|") !== "13|Ali") return "Chiqish: <code>13</code> va <code>Ali</code> (alohida qatorlarda).";
        return true;
      }
    },
    {
      id: "kitob",
      title: "Kitob kartochkasi",
      text: `<p><code>kitob</code> obyektini yarating: <code>nom</code> — <code>"Alpomish"</code>, <code>narx</code> — <b>35000</b>, <code>sahifa</code> — <b>120</b>. Keyin <code>narx</code> ni 40000 ga o'zgartiring va <code>nom</code>, <code>narx</code> ni chiqaring:</p>
             <pre>Alpomish\n40000</pre>`,
      expect: "Alpomish\n40000",
      starter: ``,
      vars: ["JSON.stringify(kitob)"],
      hint: `<p><code>const kitob = { nom: "Alpomish", ... };</code>, keyin <code>kitob.narx = 40000;</code></p>`,
      check(h){
        const o = h.v("JSON.stringify(kitob)");
        if (o === undefined) return "<code>kitob</code> obyektini yarating.";
        const k = JSON.parse(o);
        if (k.nom !== "Alpomish" || k.sahifa !== 120) return "<code>nom</code> — <code>\"Alpomish\"</code>, <code>sahifa</code> — 120 bo'lishi kerak.";
        if (k.narx !== 40000) return "Oxirida <code>narx</code> 40000 bo'lishi kerak.";
        if (h.logs.join("|") !== "Alpomish|40000") return "Chiqish: <code>Alpomish</code> va <code>40000</code> (alohida qatorlarda).";
        return true;
      }
    },
    {
      id: "tozalash",
      title: "Kartochkani tahrirlang",
      text: `<p><code>profil</code> obyekti berilgan. Uchta ish: <code>email</code> ni <code>"ali@mail.uz"</code> ga o'zgartiring; vaqtinchalik <code>tmp</code> katagini o'chiring; <code>id</code> katagini <b>7</b> qiymat bilan qo'shing. Keyin <code>Object.keys(profil)</code> ni chiqaring.</p>
             <pre>["login", "email", "id"]</pre>`,
      expect: '["login", "email", "id"]',
      starter: `const profil = { login: "ali13", email: "eski@mail.uz", tmp: "xxx" };\n`,
      vars: ["JSON.stringify(profil)"],
      hint: `<p>O'zgartirish: <code>profil.email = ...</code>. O'chirish: <code>delete profil.tmp</code>. Qo'shish: <code>profil.id = 7</code>.</p>`,
      check(h){
        if (h.v("JSON.stringify(profil)") !== '{"login":"ali13","email":"ali@mail.uz","id":7}') return "<code>profil</code> = <code>{ login: \"ali13\", email: \"ali@mail.uz\", id: 7 }</code> bo'lishi kerak (<code>tmp</code> yo'q).";
        if (!h.has(/Object\s*\.\s*keys/)) return "<code>Object.keys(profil)</code> ni chiqaring.";
        if (h.logs.join("|") !== '["login", "email", "id"]') return "Chiqish: <code>[\"login\", \"email\", \"id\"]</code>.";
        return true;
      }
    },
    {
      id: "nechta-katak",
      title: "Nechta katak?",
      text: `<p><code>nechtaKatak(obj)</code> funksiyasini yozing: obyektda nechta katak (kalit) borligini qaytarsin. Keyin <code>nechtaKatak({ a: 1, b: 2, c: 3 })</code> ni chiqaring:</p>
             <pre>3</pre>`,
      expect: "3",
      starter: ``,
      vars: ["nechtaKatak({ a: 1, b: 2, c: 3 })", "nechtaKatak({})", "nechtaKatak({ x: 0 })", "nechtaKatak({ ism: 'A', yosh: 1 })"],
      hint: `<p><code>Object.keys(obj)</code> massiv beradi. Massivning uzunligi nima edi?</p>`,
      check(h){
        if (h.v("nechtaKatak({ a: 1, b: 2, c: 3 })") !== 3 || h.v("nechtaKatak({})") !== 0 || h.v("nechtaKatak({ x: 0 })") !== 1 || h.v("nechtaKatak({ ism: 'A', yosh: 1 })") !== 2) return "<code>nechtaKatak({ a: 1, b: 2, c: 3 })</code> = 3, <code>nechtaKatak({})</code> = 0 bo'lishi kerak. Natijani <b>qaytaryapsizmi</b>?";
        if (h.logs.join("|") !== "3") return "Oxirida <code>nechtaKatak({ a: 1, b: 2, c: 3 })</code> ni chiqaring: <code>3</code>.";
        return true;
      }
    },
    {
      id: "hisoblagich",
      title: "Hisoblagich obyekti",
      text: `<p><code>hisoblagich</code> obyektini yarating: <code>son</code> katagi 0 dan boshlansin, <code>oshir</code> metodi <code>son</code> ni 1 ga oshirsin (<code>this</code> ishlating). Metodni <b>ikki marta</b> chaqiring va <code>son</code> ni chiqaring:</p>
             <pre>2</pre>`,
      expect: "2",
      starter: ``,
      vars: ["hisoblagich.son", "typeof hisoblagich.oshir"],
      hint: `<p><code>oshir() { this.son = this.son + 1; }</code>. Chaqirish: <code>hisoblagich.oshir();</code></p>`,
      check(h){
        if (h.v("typeof hisoblagich.oshir") !== "function") return "<code>hisoblagich</code> da <code>oshir</code> metodi bo'lishi kerak.";
        if (!h.has(/this\s*\./)) return "Metod ichida <code>this.son</code> ishlating.";
        if (h.v("hisoblagich.son") !== 2) return "Metodni ikki marta chaqirgandan keyin <code>son</code> = 2 bo'lishi kerak.";
        if (h.logs.join("|") !== "2") return "Oxirida <code>hisoblagich.son</code> ni chiqaring: <code>2</code>.";
        return true;
      }
    },
    {
      id: "savat-jami",
      title: "Savat yig'indisi",
      text: `<p><code>jami(savat)</code> funksiyasini yozing: obyektdagi hamma <b>qiymatlar</b> (narxlar) yig'indisini qaytarsin. <code>Object.values</code> va <code>reduce</code> ishlating. Keyin <code>jami(savat)</code> ni chiqaring:</p>
             <pre>25000</pre>`,
      expect: "25000",
      starter: `const savat = { non: 4000, sut: 9000, tuxum: 12000 };\n`,
      vars: ["jami(savat)", "jami({})", "jami({ a: 5 })", "jami({ a: 1, b: 2 })"],
      hint: `<p><code>Object.values(savat)</code> narxlar massivini beradi. Massivni <code>reduce((a, n) =&gt; a + n, 0)</code> bilan yig'ing.</p>`,
      check(h){
        if (!h.has(/Object\s*\.\s*values/)) return "<code>Object.values</code> dan foydalaning.";
        if (!h.has(/\.reduce\s*\(/)) return "<code>reduce</code> dan foydalaning.";
        if (h.v("jami(savat)") !== 25000 || h.v("jami({})") !== 0 || h.v("jami({ a: 5 })") !== 5 || h.v("jami({ a: 1, b: 2 })") !== 3) return "<code>jami(savat)</code> = 25000, <code>jami({})</code> = 0 bo'lishi kerak. <code>reduce</code> da boshlang'ich qiymat <code>0</code> va <code>return</code> ni unutmang.";
        if (h.logs.join("|") !== "25000") return "Oxirida <code>jami(savat)</code> ni chiqaring: <code>25000</code>.";
        return true;
      }
    }
  ]
};
