# 11-dars: Massivlar asoslari

Ko'p narsani bitta ro'yxatda saqlaymiz.

Raqamli Avlod · JavaScript kursi · 11-dars

---

# Bugun nima qilamiz?

1. Takrorlaymiz: arrow funksiya va scope
2. Massiv nima va nega kerak
3. Indeks: raqam 0 dan boshlanadi
4. `length` va oxirgi element
5. `push`, `pop`, `shift`, `unshift`
6. `includes` va `indexOf`
7. Massiv + sikl

Dars oxirida: xarid ro'yxatini o'zingiz yaratib, o'zgartira va tekshira olasiz.

---

# Takrorlash: 10-dars

```js
const kvadrat = (n) => n * n;
console.log(kvadrat(6));   // 36
```

- Arrow funksiya: `(parametr) => natija`
- `{}` yozsak — `return` ni o'zimiz yozamiz
- Funksiya ichidagi `let` tashqarida ko'rinmaydi (scope)

Bugun: bitta o'zgaruvchida **ko'p** qiymat saqlaymiz.

---

# Muammo: 5 ta ism — 5 ta o'zgaruvchi?

```js
let ism1 = "Ali";
let ism2 = "Vali";
let ism3 = "Madina";
let ism4 = "Zilola";
let ism5 = "Aziz";
```

Sinfda 30 o'quvchi bo'lsa? 30 ta o'zgaruvchi yozamizmi?

Hammasini sikl bilan aylanib chiqib ham bo'lmaydi. Chunki nomlari alohida.

Kerak: **bitta nom, ichida ko'p narsa**.

---

# Massiv = raqamlangan javonlar

O'xshatish: maktab shkafi. Har javonda **bitta narsa**. Har javonning **raqami** bor.

```js
const ismlar = ["Ali", "Vali", "Madina"];
console.log(ismlar);   // [ 'Ali', 'Vali', 'Madina' ]
```

- `[ ]` — kvadrat qavs: massiv shunday yaratiladi
- Elementlar vergul bilan ajratiladi
- Ichida istalgan tur bo'lishi mumkin: matn, son, `true`

**Massiv** — tartib bilan joylashgan qiymatlar ro'yxati.

---

# Indeks: javon raqami

Javon raqamini **indeks** deymiz. Sanash **0 dan** boshlanadi!

| Indeks | 0 | 1 | 2 |
|---|---|---|---|
| Qiymat | "Ali" | "Vali" | "Madina" |

```js
const ismlar = ["Ali", "Vali", "Madina"];
console.log(ismlar[0]);   // Ali
console.log(ismlar[2]);   // Madina
```

Chizg'ichni eslang: u ham 0 dan boshlanadi. Indeks — "boshidan qancha uzoqda?" degani. Birinchi element boshidan 0 qadam uzoqda.

---

# O'qish va o'zgartirish

```js
const mevalar = ["olma", "anor", "uzum"];
console.log(mevalar[1]);   // anor
mevalar[1] = "nok";
console.log(mevalar);      // [ 'olma', 'nok', 'uzum' ]
```

- `mevalar[1]` — 1-javondagi narsani **ko'rish**
- `mevalar[1] = "nok"` — 1-javondagi narsani **almashtirish**

Qolgan javonlar o'zgarmadi.

---

# length — nechta element bor?

```js
const sonlar = [10, 20, 30, 40];
console.log(sonlar.length);       // 4
console.log(sonlar[3]);           // 40
console.log(sonlar[sonlar.length - 1]);   // 40
```

- `length` — elementlar **soni**
- Indekslar `0` dan `length - 1` gacha
- Oxirgi element: `sonlar[sonlar.length - 1]`

4 ta javon: raqamlari 0, 1, 2, 3. To'rtinchi raqami yo'q!

---

# Yo'q javon: undefined

```js
const sonlar = [10, 20, 30];
console.log(sonlar[5]);   // undefined
console.log(sonlar[3]);   // undefined
```

Bo'lmagan javonni ochsak, **xato chiqmaydi**. Shunchaki bo'sh: `undefined`.

Shuning uchun bu xatoni topish qiyin. Ehtiyot bo'ling!

---

# push va pop — oxiriga

O'xshatish: non do'konidagi navbat. Yangi odam **oxiriga** turadi.

```js
const navbat = ["Ali", "Vali"];
navbat.push("Madina");
console.log(navbat);   // [ 'Ali', 'Vali', 'Madina' ]
navbat.pop();
console.log(navbat);   // [ 'Ali', 'Vali' ]
```

- `push(x)` — oxiriga qo'shadi
- `pop()` — oxirgisini olib tashlaydi

---

# unshift va shift — boshiga

```js
const navbat = ["Ali", "Vali"];
navbat.unshift("Zilola");
console.log(navbat);   // [ 'Zilola', 'Ali', 'Vali' ]
navbat.shift();
console.log(navbat);   // [ 'Ali', 'Vali' ]
```

- `unshift(x)` — boshiga qo'shadi (navbatga "tashlab" o'tib oladi!)
- `shift()` — birinchisini olib tashlaydi (non olib ketdi)

Eslab qolish:

| | oxiri | boshi |
|---|---|---|
| qo'shish | `push` | `unshift` |
| olib tashlash | `pop` | `shift` |

---

# Metodlar nima qaytaradi?

```js
const a = ["x", "y"];
console.log(a.push("z"));    // 3
console.log(a.pop());        // z
console.log(a.shift());      // x
console.log(a);              // [ 'y' ]
```

- `push` va `unshift` — **yangi length** (son) ni qaytaradi
- `pop` va `shift` — **olib tashlangan elementni** qaytaradi

Olib tashlangan narsani saqlash mumkin: `const ketdi = a.pop();`

---

# includes — bormi?

```js
const mevalar = ["olma", "anor", "uzum"];
console.log(mevalar.includes("anor"));   // true
console.log(mevalar.includes("nok"));    // false
```

`includes(x)` javobi: `true` (bor) yoki `false` (yo'q).

Katta-kichik harf muhim: `"Anor"` va `"anor"` — boshqa-boshqa.

---

# indexOf — qaysi javonda?

```js
const mevalar = ["olma", "anor", "uzum"];
console.log(mevalar.indexOf("uzum"));   // 2
console.log(mevalar.indexOf("nok"));    // -1
```

- `indexOf(x)` — x turgan javon raqamini beradi
- Topilmasa — `-1`

Nega `-1`? Chunki `0` — haqiqiy javon (birinchi). `-1` degan javon bo'lmaydi.

---

# const va massiv

```js
const savat = ["non"];
savat.push("sut");
savat[0] = "patir";
console.log(savat);   // [ 'patir', 'sut' ]
```

Bu xato bermaydi! `const` shkafning **o'zini** almashtirishni taqiqlaydi, ichidagi narsalarni emas.

```js
const savat = ["non"];
savat = ["sut"];   // TypeError: Assignment to constant variable.
```

Chegara: shkaf o'xshatishida javonlar soni o'zgarmaydi. JavaScript massivi esa `push` bilan kattalashadi.

---

# Massiv + sikl

7-darsni eslang: sikl `i` ni 0, 1, 2... qiladi. Massiv indekslari ham 0, 1, 2...! Ular tayyor juftlik.

```js
const ismlar = ["Ali", "Vali", "Madina"];
for (let i = 0; i < ismlar.length; i++) {
  console.log(i + ": " + ismlar[i]);
}
// 0: Ali
// 1: Vali
// 2: Madina
```

`i < ismlar.length` — oxirgi indeks `length - 1` bo'lgani uchun `<` yoziladi.

---

# Massiv + sikl: yig'indi

```js
const narxlar = [5000, 12000, 3000];
let jami = 0;
for (let i = 0; i < narxlar.length; i++) {
  jami += narxlar[i];
}
console.log(jami);   // 20000
```

Qanday ishlaydi:

- `jami` boshida 0
- Har qadamda bitta narx qo'shiladi
- Massiv 3 ta bo'lsa ham, 300 ta bo'lsa ham kod bir xil

---

# Funksiya + massiv

Massivni funksiyaga ham berish mumkin:

```js
const oxirgi = (arr) => arr[arr.length - 1];
console.log(oxirgi([4, 8, 15]));       // 15
console.log(oxirgi(["a", "b"]));       // b
```

`arr` — parametr. Unga istalgan massivni berish mumkin. Yashirin `return` (10-dars) shu yerda ham ishlaydi.

---

# Xato 1: bitta ortiqcha qadam

```js
const a = ["Ali", "Vali"];
for (let i = 0; i <= a.length; i++) {
  console.log(a[i]);
}
// Ali
// Vali
// undefined
```

Sabab: `<=` ishlatildi. `i` ikkiga ham yetdi, lekin 2-javon yo'q.

To'g'risi: `i < a.length`.

---

# Xato 2: sanashni 1 dan boshlash

```js
const mevalar = ["olma", "anor", "uzum"];
console.log(mevalar[3]);                  // undefined
console.log(mevalar[mevalar.length]);     // undefined
console.log(mevalar[mevalar.length - 1]); // uzum
```

- "3 ta meva, demak oxirgisi `[3]`" — **noto'g'ri**
- Oxirgisi — `[length - 1]`
- Birinchisi — `[0]`, `[1]` esa ikkinchisi

Yana bir xato: `let x = a.push(5)` — `x` massiv emas, **son** (yangi length).

---

# Mini-savollar (og'zaki)

1. `["a", "b", "c"][1]` nima?
2. `[10, 20, 30].length` nechaga teng?
3. `[10, 20, 30][3]` nima beradi?
4. `push` va `pop` massivning qaysi tomoniga ishlaydi?
5. `["a", "b"].indexOf("z")` nima beradi?
6. `const a = [1]; a.push(2);` xato beradimi?

Javoblar: `"b"` · `3` · `undefined` · oxiriga · `-1` · yo'q, xato bermaydi

---

# Amaliyot vaqti!

Laboratoriya sahifasini oching: **https://bekjon-me.github.io/raqamli-avlod-js/dars-11/amaliyot.html**

- 9 ta masala, oddiydan murakkabga (oxirgisi bonus)
- Kodni yozing → **Ishga tushirish** (Ctrl + Enter)
- Natija to'g'ri bo'lsa — yashil belgi
- Qiynalsangiz — **Yordam** tugmasi

40 daqiqa. Xarid ro'yxatini o'zingiz yarating!

---

# Bugungi dars xulosasi

- Massiv: `const nom = [a, b, c];`
- Indeks 0 dan boshlanadi. Oxirgisi: `arr[arr.length - 1]`
- Bo'lmagan indeks — `undefined` (xato emas)
- `push`/`pop` — oxiri, `unshift`/`shift` — boshi
- `includes` — `true/false`, `indexOf` — indeks yoki `-1`
- `const` massivning ichini o'zgartirish mumkin
- Sikl: `for (let i = 0; i < arr.length; i++)`

---

# Uyga vazifa

Uyga vazifa sahifasi: **https://bekjon-me.github.io/raqamli-avlod-js/dars-11/uyga-vazifa.html**

1. **Test** — 10 savol
2. **Masalalar** — 6 ta kod topshirig'i
3. Oxirida ismingizni yozing → **Natijani nusxalash** → o'qituvchiga Telegram'da yuboring

Keyingi dars: **Nazorat ishi №1 va "Sonni top" o'yini** — hamma o'tganlarni birlashtiramiz!
