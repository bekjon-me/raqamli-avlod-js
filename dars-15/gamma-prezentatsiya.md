# 15-dars: Obyektlar massivi va matn metodlari

Ko'p kartochkani bitta ro'yxatda saqlaymiz. Matnni kesamiz, tozalaymiz, qidiramiz.

Raqamli Avlod · JavaScript kursi · 15-dars

---

# Bugun nima qilamiz?

1. Takrorlaymiz: obyekt va `filter`
2. Obyektlar massivi: `[{}, {}]`
3. Ro'yxat bilan ishlash: `map`, `filter`, `find`
4. Matn metodlari: `toUpperCase`, `toLowerCase`, `trim`
5. `includes`, `slice`, `split`
6. Hammasini birlashtirib: **qidiruv**

Dars oxirida: mahsulotlar katalogida qidiruv yasay olasiz.

---

# Takrorlash: 14-dars va 13-dars

```js
const ali = { ism: "Ali", yosh: 13 };
console.log(ali.ism);          // Ali

const baholar = [5, 3, 4];
console.log(baholar.filter((b) => b >= 4));   // [ 5, 4 ]
```

- Obyekt — nomli kataklar: `{ kalit: qiymat }`
- Massiv — ro'yxat. `filter` kerakli elementlarni ajratadi

Bugun ikkalasini **birlashtiramiz**.

---

# Muammo: 30 ta talaba

Bitta kartochka — bitta talaba. Sinfda 30 ta talaba bor.

```js
const t1 = { ism: "Ali", yosh: 13 };
const t2 = { ism: "Vali", yosh: 12 };
// ... t30 gacha?
```

30 ta o'zgaruvchi yozish qiyin. Ularni sikl bilan ham aylantirib bo'lmaydi.

Kerak: kartochkalar **bitta qutida**.

---

# Obyektlar massivi

```js
const talabalar = [
  { ism: "Ali", yosh: 13 },
  { ism: "Vali", yosh: 12 },
  { ism: "Madina", yosh: 14 }
];
console.log(talabalar[0].ism);       // Ali
console.log(talabalar.length);       // 3
```

Massivning har bir elementi — bitta obyekt.

Ikki qadam: avval **indeks** (qaysi kartochka), keyin **nuqta** (qaysi katak).

O'xshatish: kartoteka qutisi. Qutida kartochkalar tizilgan. `[0]` — birinchi kartochkani olamiz, `.ism` — undagi "Ism" katagini o'qiymiz.

---

# map: bitta katakni yig'ish

```js
const talabalar = [
  { ism: "Ali", yosh: 13 },
  { ism: "Vali", yosh: 12 },
  { ism: "Madina", yosh: 14 }
];
const ismlar = talabalar.map((t) => t.ism);
console.log(ismlar);   // [ 'Ali', 'Vali', 'Madina' ]
```

Strelkadan oldingi `t` — **bitta kartochka**. `t.ism` — shu kartochkadagi ism.

`map` har kartochkadan bittadan narsa olib, yangi ro'yxat qiladi.

---

# filter va find

```js
const kattalar = talabalar.filter((t) => t.yosh >= 13);
console.log(kattalar.length);   // 2

const madina = talabalar.find((t) => t.ism === "Madina");
console.log(madina.yosh);       // 14
```

- `filter` — shartga mos **hamma** kartochkalar (yangi massiv)
- `find` — shartga mos **birinchi** kartochka (obyektning o'zi)

Mos kartochka yo'q bo'lsa, `find` `undefined` qaytaradi.

---

# Yangi kartochka qo'shish

```js
const t = [{ ism: "Ali" }];
t.push({ ism: "Vali" });
console.log(t.length);    // 2
console.log(t[1].ism);    // Vali
```

`push` bilan obyektni ham qo'shish mumkin. Massivga hamma narsa sig'adi: son, matn, obyekt.

---

# Endi matn bilan ishlaymiz

Matn ham harflar qatori. Siz `length` va indeksni bilasiz.

```js
const ism = "Madina";
console.log(ism.length);   // 6
console.log(ism[0]);       // M
```

Matnning o'z metodlari bor. Ular ham massiv metodlariga o'xshab `.` bilan chaqiriladi.

Hozir eng kerakli oltitasini o'rganamiz.

---

# Katta va kichik harf

```js
const ism = "Madina";
console.log(ism.toUpperCase());   // MADINA
console.log(ism.toLowerCase());   // madina
console.log(ism);                 // Madina
```

Diqqat! Oxirgi qator: `ism` **o'zgarmadi**.

Matn o'zgarmaydi. Metod **yangi** matn qaytaradi, eskisi joyida qoladi.

O'xshatish: fotokopiya. Nusxani qalin qalam bilan chizsangiz, asl varaq toza qoladi.

---

# Yangi matnni saqlang

```js
let ism = "madina";
ism.toUpperCase();
console.log(ism);        // madina  (o'zgarmadi)

ism = ism.toUpperCase();
console.log(ism);        // MADINA
```

Natija kerak bo'lsa: o'zgaruvchiga yozing yoki darhol ishlating.

Yana: `ism[0] = "M"` ham ishlamaydi. Xato bermaydi, lekin hech narsa o'zgarmaydi.

---

# trim: ortiqcha bo'shliq

Foydalanuvchi ismni yozganda ko'pincha bo'shliq qo'shib yuboradi.

```js
const kiritilgan = "   Ali  ";
console.log(kiritilgan.length);          // 8
console.log(kiritilgan.trim());          // Ali
console.log(kiritilgan.trim().length);   // 3
```

`trim` — matnning **boshi va oxiridagi** bo'shliqlarni olib tashlaydi. O'rtadagilarga tegmaydi.

O'xshatish: sovg'aning atrofidagi ortiqcha qog'ozni yirtamiz.

---

# includes: ichida bormi?

```js
const gap = "Men futbolni yaxshi ko'raman";
console.log(gap.includes("futbol"));   // true
console.log(gap.includes("shaxmat"));  // false
console.log(gap.includes("Futbol"));   // false
```

`includes` — `true` yoki `false` beradi.

Oxirgi qatorga qarang: katta `F` va kichik `f` — **boshqa harflar**. Natija `false`.

Massivdagi `includes` butun elementni qidirardi. Matndagi `includes` — **bo'lakni** qidiradi.

---

# slice: bo'lakni kesib olish

```js
const so = "Toshkent";
console.log(so.slice(0, 3));    // Tos
console.log(so.slice(4));       // kent
console.log(so.slice(-3));      // ent
```

- `slice(boshi, oxiri)` — **oxiri kirmaydi**
- `slice(4)` — 4-indeksdan oxirigacha
- Minus — oxiridan sanaladi: `-3` — oxirgi 3 ta harf

O'xshatish: non kesish. Pichoqni 0 va 3 ga qo'ydik. Chap bo'lak: 0, 1, 2. Uchinchi indeks bo'lakka kirmaydi.

Misol: ismni katta harf bilan boshlash.

```js
const ism = "madina";
console.log(ism[0].toUpperCase() + ism.slice(1));   // Madina
```

---

# split: matnni bo'laklarga ajratish

```js
const familiya = "Ali Vali Madina";
const sozlar = familiya.split(" ");
console.log(sozlar);          // [ 'Ali', 'Vali', 'Madina' ]
console.log(sozlar.length);   // 3
```

`split("ajratgich")` — matnni ajratgich bo'yicha kesadi. Natija — **massiv**.

```js
console.log("5,3,4".split(","));   // [ '5', '3', '4' ]
```

Diqqat: bo'laklar matn bo'lib qoladi: `'5'`, son emas.

O'xshatish: gazetani chiziq bo'ylab qaychi bilan kesish.

---

# Hammasini birlashtiramiz: qidiruv

Katalog bor. Foydalanuvchi "SUT" deb yozdi. "sut" topilishi kerak.

```js
const katalog = [
  { nom: "Sut 1L", narx: 9000 },
  { nom: "Non", narx: 4000 },
  { nom: "Shokolad sut", narx: 15000 }
];
const sorov = "  SUT ";
const q = sorov.trim().toLowerCase();
const topildi = katalog.filter((m) => m.nom.toLowerCase().includes(q));
console.log(topildi.map((m) => m.nom));   // [ 'Sut 1L', 'Shokolad sut' ]
```

Reja: so'rovni tozala → ikkala tomonni kichik harfga o'tkaz → `includes` bilan solishtir.

---

# Xato 1: natijani saqlamaslik

```js
let nom = "  non ";
nom.trim();
console.log(nom.length);   // 6
```

`trim()` yangi matn qaytardi, lekin hech kim uni olmadi. `nom` eskicha qoldi.

To'g'risi:

```js
nom = nom.trim();
console.log(nom.length);   // 3
```

---

# Xato 2: katta-kichik harf va qavs

```js
const m = { nom: "Sut" };
console.log(m.nom.includes("sut"));              // false
console.log(m.nom.toLowerCase().includes("sut")); // true
```

Qidirishdan oldin ikkala tomonni bir xil harfga keltiring.

Yana bir xato: `length` ga qavs qo'yish.

```js
console.log("Ali".length());
// TypeError: "Ali".length is not a function
```

`length` — katak (xossa), funksiya emas. To'g'risi: `"Ali".length`. Massivda ham shunday.

---

# Xato 3: find topolmasa

```js
const t = [{ ism: "Ali" }];
const x = t.find((k) => k.ism === "Vali");
console.log(x);        // undefined
console.log(x.ism);
// TypeError: Cannot read properties of undefined (reading 'ism')
```

Kartochka topilmadi, `x` — `undefined`. Uning ichidagi katakni o'qib bo'lmaydi.

Avval tekshiring:

```js
if (x !== undefined) { console.log(x.ism); }
```

Yana: `slice(0, 3)` — 3 ta harf oladi, indeks 3 kirmaydi.

---

# Mini-savollar (og'zaki)

Berilgan: `const s = "  Sut  ";`

1. `s.trim().length` nechaga teng?
2. `s.trim().toUpperCase()` nima beradi?
3. `"Toshkent".slice(0, 4)` nima beradi?
4. `"a-b-c".split("-").length` nechaga teng?
5. `"Non".includes("non")` nima beradi?
6. `[{n:1},{n:2}].map((x) => x.n)` nima beradi?

Javoblar: `3` · `"SUT"` · `"Tosh"` · `3` · `false` · `[ 1, 2 ]`

---

# Amaliyot vaqti!

Laboratoriya sahifasini oching: **https://bekjon-me.github.io/raqamli-avlod-js/dars-15/amaliyot.html**

- 9 ta masala, oddiydan murakkabga (oxirgisi bonus)
- Kodni yozing → **Ishga tushirish** (Ctrl + Enter)
- Natija to'g'ri bo'lsa — yashil belgi
- Qiynalsangiz — **Yordam** tugmasi

40 daqiqa. Mahsulotlar katalogini o'zingiz yasang!

---

# Bugungi dars xulosasi

- Obyektlar massivi: `[{...}, {...}]`. Avval indeks, keyin nuqta: `t[0].ism`
- `map`, `filter`, `find` kartochkalar bilan ham ishlaydi
- Matn **o'zgarmaydi**: metod yangi matn qaytaradi, uni saqlang
- `toUpperCase` / `toLowerCase` — harf kattaligi
- `trim` — chetidagi bo'shliqlarni oladi
- `includes` — bo'lak bormi (katta-kichik harf farq qiladi)
- `slice(boshi, oxiri)` — oxiri kirmaydi
- `split(ajratgich)` — matndan massiv
- Qidiruv: `trim` → `toLowerCase` → `includes`

---

# Uyga vazifa

Uyga vazifa sahifasi: **https://bekjon-me.github.io/raqamli-avlod-js/dars-15/uyga-vazifa.html**

1. **Test** — 10 savol
2. **Masalalar** — 6 ta kod topshirig'i
3. Oxirida ismingizni yozing → **Natijani nusxalash** → o'qituvchiga Telegram'da yuboring

Keyingi dars: **DOM bilan tanishuv** — JavaScript bilan veb-sahifadagi matnni o'zgartiramiz!
