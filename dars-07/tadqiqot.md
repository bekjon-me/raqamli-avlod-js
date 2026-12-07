# 7-dars tadqiqoti: Sikllar — `for` va `while`

## Manbalar
- MDN — for: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for
- MDN — Looping code: https://developer.mozilla.org/docs/Learn_web_development/Core/Scripting/Loops
- javascript.info — Loops: while and for: https://javascript.info/while-for
- Dummies — How to Avoid Infinite Loops: https://www.dummies.com/web-design-development/avoid-infinite-loops-javascript/
- Tynker / Code.org — bolalarga sikl tushuntirish: https://tynker.com/blog/?p=14739 , https://curriculum.code.org/csf-19/courseb/6/

## Asosiy faktlar
1. `while (shart) { ... }` — shart har safar tanadan OLDIN tekshiriladi. Shart boshidan yolg'on bo'lsa, tana bir marta ham ishlamaydi.
2. `for (boshlash; shart; qadam)`: boshlash 1 marta → shart tekshiriladi → tana → qadam → yana shart... Tartib muhim.
3. `for` da `let i` faqat sikl ichida ko'rinadi; sikldan keyin `i` mavjud emas (ReferenceError).
4. `for` — takrorlar soni ma'lum bo'lganda, `while` — noma'lum bo'lganda (qulay qoida).
5. Shart hech qachon yolg'on bo'lmasa — cheksiz sikl. Eng ko'p sabab: `while` da hisoblagichni o'zgartirish esdan chiqishi.
6. `for (...);` — oxiridagi ortiqcha `;` tanani bo'sh qiladi.
7. `i++` — `i = i + 1` (2-3 darslarda `++` o'tilgan).
8. Sikl tanasida o'zgaruvchi (yig'indi) sikldan oldin e'lon qilinishi kerak (`let jami = 0`).

## Tanlangan xatolar va nega yuz beradi
1. **Cheksiz sikl** (`while (i < 5)` da `i++` yo'q) — sikl "o'zi to'xtaydi" deb o'ylash.
2. **Bir xatolik chegarada** (`<=` o'rniga `<`): 1 dan 5 gacha o'rniga 1–4. Sabab: "5 gacha" ni qanday sanashni aniq o'ylamaslik.
3. **Shart boshidan yolg'on** (`for (let i = 10; i < 5; i++)`): sikl umuman ishlamaydi; kamayish uchun `i--` va `>` kerak.
4. **Yig'indi siklning ichida e'lon qilingan** (`let jami = 0` tana ichida) — har aylanishda nolga qaytadi.
5. **Ortiqcha `;`** `for (...);` — tana ishlamaydi.

## O'xshatishlar (o'zbek hayotiga)
- `for` = "10 marta o'tir-tur" mashqi (jismoniy tarbiya): necha marta qilishi oldindan ma'lum. Chegarasi: kompyuter charchamaydi, 1 000 000 marta ham qiladi.
- `while` = "Choy sovimaguncha kut" / "non pishguncha tandirni kuzat": necha marta — noma'lum, shart o'zgarguncha davom.
- Sikl hisoblagichi `i` = zina: har qadamda +1, oxirgi qavatda to'xtaysan. Chegarasi: kompyuter zinadan yiqilmaydi — to'xtatish sharti bo'lmasa, cheksiz chiqaveradi.

## Ataylab kiritilMAGAN narsalar
- `break`, `continue`, ichma-ich sikllar, `do...while` — 8-darsga.
- Massivlar bo'ylab sikl, `for...of` — 11-darsga.
- Funksiyalar — 9-darsga.
- `var` ning sikldagi closure muammosi — kursning bu bosqichi uchun murakkab.
