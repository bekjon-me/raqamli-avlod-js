# Raqamli Avlod — JavaScript kursi materiallari

O'quvchilar: 12–16 yosh, HTML/CSS ni biladi. Hamma matn **o'zbek tilida (lotin)**.
Reja: `00-kurs-rejasi.md` (24 dars). Har bir dars papkasi: `dars-NN/` (ikki xonali raqam).

**Yangi dars tayyorlash jarayoni:** `.claude/skills/dars-tayyorlash/SKILL.md` (tadqiqot → Feynman uslubida yozish → tekshirish → Gamma → chiqarish). Shu skill bo'yicha ishlang.

## Har bir dars uchun 3 ta material

| Fayl | Nima |
|---|---|
| `dars-NN/gamma-prezentatsiya.md` | Gamma'ga "Paste in text" qilinadigan matn. Kartochkalar `---` bilan ajratiladi, 20–25 karta. Kod bloklari ```` ```js ````. |
| `dars-NN/amaliyot.config.js` | Darsdagi amaliy mashg'ulot (40 daq). 8–10 masala, oxirgisi bonus. Har birida `check`, `hint`, `solution`. |
| `dars-NN/uyga-vazifa.config.js` | Uyga vazifa: 10 savollik test + 5–6 kod masalasi, yechim ko'rsatilmaydi. |

`*.html` fayllar qo'lda yozilmaydi: `python3 build.py` ularni `_engine/template.html` + `*.config.js` dan yig'adi.
Config formatini **`dars-01/*.config.js` dan aynan nusxa ko'chiring** (maydonlar, `check(h)` API, `storageKey: "rajs-dNN-amaliyot-v1"` / `"rajs-dNN-uv-v1"`).
`_engine/template.html` ni o'zgartirmang.

## Qoidalar
- Faqat shu va oldingi darslarda o'tilgan mavzulardan foydalaning (rejaga qarang).
- `check` funksiyalari natijani tekshirsin (console chiqishi / o'zgaruvchi qiymati), kodning matnini emas — boshqacha to'g'ri yechim ham qabul qilinsin.
- Har bir `solution` haqiqatan `check` dan o'tishi kerak.
- Prezentatsiya tuzilmasi 1-darsdagidek: sarlavha → bugungi reja → takrorlash → yangi mavzu (hayotiy o'xshatishlar, kod misollari) → tez-tez uchraydigan xatolar → mini-savollar (javoblari bilan) → "Amaliyot vaqti!" (havola) → xulosa → "Uyga vazifa" (havola + keyingi dars mavzusi).
- Havolalar GitHub Pages manziliga: `https://<PAGES_BASE>/dars-NN/amaliyot.html` va `.../uyga-vazifa.html`.
- `index.html` dagi darslar ro'yxatiga yangi darsni qo'shing, format: `<li><b>N-dars: Mavzu</b> — <a href="GAMMA_URL">Prezentatsiya</a> · <a href="dars-NN/amaliyot.html">Amaliyot</a> · <a href="dars-NN/uyga-vazifa.html">Uyga vazifa</a></li>`.
- Gamma prezentatsiyasi Gamma API orqali yaratiladi (kalit: `$GAMMA_API_KEY`), havolasi `dars-NN/gamma-url.txt` ga yoziladi.
- `reja.html` — `00-kurs-rejasi.md` ning Pages'dagi ko'rinishi. Reja o'zgarsa, ikkalasini ham yangilang.
