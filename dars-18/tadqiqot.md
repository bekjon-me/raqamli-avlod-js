# 18-dars tadqiqoti: Element yaratish va `classList`

## Manbalar
- MDN — Document.createElement: https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement
- MDN — Element.classList: https://developer.mozilla.org/en-US/docs/Web/API/Element/classList
- javascript.info — Modifying the document: https://javascript.info/modifying-document
- Qidiruv: "createElement append remove classList.toggle common beginner mistakes javascript" (MDN, Odin Project, Wes Bos, John Kavanagh, Akamai/Linode qo'llanmalari)
- Qidiruv: "explain createElement DOM to kids analogy LEGO" (dev.to, hashnode, baradev, kirupa)

## Asosiy faktlar
1. `document.createElement("li")` yangi element yasaydi, lekin u faqat **xotirada** turadi. Sahifada ko'rinishi uchun `parent.append(element)` kerak (MDN).
2. Tag nomi katta-kichik harfga befarq (`"LI"` = `"li"`). Noto'g'ri nom xato bermaydi, noma'lum element yasaydi — shuning uchun `"li"`, `"p"`, `"div"`, `"button"` ishlatamiz.
3. Matn: `element.textContent = "..."`. `textContent` matnni oddiy matn deb oladi (HTML emas), foydalanuvchi yozgan matn uchun xavfsiz. `innerHTML` bilan solishtirilmaydi (16-dars).
4. `append` ni yangi element bilan chaqirish uni oxiriga qo'shadi. Mavjud elementni boshqa joyga `append` qilsak, u **ko'chadi** (nusxa emas) — bir element sahifada faqat bir joyda bo'ladi (javascript.info).
5. `element.remove()` — elementni sahifadan olib tashlaydi. Eski `parent.removeChild(el)` ni kursda o'rgatmaymiz.
6. `classList.add("x")`, `.remove("x")` — class qo'shadi/olib tashlaydi; bor-yo'qligini bilmay ham ishlaydi (xato bermaydi). `.contains("x")` → `true/false`.
7. `classList.toggle("x")` — bor bo'lsa olib tashlaydi, yo'q bo'lsa qo'shadi; natijada class bor-yo'qligini `true/false` qaytaradi. `toggle("x", true)` — majburlash (kursga kiritilmaydi).
8. `classList` bitta class bilan ishlaydi; `className` esa butun `class` matni — uni o'zgartirsak boshqa classlar ham o'chib ketadi.
9. Node + jsdom bilan tekshirildi: createElement/append/remove/classList natijalari, sikl tashqarisida yasalgan element xatosi, `classList.add("bir ikki")` xatosi.

## Tanlangan xatolar
1. Elementni yasab, `append` qilishni unutish — sahifada hech narsa chiqmaydi, xato ham yo'q (eng ko'p uchraydi).
2. Elementni siklning **tashqarisida** yasab, ichida `append` qilish — bitta element qayta-qayta ko'chadi, natijada ro'yxatda faqat 1 ta (oxirgi qiymat bilan) qoladi.
3. `classList.add(".faol")` — nuqta bilan yozish (CSS selektoridagidek). Class nomi nuqtasiz: `"faol"`. Nuqta yozilsa jim holda noto'g'ri nomli class qo'shiladi.
4. `classList.add("bir ikki")` — bo'sh joyli nom `InvalidCharacterError` beradi; ikkita class — ikkita argument yoki ikki chaqiruv.
5. `querySelector` topolmadi (`null`) → `append`/`classList` da `TypeError: Cannot read properties of null` (16–17-darslardan takrorlash).

## O'xshatishlar
- **LEGO g'ishti:** `createElement` — yangi g'isht olish (qo'lingizda), `textContent` — unga yozuv yozish, `append` — uni qurilishga ulash. Ulamaguncha hamma ko'rmaydi. Chegarasi: g'ishtni ulaganingizdan keyin ham qo'lingizdagi o'zgaruvchi orqali uni o'zgartira olasiz.
- **Kiyim yorlig'i / forma nishoni (classList):** `add` — nishon taqish, `remove` — yechish, `toggle` — "taqilgan bo'lsa yech, yo'q bo'lsa tak". Nishonga qarab stil (CSS) belgilanadi.
- **Chiroq tugmasi (toggle):** bosganda yonadi, yana bosganda o'chadi — holatni eslab turish shart emas.

## Ataylab kiritilMAGAN narsalar
- `innerHTML` bilan ro'yxat yasash, `insertAdjacentHTML`, `prepend/before/after`, `replaceWith`, `cloneNode`, `DocumentFragment` — keraksiz murakkablik.
- `classList.replace`, `toggle(x, force)`, `className` bilan ishlash (faqat farqi 1 kartada tilga olinadi) — keyinga.
- `parentElement`, `event.target.closest`, hodisa delegatsiyasi (bitta `ul` ga hodisa) — kursda yo'q; har element yasalganda o'z handleri biriktiriladi.
- `localStorage` (20-dars), `preventDefault`/`form` (19-dars): shu darsda "Qo'sh" tugmasi `click` bilan ishlaydi.
- `removeChild`, `appendChild` — eski usullar; `append` va `remove` yetarli.
- `Enter` bilan qo'shish — 17-dars `keydown` bilan bonus sifatida aytilishi mumkin, lekin tekshirilmaydi.

## Texnik eslatma (laboratoriya)
Dvigatel Web Worker'da ishlaydi, haqiqiy DOM yo'q. Sahifa modeli kichik soxta DOM beradi: `createElement`, `append`, `remove`, `classList`, `children`, `addEventListener`. Yordamchilar: `__yoq("#id")` / `__yoq("#id>2")` — hodisa yuborish (ikkinchisi — #id ning 3-bolasi), `__yoz("#id", "matn")` — inputga yozish, `__nima("#id")` — bolalar ro'yxati (`matn .class`), `__teg("#id")` — bolalar tag nomlari.
