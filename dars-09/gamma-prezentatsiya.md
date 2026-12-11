# 9-dars: Funksiyalar

Kodga nom beramiz va uni xohlagan joyda chaqiramiz. Oxirida — o'zingizning funksiyalaringiz!

Raqamli Avlod · JavaScript kursi · 9-dars

---

# Bugun nima qilamiz?

1. Takrorlaymiz: sikllar
2. Funksiya nima va nega kerak
3. Funksiyani e'lon qilish va chaqirish
4. Parametr va argument
5. `return` — natijani qaytarish
6. `console.log` va `return` farqi
7. Funksiya + shart + sikl

Dars oxirida: o'zingiz `kvadrat`, `juftmi`, `yigindi` funksiyalarini yozasiz.

---

# Takrorlash: 8-dars

```js
for (let i = 1; i <= 10; i++) {
  if (i === 4) {
    break;          // sikl tugaydi
  }
  console.log(i);   // 1, 2, 3
}
```

- `break` — siklni to'xtatadi
- `continue` — bitta aylanishni o'tkazadi
- Ichma-ich sikl: ichki sikl har safar to'liq aylanadi

Bugun kodni **nomlab**, qayta-qayta ishlatamiz.

---

# Muammo: bir xil kodni ko'p yozish

Siz 3 ta do'stingizga salom yozmoqchisiz:

```js
console.log("Salom, Aziz!");
console.log("Salom, Madina!");
console.log("Salom, Sardor!");
```

Endi salom matnini o'zgartirmoqchisiz: "Assalomu alaykum". Uch qatorni o'zgartirasiz. 100 ta do'st bo'lsa-chi?

Yechim: kodni **bir marta** yozamiz, unga **nom** beramiz. Keyin nomini aytsak, kod ishlaydi.

---

# Funksiya = retsept

O'xshatish: **osh retsepti**.

- Retseptni bir marta yozasiz
- Xohlagan vaqtda pishirasiz
- Retsept qog'ozda yotganda osh bo'lmaydi. Pishirsangiz — bo'ladi

**Funksiya** — nomi bor kod bo'lagi. Uni xohlagan vaqtda ishga tushiramiz.

---

# Funksiyani e'lon qilish va chaqirish

```js
function salom() {
  console.log("Salom, Aziz!");
}
salom();   // Salom, Aziz!
salom();   // Salom, Aziz!
```

- `function` — "bu retsept"
- `salom` — nomi
- `{ ... }` — ichidagi kod
- `salom()` — **chaqirish** (pishirish)

Faqat e'lon qilsangiz, hech narsa chiqmaydi. Chaqirish uchun `()` kerak!

---

# Parametr: masalliq

Hamma do'stga "Aziz" deb salom berish noqulay. Ismni **tashqaridan** beramiz:

```js
function salom(ism) {
  console.log("Salom, " + ism + "!");
}
salom("Aziz");     // Salom, Aziz!
salom("Madina");   // Salom, Madina!
```

`ism` — **parametr**: funksiya ichidagi bo'sh joy. Chaqirganda uni to'ldiramiz.

O'xshatish: retseptda "bir kosa guruch". Kosani siz to'ldirasiz.

---

# Parametr va argument

| | Qayerda | Misol |
|---|---|---|
| **Parametr** | e'londa (retseptda) | `function salom(ism)` |
| **Argument** | chaqirishda (siz bergan) | `salom("Aziz")` |

Bir nechta bo'lishi mumkin, vergul bilan:

```js
function qoshish(a, b) {
  console.log(a + b);
}
qoshish(3, 4);   // 7
```

Tartib muhim: birinchi argument birinchi parametrga tushadi.

---

# Muammo: natijani ushlab bo'lmaydi

`qoshish` natijani ekranga chiqardi. Lekin biz uni **keyin ishlatmoqchi** bo'lsak-chi? Masalan, narxga qo'shib, chegirma qilmoqchimiz.

Ekranga chiqarilgan narsani o'zgaruvchiga olib bo'lmaydi. Funksiya natijani **qaytarishi** kerak.

Buning uchun `return` bor.

---

# return — natijani qaytar

```js
function kvadrat(son) {
  return son * son;
}
let n = kvadrat(5);
console.log(n);   // 25
```

`return` natijani chaqirgan joyga **qaytaradi**. `kvadrat(5)` — shu joyda `25` bo'lib qoladi.

O'xshatish: **suv avtomati**. Pul tashlaysiz (argument), stakan chiqadi (`return`). Stakanni olib, ichasiz yoki do'stingizga berasiz.

---

# Funksiya chaqiruvi — qiymat

`kvadrat(3)` o'rnida `9` turibdi deb tasavvur qiling:

```js
console.log(kvadrat(3) + kvadrat(4));   // 25
```

Hisob: `9 + 16 = 25`. (Pifagor: 3 va 4 katetli uchburchakning gipotenuzasi kvadrati.)

Natijani o'zgaruvchiga saqlash, qo'shish, solishtirish — hammasi mumkin.

---

# console.log va return: farqi

```js
function ikki(x) {
  console.log(x * 2);   // ekranga: 8
}
let r = ikki(4);
console.log(r);         // undefined
```

| | `console.log` | `return` |
|---|---|---|
| Nima qiladi | Ekranga **ko'rsatadi** | Natijani **qaytaradi** |
| Keyin ishlatsa bo'ladimi | Yo'q | Ha |

Avtomat "Rahmat!" deb yozsa-yu, stakan bermasa — bu `console.log`. `return` yo'q bo'lsa, natija `undefined`.

---

# return funksiyani tugatadi

```js
function f() {
  return 1;
  console.log("yo'q");   // bu qator ishlamaydi
}
console.log(f());        // 1
```

`return` ni ko'rishi bilan funksiya ishini to'xtatadi. Undan keyingi kod — o'lik kod.

Bu `break` ga o'xshaydi: `break` siklni, `return` funksiyani tugatadi.

---

# return + shart: juft yoki toq?

```js
function juftmi(n) {
  return n % 2 === 0;
}
console.log(juftmi(4));   // true
console.log(juftmi(7));   // false
```

`n % 2 === 0` o'zi `true` yoki `false` (4-dars). Uni to'g'ridan-to'g'ri qaytaramiz.

Savol beradigan funksiyalarni `juftmi`, `kattami` deb nomlash qulay.

---

# return + if: kattasini top

```js
function katta(a, b) {
  if (a > b) {
    return a;
  }
  return b;
}
console.log(katta(3, 8));   // 8
console.log(katta(9, 2));   // 9
```

`a > b` bo'lsa — `a` qaytadi va funksiya tugaydi. Aks holda — `b`.

Bu yerda `else` shart emas: `return` funksiyani allaqachon tugatgan.

---

# return + sikl: yig'indi

```js
function yigindi(n) {
  let j = 0;
  for (let i = 1; i <= n; i++) {
    j = j + i;
  }
  return j;   // sikldan KEYIN
}
console.log(yigindi(10));   // 55
```

`return` sikl **ichida** bo'lsa, birinchi aylanishdayoq funksiya tugaydi! Yig'indini sikl tugagandan keyin qaytaring.

---

# Funksiyaga nom berish

- Funksiya — **ish**. Nomi odatda fe'l: `salom`, `hisobla`, `chizPiramida`
- Savol beruvchi: `juftmi`, `tubmi`
- Bir nechta so'z: ikkinchisidan boshlab katta harf (`tortburchakYuzi`)
- Bitta funksiya — bitta ish

Yaxshi nom — o'zi izoh: `juftmi(7)` ni o'qisangiz, nima qilishi tushunarli.

---

# Xato 1: return o'rniga console.log

```js
function kub(x) {
  console.log(x * x * x);   // xato: qaytarmaydi
}
let natija = kub(3);        // ekranga 27 chiqadi
console.log(natija * 2);    // NaN (undefined * 2)
```

Ekranda to'g'ri son ko'rindi. Shuning uchun xatoni payqamaymiz. Lekin `natija` — `undefined`.

To'g'risi: `return x * x * x;`. Savol: "natijani keyin ishlatamanmi?" Ha bo'lsa — `return`.

---

# Xato 2: qavsni unutish

```js
function kvadrat(son) {
  return son * son;
}
console.log(kvadrat);      // funksiyaning o'zi chiqadi
console.log(kvadrat(5));   // 25
```

`kvadrat` — retsept qog'ozi. `kvadrat(5)` — pishirilgan osh.

Qavs yo'q — funksiya ishlamaydi. Xato xabari ham chiqmaydi, shuning uchun diqqat qiling.

---

# Xato 3: argument yetishmasa yoki tartibi noto'g'ri

```js
function qosh(a, b) { return a + b; }
console.log(qosh(5));       // NaN (5 + undefined)

function ayir(a, b) { return a - b; }
console.log(ayir(2, 10));   // -8
console.log(ayir(10, 2));   // 8
```

Berilmagan parametr — `undefined`. Xato chiqmaydi, `NaN` chiqadi.

Argumentlar tartibi parametrlar tartibi bilan bir xil bo'lishi kerak.

---

# Mini-savollar (og'zaki)

1. `function salom() { ... }` ni yozdik, chaqirmadik. Nima chiqadi?
2. `salom` va `salom()` ning farqi nima?
3. `function f(a, b)` da `a` va `b` nima? `f(1, 2)` da `1` va `2` nima?
4. `return` yozilmagan funksiya nima qaytaradi?
5. `kvadrat(4) + kvadrat(1)` nechaga teng?
6. `return` dan keyingi qator ishlaydimi?

Javoblar: `Hech narsa` · `funksiyaning o'zi / chaqirish` · `parametrlar / argumentlar` · `undefined` · `17` · `Yo'q`

---

# Amaliyot vaqti!

Laboratoriya sahifasini oching: **https://bekjon-me.github.io/raqamli-avlod-js/dars-09/amaliyot.html**

- 9 ta masala, oddiydan murakkabga (oxirgisi bonus)
- Kodni yozing → **Ishga tushirish** (Ctrl + Enter)
- Natija to'g'ri bo'lsa — yashil belgi
- Qiynalsangiz — **Yordam** tugmasi

40 daqiqa. Eng ko'p funksiya yozgan kim bo'larkin?

---

# Bugungi dars xulosasi

- Funksiya — nomi bor kod bo'lagi. `function nom() { }`
- Ishlashi uchun chaqiramiz: `nom()`
- Parametr — e'londa, argument — chaqirishda
- `return` natijani qaytaradi va funksiyani tugatadi
- `console.log` ko'rsatadi, `return` qaytaradi
- `return` yo'q bo'lsa — `undefined`
- `return` ni sikl tugagandan keyin yozing

---

# Uyga vazifa

Uyga vazifa sahifasi: **https://bekjon-me.github.io/raqamli-avlod-js/dars-09/uyga-vazifa.html**

1. **Test** — 10 savol
2. **Masalalar** — 6 ta kod topshirig'i
3. Oxirida ismingizni yozing → **Natijani nusxalash** → o'qituvchiga Telegram'da yuboring

Keyingi dars: **Arrow funksiyalar va scope** — funksiyani qisqa yozamiz va o'zgaruvchi qayerda "yashashini" bilamiz!
