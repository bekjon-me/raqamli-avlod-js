# 12-dars tadqiqoti: Nazorat ishi №1 + "Sonni top" (Math.random)

## Manbalar
- MDN — Math.random: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random
- MDN — What went wrong? Troubleshooting JavaScript (sonni topish o'yini): https://developer.mozilla.org/docs/Learn_web_development/Core/Scripting/What_went_wrong
- MDN — A first splash into JavaScript (o'yin loyihasi): https://developer.mozilla.org/en-US/Learn/JavaScript/First_steps/A_first_splash
- Stack Overflow / Treehouse / freeCodeCamp muhokamalari (sonni topish o'yini xatolari), qidiruv natijalari orqali

## Asosiy faktlar
1. `Math.random()` — 0 dan 1 gacha o'nli son: 0 kiradi, 1 kirmaydi.
2. `Math.floor` pastga yaxlitlaydi; `Math.round` ishlatilsa chetki qiymatlarning ehtimoli kam bo'ladi.
3. Butun son [min, max]: `Math.floor(Math.random() * (max - min + 1)) + min` (`+ 1` — max ham chiqishi uchun).
4. `prompt` doim matn qaytaradi — `===` bilan sonni solishtirishdan oldin `Number()`.
5. O'yin = sikl + shart + funksiya + massiv (1–11 darslar birlashuvi).
6. Tasodifiy natijani sinash qiyin → avval qo'lda berilgan son (`42`) bilan sinaymiz; amaliyotda taxminlar massivi bilan simulyatsiya.
7. Barcha kod misollari node bilan tekshirildi (prompt/alert stub bilan).

## Tanlangan xatolar
1. `Math.floor(Math.random()) + 1` — doim 1 (avval ko'paytirish kerak).
2. `+ 1` unutilishi — 0 chiqadi, `max` chiqmaydi (off-by-one).
3. `prompt` matnini songa aylantirmay `===` bilan solishtirish — hech qachon "Topdingiz" demaydi.
4. Sikl shartini o'zgartirmaslik (`urinish++` yo'q) — cheksiz sikl.

## O'xshatishlar
- **Zar tashlash** — natija oldindan noma'lum (`Math.random`).
- **Lift** — 4.9-qavat yo'q, lift pastdagi qavatda to'xtaydi (`Math.floor`).
- **Do'st son o'yladi** — "kattaroq/kichikroq" maslahatlari.

## Ataylab kiritilmagan
- `Math.round`, `Math.ceil` formulasi tafsilotlari, `Math.abs` — kursda yo'q (uyga vazifada ataylab taqiqlangan, ternary bilan).
- `crypto.getRandomValues`, taqsimot nazariyasi — kerak emas.
- Ikkilik qidiruv — faqat bonus masalada, nomi bilan tanishtirildi.
- `isNaN` / noto'g'ri kiritishni tekshirish — kursda hali o'tilmagan.
- Nazorat ishi savollari alohida o'qituvchi tomonidan beriladi; bu dars takrorlash va loyiha bilan qoplangan.
