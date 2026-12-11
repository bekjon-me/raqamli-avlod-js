# 9-dars tadqiqoti: Funksiyalar — e'lon qilish, parametr, argument, `return`

## Manbalar
- javascript.info — Functions: https://javascript.info/function-basics
- MDN — function statement: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function
- DEV — 15 Common Beginner JavaScript Mistakes: https://dev.to/jamesqquick/15-common-beginner-javascript-mistakes-2b2f
- freeCodeCamp forum — console.log va return farqi: https://forum.freecodecamp.org/t/whats-the-difference-between-the-two/445329
- freeCodeCamp forum — "Why doesn't this function return anything?": https://forum.freecodecamp.org/t/why-doesnt-this-function-return-anything/320501
- Frontend Masters — function return values: https://frontendmasters.com/courses/javascript-first-steps/function-return-values

## Asosiy faktlar
1. `function nom(parametrlar) { ... }` — funksiya e'lon qilinadi; e'lon qilish uni **ishga tushirmaydi**. Ishlashi uchun `nom()` bilan chaqiriladi.
2. Parametr — e'londa yozilgan nom; argument — chaqirishda berilgan qiymat. Argument parametrga nusxalanadi.
3. Argument berilmasa, parametr `undefined` bo'ladi (xato chiqmaydi): `5 + undefined` → `NaN`.
4. `return` qiymatni chaqirgan joyga qaytaradi va funksiyani **darhol tugatadi**; undan keyingi kod ishlamaydi.
5. `return` yo'q bo'lsa yoki bo'sh bo'lsa, funksiya `undefined` qaytaradi.
6. `console.log` faqat ekranga chiqaradi; qiymat qaytarmaydi. Natijani keyin ishlatmoqchi bo'lsak — `return`.
7. Funksiya chaqiruvi — ifoda: `kvadrat(3) + kvadrat(4)` ishlaydi.
8. javascript.info tartibi: e'lon → chaqirish → parametr → return → nom berish. Bizning tartib shunga yaqin, faqat `return` ni "nega" dan boshlaymiz.

## Tanlangan xatolar va nega yuz beradi
1. **`return` o'rniga `console.log`** — ekranda to'g'ri son ko'rinadi, shuning uchun "ishlayapti" deb o'ylanadi; lekin o'zgaruvchiga `undefined` tushadi.
2. **Qavsni unutish** (`kvadrat` o'rniga `kvadrat(5)`) — funksiyaning o'zi ham qiymat; xato bermaydi, faqat funksiya chiqadi.
3. **Argument yetishmasligi / tartibi** — `NaN`; `ayir(2, 10)` va `ayir(10, 2)` har xil.
4. **`return` dan keyin kod yozish** — u hech qachon ishlamaydi.
5. **`return` ni unutish** — funksiya hisoblaydi, lekin natijani yo'qotadi (`undefined`).

## O'xshatishlar (o'zbek hayotiga)
- **Oshpaz va retsept:** funksiya = retsept (bir marta yoziladi); chaqirish = pishirish; parametr = masalliq; `return` = tayyor taom. Chegarasi: retsept bitta, taom har safar yangi.
- **Suv/choy avtomati:** pul tashlaysiz (argument), stakan chiqadi (`return`). `console.log` — avtomat "Rahmat!" deb ekranga yozishi, stakan bermaydi.
- **Ustoz va "ism so'rash":** salom(ism) — har bir o'quvchiga o'z ismi bilan salom.

## Ataylab kiritilmagan narsalar
- Arrow funksiyalar, default parametr, global/lokal o'zgaruvchi (scope) — **10-dars**.
- Funksiya ifodasi (`const f = function`), hoisting, `...rest` — keyingi darslar / kurs tashqarisi.
- Massiv argument sifatida — 11-dars.
- Rekursiya — kursga kirmagan.
