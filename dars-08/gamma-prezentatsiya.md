# 8-dars: Sikllar chuqurroq

Siklni to'xtatamiz, o'tkazib yuboramiz va ichma-ich joylaymiz. Oxirida — yulduzcha piramidasi!

Raqamli Avlod · JavaScript kursi · 8-dars

---

# Bugun nima qilamiz?

1. Takrorlaymiz: `for` va `while`
2. `break` — siklni o'rtada to'xtatish
3. `continue` — bitta aylanishni o'tkazib yuborish
4. `do...while` — kamida bir marta bajarish
5. Ichma-ich sikllar
6. Yulduzcha piramidasi va FizzBuzz

Dars oxirida: sikl ichida sikl yozib, rasm chizasiz.

---

# Takrorlash: 7-dars

```js
for (let i = 1; i <= 3; i++) {
  console.log(i);   // 1, 2, 3
}
let jami = 0;
for (let i = 1; i <= 4; i++) {
  jami = jami + i;
}
console.log(jami);  // 10
```

- `for (boshlash; shart; qadam)` — hammasi bitta qatorda
- Yig'indi: `let jami = 0` sikldan **oldin**
- Shart noto'g'ri bo'lganda sikl tugaydi

---

# Muammo: sikl to'xtamasa-chi?

Sikl 1 dan 100 gacha sanaydi. Lekin biz 4 ni topgach, **to'xtashni** xohlaymiz.

Hozircha sikl faqat shart noto'g'ri bo'lganda tugaydi.

O'xshatish: bozorda kerakli narsani topdingiz. Qolgan rastalarni aylanib yurasizmi? Yo'q. Uyga ketasiz.

Buning uchun `break` bor.

---

# break — siklni darhol to'xtat

```js
for (let i = 1; i <= 10; i++) {
  if (i === 4) {
    break;
  }
  console.log(i);   // 1, 2, 3
}
console.log("Tugadi");   // Tugadi
```

`i` 4 bo'lganda `break` ishlaydi. Sikl shu zahoti tugaydi. Dastur sikldan keyingi qatordan davom etadi.

Chegarasi: topmasangiz, sikl oxirigacha aylanadi.

---

# continue — bitta aylanishni o'tkaz

```js
for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    continue;
  }
  console.log(i);   // 1, 2, 4, 5
}
```

`i` 3 bo'lganda `continue` ishlaydi. Qolgan kod o'tkazib yuboriladi. Sikl esa **davom etadi**.

O'xshatish: o'qituvchi ro'yxatni o'qiyapti. Kasal o'quvchini o'tkazib, keyingisini chaqiradi. Ro'yxat tugamaydi.

---

# break va continue: farqi

| | `break` | `continue` |
|---|---|---|
| Nima qiladi | Siklni **tugatadi** | Bitta aylanishni **o'tkazadi** |
| Sikl keyin | To'xtaydi | Davom etadi |
| O'xshatish | Topdim — uyga ketdim | Bu rastani o'tkazdim |

Ikkalasi odatda `if` ichida turadi. Shartsiz yozsangiz, hamma aylanishda ishlaydi.

---

# Foydali: while (true) va break

Necha marta aylanishini bilmaymiz. Shartni sikl **ichida** tekshiramiz.

```js
let pul = 0;
let oy = 0;
while (true) {
  pul = pul + 40000;
  oy = oy + 1;
  if (pul >= 200000) break;
}
console.log(oy);   // 5
```

`while (true)` — o'zi hech qachon tugamaydi. Faqat `break` to'xtatadi. `break` yozishni unutmang!

---

# do...while — avval bajar, keyin so'ra

```js
let k = 5;
do {
  console.log("Salom");   // Salom (bir marta!)
  k++;
} while (k < 3);
```

Shart `5 < 3` noto'g'ri. Lekin tana **bir marta** ishladi.

O'xshatish: osh. Avval tatib ko'rasiz. Keyin mazali ekanini so'raysiz.

`while` esa avval so'raydi. Oxirida `;` bor.

---

# while va do...while

```js
let x = 10;
while (x < 5) {
  console.log("while");   // hech narsa
}
do {
  console.log("do");      // do
} while (x < 5);
```

| | `while` | `do...while` |
|---|---|---|
| Tekshiruv | Oldin | Keyin |
| Eng kam | 0 marta | 1 marta |

Kamdan-kam kerak bo'ladi. Bilib qo'ying.

---

# Ichma-ich sikllar

Sikl ichida yana sikl bo'lishi mumkin.

```js
for (let i = 1; i <= 2; i++) {
  for (let j = 1; j <= 3; j++) {
    console.log(i + "-" + j);
  }
}
// 1-1, 1-2, 1-3, 2-1, 2-2, 2-3
```

Tashqi sikl bir marta aylansa, ichki sikl **to'liq** aylanadi. Jami: 2 × 3 = 6 marta.

Ichki sikl uchun boshqa nom: `j`.

---

# Ichma-ich sikl: o'xshatish

O'xshatish: **5 qavatli uy**, har qavatda 4 ta xonadon.

- Tashqi sikl — qavatlar (`i`)
- Ichki sikl — xonadonlar (`j`)
- 1-qavatda 4 ta eshikni taqillatasiz. Keyin 2-qavatga chiqasiz.

Yana: soat. Daqiqa mili 60 marta aylansa, soat mili 1 qadam yuradi.

Jami eshiklar: 5 × 4 = 20.

---

# Qatorni yig'amiz

Ichki siklda `console.log` har safar yangi qatorga chiqaradi. Bizga bitta qatorda kerak. Shuning uchun matnga **yig'amiz**:

```js
for (let i = 1; i <= 3; i++) {
  let qator = "";
  for (let j = 1; j <= i; j++) {
    qator = qator + "*";
  }
  console.log(qator);
}
// *   **   ***
```

`qator` — har yangi qator uchun bo'sh matndan boshlanadi. Shuning uchun u tashqi siklning **ichida** turadi.

---

# Piramida qanday ishlaydi

| `i` (qator) | Ichki sikl | `qator` |
|---|---|---|
| 1 | 1 marta | `*` |
| 2 | 2 marta | `**` |
| 3 | 3 marta | `***` |

Qoida: `i`-qatorda `i` ta yulduzcha. Ichki sikl `j <= i` gacha aylanadi.

Bu yerda `let qator = ""` siklning ichida turishi **to'g'ri**. Yig'indi (7-dars) esa tashqarida turardi. Farqi: yig'indi hamma aylanishlar uchun bitta. Qator har qator uchun yangi.

---

# FizzBuzz: mashhur masala

3 ga bo'linsa — `Fizz`. 5 ga bo'linsa — `Buzz`. Ikkalasiga bo'linsa — `FizzBuzz`. Bo'lmasa — sonning o'zi.

```js
for (let i = 1; i <= 15; i++) {
  if (i % 15 === 0) console.log("FizzBuzz");
  else if (i % 3 === 0) console.log("Fizz");
  else if (i % 5 === 0) console.log("Buzz");
  else console.log(i);
}
```

`%` — qoldiq (3-dars). `i % 3 === 0` — "3 ga qoldiqsiz bo'linadi". Tartib muhim: `15` ni **birinchi** tekshiring!

---

# Xato 1: break o'rniga continue

```js
for (let i = 1; i <= 5; i++) {
  if (i === 3) break;      // xato: 3 ni o'tkazmoqchi edik
  console.log(i);          // 1, 2 (4 va 5 yo'q!)
}
```

Biz 3 ni **o'tkazmoqchi** edik. `break` esa hammasini tugatdi.

To'g'risi: `continue`. Savol: "o'tkazaymi yoki to'xtaymi?"

---

# Xato 2: while da continue

```js
let i = 0;
while (i < 5) {
  if (i === 2) {
    continue;      // i++ ga yetmaydi!
  }
  console.log(i);
  i++;
}
```

`i` 2 da qotib qoladi. Cheksiz sikl! `continue` qolgan kodni o'tkazadi, `i++` ham o'tib ketadi.

To'g'risi: `i++` ni `continue` dan **oldin** yozing. `for` da bu muammo yo'q: qadam qavs ichida.

---

# Xato 3: ichki break faqat ichkini to'xtatadi

```js
let n = 0;
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    if (j === 2) break;
    n++;
  }
}
console.log(n);   // 3 (9 emas, 1 emas)
```

`break` faqat **eng ichki** siklni to'xtatadi. Tashqi sikl 3 marta aylanadi. Har safar ichkisi 1 ta `n++` qiladi.

Yana bir xato: ikkala siklda ham `i` yozish. Ichkisiga `j` deng.

---

# Mini-savollar (og'zaki)

1. `for (let i = 1; i <= 5; i++)` da `i === 3` da `break` bo'lsa, nima chiqadi?
2. Shu sikl `continue` bilan-chi?
3. `do...while` tanasi eng kamida necha marta ishlaydi?
4. 4 ta tashqi × 5 ta ichki aylanish — jami nechta?
5. `while (true)` ni nima to'xtatadi?
6. 3-qatorli piramidada 3-qatorda nechta yulduzcha?

Javoblar: `1, 2` · `1, 2, 4, 5` · `1 marta` · `20` · `break` · `3 ta`

---

# Amaliyot vaqti!

Laboratoriya sahifasini oching: **https://bekjon-me.github.io/raqamli-avlod-js/dars-08/amaliyot.html**

- 9 ta masala, oddiydan murakkabga (oxirgisi bonus)
- Kodni yozing → **Ishga tushirish** (Ctrl + Enter)
- Natija to'g'ri bo'lsa — yashil belgi
- Qiynalsangiz — **Yordam** tugmasi

40 daqiqa. Piramidani kim birinchi chizadi?

---

# Bugungi dars xulosasi

- `break` — siklni to'xtatadi
- `continue` — bitta aylanishni o'tkazadi, sikl davom etadi
- `do...while` — tana kamida bir marta ishlaydi
- Ichma-ich sikl: tashqi 1 marta aylansa, ichki to'liq aylanadi
- Qator chizish: ichki sikl `qator` ga yig'adi, tashqi sikl chiqaradi
- `break` faqat eng ichki siklni to'xtatadi
- `while` da `continue` dan oldin qadamni yozing

---

# Uyga vazifa

Uyga vazifa sahifasi: **https://bekjon-me.github.io/raqamli-avlod-js/dars-08/uyga-vazifa.html**

1. **Test** — 10 savol
2. **Masalalar** — 6 ta kod topshirig'i
3. Oxirida ismingizni yozing → **Natijani nusxalash** → o'qituvchiga Telegram'da yuboring

Keyingi dars: **Funksiyalar** — kodga nom beramiz va uni xohlagan joyda chaqiramiz!
