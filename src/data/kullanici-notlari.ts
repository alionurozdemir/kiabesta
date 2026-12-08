export interface SahaNotu {
  id: string;
  date: string;
  tag: string;
  title: string;
  body: string;
}

/**
 * SAHADAN NOTLAR & KONTROL TAVSİYELERİ
 * -------------------------------------------------------------------
 * İleride yeni bir not eklemek için bu listeye yeni bir obje eklemeniz
 * ve GitHub'a göndermeniz yeterlidir — Vercel siteyi ~30 saniyede günceller.
 */
export const SAHA_NOTLARI: SahaNotu[] = [
  {
    id: "not-1",
    date: "Araç Teyit Notu",
    tag: "YAĞ FİLTRESİ",
    title: "Yağ filtresi almadan önce mevcut filtrenin conta çapına bak",
    body: "1994 Kia Besta 2.2 (Mazda R2) bloklarının bazılarında standart `65 mm` contalı yağ filtresi (`MANN W 811/80` / `Filtron OP 617` / `Mahle OC 205` — eski `MANN W 920/41` üretimden kalktı), bazılarında ise geniş `98 mm` flanşlı / ikinci bypass filtresi (`MANN W 1114/80` / `Filtron OP 589`) bulunur. Sanayide sıkça önerilen `MANN W 814/80` (`92 mm` uzun), `MANN W 920/45` (`M22×1.5`) ve Hyundai H100 / Pregio `M26×1.5` filtreler Mazda R2 kütüğüne uymaz.",
  },
  {
    id: "not-2",
    date: "Araç Teyit Notu",
    tag: "VANTİLATÖR KAYIŞI",
    title: "Yedek kayış alırken araç üstündeki kodu ve kasnak sayısını kontrol et",
    body: "En yaygın ölçü `AVX13x1125` olmakla birlikte bazı 1994 revizyonlarında `AVX13x1075` veya çift kayışlı kasnak çıkabiliyor. Bagaja yedek atmadan önce koltuk altından mevcut kayışın üstündeki yazıyı okuyup aynı boydan al.",
  },
  {
    id: "not-3",
    date: "Araç Teyit Notu",
    tag: "SİGORTA KUTUSU",
    title: "Kendi sigorta kapağının fotoğrafını çekip telefona kaydet",
    body: "30 yıllık araçlarda sigorta kutusu kapak yazıları silinmiş veya önceki sahipleri tarafından ek sigorta çekilmiş olabiliyor. Güneşli bir günde sigorta kapağının net fotoğrafını çekip torpidodaki kitapçığın arasına iliştirmen gece çok zaman kazandırır.",
  },
  {
    id: "not-4",
    date: "Araç Teyit Notu",
    tag: "TERMOSTAT",
    title: "Yazın hararet yapmasın diye termostatı söktürme",
    body: "Mazda R2 çift kapaklı termostat kullanır. Termostat sökülürse alt bypass kanalı açık kalır, soğutma suyu radyatör yerine motor bloğu içinde kısa devre yapar ve özellikle rampada hararet daha da hızlı yükselir. Her zaman doğru `Tama WW54EM-88A` termostatı kullan.",
  },
];
