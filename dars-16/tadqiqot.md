# 16-dars tadqiqoti: DOM bilan tanishuv

## Manbalar
- MDN — Document.querySelector: https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector
- MDN — Node.textContent: https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent
- javascript.info — DOM tree: https://javascript.info/dom-nodes
- Qidiruv: "DOM querySelector textContent common beginner mistakes javascript script before body null" (dev.to, freeCodeCamp forumi, bobbyhadz, johnkavanagh.co.uk)
- Qidiruv: "explain the DOM to kids analogy family tree" (dev.to, freeCodeCamp, Turing school)

## Asosiy faktlar
1. Brauzer HTML'ni o'qib, har bir teg uchun **obyekt** yasaydi; ularning daraxti — DOM. `document` — shu daraxtga kirish eshigi.
2. `document.querySelector("selektor")` — CSS selektori bilan **birinchi** mos elementni qaytaradi; hech narsa topilmasa `null`.
3. `null` ning ichini o'qish yoki yozish — `TypeError: Cannot read/set properties of null` (node'da tekshirildi).
4. `textContent` — elementdagi matn (o'qish va yozish). Yozilganda ichidagi hamma narsa almashadi. Teglarni teg deb emas, oddiy matn deb ko'rsatadi.
5. `innerHTML` — ichidagi HTML. Yozilsa teglar haqiqiy teg bo'ladi. MDN: oddiy matn uchun `textContent` xavfsizroq (XSS); foydalanuvchi yozgan matnni `innerHTML` ga solmaslik kerak.
6. `element.style.xossa = "qiymat"` — inline uslub. CSS'dagi `background-color` JS'da `backgroundColor` (camelCase). `style.font-size = ...` → SyntaxError (node'da tekshirildi); `style.fontsize` — jimgina ishlamaydi.
7. `textContent` doim **matn** qaytaradi: `"5000" + 1` → `"50001"`; `Number("5000") + 1` → `5001`.
8. Skript elementlardan oldin ishlasa, `querySelector` `null` beradi. Oddiy yechim: `<script>` ni `</body>` dan oldin qo'yish.
9. Kod misollari node bilan tekshirildi (brauzerga xos qismlari MDN bo'yicha).

## Tanlangan xatolar
1. Skript `<head>` da — element hali yo'q → `null` (eng ko'p uchraydi: sahifa hali o'qilmagan).
2. Selektor noto'g'ri: `#` va `.` unutiladi (`querySelector("narx")` — teg qidiradi).
3. `style.font-size` / `style.fontsize` — CSS nomini JS'ga ko'chirish.
4. `textContent` qiymatini son deb o'ylash (`"5000" + 1`).
5. `innerHTML` ga teg yozmoqchi bo'lib `textContent` ishlatish (teg matn bo'lib ko'rinadi).

## O'xshatishlar
- **Sahifa — oila daraxti** (html — bobo, body va head — ota-onalar, ichidagilar — bolalar): faqat tuzilishni ko'rsatish uchun; chegarasi: daraxt shunchaki rasm emas, har bir "a'zo"ni JS bilan o'zgartirish mumkin.
- **querySelector — pochta manzili / maktabda "3-A sinfidagi Ali"**: selektor — manzil, element — o'sha uydagi odam.
- **Element obyekti — pult tugmalari**: `textContent`, `style` — pultdagi tugmalar; bosganingizda televizor (sahifa) darhol o'zgaradi. Chegarasi: tugmalarni o'zimiz yozib qo'yamiz.

## Ataylab kiritilMAGAN narsalar
- `getElementById`, `querySelectorAll`, `children`, `parentElement` — rejada yo'q; keyingi darslarda kerak bo'lsa.
- Hodisalar (`addEventListener`) — 17-dars.
- `createElement`, `append`, `classList` — 18-dars.
- `innerText`, `DOMContentLoaded`, `defer` — ortiqcha yuk; faqat "skriptni body oxiriga qo'ying" aytiladi.

## Texnik eslatma (laboratoriya)
Laboratoriya dvigateli kodni Web Worker'da ishga tushiradi — u yerda haqiqiy `document` yo'q. Shu sababli masalalarning boshlang'ich kodida kichik **"sahifa modeli"** (soxta `document.querySelector`) beriladi; o'quvchi haqiqiy DOM kodining o'zini yozadi. Haqiqiy sahifada sinash — darsda jonli (DevTools konsoli).
