# 5-dars tadqiqoti: Mantiqiy operatorlar

## Manbalar
- MDN — Logical AND: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND
- MDN — Conditional (ternary) operator: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator
- MDN — switch: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch
- javascript.info — Logical operators: https://javascript.info/logical-operators
- Truthy/falsy xatolari: freeCodeCamp (short-circuiting), SitePoint (truthy-falsy), dev.to maqolalari (qidiruv natijalari)
- O'xshatishlar: kids' coding kurslari (coddykit "And, Or, Not"), UK computing-at-school (2 ta tugma va lampochka)

## Asosiy faktlar
1. `&&` (VA) — ikkala shart ham `true` bo'lsa `true`. `||` (YOKI) — kamida bittasi `true` bo'lsa `true`. `!` (EMAS) — `true` ni `false`ga, `false`ni `true`ga aylantiradi.
2. Ustuvorlik: `!` eng kuchli, keyin `&&`, keyin `||`. Shubha bo'lsa — qavs ishlating.
3. Qisqa tutashuv: `&&` birinchi `false`da to'xtaydi, `||` birinchi `true`da to'xtaydi (o'ng tomon tekshirilmaydi).
4. Falsy (yolg'on hisoblanadigan) qiymatlar: `false`, `0`, `""`, `null`, `undefined`, `NaN`. Qolgan hamma narsa truthy — jumladan `"0"`, `"false"`, `" "`, `[]`, `{}`, `-1`.
5. Ternary: `shart ? agarTrue : agarFalse` — qiymat qaytaradi, `if/else` ning qisqa varianti.
6. `switch` bitta qiymatni bir nechta `case` bilan **qat'iy (`===`)** taqqoslaydi; `break` bo'lmasa keyingi `case` ham ishlaydi (fall-through); `default` — hech biri mos kelmasa.
7. Oldingi dars bilan bog'liq: taqqoslash natijasi — boolean, `if` shu booleanni kutadi.

## Tanlangan xatolar va sababi
1. `18 > yosh > 14` yoki `yosh >= 14 && <= 18` — matematikadagi yozuvni ko'chirish. To'g'risi: `yosh >= 14 && yosh <= 18`.
2. `x === 1 || 2` — "x 1 yoki 2 ga teng" deb o'ylash; aslida `2` o'zi truthy. To'g'risi: `x === 1 || x === 2`.
3. `&&` va `||` ni almashtirib qo'yish ("ikkala" va "kamida bittasi" farqini sezmaslik).
4. `"0"` va `""` ni adashtirish: `"0"` truthy, `""` falsy. Bo'sh massiv `[]` ham truthy.
5. `switch` da `break` ni unutish — keyingi case'lar ham ishlab ketadi.
6. `switch` `===` ishlatadi: `"2"` va `2` mos kelmaydi (prompt javobi matn!).

## O'xshatishlar (o'zbek hayotiga moslangan)
- `&&` — bozorda ikkita shart: "non olish uchun pulim bor VA do'kon ochiq". Ikkalasi kerak. Chegarasi: ikkitadan ko'p shart ham bo'lishi mumkin.
- `||` — "choy YOKI kompot" — bittasi yetadi. Chegarasi: kod ikkalasi to'g'ri bo'lsa ham `true` beradi (hayotda "yoki" ba'zan "faqat bittasi" degani).
- `!` — chiroq tugmasi: yoqilgan bo'lsa o'chiradi, o'chiq bo'lsa yoqadi.
- Ternary — "yo'lak: chapga yoki o'ngga" ko'rsatkich; `switch` — lift tugmalari / kunlar jadvali: raqamga qarab bitta eshik ochiladi.
- Truthy/falsy — qo'riqchi: "bo'sh qo'l (0, "", null) — kiritmaydi; nimadir bor — kiritadi".

## Ataylab kiritilmagan narsalar
- `&&` / `||` qaytaradigan qiymat (`"a" && "b"` → `"b"`), `||` bilan standart qiymat, `??` — 5-dars uchun murakkab; keyinroq (funksiyalar/obyektlar) qoldirildi.
- `switch (true)` hiylasi va `case` ichida `let` — keraksiz murakkab.
- `switch` da fall-through faqat xato sifatida va bitta "guruhlash" misoli (qish oylari) bilan ko'rsatiladi.
- `==` va `Boolean()` / `!!` — `Boolean()` truthy/falsy ni tekshirish uchun qisqa ko'rsatiladi, `!!` kiritilmaydi.
- Funksiya, massiv — keyingi darslarga tegishli, ishlatilmaydi.
