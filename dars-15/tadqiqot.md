# 15-dars tadqiqoti: Obyektlar massivi va matn metodlari

## Manbalar
- javascript.info — Strings: https://javascript.info/string
- MDN — String.prototype.slice: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice
- MDN — Useful string methods: https://developer.mozilla.org/en-US/docs/Learn/JavaScript/First_steps/Useful_string_methods
- Qidiruv: "javascript string methods common beginner mistakes immutable toUpperCase not changing original includes case sensitive"

## Asosiy faktlar
1. Matn (string) o'zgarmas: `s[0] = "x"` hech narsa qilmaydi; metodlar **yangi** matn qaytaradi, eskisi joyida qoladi.
2. `toUpperCase()` / `toLowerCase()` — yangi matn; qidiruvdan oldin ikkala tomonni bir xil harfga keltirish kerak.
3. `includes(bo'lak)` — `true/false`, katta-kichik harfni farqlaydi. (Massivdagi `includes` butun elementni qidiradi.)
4. `slice(boshi, oxiri)` — oxiri **kirmaydi**; manfiy indeks oxiridan sanaladi; `slice(4)` — oxirigacha.
5. `trim()` — faqat boshi va oxiridagi bo'shliqlarni oladi.
6. `split(ajratgich)` — massiv qaytaradi; bo'laklar matn bo'lib qoladi (`"5,3".split(",")` → `['5','3']`).
7. `length` — xossa, funksiya emas: `"Ali".length`.
8. Obyektlar massivi: `arr[i].kalit`; `map/filter/find` har elementga bitta obyekt beradi; `find` topolmasa `undefined`.
9. Barcha kod misollari node bilan tekshirildi.

## Tanlangan xatolar
1. Natijani saqlamaslik (`nom.trim();` o'zgaruvchini o'zgartirmaydi) — matn o'zgarmasligini bilmaslikdan.
2. `includes` katta-kichik harfni farqlashini unutish.
3. `length()` deb qavs qo'yish → TypeError.
4. `find` topolmasa `undefined`, uning ichini o'qish → TypeError.
5. `slice(0, 3)` da oxirgi indeks kirmasligi.

## O'xshatishlar
- Kartoteka qutisi: massiv — quti, obyekt — kartochka (`[0]` kartochkani, `.ism` katakni oladi).
- Fotokopiya: metod nusxani o'zgartiradi, asl varaq toza qoladi (matn o'zgarmasligi). Chegarasi: nusxani saqlamasak, yo'qoladi.
- Non kesish (`slice`), gazetani qaychilash (`split`), sovg'a qog'ozi (`trim`).

## Ataylab kiritilmaganlar
- `join`, `sort`, `replace`, `startsWith/endsWith`, `padStart`, regex, `substring/substr` — kerak emas yoki keyingi mavzu (`join` hali o'tilmagan).
- `indexOf` matnda (massivda o'tilgan) — `includes` yetarli.
- Destructuring, spread, `Object.entries` — kursda yo'q.
- Unicode / emoji uzunligi — chalg'itadi.
- DOM — 16-dars.
