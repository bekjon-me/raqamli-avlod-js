# 10-dars tadqiqoti: Arrow funksiyalar, scope, default parametr

## Manbalar
- javascript.info — Arrow functions, the basics: https://javascript.info/arrow-functions-basics
- MDN — Arrow function expressions: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions
- MDN — Scope (glossary): https://developer.mozilla.org/en-US/docs/Glossary/Scope
- MDN — Default parameters: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters
- Mimo, SitePoint, Frontend Masters — arrow funksiya xatolari (qavs/return): https://mimo.org/glossary/javascript/arrow-function , https://www.sitepoint.com/arrow-functions-javascript , https://frontendmasters.com/courses/getting-started-javascript-v3/arrow-functions

## Asosiy faktlar
1. Arrow: `(a, b) => a + b` — `function` ning qisqa yozilishi. Odatda `const nom = ...` ga saqlanadi.
2. Tanasi bitta ifoda bo'lsa (`{}` yo'q) — natija o'zi qaytadi (yashirin return).
3. `{}` yozilsa — `return` shart; aks holda `undefined` (eng ko'p xato).
4. Parametr bitta bo'lsa `()` shart emas; nol yoki ko'p bo'lsa shart.
5. Scope: funksiya ichidagi `let/const` tashqarida ko'rinmaydi; ichkaridan tashqaridagi (global) ko'rinadi. `{}` blok (`if`, `for`) ham `let/const` uchun scope yaratadi.
6. Bir xil nomli lokal o'zgaruvchi globalni "soyalaydi" (ichkarida o'zi ko'rinadi, tashqaridagi o'zgarmaydi).
7. Default parametr: `(ism = "do'st") =>` — argument berilmasa yoki `undefined` bo'lsa ishlatiladi.
8. Barcha misollar node bilan tekshirildi.

## Tanlangan xatolar
1. `{}` bor, `return` yo'q → `undefined` (sabab: `{}` bilan "yashirin return" o'chadi).
2. Funksiya ichidagi o'zgaruvchini tashqarida ishlatish → `ReferenceError: x is not defined`.
3. `if`/`for` ichidagi `let` ni tashqarida ishlatish (jumladan siklning `i` si).
4. Ichkarida `let` bilan qayta e'lon qilib, tashqaridagi o'zgaruvchi o'zgardi deb o'ylash.
5. Default qiymat o'rniga argument tartibini adashtirish (default parametrni oxirga qo'yish).

## O'xshatishlar
- **Uy va xonalar:** global — hovli (hamma ko'radi); funksiya — xona; xona ichidagi narsa hovlida ko'rinmaydi, lekin xonadan hovli ko'rinadi (deraza).
- **Qisqa yozuv:** "Assalomu alaykum" o'rniga "Salom" — ma'no bir, yozuv qisqa.
- **Default:** choyxonada "choy qanday?" deb so'ralmasa — ko'k choy keladi.
Chegara: xona o'xshatishida ichki xona ham hovlini ko'radi, ammo qo'shni xonani ko'rmaydi.

## Ataylab kiritilmagan
- `var`, hoisting, closure — kurs tashqarisi/keyin.
- `this` farqi — obyektlar bilan (14-dars+), kursda ko'rilmaydi.
- Obyekt qaytarish `() => ({})` — 14-darsda.
- Rest/destructuring parametr — kiritilmagan.
- Funksiya ifodasi (`function` bilan) — arrow orqali tabiiy tarzda tushuntiriladi, alohida atama emas.
