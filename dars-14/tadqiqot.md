# 14-dars tadqiqoti: Obyektlar

## Manbalar
- javascript.info — Objects: https://javascript.info/object
- MDN — Object.keys: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys
- MDN — JavaScript object basics: https://developer.mozilla.org/docs/Learn_web_development/Core/Scripting/Object_basics
- web.dev — Property accessors: https://web.dev/learn/javascript/objects/property-accessors
- Qidiruv: "javascript objects common beginner mistakes dot notation bracket notation this arrow function method"

## Asosiy faktlar
1. Obyekt — `{ kalit: qiymat }` juftliklar to'plami; qiymat istalgan tur (son, matn, massiv, obyekt, funksiya).
2. `obyekt.kalit` — aynan shu nomli katak. `obyekt[ifoda]` — qavs ichidagi ifoda hisoblanadi; bo'shliqli kalit yoki o'zgaruvchidagi kalit uchun faqat qavs.
3. Bor bo'lmagan kalit — `undefined` (xato emas). `"kalit" in obyekt` — bor-yo'qligini aytadi.
4. Yozish `obyekt.kalit = qiymat` — bor kalitni almashtiradi, yo'q bo'lsa yangisini qo'shadi. `delete` olib tashlaydi.
5. `const` obyektning ichini o'zgartirish mumkin; faqat o'zgaruvchiga boshqa obyekt berib bo'lmaydi (TypeError).
6. `Object.keys` / `Object.values` — oddiy massiv qaytaradi, shuning uchun 13-dars metodlari ishlaydi.
7. Metod — funksiya-qiymatli katak; `this` — metodni chaqirgan obyekt. Arrow funksiyada `this` obyekt emas (tashqi muhitniki), shuning uchun metodda `nom() {}` yoziladi.
8. Takrorlangan kalitda oxirgisi qoladi (tushirildi — kartada joy yo'q edi, xato xabari ham chiqmaydi).
9. Barcha kod misollari node bilan tekshirildi.

## Tanlangan xatolar
1. Metodda arrow funksiya → `this.ism` = `undefined`.
2. `obj.kalit` o'rniga `obj[kalit]` (o'zgaruvchidagi kalit); qavsda qo'shtirnoqni unutish → ReferenceError.
3. Yo'q katakning ichiga kirish: `ali.manzil.shahar` → TypeError.
4. `const` obyektni butunlay almashtirishga urinish → TypeError; ichini o'zgartirish esa mumkin.

## O'xshatishlar
- Obyekt — talaba kartochkasi: katak nomi = kalit, ichidagi yozuv = qiymat. (Chegarasi: kartochkada katak tartibi muhim, obyektda asosiy narsa nom.)
- `const` — kartochka stolga yopishtirilgan: almashtirib bo'lmaydi, ichiga yozish mumkin.
- `this` — odam "Men" desa, o'zini nazarda tutadi.

## Ataylab kiritilmaganlar
- `for...in`, `Object.entries`, destructuring, spread, `Object.assign` — kerak emas yoki keyingi mavzular.
- Obyektlar massivi va string metodlari — 15-dars.
- Prototiplar, klasslar, `call/bind`, `this` ning murakkab holatlari — kurs doirasidan tashqari.
- Kalit tartibi (butun sonli kalitlar) — chalg'itadi.
