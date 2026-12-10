# AI Vocabulary Master

Ingliz tili lug'atini o'rganish uchun ilova (PWA). Telefonga oddiy ilova kabi o'rnatiladi va internetsiz ham ochiladi.

## Ichidagi kontent

- **Writing · 30 Days** (pastki menyudagi Writing bo‘limi): *Record Writing 4.0* kitobidan 30 kun.
  Har kunda Task 1.1, Task 1.2, Part 2 savoli + namunaviy javob, 647 ta so'z (o'zbekcha tarjima bilan).
- Har kun: **Savollar** · **So'zlar** (🔊 talaffuz) · **Kartochkalar** · **Test** (80%+ → kun bajarildi).
- Streak, XP va yodlangan so'zlar telefon xotirasida saqlanadi.

## Fayllar

| Fayl | Vazifasi |
|---|---|
| `index.html` | Butun ilova (Home va Learning Tools ekranlari) |
| `manifest.webmanifest` | Ilova nomi, rangi va ikonkalari |
| `sw.js` | Service worker (offline ishlash) |
| `icon-192.png`, `icon-512.png` | Oddiy ikonkalar |
| `icon-maskable-512.png` | Android uchun yumaloq ikonka |
| `apple-touch-icon.png` | iPhone uchun ikonka |
| `_headers` | Netlify va Cloudflare Pages uchun sozlama (GitHub Pages e'tibor bermaydi) |

## GitHub Pages'ga qo'yish

1. Hamma fayllarni repo'ning asosiy papkasiga yuklang.
2. **Settings → Pages → Source:** `Deploy from a branch`
3. **Branch:** `main` va `/ (root)` → **Save**
4. 1-2 daqiqadan keyin sayt `https://USERNAME.github.io/REPO_NOMI/` manzilida ochiladi.

## Telefonga o'rnatish

- **Android (Chrome):** ⋮ menyu → **Install app** yoki **Add to Home screen**
- **iPhone (Safari):** Ulashish tugmasi → **Add to Home Screen**

## Yangilash

`index.html` ni o'zgartirgach, `sw.js` ichidagi `CACHE` nomini oshiring (`vocab-master-v1` → `vocab-master-v2`). Shunda telefondagi eski nusxa yangilanadi.

## Qo‘shimcha fayllar

- `speaking.html`: Speaking Club (1–6-kunlar)
- `studio.js`: Login, Studio, Profile, Battle, Gemini
- `dictation.js` + `dictation-data.js`: Dictation va Shadowing (Part 1–6, har birida 25 mashq)
- `essay.js` + `essay-data.js`: Essay Bank (Simon Corcoran, 24 mavzu, g‘oyalar + o‘zbekcha tarjima)
- `profile.js`: Profil (umumiy %, faollik, boshqaruv paneli)
- `pron.js` + `pron-data.js`: Pronunciation Lab (mikrofon bilan talaffuzni tekshirish)

- `library.js`: Library (kitob qo‘shish, ochish, tahrirlash)
- `book-data.js`: Multi-Level Speaking 4.0 kitobi, 30 test (Pronunciation Lab)
- `movies.js`: Movie Clips (YouTube/fayl, British/American, subtitr)
- `manager.js`: Mening mashqlarim (Articles, Dictation, Writing)
