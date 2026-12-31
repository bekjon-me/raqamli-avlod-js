# 19-dars: Formalar va validatsiya

Sahifaga kirgan odamni tekshiruvchi "nazoratchi" yozamiz!

Raqamli Avlod · JavaScript kursi · 19-dars

---

# Bugun nima qilamiz?

1. Takrorlaymiz: `createElement`, `classList`
2. `<form>` — ma'lumot yig'adigan quti
3. `submit` hodisasi va `preventDefault()`
4. `input.value` — yozilgan matnni o'qish
5. Validatsiya — tekshirish: bo'sh, uzun-qisqa, `@`, son
6. Xato xabarini sahifada ko'rsatish

Dars oxirida: ro'yxatdan o'tish formasi xatolarni o'zi topadi.

---

# Takrorlash

Oldingi darsda element yasadik va unga nishon (class) qo'shdik:

```js
const li = document.createElement("li");
li.textContent = "Non";
royxat.append(li);
li.classList.add("tayyor");
```

Savol: `createElement` yasagan elementni sahifada ko'rsatish uchun yana nima kerak?

Javob: `append`.

---

# Muammo: odam ma'lumot kiritadi

Saytga kirganda ism, parol yozasiz. Bu ma'lumot qayerga tushadi?

Buning uchun HTML'da `<form>` bor. Form — pochta qutisi kabi: ichiga xat (ma'lumot) solasiz va "Yubor" bosasiz.

```html
<form id="forma">
  <input id="ism">
  <button>Yubor</button>
</form>
```

Bu HTML'ni siz allaqachon bilasiz. Bugun uni JavaScript bilan boshqaramiz.

---

# `submit` — "Yubor" bosildi

Forma yuborilganda `submit` hodisasi bo'ladi. U ikki holatda ishlaydi:

- "Yubor" tugmasi bosilsa
- inputda `Enter` bosilsa

```js
const forma = document.querySelector("#forma");
forma.addEventListener("submit", () => {
  console.log("Yuborildi!");
});
```

Muhim: hodisani **formaga** qo'yamiz, tugmaga emas. Tugmaga qo'ysak, `Enter` ishlamaydi.

---

# Muammo: sahifa yangilanib ketadi

Brauzer odatda forma yuborilganda sahifani **qayta yuklaydi**. Bizning kodimiz bir lahzada yo'qoladi.

Xuddi pochta qutisiga xat solsangiz, xat darhol jo'naydi — siz uni o'qib ulgurmaysiz.

Yechim: `event.preventDefault()` — "to'xta, avval o'zim ko'rib chiqaman".

```js
forma.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log("Sahifa yangilanmadi!");
});
```

---

# `preventDefault()` — qoida

`preventDefault` — "odatiy ishni to'xtat".

- Forma uchun odatiy ish: sahifani yangilash
- Biz uni o'chiramiz va o'zimiz hal qilamiz

Qoida: forma bilan ishlasangiz, handlerning **birinchi qatori** `event.preventDefault();` bo'lsin.

Bu ham `event` — 17-darsdagi hodisa obyekti, shunchaki yangi metodi bor.

---

# `input.value` — yozilgan matn

Foydalanuvchi nima yozganini `value` aytadi:

```js
const ism = document.querySelector("#ism");
// foydalanuvchi "Ali" yozdi
console.log(ism.value); // Ali
```

Diqqat: `value` **har doim matn** (string). `12` yozilsa ham, bu `"12"` — matn.

Xuddi 2-darsdagi `prompt` kabi.

---

# Birinchi forma

Ism yozilsa, salom beramiz:

```js
forma.addEventListener("submit", (event) => {
  event.preventDefault();
  salom.textContent = "Salom, " + ism.value + "!";
});
// "Ali" yozildi → Salom, Ali!
```

Natija sahifada chiqadi — konsolda emas. Foydalanuvchi konsolni ochmaydi.

---

# Validatsiya nima?

Validatsiya — ma'lumotni qabul qilishdan **oldin** tekshirish.

O'xshatish: kinoteatr eshigidagi nazoratchi. Chipta yaroqli — o'tkazadi. Yaroqsiz — to'xtatadi va sababini aytadi.

Bizda nazoratchi = `if`. Qoida buzilsa — xato xabari.

Lekin: bu faqat birinchi eshik. Asosiy tekshiruv serverda bo'ladi.

---

# Tekshiruv 1: bo'sh emasmi?

Foydalanuvchi ism yozmay "Yubor" bosdi:

```js
if (ism.value === "") {
  xabar.textContent = "Ismni yozing!";
}
```

Savol: foydalanuvchi faqat bo'sh joy (probel) bosib yuborsa-chi? `"   "` bo'sh emas!

Yechim: 15-darsdagi `trim()` — chetdagi bo'sh joylarni qirqadi.

```js
if (ism.value.trim() === "") { /* xato */ }
// "   ".trim() → "" 
```

---

# Tekshiruv 2: uzunlik va `@`

Parol kamida 6 ta belgi bo'lsin:

```js
if (parol.value.length < 6) {
  xabar.textContent = "Parol qisqa!";
}
```

Email'da `@` bo'lsin:

```js
if (!email.value.includes("@")) {
  xabar.textContent = "Email noto'g'ri!";
}
// "ali.com".includes("@") → false
```

`length`, `includes`, `!` — hammasi sizga tanish.

---

# Tekshiruv 3: son

Yosh kiritildi. Lekin `value` — matn! Sonlarni solishtirish uchun `Number()`:

```js
const yosh = Number(yoshInput.value);
if (isNaN(yosh) || yosh < 10 || yosh > 100) {
  xabar.textContent = "Yosh 10 dan 100 gacha!";
}
// "abc" → NaN → xato xabari
```

`isNaN` — "bu son emasmi?" (2-darsdagi `NaN`).

---

# Xabarga rang berish

Xato — qizil, muvaffaqiyat — yashil. Buning uchun `classList` (18-dars):

```js
xabar.textContent = "Ismni yozing!";
xabar.classList.add("xato");
xabar.classList.remove("ok");
```

CSS:

```css
.xato { color: red; }
.ok { color: green; }
```

Har safar eskisini olib tashlang, aks holda ikkala rang aralashib qoladi.

---

# Bir nechta xato: ro'yxat

Hamma xatoni birdan ko'rsatish yaxshi. Tartib:

1. Eski xatolarni tozalaymiz: `xatolar.textContent = "";`
2. Har xatoga `li` yasab, qo'shamiz
3. Xato yo'q bo'lsa — "Muvaffaqiyatli!"

```js
if (ism.value.trim() === "") {
  const li = document.createElement("li");
  li.textContent = "Ism bo'sh";
  xatolar.append(li);
}
```

Bu 18-darsdagi LEGO usuli. Yangi narsa faqat tozalash.

---

# To'liq shablon

```js
forma.addEventListener("submit", (event) => {
  event.preventDefault();
  xatolar.textContent = "";
  if (ism.value.trim() === "") { /* li qo'sh */ }
  if (parol.value.length < 6) { /* li qo'sh */ }
  if (xatolar.children.length === 0) { /* hammasi joyida */ }
});
```

Xatolar soni 0 bo'lsa — forma to'g'ri to'ldirilgan.

---

# Tez-tez uchraydigan xatolar

1. **`preventDefault()` unutildi** — sahifa yangilanib, xabar yo'qoladi.
2. **`click` tugmaga qo'yildi** — `Enter` bosilsa tekshiruv ishlamaydi. `submit` ni formaga qo'ying.
3. **`trim()` unutildi** — probellar o'tib ketadi.
4. **Son matn deb unutildi:** `"9" < "18"` → `false`! `Number()` ishlating.
5. **Eski xato qolib ketdi** — har safar tozalang.

---

# Xato misoli

```js
forma.addEventListener("submit", () => {
  xabar.textContent = "Salom!";
});
```

Nima bo'ladi? Xabar bir lahza chiqadi va sahifa yangilanib, yo'qoladi. Konsolda xato yo'q — shuning uchun topish qiyin.

To'g'risi:

```js
forma.addEventListener("submit", (event) => {
  event.preventDefault();
  xabar.textContent = "Salom!";
});
```

---

# Mini-savollar

1. Qaysi hodisa `Enter` bosilganda ham ishlaydi: `click` yoki `submit`?
   Javob: `submit` (formada).
2. `"   ".trim() === ""` nima beradi?
   Javob: `true`.
3. `input.value` turi qanday?
   Javob: doim string (matn).
4. `"9" < "18"` natijasi?
   Javob: `false` — matn sifatida solishtiriladi. `Number()` kerak.
5. Xato xabari qayerda ko'rsatilishi kerak?
   Javob: sahifada (`textContent`), konsolda emas.

---

# Amaliyot vaqti!

40 daqiqa. 9 ta masala: oddiydan murakkabga, oxirgisi bonus.

Havola: https://bekjon-me.github.io/raqamli-avlod-js/dars-19/amaliyot.html

Maslahat: tiqilib qolsangiz "Yordam" tugmasini bosing.

---

# Xulosa

- `form` + `submit` — ma'lumot yig'ish
- `event.preventDefault()` — sahifa yangilanishini to'xtatish
- `input.value` — doim matn; `trim()`, `Number()`
- Validatsiya = `if` nazoratchi: bo'sh, `length`, `includes("@")`, son oralig'i
- Xato xabari — sahifada, `textContent` + `classList`
- Har safar eski xatoni tozalang

---

# Uyga vazifa

10 savollik test + 6 ta kod masalasi. Birida xatoni topib tuzatasiz.

Havola: https://bekjon-me.github.io/raqamli-avlod-js/dars-19/uyga-vazifa.html

Keyingi dars: **localStorage va JSON** — sahifani yopsangiz ham ma'lumot yo'qolmaydi!
