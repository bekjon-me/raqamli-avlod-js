# 2-dars: Ma'lumot turlari

Qutining ichida nima bor? Matn, son yoki haqiqat?

Raqamli Avlod · JavaScript kursi · 2-dars

---

# Bugun nimalarni o'rganamiz?

1. Ma'lumot turlari nima va nima uchun kerak
2. `string` (matn) va `number` (son)
3. `boolean` — rost yoki yolg'on
4. `null` va `undefined` — "bo'sh" va "hali yo'q"
5. `typeof` — qiymatning turini so'rash
6. Turlarni o'zgartirish: `Number()` va `String()`
7. Sirli `NaN`

Dars oxirida: matn ko'rinishida kelgan ma'lumotlar bilan to'g'ri hisob-kitob qilasiz.

---

# Takrorlash: o'tgan dars

```js
const ism = "Malika";   // o'zgarmaydi
let ball = 0;           // o'zgaradi
ball = ball + 10;
console.log(ism, ball); // Malika 10
```

- `let` — o'zgaradigan quti, `const` — o'zgarmas quti
- `console.log()` — natijani konsolga chiqaradi
- `"5" + 5` natijasi nima edi? Eslang: `"55"`

Bugun shu sirning tagiga yetamiz: **nega JS matn va sonni boshqacha ko'radi?**

---

# Quti ichidagi narsa har xil bo'ladi

Uy-ro'zg'orda har xil narsa har xil idishda saqlanadi:

- Suv — stakanda
- Un — xaltada
- Yorug'lik — lampochkada (yoqilgan yoki o'chirilgan)

Dasturda ham shunday: qiymatlar **turlarga** bo'linadi.

**Ma'lumot turi** — qiymat nima ekanini va u bilan nima qilish mumkinligini aytadi.

Son bilan hisoblash mumkin, matn bilan esa yopishtirish mumkin.

---

# JavaScript'dagi asosiy turlar

| Tur | Nima | Misol |
|---|---|---|
| `string` | matn | `"Salom"` |
| `number` | son (butun va kasr) | `42`, `3.14` |
| `boolean` | rost / yolg'on | `true`, `false` |
| `null` | "ataylab bo'sh" | `null` |
| `undefined` | "qiymat berilmagan" | `undefined` |

Bugun shu beshtasini o'rganamiz.

---

# string — matn

Matn qo'shtirnoq ichida yoziladi. Ikki xil qo'shtirnoq bor:

```js
const a = "Salom";
const b = 'Salom';
```

- Hammasi bir xil matn
- Boshlanishi va tugashi **bir xil** belgi bo'lishi shart
- Ichida apostrof bo'lsa, boshqa qo'shtirnoq tanlang: `"O'zbekiston"`

Matnlarni `+` bilan **yopishtiramiz**:

```js
console.log("Ali" + "ning kitobi");   // Alining kitobi
console.log("Ali" + " " + "Valiyev"); // Ali Valiyev
```

---

# number — son

Butun va kasr sonlar **bitta turga** kiradi. Kasr nuqta bilan yoziladi:

```js
const yosh = 14;
const bo = 1.65;       // vergul emas, nuqta!
const manfiy = -7;

console.log(yosh + 6);   // 20
console.log(bo * 2);     // 3.3
```

Raqam qo'shtirnoqsiz bo'lsa — son. Qo'shtirnoq ichida bo'lsa — matn!

```js
console.log(10 + 5);     // 15
console.log("10" + "5"); // "105"
```

---

# boolean — chiroq tugmasi

Faqat ikkita qiymat bor: `true` (rost) va `false` (yolg'on).

```js
let chiroqYoniq = false;
console.log(chiroqYoniq);  // false

chiroqYoniq = true;
console.log(chiroqYoniq);  // true
```

Qayerda kerak bo'ladi?

- Foydalanuvchi tizimga kirdimi? `true` / `false`
- O'yin tugadimi?
- Dars boshlandimi?

Diqqat: `true` qo'shtirnoqsiz yoziladi. `"true"` — bu oddiy **matn**!

---

# undefined — "hali qiymat berilmagan"

Quti yaratdik, lekin ichiga hech narsa solmadik:

```js
let natija;
console.log(natija);  // undefined
```

Bu — bo'sh stakan: stakan bor, ichi esa hali to'ldirilmagan.

JS o'zi `undefined` beradi, qachonki:
- o'zgaruvchiga qiymat berilmagan bo'lsa
- mavjud bo'lmagan narsani so'ralsa

---

# null — "ataylab bo'sh"

`null` ni **dasturchi** o'zi yozadi: "bu yerda hozircha hech narsa yo'q".

```js
let tanlanganRang = null;
console.log(tanlanganRang);  // null
```

| | `undefined` | `null` |
|---|---|---|
| Kim beradi | JS o'zi | dasturchi |
| Ma'nosi | qiymat berilmagan | ataylab bo'sh |
| O'xshatish | yozilmagan xat | "Bo'sh" deb yozilgan xat |

---

# typeof — turni so'rash

Qiymat qaysi turda ekanini `typeof` aytib beradi:

```js
console.log(typeof "Salom");     // string
console.log(typeof 42);          // number
console.log(typeof 3.14);        // number
console.log(typeof true);        // boolean
console.log(typeof undefined);   // undefined
console.log(typeof null);        // object (!)
```

`typeof null` → `"object"` — bu JavaScript'ning mashhur **xatosi** (1995-yildan beri). Uni tuzatishmagan, chunki ko'p eski saytlar buzilib ketardi. Shunchaki eslab qoling.

---

# typeof o'zgaruvchi bilan

```js
let narx = 12000;
console.log(typeof narx);   // number

narx = "12000";
console.log(typeof narx);   // string

const bor = true;
console.log(typeof bor);    // boolean
```

JavaScript'da o'zgaruvchining turi **qiymatga** bog'liq. Shuning uchun `typeof` — xatoni qidirishda eng yaxshi yordamchi.

---

# Tur aralashganda nima bo'ladi?

```js
console.log("5" + 5);    // "55"  — matn yopishtirildi
console.log("5" - 2);    // 3     — son bo'ldi
console.log("5" * "2");  // 10    — son bo'ldi
console.log("salom" * 2); // NaN
```

- `+` — matn bor bo'lsa, **yopishtiradi**
- `-` va `*` — matnni songa aylantirib **hisoblaydi**

Bu qoidalar chalkash. Shuning uchun turni **o'zimiz** aniq o'zgartirgan yaxshi.

---

# Number() — songa aylantirish

Formadan yoki dialogdan kelgan qiymat har doim **matn** bo'ladi. Hisoblashdan oldin songa aylantiramiz:

```js
const kiritilgan = "25";
const son = Number(kiritilgan);

console.log(son + 5);        // 30
console.log(typeof son);     // number
console.log(Number("3.5"));  // 3.5
console.log(Number(true));   // 1
console.log(Number(false));  // 0
console.log(Number(""));     // 0
console.log(Number(null));   // 0
```

---

# String() — matnga aylantirish

```js
const yosh = 14;
const matn = String(yosh);

console.log(typeof yosh);   // number
console.log(typeof matn);   // string
console.log(String(14) + String(8));  // "148"
console.log(String(true));            // "true"
```

Qachon kerak? Raqamlarni **yopishtirmoqchi** bo'lganimizda (masalan, telefon raqami, sinf nomi: `8` va `"A"`).

---

# NaN — "son emas"

Matnni songa aylantirib bo'lmasa, JS `NaN` beradi (**N**ot **a** **N**umber):

```js
console.log(Number("salom"));    // NaN
console.log(Number("12 ta"));    // NaN
console.log(Number(undefined));  // NaN
console.log(10 * "olma");        // NaN
```

Qiziq fakt: `NaN` ning turi...

```js
console.log(typeof NaN);   // number
```

"Son emas" — ammo turi `number`! Va `NaN` bilan har qanday hisob yana `NaN` beradi: `NaN + 5` → `NaN`.

Konsolda `NaN` ko'rsangiz: biror joyda matn songa aylanmadi.

---

# Tez-tez uchraydigan xatolar

| Xato | Nima bo'ladi | To'g'risi |
|---|---|---|
| `"5" + 5` deb 10 kutish | `"55"` chiqadi | `Number("5") + 5` |
| `"true"` va `true` ni aralashtirish | birinchisi — matn | qo'shtirnoqsiz yozing |
| Kasr uchun vergul: `3,5` | xato yoki boshqa ma'no | nuqta: `3.5` |
| `Number("12 000")` | `NaN` (bo'sh joy bor) | `Number("12000")` |
| `null` va `undefined` ni bir xil deb o'ylash | ma'nosi boshqa | `null` — ataylab, `undefined` — berilmagan |
| `typeof(null)` "null" chiqadi deb o'ylash | `"object"` chiqadi | JS'ning eski xatosi |

---

# Mini-savollar (og'zaki)

1. `typeof "42"` nima beradi?
2. `typeof 42` nima beradi?
3. `"7" + 3` nima chiqaradi?
4. `Number("7") + 3` nima chiqaradi?
5. `let x;` dan keyin `console.log(x)` nima chiqaradi?
6. `Number("salom")` nima beradi?
7. `typeof true` va `typeof "true"` farqi nima?

Javoblar: "string" · "number" · "73" · 10 · undefined · NaN · boolean va string

---

# Amaliyot vaqti!

Laboratoriya sahifasini oching: **https://bekjon-me.github.io/raqamli-avlod-js/dars-02/amaliyot.html**

- 9 ta masala, oddiydan murakkabga (oxirgisi bonus)
- Kodni yozing → **Ishga tushirish** (Ctrl + Enter)
- Natija to'g'ri bo'lsa — yashil belgi
- Qiynalsangiz — **Yordam** tugmasi

40 daqiqa. Kim birinchi bo'lib hammasini bajaradi?

---

# Bugungi dars xulosasi

- Turlar: `string`, `number`, `boolean`, `null`, `undefined`
- `typeof` — qiymat turini aytadi (`typeof null` → `"object"`, JS xatosi)
- `"5"` — matn, `5` — son, `true` — boolean, `"true"` — matn
- `undefined` — berilmagan, `null` — ataylab bo'sh
- `Number("25")` → `25`, `String(25)` → `"25"`
- Songa aylanmasa — `NaN`
- Formadan kelgan ma'lumot — doim matn: hisoblashdan oldin `Number()`

---

# Uyga vazifa

Uyga vazifa sahifasi: **https://bekjon-me.github.io/raqamli-avlod-js/dars-02/uyga-vazifa.html**

1. **Test** — 10 savol
2. **Masalalar** — 6 ta kod topshirig'i
3. Oxirida ismingizni yozing → **Natijani nusxalash** → o'qituvchiga Telegram'da yuboring

Keyingi dars: **Operatorlar va matn bilan ishlash** — `+ - * / % **`, template literal va `prompt`/`alert`.
