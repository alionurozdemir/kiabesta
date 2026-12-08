# 1994 Kia Besta 2.2 Dizel (Mazda R2) — Türkçe Acil Durum & Bakım Rehberi

Türkiye'deki Kia Besta 2.2 Dizel (Mazda R2 / E2200) kullanıcıları için hazırlanmış açık Türkçe yol kenarı teşhis, parça kodu ve bakım rehberi.

## İçerik Nasıl Güncellenir?
Tasarım koduna dokunmadan sadece `src/data/` altındaki dosyaları düzenlemeniz yeterlidir:
- `src/data/arizalar.ts` — 12 arıza senaryosu, teşhis, parça kodları ve çözüm adımları
- `src/data/teshis-akisi.ts` — 3 soruda arıza bul karar ağacı (12 arızaya doğrudan yönlendirme)
- `src/data/muadil-parcalar.ts` — 1994 Kia Besta (Mazda R2) 23 kalem muadil parça, donör araç ve yanlış parça uyarı tablosu
- `src/data/bagaj-listesi.ts` — Yolda bırakmayacak 10 kritik yedek parça (poster & kodlar) ve modüler takım çantası kontrol listesi
- `src/data/kendin-yap.ts` — Ustadan bir kere öğrenip kendin yapabileceğin 13 temel beceri, bakım aralıkları ve video çekim soruları
- `src/data/teknik-veriler.ts` — Yağ, filtre, kayış, lastik PSI ve ön düzen (rot) değerleri
- `src/data/kullanici-notlari.ts` — Saha notları (yeni not eklemek için listeye 1 kayıt ekleyin)

## Geliştirme
```bash
npm install
npm run dev
npm run build
```
