# 20-dars: localStorage va JSON

Sahifani yopsak ham, ma'lumot yo'qolmasin!

Raqamli Avlod · JavaScript kursi · 20-dars

---

# Bugun nima qilamiz?

1. Takrorlaymiz: forma, `submit`, `preventDefault`
2. Muammo: sahifani yangilasak, hamma narsa yo'qoladi
3. `localStorage` — brauzerning daftari
4. `setItem`, `getItem`, `removeItem`
5. `JSON.stringify` va `JSON.parse` — massiv va obyektni saqlash
6. Birinchi kirish: `null` va `|| []`
7. Saqlanadigan to-do list

Dars oxirida: vazifalar ro'yxati sahifa yopilsa ham o'chmaydi.

---

# Takrorlash

Oldingi darsda formani tutdik:

```js
forma.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log(ism.value.trim());
});
```

Savol: `ism.value` qanday turda bo'ladi?

Javob: doim matn (string).

---

# Muammo: sahifa hamma narsani unutadi

To-do listga 3 ta vazifa yozdingiz. Sahifani yangiladingiz (F5) — ro'yxat bo'sh!

Sabab: o'zgaruvchilar kompyuter xotirasida (operativ xotira) yashaydi. Sahifa yopilsa, ular o'chadi.

O'xshatish: doskaga yozilgan yozuv. Dars tugadi, doska artildi, yozuv yo'q.

Bizga doska emas, **daftar** kerak.

---

# `localStorage` — brauzerning daftari

`localStorage` — brauzer har bir sayt uchun tutadigan kichik daftar.

- Sahifa yopilsa ham yozuv qoladi
- Kompyuter o'chsa ham qoladi
- Har bir yozuvning **nomi** (kalit) va **mazmuni** (qiymat) bor

Daftar sahifasi shunday ko'rinadi:

```
ism   →  Ali
til   →  uz
```

Kalit — yorliq. Qiymat — ichidagi yozuv.

---

# Yozish: `setItem`

Daftarga yozamiz: kalit va qiymat.

```js
localStorage.setItem("ism", "Ali");
```

Bu qator "ism" degan yorliqqa "Ali" deb yozib qo'yadi.

Yana shu kalitga yozsak — eski qiymat o'chib, yangisi qoladi.

```js
localStorage.setItem("ism", "Vali"); // endi ism → Vali
```

---

# O'qish: `getItem`

Daftardan o'qiymiz: faqat kalitni aytamiz.

```js
localStorage.setItem("ism", "Ali");
console.log(localStorage.getItem("ism")); // Ali
console.log(localStorage.getItem("yosh")); // null
```

Yozilmagan kalit uchun javob — `null` ("yo'q"). Xato emas, shunchaki "bunday yozuv yo'q".

---

# O'chirish: `removeItem` va `clear`

```js
localStorage.removeItem("ism"); // faqat "ism" o'chadi
localStorage.clear();           // butun daftar tozalanadi
```

Ehtiyot bo'ling: `clear()` hammasini o'chiradi. Odatda `removeItem` yetarli.

---

# Katta qoida: daftarga faqat matn yoziladi

```js
localStorage.setItem("ball", 10);
const ball = localStorage.getItem("ball");
console.log(typeof ball); // string
console.log(ball + 5);    // 105 (!)
console.log(Number(ball) + 5); // 15
```

10 ni yozsak ham, daftarda `"10"` (matn) turadi.

O'xshatish: daftarga faqat so'z yozish mumkin. Sonni ham so'z qilib yozadi.

Yechim: o'qiganda `Number()` (2-dars).

---

# Muammo: massiv va obyekt

Vazifalar ro'yxati — massiv. Uni daftarga yozamiz:

```js
localStorage.setItem("t", { ism: "Ali" });
console.log(localStorage.getItem("t")); // [object Object]
```

Daftarga `[object Object]` yozildi — bu ma'nosiz yozuv. Ali yo'qolib ketdi.

Daftar faqat matnni tushunadi. Demak, massivni **matnga aylantirish** kerak.

---

# JSON — hammaga tushunarli matn

JSON — obyekt va massivni matn ko'rinishida yozish qoidasi.

```js
const talaba = { ism: "Ali", yosh: 13 };
console.log(JSON.stringify(talaba));
// {"ism":"Ali","yosh":13}
console.log(JSON.stringify(["Non", "Sut"]));
// ["Non","Sut"]
```

Ko'rinishi JavaScript'ga o'xshaydi, lekin bu **matn**.

---

# O'xshatish: plov va idish

Plovni to'g'ridan-to'g'ri sumkaga solib bo'lmaydi. Uni idishga solamiz.

- `JSON.stringify` — plovni idishga soladi (obyekt → matn)
- `JSON.parse` — idishdan chiqarib, likopchaga soladi (matn → obyekt)

Chegarasi: idishga faqat oddiy narsa sig'adi: matn, son, ro'yxat, obyekt. Funksiya (metod) idishga tushmaydi.

---

# `JSON.parse` — matndan qaytarish

```js
const matn = '{"ism":"Ali","yosh":13}';
const talaba = JSON.parse(matn);
console.log(talaba.ism);   // Ali
console.log(talaba.yosh);  // 13
console.log(typeof talaba); // object
```

Endi `talaba.ism` ishlaydi. Matnning o'zida `.ism` yo'q edi.

JSON'da matnlar faqat **qo'sh tirnoqda** bo'ladi: `"ism"`. Bitta tirnoq (`'ism'`) — xato.

---

# Saqlash va o'qish: to'liq yo'l

```js
const royxat = ["Non", "Sut"];
// saqlash: massiv → matn → daftar
localStorage.setItem("royxat", JSON.stringify(royxat));
// o'qish: daftar → matn → massiv
const qaytdi = JSON.parse(localStorage.getItem("royxat"));
console.log(qaytdi.length); // 2
```

Eslab qoling: **yozganda stringify, o'qiganda parse.**

---

# Birinchi kirish: `null` muammosi

Sayt birinchi marta ochilganda daftar bo'sh. `getItem` — `null` beradi.

```js
const matn = localStorage.getItem("royxat"); // null
const royxat = JSON.parse(matn) || [];
console.log(royxat); // []
```

`JSON.parse(null)` xato bermaydi, `null` qaytaradi. `|| []` (5-dars) uni bo'sh massivga aylantiradi.

Xuddi: "Daftar bo'sh bo'lsa, yangi bo'sh ro'yxat boshla."

---

# Ikkita yordamchi funksiya

Har safar yozmaslik uchun funksiya (9-dars):

```js
function yukla() {
  return JSON.parse(localStorage.getItem("vazifalar")) || [];
}
function saqla(royxat) {
  localStorage.setItem("vazifalar", JSON.stringify(royxat));
}
```

`yukla()` — daftardan ro'yxat oladi. `saqla(royxat)` — daftarga yozadi.

---

# Saqlanadigan to-do list

Reja:

1. Sahifa ochilganda: `yukla()` → har vazifa uchun `li` yasaymiz
2. Forma yuborilganda: vazifani massivga qo'shamiz, `saqla()`, `li` qo'shamiz

```js
const vazifalar = yukla();
vazifalar.forEach((v) => {
  const li = document.createElement("li");
  li.textContent = v;
  royxat.append(li);
});
```

Bu 18-darsdagi LEGO usuli. Yangi narsa faqat `yukla` va `saqla`.

---

# Vazifa qo'shganda

```js
forma.addEventListener("submit", (event) => {
  event.preventDefault();
  vazifalar.push(kiritish.value.trim());
  saqla(vazifalar);
  // ... li yasab qo'shamiz
});
```

Muhim: massivni o'zgartirgach, `saqla()` ni **chaqirishni unutmang**. Aks holda o'zgarish faqat sahifada qoladi.

---

# Tez-tez uchraydigan xatolar

1. **`stringify` unutildi** — daftarda `[object Object]` paydo bo'ladi.
2. **`parse` unutildi** — `getItem` matn beradi, `.push` ishlamaydi.
3. **Son matn bo'lib qoldi** — `"10" + 5` → `"105"`. `Number()` ishlating.
4. **`|| []` unutildi** — birinchi kirishda `null` bilan ishlab xato chiqadi.
5. **`saqla()` chaqirilmadi** — yangilasangiz, o'zgarish yo'qoladi.

---

# Xato misoli

```js
const royxat = JSON.parse(localStorage.getItem("royxat"));
royxat.push("Non");
```

Birinchi kirishda `getItem` → `null`, `JSON.parse(null)` → `null`. Keyin:

`TypeError: Cannot read properties of null (reading 'push')`

Sabab: `null` ning `push`i yo'q.

To'g'risi:

```js
const royxat = JSON.parse(localStorage.getItem("royxat")) || [];
```

---

# Mini-savollar

1. `localStorage.getItem("yoq")` nima beradi?
   Javob: `null`.
2. `localStorage.setItem("a", 5)` dan keyin `typeof localStorage.getItem("a")`?
   Javob: `"string"`.
3. Massivni daftarga yozishdan oldin nima qilinadi?
   Javob: `JSON.stringify`.
4. `JSON.parse('{"ism":"Ali"}').ism` nima?
   Javob: `Ali`.
5. Nega `JSON.parse(...) || []` yozamiz?
   Javob: birinchi kirishda daftar bo'sh (`null`) bo'ladi.

---

# Amaliyot vaqti!

40 daqiqa. 9 ta masala: oddiydan murakkabga, oxirgisi bonus.

Havola: https://bekjon-me.github.io/raqamli-avlod-js/dars-20/amaliyot.html

Maslahat: tiqilib qolsangiz "Yordam" tugmasini bosing.

---

# Xulosa

- `localStorage` — brauzerning daftari: sahifa yopilsa ham qoladi
- `setItem(kalit, qiymat)`, `getItem(kalit)`, `removeItem(kalit)`
- Daftarga faqat matn yoziladi; son — `Number()`
- Massiv/obyekt: yozganda `JSON.stringify`, o'qiganda `JSON.parse`
- Birinchi kirishda `getItem` → `null`: `|| []`
- O'zgartirgach `saqla()` ni chaqiring

---

# Uyga vazifa

10 savollik test + 6 ta kod masalasi. Birida xatoni topib tuzatasiz.

Havola: https://bekjon-me.github.io/raqamli-avlod-js/dars-20/uyga-vazifa.html

Keyingi dars: **Taymerlar** — `setTimeout`, `setInterval` va `Date`: sahifa o'zi vaqtni sanaydi!
