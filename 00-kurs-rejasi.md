# JavaScript kursi — 2 oylik reja (24 dars)

**Format:** haftasiga 3 dars × 90 daqiqa (2 akademik soat) → 8 hafta, 48 soat.
**Talab:** o'quvchilar HTML va CSS asoslarini biladi.
**Natija:** kurs oxirida har bir o'quvchi DOM, hodisalar, localStorage va API bilan ishlaydigan o'z veb-ilovasini yaratadi va himoya qiladi.

**Har bir dars tuzilmasi (90 daq):**
| Vaqt | Qism |
|---|---|
| 0–10 | Takrorlash: oldingi uyga vazifa tahlili |
| 10–40 | Yangi mavzu (Gamma prezentatsiya + jonli kod) |
| 40–80 | Amaliy mashg'ulot (artifact: interaktiv laboratoriya) |
| 80–90 | Xulosa, mini-savollar, uyga vazifa berish |

---

## 1-OY — JavaScript asoslari (til sintaksisi)

### 1-hafta. Tanishuv va o'zgaruvchilar
| № | Mavzu | Asosiy tushunchalar | Amaliyot |
|---|---|---|---|
| 1 | **JavaScript bilan tanishuv** | JS nima, qayerda ishlaydi, brauzer konsoli, `console.log`, izohlar, `let`/`const`, xatolarni o'qish | Konsolda birinchi dasturlar, "O'zim haqimda" |
| 2 | Ma'lumot turlari | `string`, `number`, `boolean`, `null`, `undefined`, `typeof`, turlarni o'zgartirish (`Number()`, `String()`), `NaN` | "Turini top" o'yini |
| 3 | Operatorlar va matn bilan ishlash | `+ - * / % **`, `+=`, `++`, template literal `` `${}` ``, `prompt`/`alert`, HTMLga `<script>` ulash | Chek kalkulyatori |

### 2-hafta. Shartlar
| № | Mavzu | Asosiy tushunchalar | Amaliyot |
|---|---|---|---|
| 4 | Taqqoslash va `if/else` | `> < >= <= === !==`, `==` va `===` farqi, `if / else if / else` | Baho hisoblagich |
| 5 | Mantiqiy operatorlar | `&& || !`, truthy/falsy, ternary `? :`, `switch` | Hafta kuni / fasl aniqlovchi |
| 6 | **Mini-loyiha №1** | 1–5 darslarni takrorlash | "Kino chiptasi kassasi" (yosh, narx, chegirma) + 10 savollik test |

### 3-hafta. Sikllar va funksiyalar
| № | Mavzu | Asosiy tushunchalar | Amaliyot |
|---|---|---|---|
| 7 | Sikllar: `for`, `while` | Takrorlash, hisoblagich, cheksiz sikl xavfi | Ko'paytirish jadvali |
| 8 | Sikllar chuqurroq | `break`, `continue`, ichma-ich sikllar, `do...while` | Yulduzcha piramidasi, FizzBuzz |
| 9 | Funksiyalar | E'lon qilish, parametr, argument, `return` | `toRadius`, `isEven` va h.k. funksiyalar |

### 4-hafta. Funksiyalar va massivlar
| № | Mavzu | Asosiy tushunchalar | Amaliyot |
|---|---|---|---|
| 10 | Arrow funksiyalar va scope | `=>`, global/lokal o'zgaruvchi, default parametr | Funksiyalarni arrowga o'girish |
| 11 | Massivlar asoslari | Indeks, `length`, `push/pop/shift/unshift`, `includes`, `indexOf`, massiv + sikl | Xarid ro'yxati |
| 12 | **Nazorat ishi №1 + Mini-loyiha №2** | 1–11 darslar | "Sonni top" o'yini (Math.random, sikl, shart) |

---

## 2-OY — Brauzerda JavaScript (DOM va amaliy loyihalar)

### 5-hafta. Massiv metodlari va obyektlar
| № | Mavzu | Asosiy tushunchalar | Amaliyot |
|---|---|---|---|
| 13 | Massiv metodlari | `forEach`, `map`, `filter`, `find`, `reduce` (tanishuv) | O'quvchilar baholari statistikasi |
| 14 | Obyektlar | Kalit-qiymat, nuqta/qavs orqali murojaat, metodlar, `Object.keys` | "Talaba kartochkasi" |
| 15 | Obyektlar massivi va string metodlari | `[{}, {}]`, `toUpperCase`, `split`, `slice`, `trim`, `includes` | Mahsulotlar katalogi qidiruvi |

### 6-hafta. DOM va hodisalar
| № | Mavzu | Asosiy tushunchalar | Amaliyot |
|---|---|---|---|
| 16 | DOM bilan tanishuv | `document`, `querySelector`, `textContent`, `innerHTML`, `style` | Sahifa matnini JS bilan o'zgartirish |
| 17 | Hodisalar (events) | `addEventListener`, `click`, `input`, `keydown`, `event.target` | Hisoblagich (+/−), rang almashtirgich |
| 18 | Element yaratish va `classList` | `createElement`, `append`, `remove`, `classList.toggle` | **To-do list** (1-qism) |

### 7-hafta. Formalar, saqlash, vaqt
| № | Mavzu | Asosiy tushunchalar | Amaliyot |
|---|---|---|---|
| 19 | Formalar va validatsiya | `submit`, `preventDefault`, `value`, xato xabarlari | Ro'yxatdan o'tish formasi |
| 20 | localStorage va JSON | `setItem/getItem`, `JSON.stringify/parse` | To-do list (2-qism): saqlanadigan |
| 21 | Taymerlar | `setTimeout`, `setInterval`, `clearInterval`, `Date` | Sekundomer / raqamli soat |

### 8-hafta. Asinxronlik va yakuniy loyiha
| № | Mavzu | Asosiy tushunchalar | Amaliyot |
|---|---|---|---|
| 22 | Asinxron JS | Promise, `fetch`, `async/await`, `try/catch` | Tasodifiy hazil / rasm API |
| 23 | API bilan loyiha | JSON bilan ishlash, yuklanish holati, xatolar | Ob-havo ilovasi |
| 24 | **Yakuniy loyiha himoyasi + imtihon** | Taqdimot, kod tushuntirish | Mavzu tanlovi: Quiz ilova, Kalkulyator, To-do, Ob-havo, Xotira o'yini |

---

## Baholash
| Qism | Ulush |
|---|---|
| Uyga vazifalar (har darsdan keyin, artifactdagi avtomatik tekshiruv natijasi) | 30% |
| Darsdagi amaliyot va faollik | 20% |
| Nazorat ishi №1 (12-dars) + mini-loyihalar | 20% |
| Yakuniy loyiha (24-dars) | 30% |

## Har bir dars uchun tayyorlanadigan materiallar
1. `gamma-prezentatsiya.md` — Gamma'ga "Paste in text" orqali import qilinadigan matn
2. `amaliyot.html` — darsda bajariladigan interaktiv laboratoriya (avtomatik tekshiruv bilan)
3. `uyga-vazifa.html` — test + masalalar, natijani nusxalab o'qituvchiga yuborish
