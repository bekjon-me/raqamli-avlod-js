# 17-dars tadqiqoti: Hodisalar (events)

## Manbalar
- MDN — EventTarget.addEventListener: https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener
- MDN — Introduction to events: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events
- javascript.info — Introduction to browser events: https://javascript.info/introduction-browser-events
- Qidiruv: "addEventListener common beginner mistakes javascript calling function with parentheses input event value keydown" (dev.to, freeCodeCamp forumi, Treehouse, Smashing Magazine)
- Qidiruv: "explain JavaScript events to kids analogy doorbell" (dev.to, easy-code-lab, codeharborhub, abhn.github.io)

## Asosiy faktlar
1. `element.addEventListener("hodisa", funksiya)` — "shu hodisa bo'lsa, shu funksiyani ishga tushir". Hodisa nomi — matn, kichik harflar bilan (`"click"`).
2. Funksiyani **chaqirmasdan, nomini** beramiz (`salom`, `salom()` emas) yoki ichida chaqiruvchi yangi funksiya yozamiz: `() => salom("Ali")`. Qavs qo'yilsa funksiya darhol ishlaydi, hodisaga esa `undefined` beriladi (MDN, javascript.info).
3. Handler birinchi argument sifatida **hodisa obyekti**ni oladi: `event.type`, `event.target` (hodisa sodir bo'lgan element), `event.key` (keydown'da bosilgan tugma).
4. Bitta elementga bir hodisaga bir nechta handler qo'shsa bo'ladi — hammasi ketma-ket ishlaydi.
5. `click` — bosish; `input` — input ichidagi matn har o'zgarganda; `keydown` — tugma bosilganda (`event.key`: `"a"`, `"Enter"`, `"Escape"`).
6. `input.value` — doim **matn** (son yozilgan bo'lsa ham), hisoblashdan oldin `Number(...)`. (dars-16: `textContent` ham xuddi shunday.)
7. Hisoblagich holati: funksiya **tashqarisidagi** `let` o'zgaruvchida saqlanadi (10-dars: scope) yoki sahifadan o'qiladi.
8. Handler ichidagi arrow funksiyada `this` ishonchsiz — shuning uchun darsda `event.target` ishlatiladi, `this` kiritilmaydi.
9. Kod misollari node'da soxta element bilan tekshirildi (brauzerga xos qismi — MDN bo'yicha).

## Tanlangan xatolar
1. `addEventListener("click", salom())` — qavs: funksiya sahifa yuklanganda bir marta ishlab ketadi, bosganda hech narsa bo'lmaydi. Eng ko'p uchraydigan xato (javascript.info, dev.to, Treehouse).
2. Hodisa nomini xato yozish: `"onclick"`, `"Click"` — xato bermaydi, jimgina ishlamaydi.
3. Hisoblagich o'zgaruvchisini handler **ichida** `let son = 0` qilib e'lon qilish — har bosishda yana 0 dan boshlanadi.
4. `input.value` ni son deb o'ylash: `"5" + 1 = "51"`.
5. Element topilmadi (`null`) bo'lsa `addEventListener` xato beradi: `Cannot read properties of null (reading 'addEventListener')` (16-darsdan takrorlash).

## O'xshatishlar
- **Eshik qo'ng'irog'i:** qo'ng'iroqni bir marta o'rnatamiz (`addEventListener`), keyin har bosilganda ichkarida kimdir eshikni ochadi (funksiya). Chegarasi: qo'ng'iroqqa bir nechta "eshik ochuvchi" biriktirish mumkin.
- **Maktab qo'ng'irog'i / darvozabon:** kutib turadi, hodisa bo'lsa ishga tushadi; o'zi hech narsa qilmaydi.
- **Hodisa obyekti — "xabarnoma" yoki tez yordam chaqiruvi:** "kim, qayerdan, nima bosdi" ma'lumoti — `event.target`, `event.key`.

## Ataylab kiritilMAGAN narsalar
- `onclick="..."` HTML atributi va `elem.onclick` — faqat `addEventListener` o'rgatiladi (bitta usul, aralashtirmaslik uchun).
- `removeEventListener`, options (`once`), bubbling/capturing, `currentTarget`, `this` — murakkab, kursga kerak emas yoki keyinroq.
- `preventDefault`, `submit` — 19-dars.
- `createElement`, `classList.toggle` — 18-dars; shu darsda rang `style` bilan almashtiriladi.
- `querySelectorAll` — rejada yo'q; bir nechta tugma uchun har biri alohida topiladi.
- `setTimeout`/`Date` — 21-dars.

## Texnik eslatma (laboratoriya)
Dvigatel Web Worker'da ishlaydi, haqiqiy bosish yo'q. Sahifa modelidagi elementlarda soxta `addEventListener` bor va `__yoq("#tugma", "click")` yordamchisi hodisani "yuboradi". O'quvchi haqiqiy DOM kodini yozadi.
