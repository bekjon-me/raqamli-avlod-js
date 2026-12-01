# 4-dars: Taqqoslash va if/else

Dastur o'zi qaror qabul qilishni o'rganadi!

Raqamli Avlod · JavaScript kursi · 4-dars

---

# Bugun nimalarni o'rganamiz?

1. Taqqoslash operatorlari: `>` `<` `>=` `<=`
2. Tenglik: `===` va `!==`
3. `==` va `===` farqi
4. Taqqoslash natijasi — `true` yoki `false`
5. `if` — "agar shunday bo'lsa"
6. `if / else` va `if / else if / else`

Dars oxirida: baho hisoblagichning asosini yozasiz.

---

# Takrorlash: o'tgan dars

```js
const ism = "Aziza";
let ball = 10;
ball += 5;
ball++;

console.log(`${ism}ning balli: ${ball}`);  // Azizaning balli: 16
console.log(17 % 5);                         // 2
console.log(typeof ball);                    // number
```

- Operatorlar: `+ - * / % **`
- Qisqa yozuvlar: `+=`, `-=`, `++`, `--`
- Template literal: backtick va `${}`
- `prompt` javobi doim matn — `Number()` kerak

Bugun kodimiz birinchi marta **fikr yuritadi**.

---

# Hayotda qaror qabul qilamiz

- Agar yomg'ir yog'sa — soyabon olamiz, aks holda olmaymiz.
- Agar 14 yoshga to'lgan bo'lsangiz — kursga yozilasiz.
- Agar baho 5 bo'lsa — ota-ona xursand.

Har bir qarorning ichida **savol** bor: "yomg'ir yog'yaptimi?", "yoshi 14 dan kattami?"

Dastur ham shunday ishlaydi: avval savol (taqqoslash), keyin javobga qarab harakat.

---

# Taqqoslash — ha/yo'q savol

Taqqoslash natijasi har doim `boolean`: `true` (ha) yoki `false` (yo'q).

```js
console.log(10 > 3);       // true
console.log(2 > 8);        // false
console.log(typeof (5 > 3)); // boolean
```

Bu o'tgan darsdagi `boolean` turi. Endi u nima uchun kerakligini ko'rasiz.

---

# Taqqoslash operatorlari

| Belgi | Ma'nosi | Misol | Natija |
|---|---|---|---|
| `>` | katta | `5 > 3` | `true` |
| `<` | kichik | `5 < 3` | `false` |
| `>=` | katta yoki teng | `5 >= 5` | `true` |
| `<=` | kichik yoki teng | `4 <= 3` | `false` |
| `===` | teng | `5 === 5` | `true` |
| `!==` | teng emas | `5 !== 6` | `true` |

Eslab qoling: `>=` da avval `>`, keyin `=`. `=>` deb yozish xato!

---

# O'zgaruvchilar bilan taqqoslash

```js
const yosh = 15;
const minimal = 14;

console.log(yosh > minimal);    // true
console.log(yosh >= 15);        // true
console.log(yosh < 10);         // false

const natija = yosh >= minimal;
console.log(natija);            // true
```

Natijani o'zgaruvchiga saqlash mumkin — `natija` endi `boolean`.

---

# Katta xato: = va ===

Ikki xil narsa:

| Belgi | Vazifasi |
|---|---|
| `=` | **qiymat berish** (`let a = 5;`) |
| `===` | **taqqoslash** (`a === 5`) |

```js
let a = 5;              // a ga 5 berdik
console.log(a === 5);   // true — "a 5 ga tengmi?" deb so'radik
console.log(a === 7);   // false
```

Bitta `=` — buyruq ("5 bo'l!"). Uchta `===` — savol ("5 ga tengmi?").

---

# === va !==

`===` — teng, `!==` — teng emas. Qiymat **va tur** ikkalasi mos kelishi kerak.

```js
console.log(5 === 5);          // true
console.log(5 === 6);          // false
console.log(5 !== 6);          // true
console.log("olma" === "olma"); // true
console.log(5 === "5");        // false (son va matn — turi boshqa)
```

---

# == va === farqi

`==` (ikkita) — turini o'zgartirib, keyin taqqoslaydi. `===` (uchta) — turini tekshiradi.

```js
console.log(5 == "5");    // true  (JS "5" ni songa aylantirdi)
console.log(5 === "5");   // false (son ≠ matn)
console.log(0 == "");     // true  (g'alati!)
console.log(0 === "");    // false
```

`==` kutilmagan natijalar beradi. **Qoida: doim `===` va `!==` ishlating.** `==` ni faqat taniysiz, yozmaysiz.

---

# Matnlarni taqqoslash

Matnlar ham `===` bilan taqqoslanadi. Harf kattaligi muhim!

```js
console.log("salom" === "salom");   // true
console.log("salom" === "Salom");   // false (S katta)
console.log("salom" === "salom ");  // false (oxirida bo'sh joy)
console.log("a" < "b");             // true (alifbo tartibi)
```

Parolni tekshirishda bu juda muhim: `"JS2026"` va `"js2026"` — ikki xil parol.

---

# prompt va taqqoslash

`prompt` javobi — matn. Songa taqqoslashdan oldin `Number()` qiling.

```js
const matn = prompt("Yoshingiz?");   // "15"
const yosh = Number(matn);           // 15

console.log(yosh >= 14);             // true
console.log(matn === 15);            // false (matn ≠ son)
console.log(yosh === 15);            // true
```

2-darsdagi bilim bu yerda yordamga keladi.

---

# if — "agar shunday bo'lsa"

Taqqoslash natijasi `true` bo'lsagina ichidagi kod ishlaydi.

```js
const yosh = 15;

if (yosh >= 14) {
  console.log("Kursga yozilishingiz mumkin!");
}

console.log("Dastur tugadi");
```

Shakli: `if (shart) { bajariladigan kod }`

`yosh = 10` bo'lsa — birinchi qator chiqmaydi, faqat "Dastur tugadi" chiqadi.

---

# if ... else — "aks holda"

Shart `true` bo'lsa — bir yo'l, `false` bo'lsa — boshqa yo'l.

```js
const harorat = 30;

if (harorat > 25) {
  console.log("Issiq. Muzqaymoq yeymiz!");
} else {
  console.log("Salqin. Choy ichamiz.");
}
```

Ikki yo'ldan **faqat bittasi** ishlaydi. Hech qachon ikkalasi birgalikda emas.

---

# Juft yoki toq?

3-darsdagi `%` yordamida:

```js
const son = 7;

if (son % 2 === 0) {
  console.log("Juft");
} else {
  console.log("Toq");
}
// Toq
```

`son % 2 === 0` — "2 ga bo'lgandagi qoldiq nolga tengmi?" Ha bo'lsa — juft.

---

# else if — ko'p yo'l

Ikkitadan ko'p variant bo'lsa: `else if`.

```js
const ball = 72;

if (ball >= 86) {
  console.log("Baho: 5");
} else if (ball >= 71) {
  console.log("Baho: 4");
} else if (ball >= 55) {
  console.log("Baho: 3");
} else {
  console.log("Baho: 2");
}
// Baho: 4
```

Shartlar **yuqoridan pastga** tekshiriladi. Birinchi to'g'ri kelgani ishlaydi, qolganlari o'tkazib yuboriladi.

---

# Shartlar tartibi muhim

Teskari yozsak nima bo'ladi?

```js
const ball = 90;

if (ball >= 55) {
  console.log("Baho: 3");     // shu chiqadi!
} else if (ball >= 71) {
  console.log("Baho: 4");
} else if (ball >= 86) {
  console.log("Baho: 5");
}
```

90 ball uchun ham "3" chiqdi — chunki `90 >= 55` birinchi to'g'ri keldi. **Eng qattiq shartni birinchi** yozing.

---

# Yozish qoidalari

```js
if (son > 0) {
  console.log("Musbat");
} else if (son < 0) {
  console.log("Manfiy");
} else {
  console.log("Nol");
}
```

- Shart **qavs** `( )` ichida
- Kod **jingalak qavs** `{ }` ichida
- Ichidagi qatorlar 2 ta bo'sh joy bilan suriladi (ko'rinishi chiroyli)
- `if (...)` dan keyin nuqta-vergul `;` qo'yilmaydi
- `else` oxirida shart yozilmaydi

---

# Tez-tez uchraydigan xatolar

| Xato | Nima bo'ladi | To'g'risi |
|---|---|---|
| `if (a = 5)` | qiymat beriladi, taqqoslanmaydi | `if (a === 5)` |
| `5 == "5"` yozish | `true` chiqib chalg'itadi | `===` ishlating |
| `if (yosh >= 14);` | oxiridagi `;` shartni buzadi | `;` qo'ymang |
| `"Ali" === "ali"` | `false`, harf kattaligi muhim | harflarni tekshiring |
| `prompt` javobini songa taqqoslash | matn ≠ son | `Number(prompt(...))` |
| `else if` tartibi noto'g'ri | noto'g'ri baho chiqadi | qattiq shartni birinchi qo'ying |
| `{` yoki `}` ni unutish | kod xato beradi | har `{` ga `}` bo'lsin |

---

# Mini-savollar (og'zaki)

1. `8 >= 8` nima beradi?
2. `5 === "5"` nima beradi? Va `5 == "5"` nima beradi?
3. `"Olma" === "olma"` nima beradi?
4. `let x = 4; if (x > 5) { ... } else { ... }` — qaysi blok ishlaydi?
5. `10 % 2 === 0` nima beradi?
6. `=` va `===` ning farqi nima?
7. `ball = 60` bo'lsa, yuqoridagi baho kodi nima chiqaradi?

Javoblar: true · false va true · false · else (aks holda) bloki · true · `=` qiymat beradi, `===` taqqoslaydi · Baho: 3

---

# Amaliyot vaqti!

Laboratoriya sahifasini oching: **https://bekjon-me.github.io/raqamli-avlod-js/dars-04/amaliyot.html**

- 9 ta masala, oddiydan murakkabga (oxirgisi bonus: baho hisoblagich)
- Kodni yozing → **Ishga tushirish** (Ctrl + Enter)
- Natija to'g'ri bo'lsa — yashil belgi
- Qiynalsangiz — **Yordam** tugmasi

40 daqiqa. Kim birinchi bo'lib bahoni chiqaradi?

---

# Bugungi dars xulosasi

- Taqqoslash: `>` `<` `>=` `<=` `===` `!==` — natija `true` yoki `false`
- `=` — qiymat berish, `===` — taqqoslash
- `==` ni ishlatmang: doim `===` va `!==`
- Matnni taqqoslashda harf kattaligi muhim
- `if (shart) { ... }` — shart to'g'ri bo'lsa bajariladi
- `else` — aks holda, `else if` — qo'shimcha shart
- Shartlar yuqoridan pastga tekshiriladi

---

# Uyga vazifa

Uyga vazifa sahifasi: **https://bekjon-me.github.io/raqamli-avlod-js/dars-04/uyga-vazifa.html**

1. **Test** — 10 savol
2. **Masalalar** — 6 ta kod topshirig'i
3. Oxirida ismingizni yozing → **Natijani nusxalash** → o'qituvchiga Telegram'da yuboring

Keyingi dars: **Mantiqiy operatorlar** — `&&`, `||`, `!`, truthy/falsy, ternary `? :` va `switch`.
