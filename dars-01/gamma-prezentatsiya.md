# 1-dars: JavaScript bilan tanishuv

Birinchi qadam: brauzerga gapirishni o'rganamiz

Raqamli Avlod · JavaScript kursi · 1-dars

---

# Bugun nimalarni o'rganamiz?

1. JavaScript nima va u qayerda ishlaydi
2. Brauzer konsoli: dasturchining "laboratoriyasi"
3. `console.log()` — birinchi dasturimiz
4. Izohlar (kommentariyalar)
5. O'zgaruvchilar: `let` va `const`
6. Xatolarni o'qishni o'rganamiz

Dars oxirida: siz o'zingiz haqingizda ma'lumot chiqaradigan dastur yozasiz.

---

# Veb-sahifa 3 qismdan iborat

Uyni tasavvur qiling:

- **HTML** — uyning g'ishtlari va devorlari (tuzilma)
- **CSS** — bo'yoq, mebel, bezak (ko'rinish)
- **JavaScript** — elektr, suv, lift, eshik qo'ng'irog'i (harakat va mantiq)

HTML va CSS ni siz allaqachon bilasiz. Bugun sahifaga "jon" beradigan qismni boshlaymiz.

---

# JavaScript nima?

JavaScript — brauzer tushunadigan **dasturlash tili**.

U yordamida:
- tugma bosilganda nimadir sodir bo'ladi
- forma to'g'ri to'ldirilganini tekshiradi
- sahifa yangilanmasdan yangi ma'lumot keladi
- brauzerda o'yinlar ishlaydi

Dunyodagi saytlarning **98% dan ortig'i** JavaScript ishlatadi.

---

# Qisqa tarix

- **1995-yil** — Brendan Eich JavaScript'ni atigi **10 kunda** yaratgan
- Dastlabki nomi: **Mocha**, keyin LiveScript, keyin JavaScript
- **Java ≠ JavaScript!** Ular "mashina" va "mashinka (o'yinchoq)" kabi — nomi o'xshash, xolos
- Bugun JS standarti **ECMAScript** deb ataladi (ES6 = 2015-yil, katta yangilanish)

---

# JavaScript qayerda ishlaydi?

| Qayerda | Misol |
|---|---|
| Brauzer | Instagram, YouTube, Google Docs |
| Server | Node.js — Netflix, PayPal backendi |
| Mobil ilovalar | React Native — Facebook, Discord |
| Kompyuter dasturlari | Electron — VS Code, Telegram Desktop, Slack |
| O'yinlar | Brauzer o'yinlari, Phaser |

Bitta til — ko'p yo'nalish. Shuning uchun JS eng ko'p o'rganiladigan til.

---

# Dasturchining laboratoriyasi: Konsol

Har bir brauzerda yashirin "laboratoriya" bor — **Konsol (Console)**.

Ochish:
- **Windows / Linux:** `Ctrl + Shift + J` yoki `F12` → Console
- **Mac:** `Cmd + Option + J`

Konsolda JavaScript kodini yozib, **Enter** bosasiz — natija darhol chiqadi.

🔧 Hozir hamma konsolni ochadi!

---

# Konsol — katta kalkulyator

Konsolga yozib ko'ring:

```js
2 + 3
10 * 7
100 / 4
2 ** 10
```

Natijalar: `5`, `70`, `25`, `1024`

Savol: `2 ** 10` nima degani? (2 ning 10-darajasi)

---

# Birinchi dasturimiz

```js
console.log("Salom, dunyo!");
```

- `console` — konsol
- `.log` — "yozib qo'y", "chiqar"
- `( )` — ichiga nima chiqarishni beramiz
- `" "` — matn qo'shtirnoq ichida yoziladi
- `;` — buyruq tugadi (nuqta kabi)

**"Salom, dunyo!"** — dunyodagi barcha dasturchilarning birinchi dasturi.

---

# console.log() bilan nimalarni chiqarish mumkin?

```js
console.log("Mening ismim Ali");   // matn
console.log(15);                    // son
console.log(7 + 8);                 // hisoblash natijasi
console.log("Yosh:", 15);           // bir nechta qiymat
```

Natija:
```
Mening ismim Ali
15
15
Yosh: 15
```

---

# Diqqat! Matn va son farqi

```js
console.log(5 + 5);       // 10
console.log("5" + "5");   // "55"
console.log("5" + 5);     // "55"
```

- Qo'shtirnoqsiz `5` — **son**, qo'shiladi
- Qo'shtirnoqdagi `"5"` — **matn**, yopishtiriladi

Bu JavaScript'dagi eng ko'p uchraydigan "tuzoq"lardan biri.

---

# Izohlar (kommentariyalar)

Izoh — kompyuter **o'qimaydigan**, odamlar uchun yozilgan matn.

```js
// Bu bir qatorli izoh

/*
  Bu ko'p qatorli izoh.
  Bir necha qator yozish mumkin.
*/

console.log("Ishladi"); // qator oxirida ham bo'ladi
```

Nima uchun kerak?
- Kodni tushuntirish uchun
- Kod qatorini vaqtincha "o'chirib" qo'yish uchun

---

# O'zgaruvchi nima?

O'zgaruvchi — **nomi yozilgan quti**. Uning ichiga qiymat solib qo'yamiz va keyin nomi orqali olamiz.

```js
let ism = "Malika";
let yosh = 14;

console.log(ism);   // Malika
console.log(yosh);  // 14
```

- `let` — "yangi quti ochaman"
- `ism` — qutining nomi
- `=` — "ichiga sol" (tenglik emas!)
- `"Malika"` — qiymat

---

# let — qiymati o'zgarishi mumkin

```js
let ball = 0;
console.log(ball);   // 0

ball = 10;
console.log(ball);   // 10

ball = ball + 5;
console.log(ball);   // 15
```

`ball = ball + 5` — "eski balldan 5 ko'p qilib, yana qutiga sol".

O'yindagi ball, savatdagi mahsulot soni — `let`.

---

# const — o'zgarmas quti

```js
const tugilganYil = 2012;
tugilganYil = 2013;  // ❌ XATO!
```

```
TypeError: Assignment to constant variable.
```

`const` — bir marta qiymat beriladi va **qayta o'zgartirib bo'lmaydi**.

Tug'ilgan yil, Pi soni, sayt nomi — `const`.

**Qoida:** avval `const` yozing. Qiymat o'zgarishi kerak bo'lsa — `let`.

---

# var haqida

Eski kodlarda `var` ni ko'rasiz:

```js
var shahar = "Qarshi";
```

Bu 1995-yildagi usul. U g'alati xatolarga olib keladi, shuning uchun **2015-yildan beri `let` va `const` ishlatiladi**.

Biz `var` ishlatmaymiz.

---

# O'zgaruvchiga nom berish qoidalari

✅ To'g'ri:
```js
let ism;
let tugilganYil;     // camelCase
let narx2;
let _maxfiy;
```

❌ Noto'g'ri:
```js
let 2narx;           // raqam bilan boshlanmaydi
let tug'ilgan yil;   // bo'sh joy va ' bo'lmaydi
let let;             // JS so'zlari band
```

**Muhim:** `ism` va `Ism` — **ikki xil** o'zgaruvchi!

---

# O'zgaruvchilar bilan hisoblash

```js
const olmaNarxi = 12000;
const soni = 3;
const jami = olmaNarxi * soni;

console.log("Jami:", jami, "so'm");
```

Natija:
```
Jami: 36000 so'm
```

Kodni o'qish oson: raqamlar o'rniga **ma'noli nomlar**.

---

# Xatolar — dushman emas, yordamchi

| Xato | Nimani bildiradi | Misol |
|---|---|---|
| `ReferenceError: x is not defined` | Bunday o'zgaruvchi yo'q (yoki nomi noto'g'ri) | `console.log(Ism)` |
| `SyntaxError` | Yozuvda xato: qavs, qo'shtirnoq yetishmaydi | `console.log("Salom)` |
| `TypeError: Assignment to constant variable` | `const` ni o'zgartirmoqchisiz | `const a = 1; a = 2;` |

Xatoni qizil ko'rdingizmi? **O'qing!** U qaysi qatorda va nima noto'g'ri ekanini aytadi.

---

# Mini-savollar (og'zaki)

1. `console.log(3 + 4)` nima chiqaradi?
2. `console.log("3" + "4")` nima chiqaradi?
3. Qaysi biri xato beradi: `let 1son = 5;` yoki `let son1 = 5;`?
4. `const pi = 3.14; pi = 3;` — nima bo'ladi?
5. `ism` va `Ism` — bir xil o'zgaruvchimi?

Javoblar: 7 · "34" · `let 1son` · TypeError · Yo'q

---

# Amaliyot vaqti!

Laboratoriya sahifasini oching: **https://claude.ai/artifact/HAZ6dBsGcfuLGcMh76KzaT**

- 10 ta masala, oddiydan murakkabga (oxirgisi bonus)
- Kodni yozing → **Ishga tushirish** (Ctrl + Enter)
- Natija to'g'ri bo'lsa — ✅ yashil belgi
- Qiynalsangiz — **Yordam** tugmasi

40 daqiqa. Kim birinchi bo'lib hammasini bajaradi?

---

# Bugungi dars xulosasi

- JavaScript — sahifaga harakat va mantiq beradi
- Konsol: `Ctrl + Shift + J`
- `console.log()` — natijani chiqaradi
- `//` va `/* */` — izohlar
- `let` — o'zgaruvchan, `const` — o'zgarmas
- `=` — "qutiga sol", tenglik emas
- `"5" + 5` → `"55"` (matn yopishadi)
- Xatoni o'qing — u yordam beradi

---

# Uyga vazifa

Uyga vazifa sahifasi: **https://claude.ai/artifact/8DiMuDn3U6yCATmCNKrzVZ**

1. **Test** — 10 savol
2. **Masalalar** — 6 ta kod topshirig'i
3. Oxirida ismingizni yozing → **Natijani nusxalash** → o'qituvchiga Telegram'da yuboring

Keyingi dars: **Ma'lumot turlari** — string, number, boolean va boshqalar.
