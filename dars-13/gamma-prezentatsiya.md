# 13-dars: Massiv metodlari

Sikl yozmasdan massivni aylanib chiqamiz.

Raqamli Avlod · JavaScript kursi · 13-dars

---

# Bugun nima qilamiz?

1. Takrorlaymiz: massiv + sikl
2. `forEach` — har bir elementga ish qilish
3. `map` — har bir elementni o'zgartirish
4. `filter` — kerakli elementlarni ajratish
5. `find` — birinchisini topish
6. `reduce` — hammasini bittaga yig'ish
7. Metodlarni zanjirga ulash

Dars oxirida: o'quvchilar baholari bo'yicha statistika chiqara olasiz.

---

# Takrorlash: 11–12 darslar

```js
const baholar = [5, 3, 4];
let jami = 0;
for (let i = 0; i < baholar.length; i++) {
  jami += baholar[i];
}
console.log(jami);   // 12
```

- Massiv: `[a, b, c]`, indeks 0 dan boshlanadi
- Aylanib chiqish uchun `for` kerak edi
- Har safar `let i = 0; i < ...length; i++` yozish uzun

Bugun: shu ishni **qisqa** qiladigan metodlar.

---

# Metod va funksiya berish

Bugungi metodlarga **funksiya** beramiz. Arrow funksiyani 10-darsdan bilasiz.

```js
const ikkilik = (x) => x * 2;
console.log(ikkilik(4));   // 8
```

Metod massivning har bir elementi uchun bu funksiyani **o'zi chaqiradi**.

O'xshatish: ustozga topshiriq beramiz: "Har bir o'quvchi uchun mana shuni qil". Ustoz sinfni o'zi aylanib chiqadi.

---

# forEach — har biriga ish qil

```js
const ismlar = ["Ali", "Vali", "Madina"];
ismlar.forEach((ism) => {
  console.log("Salom, " + ism);
});
// Salom, Ali
// Salom, Vali
// Salom, Madina
```

- `forEach` — "har biri uchun"
- Funksiyadagi `ism` — hozirgi element
- Sikl yozmadik, `i` ham kerak bo'lmadi

O'xshatish: ustoz sinfni aylanib, har biriga salom beradi.

---

# forEach: indeks bilan

```js
const ismlar = ["Ali", "Vali", "Madina"];
ismlar.forEach((ism, i) => {
  console.log((i + 1) + "-o'rin: " + ism);
});
// 1-o'rin: Ali
// 2-o'rin: Vali
// 3-o'rin: Madina
```

Ikkinchi parametr — element **raqami** (indeks). Kerak bo'lmasa yozmaymiz.

Muhim: `forEach` **hech narsa qaytarmaydi**. Uning ishi — faqat "qilish".

---

# map — har birini o'zgartir

Muammo: hamma narxni 2 baravar oshirish kerak. Natija yangi ro'yxat bo'lsin.

```js
const narx = [10000, 20000, 30000];
const yangi = narx.map((n) => n * 2);
console.log(yangi);   // [ 20000, 40000, 60000 ]
console.log(narx);    // [ 10000, 20000, 30000 ]
```

- `map` **yangi massiv** qaytaradi
- Elementlar soni bir xil
- Eski massiv **o'zgarmaydi**

O'xshatish: non yopish. Har bir xamirdan bitta non chiqadi. Nonlar yangi savatda, xamir joyida.

---

# map: qoida

```js
const sonlar = [1, 2, 3];
const kvadrat = sonlar.map((x) => x * x);
console.log(kvadrat);   // [ 1, 4, 9 ]
```

Qoida: funksiya **bitta element oladi** va **yangi qiymat qaytaradi**. Shu qiymatlardan yangi massiv yig'iladi.

Natijani `const` ga olmasak, yo'qoladi!

---

# filter — kerakligini ajrat

Muammo: baholar ichidan faqat 4 va 5 larni olish.

```js
const baholar = [5, 3, 4, 2, 5];
const yaxshi = baholar.filter((b) => b >= 4);
console.log(yaxshi);   // [ 5, 4, 5 ]
```

- Funksiya `true` yoki `false` qaytaradi
- `true` bo'lganlar yangi massivga tushadi
- Eski massiv o'zgarmaydi

O'xshatish: bozorda pishgan olmalarni ajratish. Mos kelganlar yangi savatga tushadi.

---

# filter: hech biri mos kelmasa

```js
const baholar = [5, 3, 4, 2, 5];
console.log(baholar.filter((b) => b > 5));   // []
console.log(baholar.filter((b) => b === 5).length);   // 2
```

- Mos kelmasa — **bo'sh massiv** `[]` (xato emas)
- `.length` bilan nechta mos kelganini sanash mumkin

Bo'sh savat ham savat.

---

# find — birinchisini top

```js
const soz = [12, 7, 15, 9];
console.log(soz.find((x) => x > 10));    // 12
console.log(soz.find((x) => x > 100));   // undefined
```

- `find` **bitta element** qaytaradi: birinchi mos kelganini
- Topgach to'xtaydi (15 ni ko'rmaydi ham)
- Topilmasa — `undefined`

`filter` va `find` farqi: `filter` — hamma mos kelganlar (massiv), `find` — faqat birinchisi.

---

# findIndex — qaysi o'rinda?

```js
const soz = [12, 7, 15, 9];
console.log(soz.findIndex((x) => x > 10));    // 0
console.log(soz.findIndex((x) => x > 100));   // -1
```

`findIndex` elementni emas, uning **indeksini** beradi. Topilmasa `-1` (11-darsdagi `indexOf` kabi).

---

# reduce — hammasini bittaga yig'

Muammo: chek yig'indisini topish. Ko'p narxdan **bitta** son kerak.

```js
const narx = [5000, 12000, 3000];
const jami = narx.reduce((yigilgan, n) => yigilgan + n, 0);
console.log(jami);   // 20000
```

- `0` — boshlang'ich qiymat (bo'sh hamyon)
- Funksiya ikki narsa oladi: **yig'ilgan** va **hozirgi element**
- Funksiya qaytargan qiymat — keyingi qadamdagi "yig'ilgan"

O'xshatish: cho'ntakka pul yig'ish. Har safar bittasini qo'shasan.

---

# reduce: qadamma-qadam

```js
[5000, 12000, 3000].reduce((acc, n) => {
  console.log("yig'ilgan=" + acc + ", element=" + n);
  return acc + n;
}, 0);
// yig'ilgan=0, element=5000
// yig'ilgan=5000, element=12000
// yig'ilgan=17000, element=3000
```

Oxirgi `return` — `20000` — `reduce` ning javobi.

`acc` — "accumulator", ya'ni yig'ilgan. Qisqa nom.

---

# reduce: eng katta son

```js
const sonlar = [3, 9, 4];
const eng = sonlar.reduce((a, n) => (n > a ? n : a), sonlar[0]);
console.log(eng);   // 9
```

Yig'indidan boshqa narsa ham yig'ish mumkin. Bu yerda yig'ilgan qiymat — "hozirgacha eng katta son".

Boshlang'ich qiymat — birinchi element.

---

# Zanjir: metodlarni ulash

`map` va `filter` massiv qaytaradi. Demak, ketidan yana metod chaqirsa bo'ladi.

```js
const baholar = [5, 3, 4, 2, 5];
const yaxshiJami = baholar
  .filter((b) => b >= 4)
  .reduce((a, b) => a + b, 0);
console.log(yaxshiJami);   // 14
```

Qadamlar: `[5, 3, 4, 2, 5]` → `[5, 4, 5]` → `14`

O'xshatish: zavod konveyeri. Har bir stansiya o'z ishini qiladi.

---

# Qaysi metodni tanlayman?

| Nima kerak? | Metod | Natija |
|---|---|---|
| Har biriga ish qilish (chop etish) | `forEach` | `undefined` |
| Har birini o'zgartirish | `map` | yangi massiv |
| Faqat mosini olish | `filter` | yangi massiv |
| Birinchi mosini topish | `find` | element yoki `undefined` |
| Bittaga yig'ish | `reduce` | bitta qiymat |

---

# Xato 1: return unutildi

```js
const sonlar = [1, 2, 3];
const q = sonlar.map((n) => { n * 2 });
console.log(q);   // [ undefined, undefined, undefined ]
```

Sabab: `{ }` yozdik, lekin `return` yo'q (10-darsdagi qoida!).

To'g'risi:

```js
const q = sonlar.map((n) => { return n * 2; });
const w = sonlar.map((n) => n * 2);   // yoki {} siz
```

---

# Xato 2: natijani saqlamaslik

```js
const sonlar = [1, 2, 3];
sonlar.map((n) => n * 2);
console.log(sonlar);   // [ 1, 2, 3 ]  (o'zgarmadi!)
```

`map` va `filter` eski massivni **o'zgartirmaydi**. Yangisini beradi. Uni `const` ga olish kerak.

Yana bir xato: `forEach` dan natija kutish.

```js
const r = sonlar.forEach((n) => n * 2);
console.log(r);   // undefined
```

---

# Xato 3: reduce da boshlang'ich qiymat

```js
console.log([].reduce((a, n) => a + n, 0));   // 0
console.log([].reduce((a, n) => a + n));
// TypeError: Reduce of empty array with no initial value
```

Massiv bo'sh bo'lishi mumkin. Boshlang'ich qiymat bo'lmasa — xato.

Qoida: `reduce` da **doim** boshlang'ich qiymat yozing. Va funksiya ichida `return` ni unutmang!

---

# Mini-savollar (og'zaki)

1. `[1, 2, 3].map((x) => x + 1)` nima beradi?
2. `[5, 2, 8].filter((x) => x > 4)` nima beradi?
3. `[5, 2, 8].find((x) => x > 100)` nima beradi?
4. `[1, 2, 3].reduce((a, x) => a + x, 0)` nechaga teng?
5. `forEach` nima qaytaradi?
6. `map` eski massivni o'zgartiradimi?

Javoblar: `[2, 3, 4]` · `[5, 8]` · `undefined` · `6` · `undefined` · yo'q, yangisini beradi

---

# Amaliyot vaqti!

Laboratoriya sahifasini oching: **https://bekjon-me.github.io/raqamli-avlod-js/dars-13/amaliyot.html**

- 9 ta masala, oddiydan murakkabga (oxirgisi bonus)
- Kodni yozing → **Ishga tushirish** (Ctrl + Enter)
- Natija to'g'ri bo'lsa — yashil belgi
- Qiynalsangiz — **Yordam** tugmasi

40 daqiqa. Baholar statistikasini o'zingiz chiqaring!

---

# Bugungi dars xulosasi

- `forEach` — har biriga ish qiladi, hech narsa qaytarmaydi
- `map` — har birini o'zgartiradi, yangi massiv beradi
- `filter` — mosini ajratadi, yangi massiv beradi (mos kelmasa `[]`)
- `find` — birinchi mosini beradi (yo'q bo'lsa `undefined`)
- `reduce` — bittaga yig'adi, boshlang'ich qiymat bering
- `{}` bo'lsa `return` yozing
- Natijani `const` ga saqlang

---

# Uyga vazifa

Uyga vazifa sahifasi: **https://bekjon-me.github.io/raqamli-avlod-js/dars-13/uyga-vazifa.html**

1. **Test** — 10 savol
2. **Masalalar** — 6 ta kod topshirig'i
3. Oxirida ismingizni yozing → **Natijani nusxalash** → o'qituvchiga Telegram'da yuboring

Keyingi dars: **Obyektlar** — bitta narsa haqida ko'p ma'lumotni saqlaymiz (ism, yosh, baho)!
