# 11-dars tadqiqoti: Massivlar asoslari

## Manbalar
- javascript.info — Arrays: https://javascript.info/array
- MDN — Array (reference): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
- MDN — Indexed collections: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_Collections
- freeCodeCamp — off-by-one xatolari: https://forum.freecodecamp.org/t/freecodecamp-challenge-guide-catch-off-by-one-errors-when-using-indexing/301189
- CodeQL — "off-by-one comparison against length": https://codeql.github.com/codeql-query-help/javascript/js-index-out-of-bounds/
- DEV — Arrays and lockers: https://dev.to/untilyou58/try-to-explain-the-array-with-lockers-3ojc

## Asosiy faktlar
1. Massiv — tartiblangan ro'yxat: `[a, b, c]`. Elementlar 0 dan boshlab raqamlanadi.
2. `arr[i]` o'qiydi va o'zgartiradi. Mavjud bo'lmagan indeks xato bermaydi — `undefined` qaytaradi.
3. `length` — elementlar soni; oxirgi element indeksi `length - 1`.
4. `push` / `unshift` — oxiriga / boshiga qo'shadi va **yangi length** ni qaytaradi. `pop` / `shift` — oxiridan / boshidan olib tashlaydi va **olingan elementni** qaytaradi.
5. `includes(x)` — `true/false`. `indexOf(x)` — indeks yoki topilmasa `-1`.
6. `const` massivda: o'zgaruvchiga qayta qiymat berib bo'lmaydi, lekin ichini o'zgartirish (`push`, `arr[0] = ...`) mumkin.
7. `for (let i = 0; i < arr.length; i++)` — massivni aylanib chiqishning asosiy yo'li (7-dars sikli bilan bog'lanadi).
8. Massiv obyekt: `[] === []` false (kursda faqat eslatma darajasida, kiritilmagan).
9. Barcha kod misollari node bilan tekshirildi.

## Tanlangan xatolar (va sabablari)
1. `i <= arr.length` — siklda bitta ortiqcha qadam, oxirida `undefined` (indeks 0 dan boshlanishi sabab).
2. `arr[arr.length]` ni oxirgi element deb o'ylash — `undefined`; to'g'risi `arr[arr.length - 1]`.
3. Hisobni 1 dan boshlash: `arr[1]` — birinchi emas, ikkinchi element.
4. `const` massivni `push` qilsa xato deb o'ylash (yoki `arr = [...]` qayta berish — TypeError).
5. `push` natijasini massiv deb o'ylash: `let a = arr.push(5)` — bu son (yangi length).

## O'xshatishlar
- **Raqamlangan javonlar / shkaf qutilari:** har javonda bitta narsa, raqami bor, birinchisi 0-javon. Chegara: javonlar soni o'zgarishi mumkin (JS massivi o'sadi).
- **Non do'konidagi navbat:** `push` — navbat oxiriga turish, `shift` — birinchi odam non olib ketadi, `unshift` — kimdir navbat boshiga o'tib oladi (odobsizlik), `pop` — oxirgi ketib qoladi.
- **Chizg'ich:** 0 dan boshlanadi, 1-santimetr belgisi aslida 1 ni ko'rsatadi, lekin birinchi "katak" 0 dan 1 gacha — indeks "boshidan qancha uzoqda" degani.

## Ataylab kiritilmagan
- `at(-1)`, `splice`, `slice`, `concat`, spread `[...a]` — keyingi darslarga/kursdan tashqari.
- `forEach`/`map`/`filter` — 13-dars. `for...of` — kursda yo'q.
- Massivlar havola bilan ishlashi (`b = a` nusxa emas) — chuqur tushuntirilmaydi, 14-darsda obyektlar bilan.
- Ichma-ich massiv, `new Array(n)`, `length` ni o'zgartirish, bo'sh joylar (holes).
