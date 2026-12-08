import { ARIZALAR } from "./arizalar";
import { DIY_LESSONS } from "./kendin-yap";
import { MUADIL_PARCALAR } from "./muadil-parcalar";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://kiabesta.vercel.app";

export const SITE_NAME = "1994 Kia Besta 2.2 Dizel — Türkçe Acil Durum & Bakım Rehberi";
export const SITE_SHORT_NAME = "Kia Besta 2.2 Rehber";
export const SITE_OG_NAME = "Kia Besta 2.2 Türkçe Rehber";
export const PDF_HREF = "/Kia_Besta_1994_Acil_Durum_El_Kitapcigi_A5.pdf";

export const DEFAULT_OG_IMAGE = {
  url: "/images/cover_besta_illustration.png",
  width: 1115,
  height: 643,
  alt: "1994 Kia Besta 2.2 Dizel teknik çizimi",
} as const;

export const BOOKLET_PAGES = 20;

export const BOOKLET_PAGE_MAP = {
  cover: 1,
  arizalarStart: 2,
  arizalarEnd: 13,
  bagajParcalar: 14,
  bagajTakim: 15,
  muadilStart: 16,
  muadilEnd: 17,
  kendinYap: 18,
  notlarTeshis: 19,
  teknikKart: 20,
} as const;

export const VEHICLE_SPECS = [
  { label: "MOTOR", value: "Mazda R2 • 2.2 Dizel (2184 cc)" },
  { label: "ÇEKİŞ", value: "Arkadan İtişli (RWD)" },
  { label: "ELEKTRİK", value: "12V • 90–100 Ah Akü" },
  {
    label: "KAPSAM",
    value: `${ARIZALAR.length} Arıza • ${MUADIL_PARCALAR.length} Parça • ${DIY_LESSONS.length} Kendin Yap`,
  },
] as const;

export const HOMEPAGE_FAQS = [
  {
    q: "1994 Kia Besta 2.2 dizel hangi motoru kullanıyor?",
    a: "1994 model Kia Besta 2.2 dizel, Mazda E2200 ve Bongo ile ortak olan `2184 cc` hacimli, 4 silindirli, 8 supaplı atmosferik **Mazda R2** dizel motoru kullanır. Yedek parça alırken Kia Besta 2.2 veya Mazda E2200 R2 kodlarıyla arama yapabilirsiniz.",
  },
  {
    q: "Kia Besta 2.2 dizel hararet yapınca radyatör havası nasıl alınır?",
    a: "Motor tamamen soğuduktan sonra aracı hafif yokuşta burnu yukarı gelecek şekilde (el freni çekili ve takozlu) park edin. Radyatör kapağı motordan yüksekte kaldığı için su hortumlarındaki hava yukarı kolayca çıkar. Ön ve arka kaloriferi en sıcağa açıp üst radyatör hortumunu elinizle sıkarak kabarcık bitene kadar su ekleyin ve mutlaka `0.9 Bar` kapak kullanın.",
  },
  {
    q: "Kia Besta 2.2 dizel doğru yağ filtresi ve termostat kodu nedir?",
    a: [
      "**Yağ Filtresi (65 mm standart kütük):** `MANN W 811/80`, `Filtron OP 617` veya `Mahle OC 205` (eski `MANN W 920/41` üretimden kalktı).",
      "**Yağ Filtresi (98 mm geniş flanş / ikinci bypass):** `MANN W 1114/80` veya `Filtron OP 589`.",
      "**Uymayan yağ filtreleri:** !!`MANN W 814/80`!! (`92 mm` uzun), !!`MANN W 920/45`!! (`M22 × 1.5`) ve Hyundai H100 / Pregio `M26 × 1.5` filtreler R2 kütüğüne uymaz.",
      "**Termostat:** Mutlaka `88°C` çift kapaklı (alt bypasslı) `Tama WW54EM-88A` (OEM `0K710-15-171`) olmalıdır; tek kapaklı `W54-82` veya `52 mm` termostat takılmamalıdır.",
    ].join("\n"),
  },
  {
    q: "Kia Besta 2.2 dizel mazot bittiğinde veya hava yaptığında nasıl çalıştırılır?",
    a: "Mazot filtresi kütüğündeki `10/12 mm` hava alma vidasını hafifçe gevşetip üstteki el pompasına kabarcıksız temiz mazot gelene kadar basın ve vidayı sıkın. Motor hâlâ çalışmıyorsa `17 mm` açık ağız anahtarla enjektör boru somunlarını yarım tur gevşetip bezle sarın, kısa marşla köpüksüz mazot gelince somunları sıkıp çalıştırın.",
  },
  {
    q: "Kia Besta 2.2 dizel kaç litre motor yağı alır ve lastik basıncı kaç PSI olmalı?",
    a: "Mazda R2 motor filtre dahil `5.8 – 6.5 L` `15W-40` (`API CF-4/CI-4`) dizel motor yağı alır; son seviye yağ çubuğundan teyit edilir. Standart `185R14C (8PR)` ticari lastiklerde soğuk basınç boş/normal yükte Ön `50–51 PSI` / Arka `50–58 PSI`, tam yüklü iken Ön `54–58 PSI` / Arka `60 PSI` önerilir.",
  },
] as const;
