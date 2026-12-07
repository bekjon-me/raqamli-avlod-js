# 7-dars: Sikllar — `for` va `while`

Kompyuterga takrorlashni o'rgatamiz. Bir marta yozamiz — 100 marta ishlaydi!

Raqamli Avlod · JavaScript kursi · 7-dars

---

# Bugun nima qilamiz?

1. Nega takrorlash kerakligini tushunamiz
2. `while` — "shart to'g'ri bo'lsa, davom et"
3. `for` — "aynan shuncha marta qil"
4. Hisoblagich va yig'indi
5. Cheksiz siklning xavfi

Dars oxirida: ko'paytirish jadvalini 3 qatorli kod bilan chiqaradigan bo'lasiz.

---

# Takrorlash: 4–6 darslar

```js
const yosh = 15;
if (yosh >= 12 && yosh < 60) {
  console.log("Oddiy chipta");   // Oddiy chipta
}
let narx = 30000;
narx = narx - 5000;
console.log(narx);               // 25000
```

- `if` — shart to'g'ri bo'lsa, kod **bir marta** ishlaydi
- `&&` — ikkalasi to'g'ri bo'lsa `true`
- `let` — qiymati o'zgaradigan quti

---

# Muammo: 5 marta salom

Hozirgi bilimimiz bilan:

```js
console.log("Salom!");
console.log("Salom!");
console.log("Salom!");
console.log("Salom!");
console.log("Salom!");
```

5 ta qator. Yaxshi. Lekin **1000 marta** kerak bo'lsa?

Hech kim 1000 qator yozmaydi. Buning yo'li bor: **sikl**.

---

# Sikl nima?

**Sikl** — kompyuterga "shuni qayta-qayta qil" degan buyruq.

O'xshatish: jismoniy tarbiya darsida "10 marta o'tir-tur!" deysiz. Har bir o'tirishni alohida aytmaysiz.

- Buyruq bitta
- Takrorlash ko'p

Chegarasi: kompyuter charchamaydi. To'xtating demasangiz — to'xtamaydi!

---

# while — "shart to'g'ri bo'lsa, davom et"

```js
let i = 1;
while (i <= 3) {
  console.log("Salom " + i);   // Salom 1, Salom 2, Salom 3
  i = i + 1;
}
```

Har safar kompyuter so'raydi: "`i <= 3` to'g'rimi?"

- To'g'ri → tanani bajaradi, qaytib so'raydi
- Noto'g'ri → siklni tugatadi

---

# while qadamma-qadam

```js
let i = 1;
while (i <= 3) {
  console.log(i);   // 1, 2, 3
  i = i + 1;
}
console.log("Tugadi");   // Tugadi
```

| Aylanish | `i` | `i <= 3` | Nima bo'ladi |
|---|---|---|---|
| 1 | 1 | to'g'ri | 1 chiqadi, `i` = 2 |
| 2 | 2 | to'g'ri | 2 chiqadi, `i` = 3 |
| 3 | 3 | to'g'ri | 3 chiqadi, `i` = 4 |
| 4 | 4 | noto'g'ri | Sikl tugadi |

Bitta aylanish = bitta **iteratsiya**.

---

# while: qachon kerak?

O'xshatish: "Choy sovigunicha kut". Necha daqiqa kutishni bilmaymiz. Shart o'zgarguncha davom etamiz.

```js
let son = 1;
while (son < 100) {
  son = son * 2;
}
console.log(son);   // 128
```

Biz bilmaymiz, necha marta aylanadi. Bilamiz: `son` 100 dan oshguncha.

---

# for — aynan shuncha marta

Takrorlar soni **oldindan ma'lum** bo'lsa, `for` qulay.

```js
for (let i = 1; i <= 3; i++) {
  console.log("Salom " + i);   // Salom 1, Salom 2, Salom 3
}
```

`while` dagi uch narsa (boshlash, shart, qadam) `for` da **bitta qatorda** turibdi. Natija bir xil.

---

# for ning uch qismi

```js
for (let i = 1; i <= 3; i++) { ... }
//   ^boshlash  ^shart   ^qadam
```

1. **Boshlash** `let i = 1` — faqat 1 marta, eng boshida
2. **Shart** `i <= 3` — har aylanish oldidan tekshiriladi
3. **Qadam** `i++` — har aylanishdan keyin ishlaydi

`i++` — bu `i = i + 1` ning qisqasi. Bu bizga 3-darsdan tanish.

---

# for ning tartibi

Kompyuter shunday o'qiydi:

1. Boshlash (bir marta)
2. Shart to'g'rimi? Yo'q bo'lsa — **tugadi**
3. Tanani bajar
4. Qadamni bajar (`i++`)
5. 2-qadamga qayt

O'xshatish: zinadan chiqish. Zina raqami — `i`. Har qadamda +1. Oxirgi qavatga yetsangiz — to'xtaysiz.

---

# Hisoblagich `i` ni ishlatamiz

`i` — oddiy o'zgaruvchi. Uni siklning ichida ishlatsa bo'ladi.

```js
for (let i = 1; i <= 5; i++) {
  console.log(`3 x ${i} = ${3 * i}`);
}
// 3 x 1 = 3
// 3 x 2 = 6
// 3 x 3 = 9
// 3 x 4 = 12
// 3 x 5 = 15
```

Ko'paytirish jadvali — 3 qator kod bilan!

---

# Sanashni o'zgartirish

`i++` o'rniga boshqa qadam ham bo'ladi:

```js
for (let i = 0; i < 10; i += 2) {
  console.log(i);   // 0, 2, 4, 6, 8
}
for (let i = 10; i >= 0; i -= 5) {
  console.log(i);   // 10, 5, 0
}
```

- `i += 2` — ikkitalab sanash
- `i--` va `i -= 5` — orqaga sanash. Shart ham `>=` ga o'zgaradi

---

# Yig'indi: siklda natijani yig'ish

Masala: 1 dan 5 gacha sonlar yig'indisi.

```js
let jami = 0;
for (let i = 1; i <= 5; i++) {
  jami = jami + i;
}
console.log(jami);   // 15
```

O'xshatish: cho'ntagingizdagi pul. Avval 0. Har aylanishda yana qo'shasiz.

Muhim: `jami` ni **sikldan oldin** yaratamiz.

---

# Qaysi birini tanlaymiz?

| | `for` | `while` |
|---|---|---|
| Qachon | Necha marta — ma'lum | Necha marta — noma'lum |
| Misol | "10 marta o'tir-tur" | "Choy sovigunicha kut" |
| Boshlash, qadam | Qavs ichida | O'zingiz yozasiz |

Bilmasangiz — `for` ni tanlang. U unutishdan saqlaydi: qadam qavs ichida turadi.

---

# Xato 1: cheksiz sikl

```js
let i = 1;
while (i <= 3) {
  console.log(i);
  // i = i + 1 ni unutdik!
}
```

- `i` doim 1. Shart doim to'g'ri. Sikl **hech qachon tugamaydi**
- Brauzer qotib qoladi
- Tuzatish: siklda shartni o'zgartiradigan narsa bo'lsin (`i = i + 1`)

Savol: shartni nima noto'g'ri qiladi? Shuni o'ylang.

---

# Xato 2: bir qadam adashish

```js
for (let i = 1; i < 5; i++) {
  console.log(i);   // 1, 2, 3, 4  (5 yo'q!)
}
```

"1 dan 5 gacha" desak, 5 ham kiradi. Shuning uchun `i <= 5`.

Va yana ikkita xato:

```js
for (let i = 10; i < 5; i++) {
  console.log(i);   // hech narsa chiqmaydi
}
```

Shart boshidan noto'g'ri. Sikl bir marta ham ishlamaydi.

---

# Xato 3: yig'indi ichkarida

```js
for (let i = 1; i <= 3; i++) {
  let jami = 0;      // xato joy!
  jami = jami + i;
  console.log(jami); // 1, 2, 3 (yig'indi emas)
}
```

Har aylanishda `jami` yangidan 0 bo'ladi.

To'g'risi: `let jami = 0;` ni **sikldan oldin** yozing.

Yana bir xato: `for (...);` — oxiridagi nuqta-vergul tanani bo'sh qiladi.

---

# Mini-savollar (og'zaki)

1. `for (let i = 1; i <= 4; i++)` necha marta aylanadi?
2. `for (let i = 0; i < 4; i++)` necha marta aylanadi?
3. `for (let i = 0; i < 10; i += 5)` da `i` qanday qiymatlar oladi?
4. `while (false) { ... }` tanasi necha marta ishlaydi?
5. Cheksiz siklning sababi nima?
6. Yig'indi o'zgaruvchisi qayerda yaratiladi?

Javoblar: `4` · `4` · `0, 5` · `0 marta` · shart hech qachon noto'g'ri bo'lmaydi (qadam yoki o'zgarish yo'q) · sikldan oldin

---

# Amaliyot vaqti!

Laboratoriya sahifasini oching: **https://bekjon-me.github.io/raqamli-avlod-js/dars-07/amaliyot.html**

- 9 ta masala, oddiydan murakkabga (oxirgisi bonus)
- Kodni yozing → **Ishga tushirish** (Ctrl + Enter)
- Natija to'g'ri bo'lsa — yashil belgi
- Qiynalsangiz — **Yordam** tugmasi

40 daqiqa. Ko'paytirish jadvalini kim birinchi yig'adi?

---

# Bugungi dars xulosasi

- Sikl — kodni qayta-qayta bajarish
- `while (shart)` — shart to'g'ri bo'lguncha. Qadamni o'zingiz yozasiz
- `for (boshlash; shart; qadam)` — hammasi bitta qatorda
- `i++` — `i` ni 1 ga oshiradi
- Yig'indi: `let jami = 0` sikldan oldin, siklda `jami = jami + ...`
- Cheksiz sikldan ehtiyot bo'ling: shart bir kun noto'g'ri bo'lishi kerak

---

# Uyga vazifa

Uyga vazifa sahifasi: **https://bekjon-me.github.io/raqamli-avlod-js/dars-07/uyga-vazifa.html**

1. **Test** — 10 savol
2. **Masalalar** — 6 ta kod topshirig'i
3. Oxirida ismingizni yozing → **Natijani nusxalash** → o'qituvchiga Telegram'da yuboring

Keyingi dars: **Sikllar chuqurroq** — siklni o'rtada to'xtatish (`break`), qadamni o'tkazib yuborish (`continue`) va yulduzcha piramidasini chizamiz!
