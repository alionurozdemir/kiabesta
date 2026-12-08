# 1994 Kia Besta 2.2 Dizel (Mazda R2) — Türkçe Acil Durum & Bakım Rehberi

Türkiye'deki Kia Besta 2.2 Dizel (Mazda R2 / E2200) kullanıcıları için hazırlanmış açık Türkçe yol kenarı teşhis, parça kodu ve bakım rehberi.

## İçerik Nasıl Güncellenir?
Tasarım koduna dokunmadan sadece `src/data/` altındaki dosyaları düzenlemeniz yeterlidir:
- `src/data/arizalar.ts` — 12 arıza senaryosu, teşhis, parça kodları ve çözüm adımları
- `src/data/bagaj-listesi.ts` — Yedek parça ve modüler takım çantası kontrol listesi
- `src/data/teknik-veriler.ts` — Yağ, filtre, kayış, lastik PSI ve ön düzen (rot) değerleri
- `src/data/kullanici-notlari.ts` — Saha notları (yeni not eklemek için listeye 1 kayıt ekleyin)

## Geliştirme
```bash
npm install
npm run dev
npm run build
```
