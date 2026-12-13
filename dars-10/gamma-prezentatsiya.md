# 10-dars: Arrow funksiyalar va scope

Funksiyani qisqa yozamiz va o'zgaruvchi qayerda "yashashini" o'rganamiz.

Raqamli Avlod · JavaScript kursi · 10-dars

---

# Bugun nima qilamiz?

1. Takrorlaymiz: funksiyalar
2. Arrow funksiya — qisqa yozuv
3. `{}` bor yoki yo'q: `return` qoidasi
4. Scope: o'zgaruvchi qayerda yashaydi
5. Global va lokal o'zgaruvchi
6. Default parametr

Dars oxirida: funksiyalarni arrowga o'giradigan va scope xatolarini topadigan bo'lasiz.

---

# Takrorlash: 9-dars

```js
function kvadrat(son) {
  return son * son;
}
console.log(kvadrat(5));   // 25
```

- `function` — nomi bor kod bo'lagi
- Parametr — e'londa (`son`), argument — chaqirishda (`5`)
- `return` natijani qaytaradi va funksiyani tugatadi

Bugun shu funksiyani **qisqaroq** yozamiz.

---

# Muammo: yozish uzun

Kichik funksiya uchun ham ko'p narsa yozamiz:

```js
function qosh(a, b) {
  return a + b;
}
```

`function`, `{`, `return`, `}` — hammasi bitta qo'shish uchun.

Odamlar qisqa yozuv o'ylab topdi. Xuddi "Assalomu alaykum" o'rniga "Salom" deganimizdek: ma'no bir, yozuv qisqa.

---

# Arrow funksiya

```js
const qosh = (a, b) => a + b;
console.log(qosh(3, 4));   // 7
```

Qismlari:

- `const qosh` — funksiyaga nom beramiz
- `(a, b)` — parametrlar
- `=>` — "o'q" (arrow). "Shuni ber:" deb o'qing
- `a + b` — natija

Bu 9-darsdagi `function qosh(a, b) { return a + b; }` bilan **bir xil ish** qiladi.

---

# Eski va yangi yozuv yonma-yon

```js
function kvadrat(son) {
  return son * son;
}

const kvadrat2 = (son) => son * son;
```

`kvadrat2(5)` ham `25` beradi.

Arrow'da `return` so'zi yozilmadi. Nega? Keyingi kartada.

---

# Yashirin return

`{}` **yo'q** bo'lsa, o'qdan keyingi narsa **o'zi qaytadi**.

```js
const juftmi = (n) => n % 2 === 0;
console.log(juftmi(4));   // true
console.log(juftmi(7));   // false
```

O'xshatish: avtomat. Tugmani bosasiz, stakan **o'zi** chiqadi. Alohida "chiqar" deyish shart emas.

Bu faqat **bitta ifoda** bo'lganda ishlaydi.

---

# Qavslar qoidasi

```js
const ikki = n => n * 2;          // 1 ta parametr: () shart emas
const qosh = (a, b) => a + b;     // 2 ta: () shart
const salom = () => "Salom!";     // 0 ta: () shart
console.log(ikki(5));             // 10
console.log(salom());             // Salom!
```

Eslab qolish oson: shubha bo'lsa — qavs yozing. Har doim ishlaydi.

---

# {} yozsangiz — return ham yozing

Kod ko'p qatorli bo'lsa, `{}` kerak. Lekin u yashirin `return` ni **o'chiradi**.

```js
const f = (n) => {
  const x = n * 2;
  return x + 1;
};
console.log(f(3));   // 7
```

Qoida:

| Yozuv | return |
|---|---|
| `n => n * 2` | o'zi qaytadi |
| `n => { return n * 2; }` | o'zing yozasan |

---

# Xato 1: {} bor, return yo'q

```js
const yarim = (n) => { n / 2; };
console.log(yarim(10));   // undefined
```

Xato xabari chiqmaydi. Natija shunchaki `undefined`.

Sabab: `{}` yozdingiz — yashirin return o'chdi.

To'g'risi: `n => n / 2` yoki `n => { return n / 2; }`.

---

# Muammo: o'zgaruvchi qayerda yashaydi?

```js
function salom() {
  let ism = "Ali";
}
salom();
console.log(ism);   // ReferenceError: ism is not defined
```

`ism` funksiya ichida yaratildi. Tashqarida **yo'q**.

Nega shunday? Buni **scope** (ko'rinish doirasi) tushuntiradi.

---

# Scope = uy va hovli

O'xshatish: uyingizda **xonalar** va **hovli** bor.

- Hovlidagi narsani (daraxt) xonadan **derazadan ko'rasiz**
- Xonadagi narsani (kitob) hovlidan **ko'rmaysiz**
- Bir xona ikkinchi xonani ko'rmaydi

**Scope** — "bu o'zgaruvchini qayerdan ko'rish mumkin?" degan savol javobi.

Chegara: o'xshatish to'liq emas. Funksiya tugasa, uning "xonasi" butunlay yo'qoladi.

---

# Global va lokal

```js
let maktab = "Raqamli Avlod";   // global (hovli)

function show() {
  let ism = "Ali";              // lokal (xona)
  console.log(maktab, ism);     // Raqamli Avlod Ali
}
show();
```

- **Global** — funksiyalardan tashqarida yaratilgan. Hamma joydan ko'rinadi
- **Lokal** — funksiya ichida yaratilgan. Faqat shu funksiyada ko'rinadi

Funksiya tugasa, lokal o'zgaruvchi yo'qoladi.

---

# Blok ham scope yaratadi

`if`, `for` ning `{ }` i ham alohida "xona".

```js
if (true) {
  let t = 5;
  console.log(t);   // 5
}
console.log(t);     // ReferenceError: t is not defined
```

Sikldagi `i` ham shunday:

```js
for (let i = 0; i < 2; i++) { }
console.log(i);     // ReferenceError: i is not defined
```

`let` va `const` — `{ }` ichida yashaydi.

---

# Bir xil nom: ichkarisi o'zinikini ko'radi

```js
let n = 1;
function a() {
  let n = 2;        // yangi, alohida n
  console.log(n);   // 2
}
a();
console.log(n);     // 1
```

Ichkaridagi `n` — boshqa xonadagi boshqa kitob. Tashqaridagi `n` o'zgarmadi.

Funksiya ichidan global o'zgaruvchini **o'zgartirsa** ham bo'ladi (nom takrorlanmasa):

```js
let hisob = 0;
const oshir = () => { hisob++; };
oshir(); oshir();
console.log(hisob);   // 2
```

---

# Xato 2: scope xatosi

```js
const hisobla = () => {
  let jami = 10;
};
hisobla();
console.log(jami);   // ReferenceError: jami is not defined
```

Sabab: `jami` xonada qoldi.

To'g'risi: natijani `return` qiling:

```js
const hisobla2 = () => { let jami = 10; return jami; };
console.log(hisobla2());   // 10
```

---

# Default parametr

Argument berilmasa nima bo'ladi? 9-darsda: `undefined`. Endi **o'z qiymatimizni** beramiz:

```js
const salom = (ism = "do'st") => "Salom, " + ism + "!";
console.log(salom("Aziz"));   // Salom, Aziz!
console.log(salom());         // Salom, do'st!
```

`ism = "do'st"` — "agar berilmasa, shu bo'ladi".

O'xshatish: choyxonada "qanday choy?" demasangiz, ko'k choy keladi.

---

# Default: do'kon misoli

```js
const narx = (summa, foiz = 10) => summa - summa * foiz / 100;
console.log(narx(1000));       // 900
console.log(narx(1000, 50));   // 500
```

Foiz berilmasa — 10%. Berilsa — berilgani.

Default parametrni **oxirga** qo'ying: shunda birinchi argumentlarni adashtirmaysiz.

---

# Xato 3: qavsni va tartibni adashtirish

```js
const qosh = (a, b) => a + b;  // to'g'ri
// const qosh = a, b => a + b;  // XATO: ikki parametr uchun () kerak

const ayir = (a, b) => a - b;
console.log(ayir(2, 10));      // -8
```

Ikki va undan ko'p parametr — qavs shart. Nol parametr — `()` shart.

---

# Mini-savollar (og'zaki)

1. `n => n + 1` da `return` yozilmagan. Funksiya nima qaytaradi?
2. `n => { n + 1 }` nima qaytaradi?
3. Funksiya ichidagi `let x` ni tashqarida ishlatsak nima bo'ladi?
4. `let n = 1;` global, funksiyada `let n = 2;`. Funksiyadan keyin tashqaridagi `n` nechaga teng?
5. `f = (x = 5) => x * 2` bo'lsa, `f()` nechaga teng?
6. `for (let i = 0; i < 3; i++) {}` dan keyin `console.log(i)` nima beradi?

Javoblar: `n + 1 ni` · `undefined` · `ReferenceError (xato)` · `1` · `10` · `ReferenceError`

---

# Amaliyot vaqti!

Laboratoriya sahifasini oching: **https://bekjon-me.github.io/raqamli-avlod-js/dars-10/amaliyot.html**

- 9 ta masala, oddiydan murakkabga (oxirgisi bonus)
- Kodni yozing → **Ishga tushirish** (Ctrl + Enter)
- Natija to'g'ri bo'lsa — yashil belgi
- Qiynalsangiz — **Yordam** tugmasi

40 daqiqa. Funksiyalarni qisqa yozib ko'ring!

---

# Bugungi dars xulosasi

- Arrow funksiya: `const nom = (parametrlar) => natija;`
- `{}` yo'q — natija o'zi qaytadi
- `{}` bor — `return` ni o'zingiz yozing
- Global o'zgaruvchi hamma joydan ko'rinadi
- Lokal o'zgaruvchi (funksiya yoki `{}` ichida) faqat shu yerda ko'rinadi
- Ichkaridagi bir xil nom tashqaridagisini o'zgartirmaydi
- Default parametr: `(ism = "do'st") =>`

---

# Uyga vazifa

Uyga vazifa sahifasi: **https://bekjon-me.github.io/raqamli-avlod-js/dars-10/uyga-vazifa.html**

1. **Test** — 10 savol
2. **Masalalar** — 6 ta kod topshirig'i
3. Oxirida ismingizni yozing → **Natijani nusxalash** → o'qituvchiga Telegram'da yuboring

Keyingi dars: **Massivlar asoslari** — ko'p narsani bitta ro'yxatda saqlaymiz!
