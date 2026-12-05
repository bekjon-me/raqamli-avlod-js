# 6-dars: Mini-loyiha №1 — "Kino chiptasi kassasi"

Bugun o'rgangan hamma narsamizni bitta dasturga yig'amiz!

Raqamli Avlod · JavaScript kursi · 6-dars

---

# Bugun nima qilamiz?

1. 1–5 darslarni tez takrorlaymiz
2. Katta masalani kichik qadamlarga bo'lamiz
3. Kino kassasi dasturini qadamma-qadam yozamiz
4. Dasturni jadval bilan sinaymiz
5. Xatolarni topishni o'rganamiz

Dars oxirida: yosh, talaba va seansga qarab chipta narxini hisoblaydigan dastur sizniki bo'ladi.

---

# Takrorlash: 1–2 darslar

```js
const ism = "Ali";          // o'zgarmaydi
let yosh = 14;              // o'zgaradi
yosh = yosh + 1;
console.log(typeof yosh);   // number
console.log(Number("14"));  // 14
```

- `const` — o'zgarmas quti, `let` — o'zgaradigan quti
- Turlar: matn (`"Ali"`), son (`14`), `true`/`false`
- `Number("14")` matnni songa aylantiradi

---

# Takrorlash: 3-dars

```js
const narx = 30000;
const soni = 3;
console.log(narx * soni);                  // 90000
console.log(`Jami: ${narx * soni} so'm`);  // Jami: 90000 so'm
console.log("14" + 1);                     // 141
console.log(Number("14") + 1);             // 15
```

- `+ - * / %` — hisoblash belgilari
- Backtick `` ` `` ichida `${...}` — matn ichiga qiymat qo'yadi
- Matn bilan son qo'shilsa — matn yopishadi: `"14" + 1` = `"141"`

---

# Takrorlash: 4–5 darslar

```js
const yosh = 15;
console.log(yosh >= 12 && yosh < 60);  // true
console.log(!(yosh > 18));             // true
const tur = yosh < 12 ? "Bola" : "Katta";
console.log(tur);                      // Katta
```

- `if / else if / else` — tepadan pastga tekshiradi, birinchi to'g'risi ishlaydi
- `&&` — ikkalasi kerak, `||` — bittasi yetadi, `!` — teskarisi
- `shart ? a : b` — ikki variantli qisqa tanlov
- `switch` — qiymatga qarab tanlaydi, `break` kerak

---

# Katta masalani qanday yeymiz?

Fil yeyish masalasi: **bir luqmadan** yeyiladi.

To'y dasturxoni ham shunday. Avval ro'yxat, keyin bittadan tayyorlanadi, oxirida hammasi birlashadi.

Dastur ham shunday:

1. Katta masalani **kichik qadamlarga** bo'lamiz
2. Har qadamni alohida yozamiz va sinaymiz
3. Oxirida qadamlar birlashadi

Chegarasi: bir qadam xato bo'lsa, keyingilari ham xato bo'ladi. Shuning uchun har qadamni sinaymiz.

---

# Loyiha: Kino kassasi qoidalari

Kassir bizdan quyidagini so'raydi: yosh, talabami, 3D seansmi, qaysi kun.

| Yosh | Asosiy narx |
|---|---|
| 5 gacha | Bepul (0) |
| 6 dan 11 gacha | 15000 |
| 12 dan 59 gacha | 30000 |
| 60 va undan katta | 20000 |

- Talaba va narx 20000 yoki undan ko'p: **20% chegirma**
- 3D seans: **+10000**
- Shanba va yakshanba: **+5000**

---

# Rejani qadamlarga bo'lamiz

1. Ma'lumotlarni yozamiz (`const`)
2. Yoshga qarab asosiy narxni topamiz (`if / else if`)
3. Talaba chegirmasini qo'llaymiz (`&&`)
4. 3D uchun qo'shimcha (`? :`)
5. Dam olish kuni uchun qo'shimcha (`switch`)
6. Chekni chiqaramiz (template literal)

Har qadam — o'tgan darsdan bitta mavzu. Yangi narsa yo'q, faqat birlashtiramiz!

---

# 1-qadam: ma'lumotlar

```js
const yosh = 25;
const talaba = true;
const format3D = false;
const kun = "seshanba";
```

- Kassir so'ragan to'rt narsa — to'rt quti
- `true` / `false` — "ha" / "yo'q" javoblari
- Qiymatlarni keyin o'zgartirib sinab ko'ramiz

Eslatma: haqiqiy saytda bu qiymatlar `prompt` yoki formadan keladi. Hozir `const` bilan beramiz.

---

# 2-qadam: asosiy narx

```js
let narx;
if (yosh < 6) { narx = 0; }
else if (yosh < 12) { narx = 15000; }
else if (yosh < 60) { narx = 30000; }
else { narx = 20000; }
```

Navbat o'xshatishi: kassir tepadan pastga so'raydi. Birinchi mos kelgan oynaga yo'naltiradi.

- `yosh = 4` bo'lsa: `4 < 6` to'g'ri → 0. Pastdagilar tekshirilmaydi.
- `yosh = 8` bo'lsa: `8 < 6` yo'q, `8 < 12` to'g'ri → 15000.

Shuning uchun kichikdan kattaga qarab yozdik.

---

# 3-qadam: talaba chegirmasi

```js
if (talaba && narx >= 20000) {
  narx = narx * 0.8;
}
console.log(narx);   // 24000
```

- `&&`: talaba **va** narx 20000 dan kam emas — ikkalasi kerak
- `narx * 0.8` — narxning 80 foizi, ya'ni 20% chegirma
- `yosh = 25`, `talaba = true`: `30000 * 0.8` = 24000

Bola chiptasi (15000) uchun chegirma yo'q — shart `false` bo'ladi.

---

# 4–5-qadamlar: qo'shimcha to'lovlar

```js
const qoshimcha = format3D ? 10000 : 0;

let dam = 0;
switch (kun) {
  case "shanba":
  case "yakshanba":
    dam = 5000;
    break;
}
```

- 3D bo'lsa +10000, bo'lmasa +0 — ikki variant, ternary qulay
- Ikki `case` ketma-ket: shanba ham, yakshanba ham 5000 beradi
- Boshqa kunlarda `dam` 0 bo'lib qoladi

---

# 6-qadam: chek

```js
const jami = narx + qoshimcha + dam;
console.log(`Yosh: ${yosh}`);
console.log(`Jami: ${jami} so'm`);
```

`yosh = 25`, talaba, 2D, seshanba bo'lsa:

```
Yosh: 25
Jami: 24000 so'm
```

Hisob: `24000 + 0 + 0`. Dastur tayyor!

---

# Dasturni jadval bilan sinaymiz

Imtihon o'xshatishi: bir xil dasturga bir necha xil "o'quvchi" yuboramiz.

| Yosh | Talaba | 3D | Kun | Kutilgan jami |
|---|---|---|---|---|
| 4 | yo'q | yo'q | dushanba | 0 |
| 25 | ha | yo'q | seshanba | 24000 |
| 8 | ha | yo'q | dushanba | 15000 |
| 70 | ha | ha | shanba | 31000 |
| 70 | yo'q | ha | yakshanba | 35000 |

Dastur javobi jadvaldagidan farq qilsa — xato bor!

---

# Chegaralarni sinang!

Xatolar ko'pincha **chegarada** yashiringan.

| Yosh | Kutilgan asosiy narx |
|---|---|
| 5 | 0 |
| 6 | 15000 |
| 11 | 15000 |
| 12 | 30000 |
| 59 | 30000 |
| 60 | 20000 |

Savol: 12 yoshli bola kattami yoki bolami? Qoidada aniq yozilgan bo'lishi kerak: **12 va undan katta — katta chipta**.

Qoida noaniq bo'lsa, dastur ham noaniq bo'ladi.

---

# Yoshni tekshirish

Yosh minus bo'lishi mumkinmi? Yoki 500 bo'lishi mumkinmi?

```js
const yosh = -3;

if (yosh < 0 || yosh > 120) {
  console.log("Yosh noto'g'ri");   // Yosh noto'g'ri
} else {
  console.log("Narxni hisoblaymiz");
}
```

- `||`: yosh 0 dan kichik **yoki** 120 dan katta — bittasi yetadi
- Dastur kutilmagan javobdan ham o'zini himoya qilishi kerak

---

# Tez-tez uchraydigan xatolar

| Xato | Nima bo'ladi | To'g'risi |
|---|---|---|
| `if (yosh < 12)` ni `if (yosh < 6)` dan oldin yozish | 3 yoshli bola ham 15000 to'laydi | Kichigidan boshlang |
| `if (talaba = true)` | `=` qiymat beradi, taqqoslamaydi | `if (talaba)` yoki `===` |
| `"14" + 1` | `"141"` chiqadi | `Number("14") + 1` |
| `yosh >= 6 && <= 11` | Kod xato beradi | `yosh >= 6 && yosh <= 11` |
| `switch` da `break` yo'q | Keyingi `case` ham ishlaydi | Har `case` oxirida `break` |

---

# Xatoni topamiz

```js
const yosh = 4;
let narx;
if (yosh < 12) { narx = 15000; }
else if (yosh < 6) { narx = 0; }
else { narx = 30000; }
console.log(narx);   // 15000 (0 bo'lishi kerak edi!)
```

Nima uchun? `4 < 12` birinchi bo'lib to'g'ri chiqdi. Dastur pastga tushmadi.

Tuzatish: `yosh < 6` ni tepaga yozing. Tepadan pastga o'qiladi, birinchi mos kelgani ishlaydi.

---

# Mini-savollar (og'zaki)

1. `yosh = 6` bo'lsa, asosiy narx qancha?
2. `talaba = true`, `narx = 15000`. Chegirma bo'ladimi?
3. `format3D = true` bo'lsa, `qoshimcha` nimaga teng?
4. `kun = "yakshanba"` bo'lsa, `dam` nimaga teng?
5. `"20" + 5` nima beradi?
6. Nega `else if` da kichik shart birinchi yoziladi?

Javoblar: `15000` · yo'q (15000 < 20000, shart `false`) · `10000` · `5000` · `"205"` · tepadan pastga tekshiriladi, birinchi to'g'risi ishlaydi

---

# Amaliyot vaqti!

Laboratoriya sahifasini oching: **https://bekjon-me.github.io/raqamli-avlod-js/dars-06/amaliyot.html**

- 10 ta masala, oddiydan murakkabga (oxirgisi bonus: to'liq kassa)
- Kodni yozing → **Ishga tushirish** (Ctrl + Enter)
- Natija to'g'ri bo'lsa — yashil belgi
- Qiynalsangiz — **Yordam** tugmasi

40 daqiqa. Kim birinchi bo'lib to'liq kassani yig'adi?

---

# Bugungi dars xulosasi

- Katta masala = kichik qadamlar. Har birini alohida yozib, sinaymiz
- `else if` tartibi muhim: kichigidan boshlang
- `&&` ikki shartni birlashtiradi, `? :` ikki variantdan tanlaydi, `switch` bir nechta `case` ni guruhlay oladi
- Dasturni jadval bilan sinang, ayniqsa **chegara** qiymatlarda
- Kutilmagan kiritishdan himoya: `yosh < 0 || yosh > 120`

---

# Uyga vazifa

Uyga vazifa sahifasi: **https://bekjon-me.github.io/raqamli-avlod-js/dars-06/uyga-vazifa.html**

1. **Test** — 1–5 darslardan 10 savol
2. **Masalalar** — 6 ta kod topshirig'i
3. Oxirida ismingizni yozing → **Natijani nusxalash** → o'qituvchiga Telegram'da yuboring

Keyingi dars: **Sikllar: `for` va `while`** — bir ishni 100 marta qo'lda yozmasdan, kompyuterga takrorlashni o'rgatamiz. Ko'paytirish jadvalini yozamiz!
