# 12-dars: Nazorat ishi №1 va Mini-loyiha №2 — "Sonni top" o'yini

Birinchi 11 darsni takrorlaymiz va ularni o'yinga aylantiramiz!

Raqamli Avlod · JavaScript kursi · 12-dars

---

# Bugun nima qilamiz?

1. 1–11 darslarni tez takrorlaymiz (nazorat ishiga tayyorgarlik)
2. Yangi narsa: kompyuter **tasodifiy son** o'ylashi (`Math.random`)
3. "Sonni top" o'yinini qadamma-qadam yozamiz
4. Xatolarni topishni mashq qilamiz

Dars oxirida: kompyuter 1 dan 100 gacha son o'ylaydi, siz esa uni topasiz.

---

# Takrorlash: 1–3 darslar

```js
const ism = "Ali";                    // o'zgarmaydi
let yosh = 14;                        // o'zgaradi
console.log(typeof yosh);             // number
console.log("14" + 1);                // 141
console.log(Number("14") + 1);        // 15
console.log(`${ism} ${yosh} yoshda`); // Ali 14 yoshda
```

- `let` — o'zgaradigan quti, `const` — o'zgarmas quti
- Matn + son = matn yopishadi. Avval `Number()` bilan songa aylantiring
- `prompt` dan kelgan javob **doim matn**

---

# Takrorlash: 4–5 darslar (shartlar)

```js
const yosh = 15;
console.log(yosh >= 12 && yosh < 60);  // true
console.log(yosh === "15");            // false (tur boshqa!)
if (yosh < 12) {
  console.log("Bola");
} else {
  console.log("Katta");                // Katta
}
```

- `===` qiymat va turni tekshiradi
- `&&` — ikkalasi to'g'ri bo'lsin, `||` — bittasi yetadi, `!` — teskari
- `if / else if / else` — tepadan pastga, birinchi to'g'risi ishlaydi

---

# Takrorlash: 7–8 darslar (sikllar)

```js
let i = 1;
while (i <= 5) {
  if (i === 3) { break; }  // sikldan chiqamiz
  console.log(i);          // 1, keyin 2
  i++;                     // 1 qo'shamiz. Unutsangiz — cheksiz sikl!
}
```

- `for` — necha marta aylanishini bilsak, `while` — shart bajarilguncha
- `break` — siklni to'xtatadi, `continue` — keyingi aylanishga o'tadi
- Sikl ichidagi o'zgaruvchi o'zgarmasa, sikl hech qachon tugamaydi

---

# Takrorlash: 9–10 darslar (funksiyalar)

```js
const kvadrat = (x) => x * x;
console.log(kvadrat(5));       // 25

const salom = (ism, til = "uz") => {
  return til === "uz" ? "Salom, " + ism : "Hello, " + ism;
};
console.log(salom("Ali"));     // Salom, Ali
```

- Funksiya — retsept: bir marta yozamiz, ko'p marta ishlatamiz
- `return` — natijani qaytaradi. `return` yo'q bo'lsa — `undefined`
- Funksiya ichidagi `let` tashqarida ko'rinmaydi (scope)

---

# Takrorlash: 11-dars (massivlar)

```js
const sonlar = [10, 20, 30];
console.log(sonlar[0]);                    // 10
console.log(sonlar[sonlar.length - 1]);    // 30
sonlar.push(40);
console.log(sonlar.length);                // 4
for (let i = 0; i < sonlar.length; i++) {
  console.log(sonlar[i]);                  // 10, 20, 30, 40
}
```

- Indeks 0 dan boshlanadi. Oxirgisi: `length - 1`
- `push` — oxiriga qo'shadi, `pop` — oxiridan oladi
- Bo'lmagan indeks `undefined` beradi, xato emas

---

# O'yin qoidalari

Do'stingiz 1 dan 100 gacha son o'yladi. Siz taxmin qilasiz. U aytadi: "kattaroq" yoki "kichikroq".

Kompyuter do'stingiz o'rnida bo'ladi:

1. Kompyuter yashirin son o'ylaydi
2. Siz taxmin yozasiz
3. Kompyuter maslahat beradi: **Kattaroq** / **Kichikroq**
4. To'g'ri topguncha takrorlanadi

Muammo: kompyuter har safar **boshqa** son o'ylashi kerak. Buni qanday qilamiz?

---

# Tasodifiy son: Math.random()

Zar tashlash kabi: natijani oldindan bilmaymiz.

```js
console.log(Math.random());  // masalan: 0.7314... (har safar boshqa)
console.log(Math.random());  // masalan: 0.0529...
```

- Har safar **0 dan 1 gacha** o'nli son beradi
- 0 bo'lishi mumkin, 1 bo'lishi **mumkin emas**
- O'yinga o'nli son kerak emas, butun son kerak

---

# Math.floor — o'nli sonni pastga yaxlitlash

```js
console.log(Math.floor(4.9));   // 4
console.log(Math.floor(4.1));   // 4
console.log(Math.floor(0.99));  // 0
```

Lift o'xshatishi: 4.9-qavat yo'q. Lift pastdagi 4-qavatda to'xtaydi.

`Math.floor` **doim pastga** yaxlitlaydi. Qo'shnisi `Math.round` esa eng yaqin butunga yaxlitlaydi.

---

# 1 dan 100 gacha tasodifiy son

Uch qadamda yig'amiz:

```js
const a = Math.random();            // 0 dan 1 gacha, masalan 0.73
const b = a * 100;                  // 0 dan 100 gacha, masalan 73.14
const c = Math.floor(b) + 1;        // 1 dan 100 gacha, masalan 74
console.log(c >= 1 && c <= 100);    // true
```

- `* 100` — diapazonni kattalashtiradi
- `Math.floor` — butun songa aylantiradi (0 dan 99 gacha)
- `+ 1` — 1 dan 100 gacha siljitadi

Qisqa: `Math.floor(Math.random() * 100) + 1`

---

# Funksiya qilamiz: tasodifiy(min, max)

```js
const tasodifiy = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};
console.log(tasodifiy(1, 6) <= 6);   // true (zar: 1 dan 6 gacha)
console.log(tasodifiy(5, 5));        // 5 (bitta variant bor)
```

- `max - min + 1` — nechta variant bor (1 dan 6 gacha — 6 ta)
- `+ min` — boshlanishga siljitadi
- Bir marta yozdik, zar ham, o'yin ham ishlatadi

---

# 1-qadam: yashirin son

```js
const maxfiy = tasodifiy(1, 100);
```

Hozir sinash uchun son qo'lda beriladi:

```js
const maxfiy = 42;
```

Nega? Tasodifiy sonni sinash qiyin: har safar boshqa. Avval o'yin to'g'ri ishlashini **42 bilan** sinaymiz. Keyin `tasodifiy(1, 100)` ga almashtiramiz.

---

# 2-qadam: maslahat funksiyasi

```js
const maslahat = (taxmin, maxfiy) => {
  if (taxmin < maxfiy) { return "Kattaroq"; }
  if (taxmin > maxfiy) { return "Kichikroq"; }
  return "Topdingiz!";
};
console.log(maslahat(30, 42));  // Kattaroq
console.log(maslahat(50, 42));  // Kichikroq
console.log(maslahat(42, 42));  // Topdingiz!
```

Taxmin kichik bo'lsa, javob: "Kattaroq". Taxmin katta bo'lsa — "Kichikroq".

---

# 3-qadam: prompt dan kelgan matn

`prompt` javobni **matn** qilib beradi. Avval songa aylantiramiz.

```js
const matn = "30";
const taxmin = Number(matn);
console.log(taxmin === 30);          // true
console.log(matn === 30);            // false (matn va son — boshqa tur)
console.log(maslahat(taxmin, 42));   // Kattaroq
```

Bu 3-darsdagi eski xato. O'yinda ham u bizni kutadi.

---

# 4-qadam: sikl — topguncha so'raymiz

```js
const maxfiy = tasodifiy(1, 100);
let urinish = 0;
let javob = "";
while (javob !== "Topdingiz!") {
  const taxmin = Number(prompt("1 dan 100 gacha son?"));
  urinish++;
  javob = maslahat(taxmin, maxfiy);
  alert(javob);
}
alert(`${urinish} ta urinishda topdingiz!`);
```

- Siklning sharti: topilmaguncha aylanadi
- `urinish++` — nechta marta so'raganimizni sanaydi
- Brauzerda `prompt` oyna ochadi. Bu dasturni darsda jonli ko'rsatamiz

---

# 5-qadam: urinishlar cheklangan

Cheksiz urinish — qiziq emas. Cheklaymiz: 7 ta.

```js
const oyna = (maxfiy, taxminlar) => {
  for (let i = 0; i < taxminlar.length && i < 7; i++) {
    if (taxminlar[i] === maxfiy) {
      return `Yutdingiz: ${i + 1} ta urinishda`;
    }
  }
  return `Yutqazdingiz! Son: ${maxfiy}`;
};
console.log(oyna(42, [50, 30, 42]));  // Yutdingiz: 3 ta urinishda
console.log(oyna(42, [1, 2, 3]));     // Yutqazdingiz! Son: 42
```

Taxminlarni massivga yozdik. Shunda o'yinni sinash oson: oynasiz, tez.

---

# Tez-tez uchraydigan xatolar (1)

```js
console.log(Math.floor(Math.random()) + 1);    // 1 (doim 1!)
console.log(Math.floor(Math.random() * 100));  // 0 dan 99 gacha (100 chiqmaydi)
```

- `Math.random()` 1 dan kichik. `Math.floor` uni **0** qiladi. Avval ko'paytiring, keyin `Math.floor`
- `+ 1` yo'q bo'lsa, eng kichigi 0 bo'ladi, eng kattasi esa `max - 1`
- To'g'risi: `Math.floor(Math.random() * 100) + 1`

---

# Tez-tez uchraydigan xatolar (2)

```js
const maxfiy = 42;
const taxmin = "42";                  // prompt dan keldi
console.log(taxmin === maxfiy);       // false (matn va son)
console.log(Number(taxmin) === maxfiy); // true
```

- Foydalanuvchi 42 yozdi, lekin dastur "Topdingiz" demaydi. Sabab: matn ≠ son
- Yechim: `Number(prompt(...))`

Yana bir xato: `urinish++` ni unutish. Shart hech qachon o'zgarmaydi, sikl cheksiz ketadi.

---

# Mini-savollar (og'zaki)

1. `Math.random()` qanday sonlar beradi?
2. `Math.floor(7.9)` nechaga teng?
3. 1 dan 10 gacha tasodifiy son uchun formula qanday?
4. `"5" === 5` nima beradi?
5. `["a", "b", "c"][3]` nima beradi?
6. Sikl tugamay qolsa, nima unutilgan bo'lishi mumkin?

Javoblar: 0 dan 1 gacha (1 kirmaydi) · `7` · `Math.floor(Math.random() * 10) + 1` · `false` · `undefined` · shartni o'zgartiradigan qator (masalan `i++`)

---

# Amaliyot vaqti!

Laboratoriya sahifasini oching: **https://bekjon-me.github.io/raqamli-avlod-js/dars-12/amaliyot.html**

- 9 ta masala, oddiydan murakkabga (oxirgisi bonus)
- Kodni yozing → **Ishga tushirish** (Ctrl + Enter)
- Natija to'g'ri bo'lsa — yashil belgi
- Qiynalsangiz — **Yordam** tugmasi

40 daqiqa. O'yinni qadamma-qadam yig'asiz!

---

# Bugungi dars xulosasi

- `Math.random()` — 0 dan 1 gacha (1 kirmaydi)
- `Math.floor` — pastga yaxlitlaydi
- Formula: `Math.floor(Math.random() * (max - min + 1)) + min`
- `prompt` javobi matn: `Number(...)` kerak
- Katta masala = kichik qadamlar: son → maslahat → sikl → cheklov
- Mini-loyiha №2 tayyor!

---

# Uyga vazifa

Uyga vazifa sahifasi: **https://bekjon-me.github.io/raqamli-avlod-js/dars-12/uyga-vazifa.html**

1. **Test** — 10 savol (1–12 darslar)
2. **Masalalar** — 5 ta kod topshirig'i
3. Oxirida ismingizni yozing → **Natijani nusxalash** → o'qituvchiga Telegram'da yuboring

Keyingi dars: **Massiv metodlari** — `forEach`, `map`, `filter`, `find`, `reduce` bilan tanishamiz.
