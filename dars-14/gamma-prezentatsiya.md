# 14-dars: Obyektlar

Bitta narsa haqida hamma ma'lumotni bitta joyda saqlaymiz.

Raqamli Avlod · JavaScript kursi · 14-dars

---

# Bugun nima qilamiz?

1. Takrorlaymiz: massiv va `map`
2. Obyekt nima va nega kerak
3. Qiymatni o'qish: nuqta `.`
4. Qo'shish, o'zgartirish, o'chirish
5. Qavs `[]` bilan murojaat
6. `Object.keys` va `Object.values`
7. Obyektning metodlari

Dars oxirida: "Talaba kartochkasi" yasay olasiz.

---

# Takrorlash: 13-dars

```js
const baholar = [5, 3, 4];
const yaxshi = baholar.filter((b) => b >= 4);
console.log(yaxshi);   // [ 5, 4 ]
```

- Massiv — bir xil narsalar **ro'yxati**
- Elementni raqam (indeks) bilan olamiz: `baholar[0]`
- `map`, `filter`, `reduce` ro'yxat bilan ishlaydi

Bugun: bitta narsaning **turli ma'lumotlari** bilan ishlaymiz.

---

# Muammo: massiv qulay emas

Ali haqida ma'lumot: ism, yosh, sinf.

```js
const ali = ["Ali", 13, 7];
console.log(ali[1]);   // 13
```

`ali[1]` nima edi? Yoshmi? Sinfmi? Eslab qolish qiyin.

Kimdir massivni aralashtirib yuborsa, hammasi buziladi.

Bizga raqam emas, **nom** kerak: `yosh`, `sinf`.

---

# Obyekt — nomli qutichalar

```js
const ali = { ism: "Ali", yosh: 13, sinf: 7 };
console.log(ali);   // { ism: 'Ali', yosh: 13, sinf: 7 }
```

- Obyekt `{ }` qavs ichida yoziladi
- Har bir ma'lumot: **kalit: qiymat**
- Juftliklar vergul bilan ajratiladi

O'xshatish: talaba kartochkasi. Har bir katakda yozuv bor: "Ism", "Yosh", "Sinf". Katakning nomi — kalit. Ichidagisi — qiymat.

---

# Qiymatni o'qish: nuqta

```js
const ali = { ism: "Ali", yosh: 13, sinf: 7 };
console.log(ali.ism);    // Ali
console.log(ali.yosh);   // 13
```

Yozilishi: `obyekt.kalit`

Massivda `ali[1]` edi. Obyektda `ali.yosh` — o'qish oson.

Bor bo'lmagan kalit so'rasak:

```js
console.log(ali.manzil);   // undefined
```

Xato emas. Shunchaki "bunday katak yo'q".

---

# O'zgartirish va qo'shish

```js
const ali = { ism: "Ali", yosh: 13 };
ali.yosh = 14;          // o'zgartirdik
ali.sinf = 7;           // yangi katak qo'shdik
console.log(ali);       // { ism: 'Ali', yosh: 14, sinf: 7 }
```

Qoida: `obyekt.kalit = qiymat`

- Kalit **bor** bo'lsa — qiymat almashadi
- Kalit **yo'q** bo'lsa — yangi katak paydo bo'ladi

---

# O'chirish: delete

```js
const ali = { ism: "Ali", yosh: 14, sinf: 7 };
delete ali.sinf;
console.log(ali);   // { ism: 'Ali', yosh: 14 }
```

`delete` kartochkadan katakni butunlay olib tashlaydi.

Katakni bo'shatish ≠ o'chirish. `ali.sinf = undefined` desak, katak qoladi, ichi bo'sh bo'ladi.

---

# const obyekt o'zgaradi!

```js
const ali = { ism: "Ali", yosh: 13 };
ali.yosh = 14;
console.log(ali.yosh);   // 14
```

Nega xato bermadi? `const` — o'zgaruvchi **boshqa obyektga** o'tmasin, degani. Obyektning ichi o'zgarishi mumkin.

```js
ali = { ism: "Vali" };
// TypeError: Assignment to constant variable.
```

O'xshatish: `const` — kartochka stolga yopishtirilgan. Kartochkani almashtirib bo'lmaydi. Ichiga yozish mumkin.

---

# Qavs bilan murojaat

```js
const ali = { ism: "Ali", yosh: 13 };
console.log(ali["ism"]);   // Ali
```

`ali.ism` va `ali["ism"]` — bir xil. Qavsda kalit **matn** sifatida yoziladi.

Qavs nega kerak? Ikki holatda.

1) Kalit ichida bo'shliq bor:

```js
const m = { "tug'ilgan yil": 2012 };
console.log(m["tug'ilgan yil"]);   // 2012
```

---

# Qavs: kalit o'zgaruvchida

```js
const ali = { ism: "Ali", yosh: 13 };
const nima = "yosh";
console.log(ali[nima]);   // 13
console.log(ali.nima);    // undefined
```

- `ali[nima]` — avval `nima` ichiga qaraydi: `"yosh"`
- `ali.nima` — to'g'ridan-to'g'ri `nima` degan katakni qidiradi

Qoida: nuqtadan keyin — **aynan shu nom**. Qavs ichida — **hisoblangan qiymat**.

---

# Kalit bormi? — in

```js
const ali = { ism: "Ali", yosh: 13 };
console.log("yosh" in ali);     // true
console.log("sinf" in ali);     // false
```

`"kalit" in obyekt` — `true` yoki `false` beradi.

Bu `if` bilan yaxshi ishlaydi:

```js
if ("sinf" in ali) { console.log("Sinf bor"); }
```

---

# Obyekt ichida massiv va obyekt

```js
const ali = {
  ism: "Ali",
  baholar: [5, 4, 5],
  manzil: { shahar: "Toshkent" }
};
console.log(ali.baholar[0]);        // 5
console.log(ali.manzil.shahar);     // Toshkent
```

Qiymat istalgan narsa bo'lishi mumkin: son, matn, massiv, yana obyekt.

Zanjir: `ali` → `manzil` → `shahar`. Nuqtalarni ketma-ket yozamiz.

O'xshatish: kartochkaning ichida yana bir kichik kartochka.

---

# Object.keys va Object.values

```js
const ali = { ism: "Ali", yosh: 13, sinf: 7 };
console.log(Object.keys(ali));     // [ 'ism', 'yosh', 'sinf' ]
console.log(Object.values(ali));   // [ 'Ali', 13, 7 ]
```

- `Object.keys` — hamma **kalitlar** massivi
- `Object.values` — hamma **qiymatlar** massivi

Natija oddiy massiv. Demak, 13-darsdagi metodlar ishlaydi!

---

# Kartochkani to'liq chop etish

```js
const ali = { ism: "Ali", yosh: 13, sinf: 7 };
Object.keys(ali).forEach((k) => {
  console.log(k + ": " + ali[k]);
});
// ism: Ali
// yosh: 13
// sinf: 7
```

Bu yerda qavs **shart**: `k` o'zgaruvchi, `ali.k` ishlamaydi.

Nechta katak borligi: `Object.keys(ali).length` → `3`.

---

# Obyektning metodi

Obyekt faqat ma'lumot emas, **ish** ham qila oladi. Katakka funksiya yozamiz.

```js
const ali = {
  ism: "Ali",
  salom: function () {
    console.log("Salom!");
  }
};
ali.salom();   // Salom!
```

Obyekt ichidagi funksiya — **metod**. Chaqirish: `obyekt.metod()`.

Siz `console.log` ni bilasiz. `console` ham obyekt, `log` — uning metodi!

---

# this — "men o'zim"

```js
const ali = {
  ism: "Ali",
  salom() {
    console.log("Men " + this.ism);
  }
};
ali.salom();   // Men Ali
```

- `this` — metodni chaqirgan obyektning **o'zi**
- `this.ism` — "mening ismim"

O'xshatish: odam "Men" desa, o'zini nazarda tutadi. Ali "Men" desa — Ali. Vali "Men" desa — Vali.

`salom() { }` — metodni qisqa yozish usuli.

---

# Xato 1: metodda arrow funksiya

```js
const ali = {
  ism: "Ali",
  salom: () => { console.log("Men " + this.ism); }
};
ali.salom();   // Men undefined
```

Sabab: arrow funksiyada `this` obyektni bildirmaydi.

To'g'risi: obyekt metodida oddiy usul yozing.

```js
salom() { console.log("Men " + this.ism); }
```

---

# Xato 2: nuqta va o'zgaruvchi

```js
const ali = { yosh: 13 };
const kalit = "yosh";
console.log(ali.kalit);    // undefined
console.log(ali[kalit]);   // 13
```

Kalit o'zgaruvchida turgan bo'lsa — faqat **qavs** `[ ]`.

Yana bir o'xshash xato: qavsda qo'shtirnoqni unutish.

```js
console.log(ali[yosh]);
// ReferenceError: yosh is not defined
```

Qo'shtirnoqsiz `yosh` — bu o'zgaruvchi nomi. Kalit uchun `ali["yosh"]` yozing.

---

# Xato 3: yo'q katakning ichiga kirish

```js
const ali = { ism: "Ali" };
console.log(ali.manzil);          // undefined
console.log(ali.manzil.shahar);
// TypeError: Cannot read properties of undefined (reading 'shahar')
```

`ali.manzil` — `undefined`. `undefined` ning ichida `shahar` yo'q.

Qoida: avval tekshiring.

```js
if ("manzil" in ali) { console.log(ali.manzil.shahar); }
```

Yana xato: kalit nomini noto'g'ri yozish. `ali.Yosh` va `ali.yosh` — ikki xil katak.

---

# Mini-savollar (og'zaki)

Berilgan: `const t = { ism: "Madina", yosh: 12 };`

1. `t.ism` nima beradi?
2. `t["yosh"]` nima beradi?
3. `t.sinf` nima beradi?
4. `t.sinf = 6;` dan keyin `Object.keys(t).length` nechaga teng?
5. `"yosh" in t` nima beradi?
6. `const` obyektning ichini o'zgartirish mumkinmi?

Javoblar: `"Madina"` · `12` · `undefined` · `3` · `true` · ha, mumkin

---

# Amaliyot vaqti!

Laboratoriya sahifasini oching: **https://bekjon-me.github.io/raqamli-avlod-js/dars-14/amaliyot.html**

- 9 ta masala, oddiydan murakkabga (oxirgisi bonus)
- Kodni yozing → **Ishga tushirish** (Ctrl + Enter)
- Natija to'g'ri bo'lsa — yashil belgi
- Qiynalsangiz — **Yordam** tugmasi

40 daqiqa. "Talaba kartochkasi"ni o'zingiz yasang!

---

# Bugungi dars xulosasi

- Obyekt: `{ kalit: qiymat }`, nomli kataklar
- O'qish: `obyekt.kalit` yoki `obyekt["kalit"]`
- Qo'shish va o'zgartirish: `obyekt.kalit = qiymat`
- O'chirish: `delete obyekt.kalit`
- Kalit o'zgaruvchida bo'lsa — faqat qavs `[ ]`
- `"kalit" in obyekt` — bormi?
- `Object.keys` / `Object.values` — massiv beradi
- Metod — obyekt ichidagi funksiya, `this` — obyektning o'zi
- `const` obyektning ichi o'zgaradi

---

# Uyga vazifa

Uyga vazifa sahifasi: **https://bekjon-me.github.io/raqamli-avlod-js/dars-14/uyga-vazifa.html**

1. **Test** — 10 savol
2. **Masalalar** — 6 ta kod topshirig'i
3. Oxirida ismingizni yozing → **Natijani nusxalash** → o'qituvchiga Telegram'da yuboring

Keyingi dars: **Obyektlar massivi va matn metodlari** — 30 ta talaba kartochkasini bitta ro'yxatda saqlaymiz va qidiramiz!
