# 3-dars: Operatorlar va matn bilan ishlash

JavaScript — bu katta kalkulyator, faqat aqlliroq!

Raqamli Avlod · JavaScript kursi · 3-dars

---

# Bugun nimalarni o'rganamiz?

1. Arifmetik operatorlar: `+ - * / % **`
2. Amallar tartibi va qavslar
3. Qisqa yozuvlar: `+=`, `-=`, `++`, `--`
4. Template literal — matn ichiga qiymat qo'yish: `` `${}` ``
5. `alert` va `prompt` — foydalanuvchi bilan muloqot
6. HTML sahifaga `<script>` ulash

Dars oxirida: chek kalkulyatorining asosini yozasiz.

---

# Takrorlash: o'tgan dars

```js
const narx = "12000";   // matn!
const soni = 3;

console.log(narx + soni);          // "120003" (yopishdi)
console.log(Number(narx) * soni);  // 36000
console.log(typeof narx);          // string
```

- Turlar: `string`, `number`, `boolean`, `null`, `undefined`
- `Number()` — matnni songa, `String()` — sonni matnga aylantiradi
- Songa aylanmasa — `NaN`

Bugun bu bilimni **hisob-kitobga** ishlatamiz.

---

# Kalkulyator ichimizda

Maktabda matematika darsida qo'shish, ayirish, ko'paytirish o'rgangansiz. JavaScript ham shularni biladi.

**Operator** — amalni bajaradigan belgi: `+`, `-`, `*` va hokazo.

**Operand** — operator ishlaydigan qiymat.

```js
5 + 3
// 5 va 3 — operandlar, + — operator
```

Bugun JS'ning barcha asosiy matematik belgilarini ko'rib chiqamiz.

---

# Arifmetik operatorlar

| Belgi | Amal | Misol | Natija |
|---|---|---|---|
| `+` | qo'shish | `7 + 2` | `9` |
| `-` | ayirish | `7 - 2` | `5` |
| `*` | ko'paytirish | `7 * 2` | `14` |
| `/` | bo'lish | `7 / 2` | `3.5` |
| `%` | qoldiq | `7 % 2` | `1` |
| `**` | daraja | `7 ** 2` | `49` |

Eslab qoling: ko'paytirish — yulduzcha `*` (harf `x` emas), bo'lish — qiyshiq chiziq `/`.

---

# + - * / amaliy misol

```js
const kitob = 18000;
const daftar = 6000;

console.log(kitob + daftar);  // 24000
console.log(kitob - daftar);  // 12000
console.log(daftar * 3);      // 18000
console.log(kitob / 4);       // 4500
console.log(10 / 4);          // 2.5 (butun emas, kasr!)
```

JS'da bo'lishning natijasi butun bo'lishi shart emas: `10 / 4` → `2.5`.

---

# % — qoldiq (eng qiziq operator)

Bu foiz emas! `%` — **bo'lgandan keyin qolgan qism**.

Misol: 17 ta konfetni 5 ta bolaga teng bo'lsak, har biriga 3 tadan tegadi, **2 ta qoladi**.

```js
console.log(17 % 5);   // 2
console.log(10 % 2);   // 0  (qoldiq yo'q — juft son)
console.log(7 % 2);    // 1  (qoldiq bor — toq son)
console.log(2026 % 10); // 6  (oxirgi raqam)
```

Foydasi: son juft yoki toqligini bilish, oxirgi raqamni olish, soatni aylantirish.

---

# ** — daraja

`a ** b` — `a` ni `b` marta o'ziga ko'paytirish.

```js
console.log(2 ** 3);    // 8   (2 * 2 * 2)
console.log(5 ** 2);    // 25  (kvadrat)
console.log(10 ** 3);   // 1000
console.log(2 ** 10);   // 1024
```

Kvadrat yuzi: `tomon ** 2`. Kub hajmi: `tomon ** 3`.

---

# Amallar tartibi

Matematikadagidek: avval `**`, keyin `*` `/` `%`, oxirida `+` `-`. **Qavs** hammadan ustun.

```js
console.log(2 + 3 * 4);     // 14  (avval 3 * 4)
console.log((2 + 3) * 4);   // 20  (avval qavs)
console.log(10 - 2 ** 3);   // 2   (avval 2 ** 3 = 8)
console.log(20 / 2 * 5);    // 50  (chapdan o'ngga)
```

Shubha bo'lsa — **qavs qo'ying**. Qavs hech qachon zarar qilmaydi.

---

# Operatorlar va turlar

`+` matn bilan ishlaganda yopishtiradi. Boshqa amallar matnni songa aylantiradi.

```js
console.log("5" + 3);     // "53"
console.log("5" - 3);     // 2
console.log("6" / "2");   // 3
console.log("salom" * 2); // NaN
```

Formadan yoki `prompt` dan kelgan qiymat — doim matn. Ishonchli yo'l: avval `Number()`.

---

# Qisqa yozuvlar: +=, -=, *=, /=

Ko'pincha o'zgaruvchining o'zini o'zgartiramiz. Masalan, ball yig'ish:

```js
let ball = 10;
ball = ball + 5;   // uzun yozuv
ball += 5;         // qisqa yozuv, xuddi shu
console.log(ball); // 20

ball -= 2;         // 18
ball *= 2;         // 36
ball /= 6;         // 6
console.log(ball); // 6
```

`+=` ni "ustiga qo'sh" deb o'qing. Faqat `let` bilan ishlaydi: `const` o'zgarmaydi!

---

# ++ va -- : bittaga oshirish va kamaytirish

O'yinda hayot kamayadi, hisob oshadi — har safar 1 ga.

```js
let hisob = 0;
hisob++;            // 1
hisob++;            // 2
console.log(hisob); // 2

let hayot = 3;
hayot--;            // 2
console.log(hayot); // 2
```

`hisob++` — bu `hisob = hisob + 1` ning eng qisqa ko'rinishi. Keyingi darslarda siklda juda ko'p ishlatamiz.

---

# Muammo: uzun matn yopishtirish

Matn va qiymatlarni `+` bilan yopishtirish — chalkash:

```js
const ism = "Aziza";
const yosh = 14;

console.log("Salom, " + ism + "! Siz " + yosh + " yoshdasiz.");
```

Bitta bo'sh joyni unutsangiz — "Salom,Aziza!Siz14yoshdasiz". Qavs, qo'shtirnoq, plyuslar... Charchatadi.

Buning yechimi bor: **template literal**.

---

# Template literal

Qo'shtirnoq o'rniga **teskari tirnoq** (backtick) `` ` `` ishlatiladi. Qiymat esa `${...}` ichiga qo'yiladi.

```js
const ism = "Aziza";
const yosh = 14;

console.log(`Salom, ${ism}! Siz ${yosh} yoshdasiz.`);
// Salom, Aziza! Siz 14 yoshdasiz.
```

Xuddi bo'sh joyli xat: `${ism}` — "bu yerga ismni qo'y".

Klaviaturada backtick odatda `Esc` tugmasi ostida, `~` bilan bir joyda.

---

# ${} ichida hisob-kitob ham bo'ladi

`${}` ichiga o'zgaruvchi ham, butun ifoda ham yozish mumkin:

```js
const narx = 4500;
const soni = 3;

console.log(`Jami: ${narx * soni} so'm`);   // Jami: 13500 so'm
console.log(`2 + 3 = ${2 + 3}`);             // 2 + 3 = 5
console.log(`Kvadrat yuzi: ${7 ** 2}`);      // Kvadrat yuzi: 49
```

Template literal ichida apostrof (`'`) bemalol yoziladi: `so'm`, `O'zbekiston`.

Backtick ko'p qatorli matn ham yozadi:

```js
console.log(`1-qator
2-qator`);
```

---

# alert — oynacha chiqarish

`console.log` — dasturchi uchun (konsol). `alert` — **foydalanuvchi uchun** oynacha.

```js
alert("Xush kelibsiz!");
alert(`Sizning ballingiz: ${ball}`);
```

- Oyna chiqadi, "OK" bosilmaguncha kod to'xtab turadi
- Faqat brauzerda ishlaydi
- O'quv laboratoriyamizda alert natijasi konsolda `[alert] ...` ko'rinishida chiqadi

---

# prompt — savol berish

`prompt` oynada savol beradi va foydalanuvchi yozgan javobni qaytaradi.

```js
const ism = prompt("Ismingiz nima?");
alert(`Salom, ${ism}!`);
```

Muhim: `prompt` **doim matn** (`string`) qaytaradi. Bekor qilinsa — `null`.

```js
const yoshMatn = prompt("Necha yoshdasiz?");   // "14" (matn!)
const yosh = Number(yoshMatn);                  // 14 (son)
alert(`Kelasi yil ${yosh + 1} yoshda bo'lasiz`);
```

Laboratoriyada `prompt` ishlamaydi (doim `null`), shuning uchun u haqiqiy brauzerda sinab ko'riladi.

---

# Kodni HTML sahifaga ulash: <script>

Hozirgacha kodni laboratoriyada yozdik. Haqiqiy saytda JS HTML ichida turadi:

```html
<!DOCTYPE html>
<html>
<body>
  <h1>Mening sahifam</h1>

  <script>
    const ism = prompt("Ismingiz?");
    alert(`Salom, ${ism}!`);
  </script>
</body>
</html>
```

`<script>` — JS yoziladigan teg. Odatda `</body>` dan oldin qo'yiladi. Faylni saqlab, brauzerda oching — kod ishlaydi!

---

# Tashqi fayldan ulash

Kod uzun bo'lsa, alohida fayl qilinadi: `app.js`.

```html
<body>
  <h1>Mening sahifam</h1>
  <script src="app.js"></script>
</body>
```

`app.js` ichida faqat JS yoziladi (`<script>` tegisiz):

```js
console.log("Fayl ulandi!");
```

CSS uchun `<link>` qanday bo'lsa, JS uchun `<script src>` shunday. Konsolni `F12` bilan oching va xabarni ko'ring.

---

# Misol: chek kalkulyatori

Kafe cheki: uchta mahsulot, 10% chegirma.

```js
const choy = 6000;
const somsa = 9000;
const salat = 15000;

const jami = choy + somsa + salat;
const chegirma = jami / 10;        // 10% = o'ndan bir
const tolash = jami - chegirma;

console.log(`Jami: ${jami} so'm`);
console.log(`Chegirma: ${chegirma} so'm`);
console.log(`To'lash: ${tolash} so'm`);
```

Natija: `Jami: 30000`, `Chegirma: 3000`, `To'lash: 27000`. Amaliyotda shunga o'xshash dastur yozasiz.

---

# Tez-tez uchraydigan xatolar

| Xato | Nima bo'ladi | To'g'risi |
|---|---|---|
| `"5" + 3` deb 8 kutish | `"53"` chiqadi | `Number("5") + 3` |
| `prompt` natijasini to'g'ridan-to'g'ri qo'shish | matn yopishadi | `Number(prompt(...))` |
| Backtick o'rniga oddiy qo'shtirnoq: `"Jami: ${x}"` | `${x}` so'zma-so'z chiqadi | `` `Jami: ${x}` `` |
| `const` ga `+=` qilish | xato: o'zgarmas | `let` ishlating |
| `%` ni foiz deb o'ylash | qoldiq chiqadi | foiz: `jami * 10 / 100` |
| `2 + 3 * 4` ni 20 deb kutish | `14` chiqadi | `(2 + 3) * 4` |
| `$` yoki `{}` ni tushirib qoldirish | matn buziladi | `${nom}` |

---

# Mini-savollar (og'zaki)

1. `15 % 4` nima beradi?
2. `2 ** 4` nima beradi?
3. `2 + 3 * 2` nima beradi?
4. `let x = 5; x += 3;` dan keyin `x` nechaga teng?
5. `let n = 0; n++; n++; n--;` dan keyin `n` nechaga teng?
6. `"10" - 4` nima beradi? Va `"10" + 4` nima beradi?
7. `prompt` qaysi turda qiymat qaytaradi?
8. `` `${2 + 3} ta olma` `` nima chiqaradi?

Javoblar: 3 · 16 · 8 · 8 · 1 · 6 va "104" · string (matn) · "5 ta olma"

---

# Amaliyot vaqti!

Laboratoriya sahifasini oching: **https://bekjon-me.github.io/raqamli-avlod-js/dars-03/amaliyot.html**

- 9 ta masala, oddiydan murakkabga (oxirgisi bonus: chek kalkulyatori)
- Kodni yozing → **Ishga tushirish** (Ctrl + Enter)
- Natija to'g'ri bo'lsa — yashil belgi
- Qiynalsangiz — **Yordam** tugmasi

40 daqiqa. Kim birinchi bo'lib chekni chiqaradi?

---

# Bugungi dars xulosasi

- Operatorlar: `+ - * / % **`; amallar tartibi — qavs eng ustun
- `%` — qoldiq (juft/toq, oxirgi raqam)
- `+=`, `-=`, `*=`, `/=` va `++`, `--` — qisqa yozuvlar
- Template literal: `` `Salom, ${ism}!` `` — backtick va `${}`
- `alert()` — oynacha, `prompt()` — savol (javob doim matn!)
- `<script>` va `<script src="app.js">` — JS'ni HTML'ga ulash
- Matn bilan hisoblashdan oldin — `Number()`

---

# Uyga vazifa

Uyga vazifa sahifasi: **https://bekjon-me.github.io/raqamli-avlod-js/dars-03/uyga-vazifa.html**

1. **Test** — 10 savol
2. **Masalalar** — 6 ta kod topshirig'i
3. Oxirida ismingizni yozing → **Natijani nusxalash** → o'qituvchiga Telegram'da yuboring

Qo'shimcha: uyda `index.html` yarating, `<script>` ichida `prompt` bilan ism so'rab, `alert` bilan salom bering.

Keyingi dars: **Taqqoslash va `if/else`** — `> < >= <= === !==`, `==` va `===` farqi, shart operatori.
