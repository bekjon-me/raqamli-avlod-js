# 13-dars tadqiqoti: Massiv metodlari (forEach, map, filter, find, reduce)

## Manbalar
- javascript.info — Array methods: https://javascript.info/array-methods
- MDN — Array.prototype.reduce: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce
- MDN — Array.prototype.map / filter / find / forEach (reference): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
- 33 JS Concepts — map, reduce, filter: https://33jsconcepts.com/concepts/map-reduce-filter
- DigitalOcean — JavaScript .map(): https://www.digitalocean.com/community/tutorials/4-uses-of-javascripts-arraymap-you-should-know
- Qidiruv: "array map filter forEach common beginner mistakes" (bir nechta o'quv saytlari bir xil xatolarni ko'rsatadi)

## Asosiy faktlar
1. Bu metodlar massivni **o'zi** aylanib chiqadi — `for` yozish shart emas. Ularga **funksiya** beriladi (bizda: arrow funksiya, 10-dars).
2. `forEach(f)` — har elementga `f` ni ishlatadi, **hech narsa qaytarmaydi** (`undefined`). Faqat "ish qilish" uchun (masalan, chop etish).
3. `map(f)` — **yangi massiv** qaytaradi, uzunligi bir xil, har element `f` natijasiga almashgan. Eskisi o'zgarmaydi.
4. `filter(f)` — **yangi massiv**, faqat `f` `true` qaytargan elementlar. Hech biri mos kelmasa — `[]` (bo'sh massiv).
5. `find(f)` — **birinchi** mos elementning o'zi; topilmasa `undefined`. Birinchi topilgach to'xtaydi. (`findIndex` — o'rni yoki `-1`.)
6. `reduce(f, boshlang'ich)` — massivni **bitta qiymatga** yig'adi (yig'indi, ko'paytma, eng katta). `f(yig'ilgan, element)` har safar yangi "yig'ilgan" qiymatni qaytarishi shart.
7. `reduce` ni boshlang'ich qiymatsiz **bo'sh** massivga ishlatsak — `TypeError: Reduce of empty array with no initial value`. Doim boshlang'ich qiymat bering.
8. Zanjir: `arr.filter(...).map(...)` — natija massiv bo'lgani uchun keyingi metodni darhol chaqirsa bo'ladi.
9. Hamma kod misollari node bilan tekshirildi (natijalar izohlarda aniq).

## Tanlangan xatolar (va nega yuz beradi)
1. **`{}` bilan `return` ni unutish:** `nums.map((n) => { n * 2 })` → `[undefined, undefined, undefined]`. Sabab: 10-darsda o'rgangan qoida — `{}` bo'lsa `return` o'zimiz yozamiz.
2. **Natijani saqlamaslik:** `a.map(...)` eski massivni o'zgartirmaydi; natija `const` ga olinmasa yo'qoladi.
3. **`forEach` dan natija kutish:** `const r = a.forEach(...)` → `r` `undefined`. Natija kerak bo'lsa `map`.
4. **`find` va `filter` ni aralashtirish:** `find` — bitta element yoki `undefined`; `filter` — har doim massiv.
5. **`reduce` da boshlang'ich qiymat va `return` yo'q:** bo'sh massivda xato; `return` yo'q bo'lsa keyingi qadamda `undefined`.

## O'xshatishlar (o'zbek hayotiga moslangan)
- **`forEach` — ustoz sinfni aylanib chiqib, har bir o'quvchiga "salom" deydi.** Ish qiladi, lekin hech narsa qaytarmaydi. Chegara: salomlashish natija bermaydi — shuning uchun `forEach` `undefined` qaytaradi.
- **`map` — non yopish stansiyasi/konveyer:** har bir xamir bo'lagi kiradi, har biridan bitta non chiqadi. Soni bir xil, tayyor non yangi savatda; xamir (eski massiv) joyida qoladi.
- **`filter` — bozorda pishgan olmalarni saralash:** faqat shartga mos kelganlar yangi savatga tushadi. Birortasi mos kelmasa — savat bo'sh (`[]`).
- **`find` — sinfdan "birinchi 10 dan baland bo'yli bola"ni qidirish:** topishi bilan to'xtaymiz.
- **`reduce` — cho'ntagiga pul yig'ish:** har safar bitta pulni qo'shasan, oxirida bitta jami summa qoladi (qo'ldagi pul = "yig'ilgan").

## Ataylab kiritilMAGAN narsalar
- Obyektlar massivi (`users.find(u => u.id === 1)`) — 14–15-darslarga qoldirildi. Hammasi son va matn massivlari bilan.
- `reduce` murakkab holatlari (obyekt/massivga yig'ish), `reduceRight`, `some`/`every`, `flatMap` — kurs dasturida yo'q.
- Matn metodlari (`toUpperCase`, `split`) — 15-dars; `map` misollarida faqat son amallari.
- Uchinchi argument (to'liq massiv) va `map(parseInt)` tuzog'i — ortiqcha murakkab. Indeks (`(x, i) =>`) faqat `forEach` va `map` da qisqa ko'rsatiladi.
- `for...of`, `break` ni `forEach` da ishlatolmaslik — kursda `for...of` yo'q.
- `async` + `forEach` — 22-dars mavzusi.
