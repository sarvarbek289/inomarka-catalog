# INOMARKA avtomobillar katalogi

`inomarka.hay` uchun React, Vite va Tailwind CSS asosidagi statik katalog. Standart til o‘zbekcha. Rus va ingliz tillari ham mavjud.

## Ishga tushirish

Node.js 20 yoki 22+ va npm kerak. Buyruqlarni `inomarka` papkasidan bajaring.

```sh
npm install
npm run dev
```

Terminalda ko‘rsatilgan lokal manzilni brauzerda oching. Yig‘ilgan saytni tekshirish uchun quyidagi buyruqlardan foydalaning.

```sh
npm run build
npm run preview
```

Statik hostingga `dist/` papkasining tarkibini joylang.

## Avtomobil qo‘shish

1. Avtomobil rasmini `public/images/cars/` papkasiga joylang. Masalan, `car-004.webp`.
2. `src/data/cars.json` massiviga yangi obyekt qo‘shing. Har bir avtomobilga takrorlanmaydigan `id` bering.
3. `image` maydoniga `/images/cars/car-004.webp` manzilini yozing va mavjud bo‘lsa, `videoUrl` maydoniga shu avtomobilning to‘liq video havolasini kiriting.

| Maydon | Qiymat |
| --- | --- |
| `id` | Takrorlanmaydigan identifikator. Masalan, `car-004`. |
| `brand`, `model` | Marka va model nomi. Qidiruv shu qiymatlar bo‘yicha ishlaydi. |
| `year` | Ishlab chiqarilgan yil, butun son. |
| `mileage` | Kilometrdagi yurgan masofa, butun son. |
| `color`, `fuel`, `gearbox`, `bodyType` | Rang, yoqilg‘i, uzatma va kuzov turi. Qiymatlar JSON’da bir marta saqlanadi. |
| `engineVolume` | Dvigatel hajmi, litrda va nuqtali matn sifatida. Masalan, `"2.0"`. |
| `image` | Lokal rasm yo‘li yoki to‘liq rasm URL’i. Bo‘sh yoki yuklanmaydigan rasm uchun xabar chiqadi. |
| `videoUrl` | To‘liq video URL’i. Video bo‘lmasa bo‘sh satr qoldiring. |

Katalogdagi uchta avtomobil va ularning tasvirlari namuna. Kia va Hyundai tugmalari ishlab chiqaruvchilarning modelga oid [Kia](https://www.kiamedia.com/us/es/media/videos/16338/kia-k5-unveil) va [Hyundai](https://www.youtube.com/watch?v=Ug0A5fVY1pA) videolariga olib boradi. Saytni savdoda ishlatishdan oldin namunalarni haqiqiy e’lonlar, rasmlar va video manzillari bilan almashtiring.

## Aloqa manzillari

`src/config/contacts.js` ichida Instagram va Telegram manzillarini tahrirlang. Kartalardagi aloqa tugmasi Instagram’ni yangi tabda ochadi. `REPLACE_WITH_TELEGRAM` o‘rniga Telegram foydalanuvchi nomini yozganingizda, footer’dagi Telegram havolasi faollashadi.

## Tarjimalar

`src/i18n/uz.json`, `ru.json` va `en.json` fayllari interfeys matnlari hamda xususiyatlar nomlarini saqlaydi. Yangi rang yoki boshqa turdagi qiymat tarjimasini har bir fayldagi `values` bo‘limiga qo‘shing. Til tanlovi brauzerda saqlanadi.
