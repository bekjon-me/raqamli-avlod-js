# 6-dars tadqiqoti: Mini-loyiha №1 — "Kino chiptasi kassasi"

## Manbalar
- MDN — if...else: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else
- javascript.info — Conditional branching: https://javascript.info/ifelse
- freeCodeCamp — Movie Ticket Booking Calculator loyihasi: https://forum.freecodecamp.org/t/build-a-movie-ticket-booking-calculator-step-9/784943.md
- Code.org "Conditionals" darsi: https://curriculum.code.org/csp-20/unit4/8/
- Scrimba — Conditionals: https://docs.scrimba.com/javascript/conditionals

## Asosiy faktlar
1. Katta masalani kichik qadamlarga bo'lish: ma'lumot → narx → chegirma → qo'shimcha → chek.
2. `else if` zanjirida shartlar tepadan pastga tekshiriladi, birinchi to'g'risi ishlaydi, qolganlari o'tkazib yuboriladi.
3. Chegara qiymatlarini (5, 6, 11, 12, 59, 60) alohida sinash kerak — xatolar aynan shu yerda chiqadi.
4. `prompt()` doim matn qaytaradi — yosh bilan hisoblashdan oldin `Number()`.
5. Ko'p qadamli hisobda tartib muhim: avval chegirma, keyin qo'shimcha to'lov (yoki aksincha — natija boshqa).
6. Jadval bilan sinash: bir nechta kirish qiymati → kutilgan natija.
7. Loyiha 1–5 darslarni birlashtiradi: `const/let`, turlar, operatorlar, `if/else`, `&& || !`, ternary, `switch`.

## Tanlangan xatolar va nega yuz beradi
1. `else if` tartibi noto'g'ri (keng shart birinchi) — "yosh < 12" birinchi yozilsa, 3 yoshli bola "yosh < 6" ga yetmaydi. Sabab: tepadan pastga o'qilishini unutish.
2. `=` o'rniga `===` (shartda). Sabab: matematikadagi "=" odati.
3. Yosh matn bo'lib qolgani (`"14"`): `"14" + 1` → `"141"`. Sabab: `prompt` matn qaytaradi.
4. Chegarada adashish: `<` o'rniga `<=` (12 yosh — bolami, kattami?). Sabab: shart aniq belgilanmagan.
5. `yosh >= 6 && <= 11` — har taqqoslash to'liq yoziladi.

## O'xshatishlar (o'zbek hayotiga)
- Loyiha = to'y dasturxoni: avval ro'yxat, keyin bittadan tayyorlanadi, oxirida hammasi birlashadi. Chegarasi: kodda bir qadam xato bo'lsa, keyingilari ham xato bo'ladi.
- `else if` zanjiri = navbat: kassir tepadan pastga so'raydi, birinchi mos kelgan oynaga yo'naltiradi.
- Sinov jadvali = maktab imtihoni: bir xil dasturga bir necha xil "o'quvchi" (kirish qiymati) yuboriladi.

## Ataylab kiritilmagan narsalar
- Funksiyalar, sikllar, massivlar, obyektlar — 7–14-darslar. Hamma narsa bitta skript ichida, o'zgaruvchilar bilan.
- `prompt`/`alert` — engine'da ishlamaydi, qiymatlar `const` bilan beriladi.
- Kasr xatolari (`0.1 + 0.2`) — chuqurroq mavzu; narxlar shunday tanlanganki, aniq chiqadi.
- `switch (true)` hiylasi va `??` — keyinroq.
