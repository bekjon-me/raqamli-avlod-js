# 16-dars: DOM bilan tanishuv

Endi JavaScript veb-sahifaning o'zini o'zgartiradi!

Raqamli Avlod · JavaScript kursi · 16-dars

---

# Bugun nima qilamiz?

1. Takrorlaymiz: obyekt va matn metodlari
2. DOM nima? Sahifa — obyektlar daraxti
3. `document.querySelector` — elementni topish
4. `textContent` — matnni o'qish va o'zgartirish
5. `innerHTML` — ichiga HTML yozish
6. `style` — rang va o'lchamni o'zgartirish

Dars oxirida: JavaScript bilan sahifadagi matn va ranglarni o'zgartira olasiz.

---

# Takrorlash: 14-dars va 15-dars

```js
const ali = { ism: "Ali", yosh: 13 };
ali.yosh = 14;
console.log(ali.yosh);            // 14

const s = "  Salom ";
console.log(s.trim());            // Salom
```

- Obyekt: `obyekt.katak` — o'qiymiz ham, o'zgartiramiz ham
- Matn metodlari yangi matn qaytaradi

Bugun **sahifaning o'zi** shunday obyektga aylanadi.

---

# Muammo: sahifa qotib turibdi

HTML bilan sahifa yozdingiz: sarlavha, narx, tugma.

Narx o'zgarsa-chi? Foydalanuvchi ismini yozsa-chi? Ball oshsa-chi?

HTML o'zi o'zgarmaydi. Uni **o'zgartiradigan** kimdir kerak.

Bu — JavaScript. Lekin JavaScript sahifaga qanday "tegadi"?

---

# DOM: brauzer sahifani obyektga aylantiradi

Brauzer HTML'ni o'qiydi. Har bir teg uchun **obyekt** yasaydi.

```html
<body>
  <h1>Salom</h1>
  <p>Narx: 5000</p>
</body>
```

Bu obyektlar daraxtga o'xshab joylashadi. Uning nomi: **DOM**.

O'xshatish: oila daraxti. `body` — ota-ona. `h1` va `p` — uning bolalari.

Lekin oila daraxti faqat rasm. DOM'dagi har bir "a'zo"ni JavaScript bilan **o'zgartirish** mumkin.

---

# document — kirish eshigi

Daraxtga kirish uchun brauzer bizga tayyor obyekt beradi: `document`.

`document` — butun sahifa. Undan kerakli elementni so'raymiz.

O'xshatish: televizor pulti. Pultdagi tugmalar — elementlarning xossalari. Tugmani bossak, televizor (sahifa) darhol o'zgaradi.

Chegarasi: pultni biz o'zimiz yozamiz, tugmalarni o'zimiz tanlaymiz.

---

# querySelector: elementni topish

```html
<h1>Mening sahifam</h1>
<p id="narx">5000</p>
<p class="xabar">Salom</p>
```

```js
const sarlavha = document.querySelector("h1");
const narx = document.querySelector("#narx");
const xabar = document.querySelector(".xabar");
```

Qavs ichida — **CSS'dagi selektor**. Siz uni bilasiz:

- `h1` — teg nomi
- `#narx` — `id="narx"`
- `.xabar` — `class="xabar"`

O'xshatish: manzil. Selektor — manzil, element — o'sha uydagi odam.

---

# Topilgan element — bu obyekt

```js
const sarlavha = document.querySelector("h1");
console.log(sarlavha.textContent);   // Mening sahifam
```

`sarlavha` — oddiy obyekt. Uning katagi: `textContent` — elementdagi **matn**.

Obyektni o'qishni bilasiz: `obyekt.katak`.

`querySelector` faqat **birinchi** mos elementni beradi.

---

# textContent: matnni almashtirish

```js
const sarlavha = document.querySelector("h1");
sarlavha.textContent = "Salom, Raqamli Avlod!";
```

Shu qator ishlaganda sahifadagi sarlavha **darhol** o'zgaradi. Sahifani yangilash shart emas.

Qoida: `element.textContent = "yangi matn"` — eski matn o'chadi, yangisi yoziladi.

Bu oddiy o'zlashtirish. 3-darsdagi `let ism = "Ali"` ga o'xshaydi.

---

# Matn bilan birga o'zgaruvchi

```js
const ism = "Madina";
const ball = 95;
const xabar = document.querySelector(".xabar");
xabar.textContent = `${ism}: ${ball} ball`;
// sahifada: Madina: 95 ball
```

Template literal (3-dars) bu yerda ham ishlaydi.

Endi dasturingiz sahifaga **o'z natijasini** yoza oladi.

---

# innerHTML: ichiga HTML yozish

```js
const quti = document.querySelector("#quti");
quti.textContent = "<b>Muhim!</b>";
// sahifada: <b>Muhim!</b>  (teg ko'rinib turadi)

quti.innerHTML = "<b>Muhim!</b>";
// sahifada: Muhim!  (qalin harfda)
```

- `textContent` — hamma narsani **oddiy matn** deb oladi
- `innerHTML` — teglarni **teg** deb tushunadi

O'xshatish: xat. `textContent` — xatni ovoz chiqarib o'qish. `innerHTML` — xatdagi buyruqlarni bajarish.

---

# Qaysi birini tanlash kerak?

Oddiy matn uchun — **`textContent`**.

Nega? Agar foydalanuvchi yozgan matnni `innerHTML` ga qo'ysangiz, u ichiga o'zining tegini yashirib qo'yishi mumkin. Bu xavfli.

`innerHTML` ni faqat **o'zingiz** yozgan HTML uchun ishlating.

Qoida: shubha bo'lsa — `textContent`.

---

# style: rang va o'lchamni o'zgartirish

```js
const kartochka = document.querySelector(".xabar");
kartochka.style.color = "white";
kartochka.style.backgroundColor = "crimson";
kartochka.style.fontSize = "24px";
```

CSS'da `background-color`, JS'da `backgroundColor`.

Qoida: chiziqcha yo'qoladi, undan keyingi harf **katta** bo'ladi. `font-size` → `fontSize`.

Qiymat doim **matn**: qo'shtirnoq ichida, o'lchov birligi bilan: `"24px"`.

---

# Qiymat — doim matn

```js
const narx = document.querySelector("#narx");
console.log(narx.textContent);           // "5000" (matn!)
console.log(narx.textContent + 1);       // "50001"
console.log(Number(narx.textContent) + 1); // 5001
```

`textContent` har doim **matn** qaytaradi, son ko'rinsa ham.

Hisoblashdan oldin `Number(...)` bilan songa aylantiring (2-dars).

Sahifaga son yozsangiz, u matnga aylanadi: `narx.textContent = 5001`.

---

# Skript qayerda turadi?

```html
<body>
  <h1>Salom</h1>
  <script>
    document.querySelector("h1").textContent = "Yangi";
  </script>
</body>
```

Brauzer sahifani **tepadan pastga** o'qiydi. Skript `h1` dan **keyin** turibdi — `h1` allaqachon bor.

Qoida: `<script>` ni `</body>` dan oldin, eng pastga qo'ying.

---

# Xato 1: element topilmadi (null)

```js
const x = document.querySelector("#narxx");
console.log(x);                 // null
x.textContent = "100";
// TypeError: Cannot set properties of null (setting 'textContent')
```

`querySelector` topolmasa — `null` beradi. `null` ning ichiga yozib bo'lmaydi.

Sabablari:
- selektorda xato (`#narxx` — ikkita `x`)
- `#` yoki `.` unutilgan: `"narx"` — bu `<narx>` tegini qidiradi
- skript `<head>` da, element hali yo'q

Tekshiring: `if (x !== null) { ... }`

---

# Xato 2: CSS nomini ko'chirish

```js
const e = document.querySelector("h1");
e.style.font-size = "30px";
// SyntaxError: Invalid left-hand side in assignment
```

JS `font-size` ni "`font` minus `size`" deb o'qidi.

To'g'risi:

```js
e.style.fontSize = "30px";
```

Yana bir tuzoq: `e.style.fontsize = "30px"` xato bermaydi, lekin **hech narsa o'zgarmaydi**. Harf kattaligiga qarang.

---

# Xato 3: qiymat matn ekanini unutish

```js
const son = document.querySelector("#son");   // ichida "5"
son.textContent = son.textContent + 1;
// sahifada: 51  (6 emas!)
```

Matn + son = matnlar yopishadi.

To'g'risi:

```js
son.textContent = Number(son.textContent) + 1;   // 6
```

---

# Mini-savollar (og'zaki)

1. `document.querySelector(".xabar")` nimani qidiradi?
2. `querySelector` hech narsa topmasa nima qaytaradi?
3. `"<b>Hi</b>"` ni qalin shrift bilan chiqarish uchun `textContent` kerakmi, `innerHTML` mi?
4. `background-color` JS'da qanday yoziladi?
5. `#narx` ichida `"20"` bor. `narx.textContent + 5` nima beradi?
6. Nega `<script>` ni sahifa oxiriga qo'yamiz?

Javoblar: class="xabar" li birinchi element · `null` · `innerHTML` · `backgroundColor` · `"205"` (matn) · element sahifada oldin paydo bo'lishi uchun

---

# Amaliyot vaqti!

Laboratoriya sahifasini oching: **https://bekjon-me.github.io/raqamli-avlod-js/dars-16/amaliyot.html**

- 9 ta masala, oddiydan murakkabga (oxirgisi bonus)
- Kodni yozing → **Ishga tushirish** (Ctrl + Enter)
- Natija to'g'ri bo'lsa — yashil belgi
- Qiynalsangiz — **Yordam** tugmasi

Laboratoriyada sahifa kichik "model" ko'rinishida beriladi. Kodni esa haqiqiy DOM kodidek yozasiz.

40 daqiqa. Sahifani o'zingiz boshqaring!

---

# Bugungi dars xulosasi

- **DOM** — brauzer yasagan sahifa obyektlari daraxti
- `document` — daraxtga kirish eshigi
- `document.querySelector("selektor")` — birinchi mos element, topilmasa `null`
- Selektor CSS'dagidek: `h1`, `#id`, `.class`
- `textContent` — matnni o'qish va o'zgartirish
- `innerHTML` — HTML yozish (faqat o'zingizning kodingiz uchun)
- `style.backgroundColor = "gold"` — camelCase, qiymat matn
- `textContent` doim matn: hisoblashdan oldin `Number(...)`
- `<script>` — `</body>` dan oldin

---

# Uyga vazifa

Uyga vazifa sahifasi: **https://bekjon-me.github.io/raqamli-avlod-js/dars-16/uyga-vazifa.html**

1. **Test** — 10 savol
2. **Masalalar** — 6 ta kod topshirig'i
3. Oxirida ismingizni yozing → **Natijani nusxalash** → o'qituvchiga Telegram'da yuboring

Keyingi dars: **Hodisalar (events)** — tugmani bosganda sahifa javob beradi!
