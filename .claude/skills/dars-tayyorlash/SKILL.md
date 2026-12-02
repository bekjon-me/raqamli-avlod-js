---
name: dars-tayyorlash
description: Raqamli Avlod JavaScript kursining navbatdagi darsi uchun materiallarni tayyorlaydi — mavzuni tadqiq qiladi, Feynman uslubida sodda prezentatsiya, darsdagi amaliyot va uyga vazifa yozadi, yechimlarni tekshiradi, Gamma prezentatsiyasini API orqali yaratadi va GitHub Pages'ga chiqaradi. "Keyingi darsni tayyorla", "N-dars materiallari", "dars-NN" so'ralganda ishlating.
---

# Dars tayyorlash

Maqsad: 12–16 yoshli o'quvchi **birinchi marta eshitib tushunadigan** va dars oxirida o'zi qila oladigan materiallar. Sifat o'lchovi — soddalik va to'g'rilik, hajm emas.

Barcha o'quvchiga ko'rinadigan matn — **o'zbek tilida (lotin)**. Format qoidalari `CLAUDE.md` da; bu skill *qanday tayyorlash* haqida.

## 0. Qaysi dars?

- Argument berilgan bo'lsa (masalan `5` yoki `dars-05`) — o'sha dars.
- Aks holda: eng katta `dars-NN` + 1. `dars-24` bor bo'lsa — kurs tugagan, to'xtang.
- `00-kurs-rejasi.md` dan shu darsning qatorini oling: mavzu, asosiy tushunchalar, amaliyot g'oyasi. Oldingi darslar qatorlari = o'quvchi **biladigan** narsalar. Keyingi dars qatori = oxirgi kartadagi "Keyingi dars".
- Oxirgi 2 darsning `gamma-prezentatsiya.md` va config'larini o'qing: uslub, chuqurlik, takrorlash uchun nima o'tilganini bilish uchun.

## 1. Tadqiqot (yozishdan OLDIN)

Mavzuni xotiradan emas, manbalardan tekshirib oling. 10–15 daqiqa yetarli.

1. **Rasmiy ma'lumot** — MDN (developer.mozilla.org) dagi tegishli sahifa(lar): aniq xatti-harakat, chekka holatlar.
2. **O'qitish tajribasi** — javascript.info'ning shu boblari: qanday tartibda tushuntirilgani, qaysi misollar ishlatilgani.
3. **Yangi boshlovchilar xatolari** — qidiring: `<mavzu> common beginner mistakes javascript`, `<mavzu> misconceptions students`. 3–5 ta haqiqiy, tez-tez uchraydigan xatoni tanlang.
4. **O'xshatishlar** — qidiring: `explain <mavzu> to kids analogy`. Keyin ularni **o'zbek hayotiga** moslang (bozor, maktab, oila, futbol, avtobus, choyxona, telefon, o'yin).
5. **Tekshirish** — prezentatsiyaga kiradigan har bir kod misolini `node -e` bilan ishga tushirib, izohdagi natija haqiqatan shunday ekanini tasdiqlang. Brauzerga xos narsalar (`prompt`, `alert`, DOM) uchun — MDN bo'yicha.

Natijani `dars-NN/tadqiqot.md` ga yozing (qisqa, 1 sahifa):
- Manbalar (URL ro'yxati)
- Asosiy faktlar (5–8 ta punkt)
- Tanlangan xatolar va ular nega yuz beradi
- Tanlangan o'xshatishlar (2–3 ta)
- Ataylab kiritilMAGAN narsalar va nega (masalan "`switch` ning fall-through'i — 5-darsga qoldirildi")

Manbalardan matn ko'chirmang — o'z so'zlaringiz bilan qayta yozing.

## 2. Feynman rejimi

Har bir materialni yozishdan oldin o'zingizga shu ko'rsatmani bering (`{topic}` — dars mavzusi, `{something}` — material turi):

> You're a Feynman of {topic}. You're very good at explaining things in simple manner. Let's create {something}.

Masalan: *"You're a Feynman of JavaScript loops. You're very good at explaining things in simple manner. Let's create a 22-card presentation for 13-year-olds."* — keyin amaliyot uchun, keyin uyga vazifa uchun alohida.

Feynman qoidalari:
- **Avval "nega", keyin "qanday".** Har yangi tushuncha hayotiy muammodan boshlanadi: "Agar buni bilmasak, nima qiyin bo'lardi?"
- **Aniq → umumiy.** Avval bitta konkret misol, keyin qoida. Qoida misoldan oldin kelmaydi.
- **Bitta karta — bitta g'oya.** Kod misoli ≤ 8 qator. Har kod qatori yonida `// natija` izohi.
- **Jargon taqiqlangan, agar tushuntirilmagan bo'lsa.** Yangi atama birinchi marta kelganda — oddiy so'z bilan tarjima + o'xshatish.
- **O'xshatish majburiy:** har bir asosiy tushunchaga bittadan. O'xshatish chegarasini ham ayting ("lekin quti o'xshatishi bu yerda ishlamaydi, chunki...").
- **Qisqa jumlalar.** Bir jumlada bitta fikr.
- **Xatolar — darsning bir qismi.** Har mavzuda "nima noto'g'ri ketadi" kartasi: xato kod → konsoldagi xabar → nima uchun → to'g'risi.

**Feynman testi** (yozib bo'lgach, har kartani tekshiring): "12 yoshli bola buni o'qib, o'z so'zlari bilan do'stiga tushuntirib bera oladimi?" Yo'q bo'lsa — soddalashtiring yoki ikkiga bo'ling.

## 3. Materiallar

Format, fayl nomlari, `storageKey`, config tuzilmasi — `CLAUDE.md` va oldingi darslar config'lari bo'yicha, aynan.

### Prezentatsiya — `dars-NN/gamma-prezentatsiya.md`
20–25 karta, `---` bilan ajratilgan. Tuzilma: sarlavha → bugungi reja → takrorlash (oldingi dars kodi bilan) → hayotiy muammo/o'xshatish → yangi mavzu (har tushuncha: misol → qoida → o'xshatish) → tez-tez uchraydigan xatolar → mini-savollar (javoblari bilan) → "Amaliyot vaqti!" → xulosa → "Uyga vazifa" + keyingi dars.
- Havolalar: `https://bekjon-me.github.io/raqamli-avlod-js/dars-NN/amaliyot.html` va `.../uyga-vazifa.html`.
- Emoji'ni inline kod oldidan qo'ymang (Gamma matnni kesib yuboradi).

### Amaliyot — `dars-NN/amaliyot.config.js`
8–10 masala, oddiydan murakkabga, oxirgisi bonus. Birinchi 2–3 tasi "nusxa ko'chir va biroz o'zgartir" darajasida — hamma muvaffaqiyat his qilsin. Har masalada: aniq shart (kutilgan natija misoli bilan), `hint` (yechimni bermaydi, yo'nalish beradi), `solution`. Masalalar hayotiy: do'kon, baho, o'yin, ob-havo, avtobus chiptasi.

### Uyga vazifa — `dars-NN/uyga-vazifa.config.js`
10 test savoli (to'g'ri javob o'rni har xil; noto'g'ri variantlar — tadqiqotdagi haqiqiy xatolardan) + 5–6 kod masalasi, yechimsiz. Kamida bitta "xatoni top va tuzat" masalasi.

### `check` qoidalari
- Natijani tekshiring (konsol chiqishi, o'zgaruvchi qiymati), kod matnini emas: boshqacha to'g'ri yechim ham o'tsin.
- Xato xabari o'quvchiga nima yetishmayotganini aytsin ("3 qator kutilgan edi, 2 ta chiqdi").

## 4. Tekshirish

Vaqtinchalik Node skript (commit qilinmaydi): har masala uchun `solution` ni engine kabi ishga tushirib (konsolni ushlash + o'zgaruvchi probe'lari) `check()` o'tishini, bo'sh boshlang'ich kod esa o'tmasligini tasdiqlang. Hamma config parse bo'lishi kerak. Hammasi yashil bo'lmaguncha tuzating.

Keyin oxirgi o'qish: prezentatsiyani boshidan oxirigacha Feynman testi bilan o'qing; rejada keyingi darslarga tegishli tushuncha ishlatilmaganini tekshiring.

## 5. Gamma prezentatsiyasi (API)

Kalit: `$GAMMA_API_KEY` (bulutda muhit o'zgaruvchisi; lokal ishda — `.env` dan, ekranga chiqarmasdan o'qing). Kalitni hech qachon chop etmang, faylga yozmang, commit qilmang.
**Faqat `curl` bilan** so'rov yuboring — Python urllib'ni Cloudflare bloklaydi (403/1010). JSON tanani python bilan repo tashqarisidagi vaqtinchalik faylga yozib, `curl --data @fayl` qiling.

1. `POST https://public-api.gamma.app/v1.0/generations`, sarlavhalar `X-API-KEY`, `Content-Type: application/json`, tana:
   `{"inputText": <gamma-prezentatsiya.md>, "title": "<N>-dars: <mavzu>", "textMode": "preserve", "format": "presentation", "cardSplit": "inputTextBreaks", "themeId": "default-dark", "textOptions": {"language": "uz"}, "imageOptions": {"source": "aiGenerated"}, "cardOptions": {"dimensions": "16x9"}, "sharingOptions": {"externalAccess": "view"}}`
   201 + `generationId` = muvaffaqiyat. `themeId` rad etilsa — bir marta usiz.
2. `GET .../v1.0/generations/{generationId}` ni har 5 s da `completed`/`failed` bo'lguncha so'rang (odatda 2–3 daqiqa, ~8 daqiqada to'xtang; foreground'da 110 s dan qisqa bo'laklarda). `gammaUrl` → `dars-NN/gamma-url.txt`.
3. Bir ishga tushirishda **faqat bir marta** generatsiya (kredit sarflanadi, ~90 ta). Muvaffaqiyatsiz bo'lsa davom eting, havola sifatida `https://github.com/bekjon-me/raqamli-avlod-js/blob/main/dars-NN/gamma-prezentatsiya.md` ni ishlating va xatoni hisobotga yozing (status + xabar).

## 6. Chiqarish

1. `python3 build.py`
2. `index.html` ro'yxatiga yangi dars qatorini `CLAUDE.md` dagi formatda qo'shing (o'sish tartibida).
3. Faqat `dars-NN/` va `index.html` ni commit qiling: `NN-dars materiallari: <mavzu>`. `main` ga push (rad etilsa — `pull --rebase`, keyin push).

## 7. Hisobot (o'zbekcha, qisqa)

Dars raqami va mavzusi · kartalar/masalalar/savollar soni · tadqiqotda tanlangan 2–3 o'xshatish va asosiy xatolar · Gamma havolasi va sarflangan/qolgan kredit · ikkita GitHub Pages havolasi · o'qituvchi e'tibor berishi kerak bo'lgan narsalar.
