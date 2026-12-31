# 19-dars tadqiqoti: Formalar va validatsiya

## Manbalar
- MDN — HTMLFormElement: submit event: https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/submit_event
- MDN — Client-side form validation: https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation
- javascript.info — Form submit: https://javascript.info/forms-submit
- Qidiruv: "form submit preventDefault validation common beginner mistakes javascript" (Wes Bos, freeCodeCamp, Mimo, LaunchCode)
- Qidiruv: "explain form validation to kids analogy" (MDN, web.dev, Odin Project; "eshik oldidagi nazoratchi" o'xshatishi)

## Asosiy faktlar
1. `submit` hodisasi `<form>` elementida ishlaydi: tugma bosilganda **yoki** inputda Enter bosilganda (MDN). Shuning uchun `click` emas, `submit` tinglanadi.
2. Brauzer forma yuborilganda sahifani qayta yuklaydi. `event.preventDefault()` shuni to'xtatadi — bizning JS kodimiz ishlay oladi.
3. `input.value` — foydalanuvchi yozgan matn; u **doim string** (son yozilsa ham). Son kerak bo'lsa `Number(...)`.
4. Bo'sh joylar bilan to'ldirilgan maydon "bo'sh emas" ko'rinadi; `value.trim()` bilan tekshiriladi (15-dars).
5. Validatsiya = ma'lumot qoidaga to'g'ri kelishini yuborishdan **oldin** tekshirish: bo'shmi, uzunligi, `@` bormi, son oralig'i, ikki parol mosligi.
6. Xato xabari sahifada (konsolda emas) ko'rsatilsin; `textContent` bilan, `classList` bilan rang beriladi (18-dars). Eski xabarni tozalash kerak.
7. HTML'dagi `required`, `type="email"` brauzer tekshiruvi — qo'shimcha; JS bilan o'z qoidalarimizni yozamiz. Frontend tekshiruvi xavfsizlik emas, qulaylik (MDN: server ham tekshirishi kerak).
8. `form.submit()` `submit` hodisasini chaqirmaydi — kursga kiritilmaydi.

## Tanlangan xatolar
1. `preventDefault()` ni unutish — sahifa qayta yuklanib, xabar bir lahzada yo'qoladi (eng ko'p uchraydi).
2. `click` ni tugmaga qo'yish — Enter bosilsa tekshiruv ishlamaydi; `submit` ni formaga qo'yish kerak.
3. `trim()` ni unutish — "   " (bo'sh joylar) o'tib ketadi.
4. `yosh.value < 18` kabi taqqoslash: qiymat matn — `"9" < "18"` string sifatida `false`! Number() kerak.
5. Eski xato xabari qolib ketishi / xabar faqat `console.log` da.

## O'xshatishlar
- **Eshik oldidagi nazoratchi:** kinoteatrda chipta tekshiruvchi — chipta yaroqli bo'lsa o'tkazadi, bo'lmasa to'xtatadi va sababini aytadi. Validatsiya = shu nazoratchi, `if` — uning qarori. Chegarasi: u faqat birinchi eshik; asosiy tekshiruv serverda.
- **Xat konverti (preventDefault):** forma — pochta qutisi; "Yubor" bosilsa xat jo'natiladi (sahifa yangilanadi). `preventDefault` — "to'xta, avval o'zim ko'rib chiqaman".
- **Imtihon varaqasi:** ism yozilmagan bo'lsa o'qituvchi qaytaradi — "bo'sh" tekshiruvi.

## Ataylab kiritilMAGAN narsalar
- Regex bilan email tekshiruvi — kursda yo'q; faqat `includes("@")`.
- `FormData`, `form.elements`, `checkValidity()`, `setCustomValidity`, `requestSubmit` — keyingi bosqich.
- `event.target.value` bilan `input` hodisasida jonli tekshiruv — faqat bonusda, oddiy shaklda.
- localStorage (20-dars), `fetch` bilan yuborish (22-dars).
- Parol xavfsizligi/hash — mavzudan tashqari.
