# 20-dars tadqiqoti: localStorage va JSON

## Manbalar
- https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
- https://javascript.info/localstorage
- https://javascript.info/json
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/JSON_bad_parsing
- Qidiruv: "localStorage JSON.parse common beginner mistakes", "explain localStorage to kids analogy notebook" (leyaa.ai daftar o'xshatishi, joshwcomeau va boshqa blog maqolalari)

## Asosiy faktlar
1. `setItem(kalit, qiymat)` yozadi/yangilaydi, `getItem(kalit)` o'qiydi, `removeItem(kalit)` bitta kalitni, `clear()` hammasini o'chiradi.
2. Kalit ham, qiymat ham **matn** (string). `setItem("ball", 10)` → `"10"` bo'lib saqlanadi; `getItem` doim matn qaytaradi.
3. Ma'lumot brauzer yopilsa ham, kompyuter o'chsa ham saqlanadi (muddati yo'q); `sessionStorage` esa tab yopilguncha.
4. Yo'q kalit uchun `getItem` → `null`.
5. Obyektni to'g'ridan-to'g'ri yozsak `"[object Object]"` saqlanadi — `JSON.stringify` kerak; o'qiganda `JSON.parse`.
6. JSON — faqat obyekt, massiv, matn, son, boolean, null. Matn va kalitlar **qo'sh tirnoqda**; funksiya va `undefined` tashlab ketiladi.
7. `JSON.parse(null)` → `null` (xato bermaydi), shuning uchun `JSON.parse(getItem(k)) || []` birinchi kirishda ishlaydi. Buzuq matn → `SyntaxError`.
8. Saqlash joyi sayt (origin) bo'yicha alohida: boshqa sayt bizning ma'lumotni ko'rmaydi. Parol kabi maxfiy narsa saqlanmaydi.

## Tanlangan xatolar
1. Obyekt/massivni `stringify`siz yozish → `[object Object]` (eng ko'p uchraydi).
2. O'qiganda `parse` qilmaslik: `getItem(...)` matn, `.length` matn uzunligini beradi, `.push` yo'q.
3. Sonni matn deb unutish: `getItem("ball") + 5` → `"105"`; `Number()` kerak (2-darsdagi dars qaytadi).
4. Birinchi kirishda `null`ni hisobga olmaslik (`null.push` xatosi) → `|| []`.
5. Massivni o'zgartirib, qayta `setItem` qilishni unutish — o'zgarish faqat xotirada qoladi.

## O'xshatishlar (o'zbek hayotiga)
- **Daftar:** brauzer har sayt uchun kichik daftar tutadi; sahifa yopilsa ham yozuv qoladi. Chegarasi: daftarga faqat *matn* yoziladi.
- **Tifin/idish (stringify/parse):** plov qutiga sig'maydi, shuning uchun uni idishga solib (stringify) olib boramiz va kerak bo'lganda idishdan chiqarib (parse) qayta plov qilamiz. Chegarasi: idishdan faqat oddiy narsa (son, matn, ro'yxat) chiqadi, "pichoq" (funksiya) tushib qoladi.
- **Mahalla kutubxonasi kartochkasi / shkaf tokchasi:** kalit = tokcha yorlig'i.

## Ataylab kiritilMAGAN narsalar
- `try/catch` (22-dars) — buzuq JSON xatosi faqat eslatiladi.
- `sessionStorage`, `storage` hodisasi, `key(i)`/`length`, `localStorage.ism` sintaksisi — keyinga.
- `JSON.stringify(obj, null, 2)`, replacer/reviver, `toJSON`, `Date` bilan muammo (21-dars).
- DevTools Application paneli — faqat qisqa eslatma.
- Kvota (5 MB) — faqat bitta jumla.
