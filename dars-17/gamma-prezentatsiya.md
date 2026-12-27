# 17-dars: Hodisalar (events)

Tugmani bosdingiz — sahifa javob berdi!

Raqamli Avlod · JavaScript kursi · 17-dars

---

# Bugun nima qilamiz?

1. Takrorlaymiz: `querySelector`, `textContent`, `style`
2. Hodisa nima? Eshik qo'ng'irog'i o'xshatishi
3. `addEventListener` — "bo'lsa, qil" deb o'rnatish
4. `click` — bosish
5. `input` va `keydown` — yozish va tugma bosish
6. `event.target` — kim bosdi?

Dars oxirida: bosilganda o'zgaradigan hisoblagich va rang almashtirgich yasaysiz.

---

# Takrorlash: 16-dars

```js
const son = document.querySelector("#son");
son.textContent = "5";
son.style.color = "red";
console.log(Number(son.textContent) + 1);   // 6
```

- `querySelector` — elementni topadi (topolmasa `null`)
- `textContent` — matn, **doim matn**
- `style.color` — rang (camelCase)

Lekin hozircha kod sahifa ochilganda **bir marta** ishlab tugaydi. Bosganda-chi?

---

# Muammo: sahifa bosishni sezmaydi

Hisoblagich yasamoqchimiz: "+" tugmasini bossak, son 1 ga oshsin.

Kodni sahifa ochilganda yozsak, u **darhol** ishlab bo'ladi. Foydalanuvchi esa tugmani **keyinroq** bosadi.

Bizga kerak: "tugma bosilsa — mana bu kodni ishlat".

Bunday "bosish", "yozish", "tugma bosish" voqealari **hodisa** (event) deyiladi.

---

# O'xshatish: eshik qo'ng'irog'i

Eshikka qo'ng'iroq o'rnatamiz — **bir marta**.

Keyin kim bosa, bosmasa — biz o'z ishimiz bilan bandmiz. Qo'ng'iroq jiringlasa, ichkarida kimdir eshikni ochadi.

- qo'ng'iroq bosilishi — **hodisa**
- eshikni ochish — **funksiya**
- qo'ng'iroqni o'rnatish — **`addEventListener`**

Chegarasi: kompyuter qo'ng'iroq jiringlamaguncha funksiyani **umuman ishlatmaydi**.

---

# addEventListener: birinchi misol

```html
<button id="tugma">Bos menga</button>
```

```js
const tugma = document.querySelector("#tugma");
tugma.addEventListener("click", () => {
  console.log("Bosildi!");
});
```

Har bosganda konsolda: `Bosildi!` — ikki marta bossak, ikki marta.

Qoida: `element.addEventListener("hodisa", funksiya)`.

---

# Ikki qism: qaysi hodisa, qaysi funksiya

```js
tugma.addEventListener("click", salom);
```

- `"click"` — qaysi hodisani kutamiz (qo'shtirnoq ichida, kichik harflar bilan)
- `salom` — hodisa bo'lsa, ishga tushadigan funksiya

Funksiya alohida nom bilan ham bo'ladi, joyida yozilgan arrow funksiya ham.

Bu o'rnatish — "qo'ng'iroq o'rnatish". Funksiya hali **ishlamaydi**.

---

# Hisoblagich: holat o'zgaruvchida

```js
let son = 0;
const korsat = document.querySelector("#son");
const plus = document.querySelector("#plus");
plus.addEventListener("click", () => {
  son = son + 1;
  korsat.textContent = son;      // 1, 2, 3 ...
});
```

`son` — funksiyadan **tashqarida**. Shuning uchun bosishlar orasida eslab qoladi (10-dars: scope).

Har bosishda: oshir → sahifaga yoz.

---

# Bir nechta tugma, bitta o'zgaruvchi

```js
let son = 0;
const minus = document.querySelector("#minus");
minus.addEventListener("click", () => {
  son = son - 1;
  korsat.textContent = son;      // 4, 3, 2 ...
});
```

"+" va "−" bir xil `son` ni o'zgartiradi.

Har tugma — o'z qo'ng'irog'i, o'z funksiyasi. Qolgani oddiy dars-16 kodi.

---

# click yagona hodisa emas

| Hodisa | Qachon ishlaydi |
|---|---|
| `"click"` | element bosilganda |
| `"input"` | input ichidagi matn har o'zgarganda |
| `"keydown"` | klaviaturada tugma bosilganda |

Hodisa nomi — matn: `"click"`. `"Click"` yoki `"onclick"` ishlamaydi, xato ham bermaydi!

---

# Hodisa obyekti: "nima bo'ldi?"

Brauzer funksiyaga **ma'lumot varaqasi** beradi. Odatda uni `event` deymiz.

```js
tugma.addEventListener("click", (event) => {
  console.log(event.type);     // click
  console.log(event.target);   // bosilgan element
});
```

- `event.type` — hodisa nomi
- `event.target` — hodisa sodir bo'lgan **element**

O'xshatish: tez yordam chaqiruvi. "Nima bo'ldi, qayerda?" — hammasi varaqada.

---

# input: yozganingiz darhol ko'rinsin

```html
<input id="ism">
<p id="salom"></p>
```

```js
const ism = document.querySelector("#ism");
const salom = document.querySelector("#salom");
ism.addEventListener("input", (event) => {
  salom.textContent = "Salom, " + event.target.value + "!";
});
```

"Ali" deb yozsangiz: `Salom, A!`, `Salom, Al!`, `Salom, Ali!`.

`input.value` — maydonga yozilgan matn.

---

# value ham matn!

```js
const yosh = document.querySelector("#yosh");
yosh.addEventListener("input", (event) => {
  console.log(event.target.value + 1);          // "131"  (13 yozilsa)
  console.log(Number(event.target.value) + 1);  // 14
});
```

`input.value` doim matn, raqam yozsangiz ham.

Hisoblashdan oldin `Number(...)` (2-dars). `textContent` bilan ham shunday edi.

---

# keydown: qaysi tugma bosildi?

```js
document.addEventListener("keydown", (event) => {
  console.log(event.key);       // "a", "5", "Enter", "Escape"
});
```

`event.key` — bosilgan tugma nomi (matn).

```js
if (event.key === "Enter") {
  console.log("Enter bosildi!");
}
```

Bu yerda `document` — butun sahifa: qayerda bosilsa ham eshitadi.

---

# Rang almashtirgich

```js
const quti = document.querySelector("#quti");
const qizil = document.querySelector("#qizil");
const yashil = document.querySelector("#yashil");
qizil.addEventListener("click", () => {
  quti.style.backgroundColor = "crimson";
});
yashil.addEventListener("click", () => {
  quti.style.backgroundColor = "green";
});
```

Hodisa + `style` (16-dars). Yangi narsa yo'q — qismlar birlashdi.

---

# Xato 1: qavs qo'yib yuborish

```js
function salom() { console.log("Salom!"); }
tugma.addEventListener("click", salom());
```

Natija: `Salom!` sahifa ochilganda **bir marta** chiqadi. Bosganda esa hech narsa bo'lmaydi.

Nega? `salom()` — "hozir ishlat" degani. Biz esa "keyin, bosilsa ishlat" demoqchimiz.

To'g'risi: `salom` (qavssiz) yoki `() => salom()`.

---

# Xato 2: hisoblagich ichkarida

```js
plus.addEventListener("click", () => {
  let son = 0;          // har bosishda yana 0!
  son = son + 1;
  korsat.textContent = son;   // doim 1
});
```

`let son` funksiya ichida bo'lsa, har bosishda **yangidan** yaratiladi.

To'g'risi: `let son = 0;` ni funksiyadan **tashqariga**, tepaga chiqaring.

---

# Xato 3: hodisa nomi va null

```js
tugma.addEventListener("onclick", () => {});   // jim, ishlamaydi
tugma.addEventListener("Click", () => {});     // jim, ishlamaydi
```

To'g'risi: `"click"` — kichik harflar, `on`siz.

Element topilmasa:

```js
const x = document.querySelector("#yoq");
x.addEventListener("click", () => {});
// TypeError: Cannot read properties of null (reading 'addEventListener')
```

`#` yoki yozilishini tekshiring (16-dars).

---

# Mini-savollar (og'zaki)

1. `addEventListener` nima qiladi?
2. `tugma.addEventListener("click", salom())` nega xato?
3. Inputga yozilgan matnni qaysi hodisa kuzatadi?
4. `event.key` nimani beradi?
5. Hisoblagich `let son = 0` nega funksiyadan tashqarida bo'lishi kerak?
6. Inputga `7` yozildi. `event.target.value + 1` nima beradi?

Javoblar: hodisa bo'lsa ishlaydigan funksiyani o'rnatadi · qavs funksiyani darhol ishlatadi, bosilganda emas · `"input"` · bosilgan tugma nomi · bosishlar orasida qiymat eslab qolishi uchun · `"71"` (matn)

---

# Amaliyot vaqti!

Laboratoriya sahifasini oching: **https://bekjon-me.github.io/raqamli-avlod-js/dars-17/amaliyot.html**

- 9 ta masala, oddiydan murakkabga (oxirgisi bonus)
- Kodni yozing → **Ishga tushirish** (Ctrl + Enter)
- Natija to'g'ri bo'lsa — yashil belgi
- Qiynalsangiz — **Yordam** tugmasi

Laboratoriyada "bosish" soxta: sahifa modeli har bir masalada hodisalarni o'zi yuboradi va natijani tekshiradi.

40 daqiqa. Sahifani o'zingiz boshqaring!

---

# Bugungi dars xulosasi

- **Hodisa** — sahifada sodir bo'lgan voqea: bosish, yozish, tugma
- `element.addEventListener("hodisa", funksiya)` — "bo'lsa, shuni qil"
- Funksiyani **chaqirmaymiz**: `salom`, `salom()` emas
- `"click"`, `"input"`, `"keydown"` — kichik harflar
- `event.target` — hodisa bo'lgan element; `.value` — inputdagi matn
- `event.key` — bosilgan tugma
- Hisoblagich o'zgaruvchisi — funksiyadan **tashqarida**
- `value` va `textContent` — doim matn: `Number(...)`

---

# Uyga vazifa

Uyga vazifa sahifasi: **https://bekjon-me.github.io/raqamli-avlod-js/dars-17/uyga-vazifa.html**

1. **Test** — 10 savol
2. **Masalalar** — 6 ta kod topshirig'i
3. Oxirida ismingizni yozing → **Natijani nusxalash** → o'qituvchiga Telegram'da yuboring

Keyingi dars: **Element yaratish va `classList`** — sahifaga yangi elementlar qo'shamiz, to-do list boshlaymiz!
