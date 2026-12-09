# 8-dars tadqiqoti: Sikllar chuqurroq — `break`, `continue`, ichma-ich sikllar, `do...while`

## Manbalar
- javascript.info — Loops: https://javascript.info/while-for
- MDN — break: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/break
- MDN — Loops and iteration: https://developer.mozilla.org/docs/Web/JavaScript/Guide/Loops_and_iteration
- Udacity — break va continue: https://www.udacity.com/blog/javascript-break-and-continue/
- C# Corner — break/continue xatolari: https://www.c-sharpcorner.com/learn/learn-javascript/loop-control-statements-break-and-continue

## Asosiy faktlar
1. `break` siklni darhol tugatadi; boshqaruv sikldan keyingi qatorga o'tadi.
2. `continue` joriy aylanishning qolgan qismini o'tkazib yuboradi va keyingisiga o'tadi (`for` da qadam `i++` baribir bajariladi).
3. `do { ... } while (shart);` — tana avval bir marta ishlaydi, shart keyin tekshiriladi. Shart boshidan yolg'on bo'lsa ham tana kamida 1 marta ishlaydi. Oxirida `;` bo'ladi.
4. Ichma-ich sikl: tashqi sikl 1 marta aylanganda ichki sikl **to'liq** aylanadi. Umumiy aylanish = tashqi × ichki.
5. Oddiy `break`/`continue` faqat eng ichki siklga ta'sir qiladi.
6. `while (true)` + `break` — ataylab cheksiz sikl; to'xtash `break` bilan.
7. `break` va `continue` sikl (yoki `switch`) tashqarisida SyntaxError beradi.
8. `string` ni `"*".repeat(n)` bilan emas, `qator += "*"` bilan yig'amiz (repeat hali o'tilmagan).

## Tanlangan xatolar va nega yuz beradi
1. **`continue` o'rniga `break`** — "o'tkazib yubor" va "to'xta" farqini aralashtirish; sikl kutilganidan erta tugaydi.
2. **`while` da `continue` dan oldin qadamni yozmaslik** — `i++` `continue` dan keyin qolsa, sikl cheksiz bo'lib qoladi.
3. **Ichki sikl hisoblagichini tashqisi bilan bir xil nomlash** (`i` va `i`) — ikkalasi aralashadi; ichki uchun `j`.
4. **Ichma-ich siklda `break` hamma siklni to'xtatadi deb o'ylash** — aslida faqat ichkisini.
5. **`console.log` ni ichki sikl ichiga qo'yib, yulduzchalar qatorini chiqarishda har yulduz alohida qatorda chiqishi** — qatorni `qator` ga yig'ib, ichki sikldan keyin chiqarish kerak.

## O'xshatishlar (o'zbek hayotiga)
- `break` = bozorda kerakli narsani topdingiz — qolgan rastalarni aylanmay uyga ketasiz. Chegarasi: topmasangiz oxirigacha aylanasiz.
- `continue` = maktab ro'yxatidan o'qituvchi kasal o'quvchini o'tkazib, keyingisini chaqiradi; ro'yxat tugamaydi.
- Ichma-ich sikl = soat: daqiqa mili 60 marta aylansa, soat mili 1 qadam yuradi. Yoki: 5 qavatli uy, har qavatda 4 xonadon — har qavatda barcha xonadonlarni aylanasiz.
- `do...while` = "avval tatib ko'r, keyin mazali ekanini so'ra" (osh): kamida bir marta tatiysiz.

## Ataylab kiritilMAGAN narsalar
- Belgili (label) `break outer` — murakkab; yuqori sinflarga.
- `for...of`, massiv bo'ylab sikl — 11-darsga.
- Funksiyalar — 9-darsga (shuning uchun FizzBuzz va piramida funksiyasiz).
- `"*".repeat()` — string metodlari 15-darsga.
- `switch` ichidagi `break` — to'liq ochilmaydi (5-darsda tanishilgan).
