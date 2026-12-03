# 5-dars: Mantiqiy operatorlar

Dastur bir nechta savolni birga o'ylashni o'rganadi!

Raqamli Avlod · JavaScript kursi · 5-dars

---

# Bugun nimalarni o'rganamiz?

1. `&&` — VA (ikkalasi ham kerak)
2. `||` — YOKI (bittasi yetadi)
3. `!` — EMAS (teskarisi)
4. Truthy va falsy — "bor" va "yo'q" qiymatlar
5. Ternary `? :` — qisqa `if/else`
6. `switch` — ko'p yo'ldan birini tanlash

Dars oxirida: hafta kuni va fasl aniqlovchi yozasiz.

---

# Takrorlash: o'tgan dars

```js
const yosh = 15;
const bahosi = 72;

console.log(yosh >= 14);       // true
console.log(5 === "5");        // false

if (bahosi >= 71) {
  console.log("Baho: 4");      // Baho: 4
} else {
  console.log("Baho past");
}
```

- Taqqoslash natijasi — `true` yoki `false`
- `=` qiymat beradi, `===` taqqoslaydi
- `if / else if / else` — yuqoridan pastga tekshiriladi

Bugun: **bir vaqtda bir nechta savolni** berishni o'rganamiz.

---

# Hayotda bitta savol yetmaydi

- Non olish uchun: pulim **bor** va do'kon **ochiq** bo'lishi kerak.
- Ichish uchun: choy **yoki** kompot — bittasi bo'lsa bo'ldi.
- Dars boshlanishi uchun: o'qituvchi **kelmagan emas**.

Bitta `if` bitta savol beradi. Bizga esa ba'zan **ikki-uch savol birga** kerak.

Buning uchun uchta kichik so'z-belgi bor: `&&`, `||`, `!`.

---

# && — VA

Ikkala shart ham to'g'ri bo'lsagina natija `true`.

```js
const yosh = 15;
const pul = 20000;

console.log(yosh >= 14 && pul >= 15000);  // true
console.log(yosh >= 14 && pul >= 50000);  // false
```

Bozor o'xshatishi: non olish uchun **pul ham, ochiq do'kon ham** kerak. Bittasi yetishmasa — non yo'q.

Belgisi: ikkita `&` yonma-yon.

---

# && jadvali

| Chap | O'ng | Natija |
|---|---|---|
| `true` | `true` | `true` |
| `true` | `false` | `false` |
| `false` | `true` | `false` |
| `false` | `false` | `false` |

Eslab qolish: `&&` — **faqat ikkala `true` bo'lsa `true`**.

Ikkitadan ko'p shart ham bo'ladi: `a && b && c` — hammasi `true` bo'lishi kerak.

---

# || — YOKI

Kamida bitta shart to'g'ri bo'lsa, natija `true`.

```js
const hafta = 6;

console.log(hafta === 6 || hafta === 7);  // true (shanba)
console.log(hafta === 1 || hafta === 2);  // false
```

O'xshatish: "choy **yoki** kompot" — bittasi bo'lsa yetadi.

Belgisi: ikkita tik chiziq `||`.

Chegarasi: ikkalasi to'g'ri bo'lsa ham `true` bo'ladi (hayotdagi "yoki" ba'zan "faqat bittasi" degani, kodda esa yo'q).

---

# || jadvali

| Chap | O'ng | Natija |
|---|---|---|
| `true` | `true` | `true` |
| `true` | `false` | `true` |
| `false` | `true` | `true` |
| `false` | `false` | `false` |

Eslab qolish: `||` — **faqat ikkalasi ham `false` bo'lsa `false`**.

---

# ! — EMAS

Javobni teskarisiga aylantiradi.

```js
console.log(!true);       // false
console.log(!false);      // true
console.log(!(5 > 3));    // false
```

O'xshatish: chiroq tugmasi. Yoniq bo'lsa — o'chiradi, o'chiq bo'lsa — yoqadi.

`!(5 > 3)` — avval qavs ichi hisoblanadi (`true`), keyin `!` uni `false` qiladi.

---

# Birga ishlatamiz

```js
const yomgir = true;
const qor = false;

if (yomgir || qor) {
  console.log("Qalin kiyim kiying");  // Qalin kiyim kiying
}

const x = 7;
if (x >= 1 && x <= 10) {
  console.log("1 dan 10 gacha");      // 1 dan 10 gacha
}
```

"1 dan 10 gacha" tekshiruvi — **ikki taqqoslash `&&` bilan**. Har bir taqqoslash to'liq yoziladi: `x >= 1` va `x <= 10`.

---

# Qaysi biri birinchi? Qavs ishlating

`&&` kuchliroq: u `||` dan oldin hisoblanadi.

```js
console.log(true || false && false);    // true
console.log((true || false) && false);  // false
```

Birinchi qatorda: avval `false && false`, keyin `true || false` → `true`.

Ikkinchisida qavs tartibni o'zgartirdi → `false`.

**Qoida:** ikkilanib qolsangiz — qavs qo'ying. Qavs o'qishni ham osonlashtiradi.

---

# Truthy va falsy — "bor" va "yo'q"

`if` ichiga `true`/`false` bo'lmagan narsani qo'ysak ham, JS uni ha/yo'q deb o'qiydi.

**Falsy (yo'q hisoblanadi) — atigi 6 ta:**

`false` · `0` · `""` (bo'sh matn) · `null` · `undefined` · `NaN`

**Boshqa hamma narsa — truthy (bor hisoblanadi).**

O'xshatish: darvoza qo'riqchisi. Bo'sh qo'l bilan kelganni kiritmaydi, qo'lida nimadir borni kiritadi.

---

# Truthy/falsy amalda

```js
let ism = "";

if (ism) {
  console.log("Salom, " + ism);
} else {
  console.log("Ism yozilmagan");   // Ism yozilmagan
}

console.log(Boolean(0));        // false
console.log(Boolean("salom"));  // true
```

`Boolean(qiymat)` — qiymat truthy bo'lsa `true`, falsy bo'lsa `false` beradi.

Foydasi: matn kiritilganmi yoki bo'shmi — `if (ism)` bilan tekshiramiz.

---

# Truthy: kutilmagan hollar

```js
console.log(Boolean("0"));      // true  (matn, bo'sh emas!)
console.log(Boolean("false"));  // true  (bu ham matn)
console.log(Boolean(" "));      // true  (bo'sh joy — belgi!)
console.log(Boolean(-1));       // true  (nol emas)
console.log(Boolean(0));        // false (faqat sonning o'zi 0)
```

`"0"` — qo'shtirnoq ichida, demak matn, demak bo'sh emas. Falsy faqat **son** `0` yoki **bo'sh** `""`.

---

# Ternary — qisqa if/else

Uzun yozuv:

```js
const ball = 90;
let natija;
if (ball >= 86) { natija = "A'lo"; } else { natija = "Yaxshi"; }
```

Qisqa yozuv:

```js
const ball = 90;
const natija = ball >= 86 ? "A'lo" : "Yaxshi";
console.log(natija);  // A'lo
```

Shakli: `shart ? agarTrue : agarFalse`

O'qilishi: "shart to'g'rimi? **ha** bo'lsa — birinchi, **yo'q** bo'lsa — ikkinchi."

---

# Ternary ichma-ich va qachon ishlatish

```js
const b = 72;
console.log(b >= 86 ? 5 : b >= 71 ? 4 : b >= 55 ? 3 : 2);  // 4
```

Ishlaydi, lekin o'qish qiyin.

**Qoida:** ikki variant bo'lsa — ternary (qisqa va chiroyli). Uch va undan ko'p bo'lsa — oddiy `if / else if`.

Ternary — qiymat beradi, shuning uchun uni o'zgaruvchiga yoki `console.log` ichiga qo'yish mumkin.

---

# switch — ko'p yo'ldan birini tanlash

Muammo: hafta kuni raqami 1, 2, 3 ... 7. Uzun `else if` zanjiri bezovta qiladi.

```js
const n = 2;

switch (n) {
  case 1:
    console.log("Dushanba");
    break;
  case 2:
    console.log("Seshanba");   // Seshanba
    break;
  default:
    console.log("Boshqa kun");
}
```

O'xshatish: lift tugmalari — raqamni bossangiz, bitta qavatga olib boradi.

---

# switch qismlari

- `switch (n)` — qaysi qiymatga qaraymiz
- `case 2:` — "agar `n` 2 ga teng bo'lsa" (`===` bilan taqqoslanadi)
- `break;` — "tamom, switch dan chiq"
- `default:` — hech biri mos kelmasa (`else` ga o'xshaydi)

`case` qiymatlari matn ham bo'lishi mumkin: `case "qizil":`

**Eslatma:** `switch` faqat teng-tengmi degan savol beradi. "Katta/kichik" uchun `if` yaxshiroq.

---

# Tez-tez uchraydigan xatolar

| Xato | Nima bo'ladi | To'g'risi |
|---|---|---|
| `x === 1 \|\| 2` | `2` o'zi truthy, shart doim `true` | `x === 1 \|\| x === 2` |
| `yosh >= 14 && <= 18` | kod xato beradi | `yosh >= 14 && yosh <= 18` |
| `&&` o'rniga `\|\|` | shart juda yumshoq bo'ladi | "ikkalasi kerakmi?" deb so'rang |
| `Boolean("0")` ni `false` deb o'ylash | `true` chiqadi (matn) | faqat son `0` falsy |
| `switch` da `break` yo'q | keyingi `case` ham ishlaydi | har `case` oxirida `break` |
| `switch` da `case 2` va `"2"` | mos kelmaydi (`===`) | turi bir xil bo'lsin |

---

# break yo'q bo'lsa

```js
const m = 1;

switch (m) {
  case 1:
    console.log("Bir");     // Bir
  case 2:
    console.log("Ikki");    // Ikki (kutilmagan!)
}
```

`break` yo'q — JS to'xtamaydi, pastdagi `case` ni ham bajaradi. Bu "tushib ketish" deyiladi.

**Foydali holat:** bir nechta `case` bir ish qilsa, `break` ni ataylab tashlab ketamiz:

```js
const oy = 12;
switch (oy) {
  case 12:
  case 1:
  case 2:
    console.log("Qish");   // Qish
    break;
  default:
    console.log("Boshqa fasl");
}
```

---

# Mini-savollar (og'zaki)

1. `true && false` nima beradi?
2. `true || false` nima beradi?
3. `!true` nima beradi?
4. `Boolean("")` va `Boolean("0")` nima beradi?
5. `x = 7` bo'lsa, `x >= 1 && x <= 10` nima beradi?
6. `const t = 16 >= 18 ? "Katta" : "Bola";` — `t` nima?
7. `switch` da `break` yozilmasa nima bo'ladi?

Javoblar: `false` · `true` · `false` · `false` va `true` · `true` · `"Bola"` · keyingi `case` ham ishlab ketadi

---

# Amaliyot vaqti!

Laboratoriya sahifasini oching: **https://bekjon-me.github.io/raqamli-avlod-js/dars-05/amaliyot.html**

- 9 ta masala, oddiydan murakkabga (oxirgisi bonus: fasl aniqlovchi)
- Kodni yozing → **Ishga tushirish** (Ctrl + Enter)
- Natija to'g'ri bo'lsa — yashil belgi
- Qiynalsangiz — **Yordam** tugmasi

40 daqiqa. Kim birinchi bo'lib faslni aniqlaydi?

---

# Bugungi dars xulosasi

- `&&` — ikkalasi ham `true`; `||` — kamida bittasi `true`; `!` — teskarisi
- Har taqqoslash to'liq yoziladi: `x >= 1 && x <= 10`
- `&&` `||` dan kuchliroq; shubha bo'lsa — qavs
- Falsy 6 ta: `false`, `0`, `""`, `null`, `undefined`, `NaN`. Qolgani truthy
- `shart ? a : b` — ikki variantli qisqa `if/else`
- `switch` — qiymatni `===` bilan solishtiradi; `break` va `default` ni unutmang

---

# Uyga vazifa

Uyga vazifa sahifasi: **https://bekjon-me.github.io/raqamli-avlod-js/dars-05/uyga-vazifa.html**

1. **Test** — 10 savol
2. **Masalalar** — 6 ta kod topshirig'i
3. Oxirida ismingizni yozing → **Natijani nusxalash** → o'qituvchiga Telegram'da yuboring

Keyingi dars: **Mini-loyiha №1: "Kino chiptasi kassasi"** — 1–5 darslarni takrorlaymiz, yosh va narxga qarab chegirma hisoblaymiz va 10 savollik test yechamiz.
