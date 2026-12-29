# 18-dars: Element yaratish va classList

Sahifani o'zimiz quramiz — LEGO kabi!

Raqamli Avlod · JavaScript kursi · 18-dars

---

# Bugun nima qilamiz?

1. Takrorlaymiz: `addEventListener`, hisoblagich
2. `createElement` — yangi element yasash
3. `append` — uni sahifaga ulash
4. `remove` — o'chirish
5. `classList` — `add`, `remove`, `toggle`
6. To-do list (vazifalar ro'yxati) — 1-qism

Dars oxirida: yozgan vazifangiz ro'yxatga qo'shiladi, bossangiz chizilib "bajarildi" bo'ladi.

---

# Takrorlash: 17-dars

```js
let son = 0;
const plus = document.querySelector("#plus");
plus.addEventListener("click", () => {
  son = son + 1;
  console.log(son);     // 1, 2, 3 ...
});
```

- `addEventListener("click", funksiya)` — "bosilsa, shuni qil"
- Funksiyani chaqirmaymiz: `salom`, `salom()` emas
- Holat — funksiyadan **tashqarida**

Hozircha biz sahifadagi **tayyor** elementlarni o'zgartirdik. Yangisini yasay olamizmi?

---

# Muammo: ro'yxat oldindan noma'lum

HTML'da `<li>` ni qo'lda yozamiz. 3 ta bo'lsa — mayli.

Lekin vazifalar ro'yxatida foydalanuvchi **o'zi** yozadi. Bugun 2 ta, ertaga 30 ta.

HTML'ga oldindan 30 ta `<li>` yozib bo'lmaydi.

Yechim: tugma bosilganda **JavaScript yangi elementni o'zi yasasin**.

---

# O'xshatish: LEGO g'ishti

Uch qadam:

1. **Yasash** — qutidan yangi g'isht olamiz (`createElement`)
2. **Yozish** — g'ishtga yozuv yozamiz (`textContent`)
3. **Ulash** — uni qurilishga ulaymiz (`append`)

G'isht qo'lingizda turguncha, qurilishda ko'rinmaydi. Ulagandan keyingina hamma ko'radi.

---

# 1-qadam: createElement

```js
const li = document.createElement("li");
console.log(li.tagName);        // "LI"
console.log(li.textContent);    // "" (bo'sh)
```

`createElement("li")` — bo'sh `<li></li>` yasaydi.

Tag nomini qo'shtirnoqda yozamiz: `"li"`, `"p"`, `"div"`, `"button"`.

Yasaldi, lekin **sahifada hali yo'q**. U faqat xotirada.

---

# 2-qadam: matn berish

```js
const li = document.createElement("li");
li.textContent = "Non olish";
```

Bu 16-dars: `textContent = ...` matn yozadi.

Endi `<li>Non olish</li>` tayyor. Lekin hali qo'lda turibdi.

---

# 3-qadam: append — ulash

```html
<ul id="royxat"></ul>
```

```js
const royxat = document.querySelector("#royxat");
royxat.append(li);       // endi sahifada ko'rinadi
```

Qoida: `ota.append(bola)` — `bola` ni `ota` ning **oxiriga** ulaydi.

`append` ni chaqirmasangiz — sahifada hech narsa bo'lmaydi. Xato ham chiqmaydi!

---

# Sikl bilan ko'p element

```js
const nomlar = ["non", "sut", "tuxum"];
for (let i = 0; i < nomlar.length; i++) {
  const li = document.createElement("li");
  li.textContent = nomlar[i];
  royxat.append(li);
}                       // 3 ta <li>
```

Har aylanishda **yangi** `li` yasaladi va ulanadi.

(7-dars: sikl, 11-dars: massiv.)

---

# Tugma bosilsa — yangi element

```js
const qosh = document.querySelector("#qosh");
qosh.addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = "Yangi vazifa";
  royxat.append(li);
});
```

Har bosganda yana bitta `li`.

17-dars (hodisa) + shu dars (yasash) = jonli sahifa.

---

# Inputdagi matnni qo'shish

```js
const matn = document.querySelector("#matn");
qosh.addEventListener("click", () => {
  if (matn.value.trim() === "") return;      // bo'sh bo'lsa to'xta
  const li = document.createElement("li");
  li.textContent = matn.value;
  royxat.append(li);
  matn.value = "";                           // inputni tozalash
});
```

`value` — inputdagi matn. `trim()` — chetdagi bo'sh joylarni olib tashlaydi.

---

# remove — o'chirish

```js
li.remove();
```

`element.remove()` — elementni sahifadan olib tashlaydi.

O'xshatish: g'ishtni qurilishdan yechib olish.

Eslatma: `li` o'zgaruvchisi xotirada qoladi, lekin sahifada ko'rinmaydi.

---

# Element o'zini o'chiradi

```js
const li = document.createElement("li");
li.textContent = "Non olish";
li.addEventListener("click", () => {
  li.remove();              // bosilsa — o'zi yo'qoladi
});
royxat.append(li);
```

Yangi yasalgan elementga ham `addEventListener` qo'yish mumkin.

Hodisani **ulashdan oldin** qo'yamiz — keyin ham bo'ladi, farqi yo'q.

---

# classList: nishonlar

Element — o'quvchi. `class` — uning **nishoni** (forma, bedj).

CSS nishonga qarab bezaydi:

```css
.bajarilgan { text-decoration: line-through; color: gray; }
```

Nishon taqsak — `li` chizilib, kulrang bo'ladi. Yechsak — oddiy holiga qaytadi.

Bu nishonlarni JavaScript boshqaradi: **`classList`**.

---

# add, remove, contains

```js
const quti = document.querySelector("#quti");
quti.classList.add("faol");                  // nishon taqdik
console.log(quti.classList.contains("faol")); // true
quti.classList.remove("faol");               // yechdik
console.log(quti.classList.contains("faol")); // false
```

- `add("nom")` — class qo'shadi
- `remove("nom")` — olib tashlaydi
- `contains("nom")` — bormi? (`true` / `false`)

Nom — nuqtasiz: `"faol"`, `".faol"` emas.

---

# toggle — chiroq tugmasi

```js
const quti = document.querySelector("#quti");
quti.addEventListener("click", () => {
  quti.classList.toggle("bajarilgan");
});
```

`toggle` — "bor bo'lsa yech, yo'q bo'lsa tak".

Birinchi bosish — qo'shildi. Ikkinchi — olib tashlandi. Uchinchi — yana qo'shildi.

Chiroq tugmasi kabi: holatni eslab turish shart emas.

---

# To-do list: hammasi birga

```js
qosh.addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = matn.value;
  li.addEventListener("click", () => {
    li.classList.toggle("bajarilgan");
  });
  royxat.append(li);
});
```

Vazifa qo'shiladi. Bossangiz — chiziladi. Yana bossangiz — qaytadi.

To-do list'ning 1-qismi tayyor. Saqlash — 20-darsda.

---

# Xato 1: append unutildi

```js
qosh.addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = "Non";
});                       // sahifada hech narsa yo'q!
```

Konsolda xato yo'q. Sahifa ham o'zgarmaydi.

Nega? `li` — qo'lingizdagi g'isht. Qurilishga ulanmadi.

To'g'risi: oxirida `royxat.append(li);`

---

# Xato 2: element sikldan tashqarida

```js
const li = document.createElement("li");     // bitta g'isht
for (let i = 0; i < 3; i++) {
  li.textContent = nomlar[i];
  royxat.append(li);
}
// ro'yxatda 1 ta: "tuxum"
```

Bitta g'isht uch marta ulanmaydi — u shunchaki ko'chadi.

To'g'risi: `createElement` ni **sikl ichiga** olib kiring.

---

# Xato 3: classList nomi

```js
quti.classList.add(".faol");        // jim, lekin noto'g'ri nom
quti.classList.add("bir ikki");
// InvalidCharacterError: bo'sh joyli nom mumkin emas
```

- Nuqta yozmang: `"faol"`
- Bo'sh joy yozmang. Ikkita class — ikkita chaqiruv: `add("bir"); add("ikki");`

Element topilmasa (`null`):
`TypeError: Cannot read properties of null (reading 'classList')` — `#` ni tekshiring.

---

# Mini-savollar (og'zaki)

1. `createElement("li")` sahifaga `li` ni qo'shadimi?
2. Yasalgan elementni sahifaga nima ulaydi?
3. Elementni sahifadan nima olib tashlaydi?
4. `classList.toggle("a")` ikki marta chaqirilsa nima bo'ladi?
5. `classList.add(".faol")` nima uchun noto'g'ri?
6. `createElement` ni sikldan tashqarida yozsak, 3 aylanishdan keyin nechta element qoladi?

Javoblar: yo'q, faqat yasaydi · `ota.append(element)` · `element.remove()` · avval qo'shiladi, keyin olib tashlanadi — dastlabki holat · nom nuqtasiz yoziladi: `"faol"` · 1 ta (bitta element ko'chib yuradi)

---

# Amaliyot vaqti!

Laboratoriya sahifasini oching: **https://bekjon-me.github.io/raqamli-avlod-js/dars-18/amaliyot.html**

- 9 ta masala, oddiydan murakkabga (oxirgisi bonus)
- Kodni yozing → **Ishga tushirish** (Ctrl + Enter)
- Natija to'g'ri bo'lsa — yashil belgi
- Qiynalsangiz — **Yordam** tugmasi

Laboratoriyada sahifa kichik "model" bilan almashtirilgan: u tugmalarni o'zi bosadi va yozilgan ro'yxatni tekshiradi.

40 daqiqa. Sahifani o'zingiz boshqaring!

---

# Bugungi dars xulosasi

- `document.createElement("li")` — yangi element yasaydi (hali sahifada yo'q)
- `element.textContent = "..."` — matn beradi
- `ota.append(element)` — sahifaga ulaydi
- `element.remove()` — olib tashlaydi
- `classList.add / remove / contains / toggle` — nishonlar bilan ishlash
- Har yangi element uchun `createElement` ni **sikl/funksiya ichida** chaqiring
- Class nomi — nuqtasiz va bo'sh joysiz

---

# Uyga vazifa

Uyga vazifa sahifasi: **https://bekjon-me.github.io/raqamli-avlod-js/dars-18/uyga-vazifa.html**

1. **Test** — 10 savol
2. **Masalalar** — 6 ta kod topshirig'i
3. Oxirida ismingizni yozing → **Natijani nusxalash** → o'qituvchiga Telegram'da yuboring

Keyingi dars: **Formalar va validatsiya** — forma yuborilganda sahifa yangilanib ketmasligi uchun nima qilamiz, va xato xabarlarini qanday ko'rsatamiz.
