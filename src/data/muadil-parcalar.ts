export type PartCategoryKey =
  | "filtre"
  | "sogutma"
  | "kayis-triger"
  | "yakit-elektrik"
  | "aktarma"
  | "fren";

export type FitmentStatus = "birebir" | "teyitli";

export interface OemCode {
  maker: string;
  code: string;
  note?: string;
}

export interface EquivalentCode {
  brand: string;
  code: string;
  note?: string;
}

export interface MuadilParca {
  id: string;
  name: string;
  shortSpec: string;
  category: PartCategoryKey;
  fitment: FitmentStatus;
  oemCodes: OemCode[];
  equivalents: EquivalentCode[];
  donors: string[];
  specs: string;
  checkNote: string;
  trapWarning?: string;
  relatedArizaSlug?: string;
}

export const PART_CATEGORY_META: Record<
  PartCategoryKey,
  {
    label: string;
    shortLabel: string;
    dotClass: string;
    pillClass: string;
  }
> = {
  filtre: {
    label: "Filtreler",
    shortLabel: "Filtre",
    dotClass: "bg-[#D97706]",
    pillClass: "border-[#FDE68A] bg-[#FFFBEB] text-[#92400E]",
  },
  sogutma: {
    label: "Soğutma Sistemi",
    shortLabel: "Soğutma",
    dotClass: "bg-[#DC2626]",
    pillClass: "border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]",
  },
  "kayis-triger": {
    label: "Kayış & Triger",
    shortLabel: "Kayış / Triger",
    dotClass: "bg-[#16C0A4]",
    pillClass: "border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]",
  },
  "yakit-elektrik": {
    label: "Yakıt & Elektrik",
    shortLabel: "Yakıt / Elektrik",
    dotClass: "bg-[#6647F0]",
    pillClass: "border-[#DDD6FE] bg-[#F3F0FF] text-[#6647F0]",
  },
  aktarma: {
    label: "Debriyaj & Aktarma",
    shortLabel: "Aktarma",
    dotClass: "bg-[#0091FF]",
    pillClass: "border-[#BAE6FD] bg-[#EFF8FF] text-[#0369A1]",
  },
  fren: {
    label: "Fren Sistemi",
    shortLabel: "Fren",
    dotClass: "bg-[#00C07A]",
    pillClass: "border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]",
  },
};

export const PART_CATEGORY_ORDER: PartCategoryKey[] = [
  "filtre",
  "sogutma",
  "kayis-triger",
  "yakit-elektrik",
  "aktarma",
  "fren",
];

export const FITMENT_META: Record<
  FitmentStatus,
  {
    label: string;
    shortLabel: string;
    dotClass: string;
    pillClass: string;
    description: string;
  }
> = {
  birebir: {
    label: "Birebir Uyumlu",
    shortLabel: "Birebir",
    dotClass: "bg-[#00C07A]",
    pillClass: "border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]",
    description:
      "1994 Kia Besta 2.2 Dizel (Mazda R2) için ölçü ve bağlantı noktalarıyla doğrudan uyar.",
  },
  teyitli: {
    label: "Ölçü / Şase Teyitli",
    shortLabel: "Teyitli",
    dotClass: "bg-[#D97706]",
    pillClass: "border-[#FDE68A] bg-[#FFFBEB] text-[#92400E]",
    description:
      "1994 geçiş serisi, farklı kütük veya kaliper tipi bulunur — eski parça ile ölçerek al.",
  },
};

/**
 * 1994 Kia Besta 2.2 Dizel (Mazda R2 2184 cc SOHC 8V RWD)
 * Canlı katalog ve teknik ölçü teyitli muadil parça tablosu.
 */
export const MUADIL_PARCALAR: MuadilParca[] = [
  {
    id: "yag-filtresi-standart-65mm",
    name: "Yağ Filtresi — Standart Flanş (65 mm Conta)",
    shortSpec: "M20 × 1.5 • Ø 80–83 × 75 mm • Conta 65 mm",
    category: "filtre",
    fitment: "teyitli",
    oemCodes: [
      { maker: "Kia", code: "0RF03-23-802" },
      { maker: "Kia", code: "0RF03-23-802A" },
      { maker: "Mazda", code: "RFY2-14-302" },
      { maker: "Mazda", code: "RF01-23-802A" },
    ],
    equivalents: [
      { brand: "MANN", code: "W 811/80" },
      { brand: "Filtron", code: "OP 617" },
      { brand: "Mahle", code: "OC 205" },
      { brand: "Bosch", code: "0 451 103 316" },
      { brand: "Blue Print", code: "ADS72101" },
    ],
    donors: [
      "Kia Besta 2.2D (93–03)",
      "Kia Ceres 2.2D / 2.4D",
      "Kia Sportage I 2.0 TD (RF)",
      "Mazda E2200 (SR1/SR2 R2)",
      "Mazda B2200 (UF)",
      "Ford Econovan 2.0D",
    ],
    specs:
      "`M20 × 1.5` diş • Ø `80–83 mm` • Boy `75 mm` • Conta Ø `55–57 / 63–65 mm` • `1.0 Bar` bypass",
    checkNote:
      "Eski filtrenin conta dış çapını ölç (`65 mm` ise bu satır, `98 mm` geniş flanşsa alttaki satır). Eski `MANN W 920/41` üretimden kalkmıştır.",
    trapWarning:
      "`MANN W 814/80` (`92 mm` uzun), `MANN W 920/45` (`M22 × 1.5` diş) ve Hyundai H100 / Pregio `M26 × 1.5` filtreler (`W 930/26`, `OP 632/4`) R2 kütüğüne **uymaz**!",
  },
  {
    id: "yag-filtresi-genis-98mm",
    name: "Yağ Filtresi — Geniş Flanş / İkinci Bypass (98 mm Conta)",
    shortSpec: "M20 × 1.5 • Ø 102 × 82 mm • Conta 98 mm",
    category: "filtre",
    fitment: "teyitli",
    oemCodes: [
      { maker: "Kia", code: "0K710-23-902A" },
      { maker: "Mazda", code: "PN16-14-V61" },
      { maker: "Mazda", code: "8259-23-802" },
    ],
    equivalents: [
      { brand: "MANN", code: "W 1114/80" },
      { brand: "Filtron", code: "OP 589" },
      { brand: "Bosch", code: "0 451 103 270" },
      { brand: "Mahle", code: "OC 239" },
      { brand: "Hengst", code: "H96W" },
      { brand: "Blue Print", code: "ADM52104" },
    ],
    donors: [
      "Kia Besta 2.2D (çift / geniş flanşlı kütük)",
      "Kia Retona",
      "Mazda E2200 (R2 çift filtreli kütük)",
    ],
    specs: "`M20 × 1.5` diş • Ø `102 mm` • Boy `82 mm` • Conta Ø `87 / 98 mm`",
    checkNote:
      "Motor bloğundaki filtre kütüğünde `98 mm` geniş conta oturma yüzeyi (veya ikinci bypass filtresi) varsa bunu kullan.",
    trapWarning:
      "Geniş `98 mm` flanşa `65 mm` contalı filtre (`W 811/80` veya `W 814/80`) takılırsa yüksek yağ basıncında dışarı yağ kaçırır!",
  },
  {
    id: "mazot-filtresi",
    name: "Mazot (Yakıt) Filtresi",
    shortSpec: "M20 × 1.5 üst diş • Ø 93–95 × 94–97 mm",
    category: "filtre",
    fitment: "teyitli",
    oemCodes: [
      { maker: "Mazda", code: "PN47-13-ZA5" },
      { maker: "Mazda", code: "R207-23-570" },
      { maker: "Mazda", code: "S213-23-570" },
      { maker: "Mazda", code: "RF03-23-570" },
    ],
    equivalents: [
      { brand: "Filtron", code: "PP 922" },
      { brand: "MANN", code: "WK 920/3" },
      { brand: "Mahle", code: "KC 59" },
      { brand: "Bosch", code: "1 457 434 452" },
      { brand: "Hengst", code: "H519WK" },
      { brand: "Blue Print", code: "ADM52302" },
      { brand: "Blue Print", code: "ADM52334" },
      { brand: "Japanparts", code: "FC-303S" },
      { brand: "Ashika", code: "30-03-303" },
      { brand: "FIL Filter", code: "ZP 59 F" },
      { brand: "MANN", code: "WK 815 x", note: "ince uzun kütük" },
    ],
    donors: [
      "Mazda E2200 (84–04)",
      "Mazda B2200 (85–99)",
      "Mazda 626 Dizel (82–87)",
      "Isuzu Midi (WK 815 x için)",
    ],
    specs:
      "`M20 × 1.5` üst diş • `PP 922` / `WK 920/3`: Ø `93–95 mm` × Boy `94–97 mm` (conta `62/71 mm`) • `WK 815 x`: Ø `76 mm` × Boy `122 mm` (alt sensör `M22 × 1.5`)",
    checkNote:
      "Sökülen filtrenin gövde çapını (`93 mm` mi, `76 mm` mi) ve alttaki su sensörü / tahliye tapası dişini parçacıda kıyasla.",
    trapWarning:
      "`MANN WK 828` / `WK 828 x` **`3/4-16 UNF`** dişlidir (Toyota Land Cruiser / Hilux) — Besta'nın `M20 × 1.5` kütüğüne **vidalanmaz**!",
    relatedArizaSlug: "mars-basiyor-arac-calismiyor-mazot-hava",
  },
  {
    id: "hava-filtresi",
    name: "Hava Filtresi (Basamaklı Silindirik Kazan)",
    shortSpec: "Dış Ø 216–218 mm • İç Ø 96 mm • Boy 140 mm",
    category: "filtre",
    fitment: "birebir",
    oemCodes: [
      { maker: "Kia", code: "0K790-23-603B" },
      { maker: "Kia", code: "0K790-23-603" },
      { maker: "Kia", code: "0K710-23-610N" },
    ],
    equivalents: [
      { brand: "Blue Print", code: "ADM52227" },
      { brand: "Filtron", code: "AM 412/2" },
      { brand: "Ashika", code: "20-09-983" },
      { brand: "Japanparts", code: "FA-983S" },
      { brand: "Bosch", code: "0 986 AF2 020" },
      { brand: "WIX", code: "WA6083" },
      { brand: "FIL Filter", code: "HP 4171" },
      { brand: "FIL Filter", code: "HP 692" },
      { brand: "BSG", code: "40-135-042" },
    ],
    donors: ["Kia Besta 2.2D (92–05)", "Asia Motors Rocsta 2.2D (93–99)"],
    specs:
      "Basamaklı yuvarlak kartuş • Dış Ø `216–218 mm` (basamak `172–173 mm`) • İç Ø `96 mm` • Boy `139–140 mm`",
    checkNote:
      "Kutu içindeki eski filtrenin dış çapını (`~217 mm`) ve boyunu (`140 mm`) kontrol et.",
    trapWarning:
      "**Mazda E2200 hava filtresi** (`R209-13-Z40`, `Blue Print ADM52233`, `Japanparts FA-313S`, `FIL HP 921 K`) `156 × 76 × 164 mm` ölçüsüyle tamamen farklıdır — motor aynı olsa da Besta hava kazanına **uymaz**!",
  },
  {
    id: "termostat-88c",
    name: "Termostat (88°C Çift Kapaklı / Bypasslı)",
    shortSpec: "88°C • Flanş Ø 54 mm • Alt bypass kapaklı",
    category: "sogutma",
    fitment: "birebir",
    oemCodes: [
      { maker: "Kia", code: "0K710-15-171" },
      { maker: "Mazda", code: "8AG1-15-171A" },
      { maker: "Mazda", code: "8AG1-15-171" },
    ],
    equivalents: [
      { brand: "Tama", code: "WW54EM-88A" },
      { brand: "Vernet", code: "TH5980.88J" },
      { brand: "Gates", code: "TH30788G1" },
      { brand: "Wahler", code: "3468.88D" },
      { brand: "Valeo", code: "820072" },
      { brand: "Kavo Parts", code: "TH-4506" },
      { brand: "Sasic", code: "9000089" },
      { brand: "MotoRad", code: "561-88K" },
    ],
    donors: [
      "Kia Besta 2.2D (92–03)",
      "Kia Retona (99–01)",
      "Kia Sportage I 2.0 TD (RF)",
      "Mazda E2200 / B2200 (R2)",
      "Mazda 626 Dizel",
      "Suzuki Vitara 2.0 TD (RF)",
    ],
    specs:
      "**`88°C`** • Ana flanş Ø **`54 mm`** • **Alt bypass kapaklı (çift kapak)** • Hava pimi yukarı bakar",
    checkNote:
      "Kutuyu açıp alttaki ikinci yuvarlak bypass kapağını gözle mutlaka gör; tek kapaklı düz termostatı geri ver.",
    trapWarning:
      "Tek kapaklı `Tama W54-82` / `Vernet TH1378.83J` / `Mahle TX 3 83D`, `82°C` `Blue Print ADG09241`, `52 mm` `Mahle TX 76 88D` veya termostatı söküp boş bırakmak suyu radyatöre göndermediği için **hararet yaptırır**!",
    relatedArizaSlug: "hararet-cok-hizli-yukseldi-termostat",
  },
  {
    id: "radyator-kapagi-09bar",
    name: "Radyatör Kapağı (0.9 Bar)",
    shortSpec: "0.9 Bar (13 PSI) • Küçük Japon boğaz Ø 45 mm",
    category: "sogutma",
    fitment: "birebir",
    oemCodes: [
      { maker: "Kia", code: "0K202-15-205A" },
      { maker: "Kia", code: "0K202-15-205" },
      { maker: "Mazda", code: "FEG8-15-205" },
      { maker: "Mazda", code: "F807-15-205" },
    ],
    equivalents: [
      { brand: "Gates", code: "RC124" },
      { brand: "Blue Print", code: "ADC49902" },
      { brand: "Vernet", code: "RC0050" },
      { brand: "Japanparts", code: "KH-C19" },
      { brand: "Ashika", code: "33-0C-C19" },
      { brand: "Herth+Buss", code: "J1545002" },
      { brand: "Thermotec", code: "D30003TT" },
    ],
    donors: [
      "Kia Besta 2.2D (92–03)",
      "Mazda E2200 / B2200 / 323 / 626",
      "Asia Rocsta",
      "Hyundai H100 / Accent (25330-17000)",
      "Mitsubishi / Nissan / Toyota 0.9 Bar küçük boğazlı araçlar",
    ],
    specs: "**`0.9 Bar` (13 PSI)** • Küçük Japon boğazı Ø `45 mm` • Yükseklik `20 mm`",
    checkNote: "Kapağın üstünde mutlaka **`0.9`** damgasını oku; `1.1` yazıyorsa alma.",
    trapWarning:
      "**`1.1 Bar`** kapak sisteme %22 fazla basınç bindirir; 30 yıllık kalorifer peteğini, radyatör kazanını veya hortumları patlatır!",
    relatedArizaSlug: "hararet-yukseldi-hava-alma",
  },
  {
    id: "radyator-hortumlari",
    name: "Radyatör Hortumları — Üst & Alt Ana Su Hortumu",
    shortSpec: "Üst & Alt • Radyatör ağızları 35 mm • Alt 32 mm kademeli",
    category: "sogutma",
    fitment: "teyitli",
    oemCodes: [
      { maker: "Kia", code: "0K710-15-186", note: "üst hortum" },
      { maker: "Kia", code: "0K743-15-186", note: "üst hortum" },
      { maker: "Mazda", code: "RF01-15-186B", note: "üst hortum" },
      { maker: "Kia", code: "0K743-15-185B", note: "alt hortum" },
      { maker: "Kia", code: "0K710-15-185", note: "alt hortum" },
      { maker: "Mazda", code: "R201-15-185B", note: "alt hortum" },
    ],
    equivalents: [
      { brand: "İbraş", code: "20805", note: "üst hortum" },
      { brand: "İbraş", code: "20803", note: "alt hortum" },
      { brand: "Kautek", code: "KI-RH007", note: "alt hortum" },
    ],
    donors: [
      "Kia Besta 2.2D (92–95 • R2 motor)",
      "Mazda E2200 (R2 — dirsek açısı numuneyle teyit)",
    ],
    specs:
      "Radyatör ağızları **`35 mm`** • Alt hortum **`32 mm`** kademeli • Şase altı metal boru bağlantılı • Paslanmaz kelepçe (`32–50 mm`) ile sıkılır",
    checkNote:
      "Kıvrım açısı model yılına ve radyatör yönüne göre değişebilir — eski hortumu numune götürüp dirsek açısını ve ruhsattaki şase no uyumunu tezgahta teyit ederek al.",
    trapWarning:
      "**`0K71E-15-186`**, **`0K71F-15-186`** ve **`0K71F-15-185`** kodları **2.7 Hi-Besta** içindir — 2.2 Mazda R2 motoruna dirsek ve çap olarak **uymaz**!",
    relatedArizaSlug: "su-hortumu-arka-kalorifer-patladi",
  },
  {
    id: "devirdaim-su-pompasi",
    name: "Devirdaim (Su Pompası — Triger Tahrikli 22 Diş)",
    shortSpec: "22 Dişli triger kasnağı • 8 kanatlı metal pervane",
    category: "sogutma",
    fitment: "birebir",
    oemCodes: [
      { maker: "Kia", code: "0K710-15-010" },
      { maker: "Kia", code: "0K710-15-010A/B" },
      { maker: "Kia", code: "0K04R-15-010" },
      { maker: "Mazda", code: "R201-15-010A/B/C" },
      { maker: "Mazda", code: "RF95-15-010C" },
      { maker: "Mazda", code: "RF03-15-010B" },
    ],
    equivalents: [
      { brand: "GMB", code: "GWMZ-30A" },
      { brand: "Aisin", code: "WPZ-014" },
      { brand: "DOLZ", code: "M463" },
      { brand: "SKF", code: "VKPC 94452" },
      { brand: "MEYLE", code: "35-13 220 0001" },
      { brand: "Dayco", code: "DP243" },
      { brand: "Graf", code: "PA786" },
      { brand: "Blue Print", code: "ADM59108" },
    ],
    donors: [
      "Kia Besta 2.2D (92–05)",
      "Kia Sportage I 2.0 TD (RF)",
      "Mazda E2200 (88–03 R2)",
      "Suzuki Vitara / Grand Vitara 2.0 TD (RF)",
    ],
    specs: "**Triger kayışı tahrikli 22 dişli kasnak** • 8 kanatlı metal pervane • Kağıt contalı",
    checkNote:
      "Triger değişiminde birlikte yenilenir; 22 dişli kasnağı ve kağıt contasını kutuda kontrol et.",
    trapWarning:
      "**`GMB GWMZ-35A`**, `Aisin WPZ-003`, `DOLZ M461`, `ADM59110` ve `GWMZ-31A` **Mazda benzinli (B6/B3)** motorlar içindir — Besta 2.2D'ye **uymaz**!",
    relatedArizaSlug: "hararet-yukseldi-hava-alma",
  },
  {
    id: "hararet-musuru",
    name: 'Hararet Müşürü (3/8" GAS — 2 Pin)',
    shortSpec: '3/8" boru dişi (GAS) • 2 Pin • 21 mm anahtar',
    category: "sogutma",
    fitment: "teyitli",
    oemCodes: [
      { maker: "Kia", code: "0PN11-18-840" },
      { maker: "Kia", code: "0PN11-18-84X" },
      { maker: "Mazda", code: "PN11-18-840" },
      { maker: "Mazda", code: "1456-18-840" },
    ],
    equivalents: [
      { brand: "Meat & Doria", code: "82411" },
      { brand: "ERA", code: "330671" },
      { brand: "Sidat / Fispa", code: "82.319A2" },
      { brand: "Hoffer", code: "7472411" },
      { brand: "NPS", code: "M565A13" },
    ],
    donors: [
      "Kia Besta (92–03)",
      "Kia K2700",
      "Kia Retona",
      "Kia Sportage I",
      "Mazda E2200 (84–04)",
      "Mazda B2200 (85–96)",
      "Mazda 323 / 626",
    ],
    specs: '**`3/8" boru dişi (GAS)`** • **2 pin** • `21 mm` anahtar',
    checkNote:
      "Gösterge ibresinin tek pinli müşürü ile 2 pinli hararet anahtarını karıştırma; sökülen müşürün soketini kontrol et.",
    trapWarning:
      "**`M12 × 1.5`** dişli yeni nesil sensörler (`HELLA 6PT 009 107-481`, `Febi 34672`) fiziksel olarak **uymaz**!",
    relatedArizaSlug: "hararet-yukseldi-hava-alma",
  },
  {
    id: "triger-kayisi-gergi",
    name: "Triger Kayışı & Gergi Seti (164 Diş × 25.4 mm)",
    shortSpec: "164 Diş × 25.4 mm • Gergi rulmanı Ø 58 mm",
    category: "kayis-triger",
    fitment: "birebir",
    oemCodes: [
      { maker: "Kia", code: "0K016-12-205", note: "kayış" },
      { maker: "Mazda", code: "R201-12-205A", note: "kayış" },
      { maker: "Kia", code: "0K016-12-700A", note: "gergi" },
      { maker: "Mazda", code: "R201-12-700B", note: "gergi" },
    ],
    equivalents: [
      { brand: "ContiTech", code: "CT532", note: "kayış" },
      { brand: "Gates", code: "5300XS", note: "kayış" },
      { brand: "Dayco", code: "94359", note: "kayış" },
      { brand: "Bosch", code: "1 987 949 099", note: "kayış" },
      { brand: "Blue Print", code: "ADM57507", note: "kayış" },
      { brand: "Febi", code: "26694", note: "kayış" },
      { brand: "Bando", code: "164S8M25", note: "kayış" },
      { brand: "GMB", code: "GT20120", note: "gergi" },
      { brand: "SKF", code: "VKM 74004", note: "gergi" },
      { brand: "INA", code: "531 0117 20", note: "gergi" },
      { brand: "Gates", code: "T41266", note: "gergi" },
      { brand: "Blue Print", code: "ADM57610", note: "gergi" },
      { brand: "SKF", code: "VKMA 94009", note: "set" },
      { brand: "Gates", code: "K015300XS", note: "set" },
      { brand: "Blue Print", code: "ADM57309", note: "set" },
      { brand: "Dayco", code: "KTB832", note: "set" },
    ],
    donors: [
      "Kia Besta 2.2D (92–03)",
      "Kia Sportage I 2.0 TD (RF)",
      "Asia Rocsta 2.2D",
      "Mazda E2200 / B2200 (84–04 R2)",
      "Suzuki Vitara 2.0 TD (gergi)",
    ],
    specs: "**`164 Diş` × `25.4 mm`** (`8 mm` adım, yuvarlak diş) • Yaylı gergi rulmanı Ø `58 mm`",
    checkNote:
      "Gergi rulmanı ve 22 dişli devirdaim ile birlikte değişir; araçta ek avare rulman olup olmadığını kapak açılınca teyit et.",
    trapWarning:
      "**`Dayco 94193`** (`104 diş × 15 mm`, Fiat/Opel) ve **`Gates 5189`** (triger kayışı değildir) internette yanlış eşleştirilir — mutlaka **`164 diş`** sayısını doğrula!",
  },
  {
    id: "vantilator-sarj-kayisi",
    name: "Vantilatör / Şarj Kayışı (AVX13x1125)",
    shortSpec: "13 × 1125 mm tırtıllı V-kayış • Esneme 10–12 mm",
    category: "kayis-triger",
    fitment: "teyitli",
    oemCodes: [
      { maker: "Kia", code: "0K016-18-381" },
      { maker: "Mazda", code: "RF01-18-381" },
    ],
    equivalents: [
      { brand: "Gates", code: "6475MC" },
      { brand: "Dayco", code: "13A1125C" },
      { brand: "ContiTech", code: "AVX13X1125" },
      { brand: "Bando", code: "13x1125" },
    ],
    donors: ["Kia Besta 2.2D (92–03)", "Mazda E2200 / B2200 / 626 (R2 / RF)"],
    specs: "**`13 × 1125 mm`** tırtıllı V-kayış (`1140 mm` dış boy • esneme `10–12 mm`)",
    checkNote:
      "Bazı 1994 serilerde `AVX13x1075` (`Gates 6473MC`) veya çift kanallı kasnak (2 adet eş kayış) çıkabilir — araç üstündeki kayış numarasını ve kanal sayısını kontrol et.",
    trapWarning:
      "Çift kasnaklı araçta tek kayış takmak kısa sürede sıyırmaya ve fren vakum kaybına yol açar.",
    relatedArizaSlug: "aku-isigi-yandi-fren-sertlesti-vantilator-kayisi",
  },
  {
    id: "hidrolik-direksiyon-kayisi",
    name: "Hidrolik Direksiyon Kayışı (AVX13x875)",
    shortSpec: "13 × 875 mm tırtıllı V-kayış • 890 mm dış boy",
    category: "kayis-triger",
    fitment: "birebir",
    oemCodes: [{ maker: "Metrik", code: "AVX13x875" }],
    equivalents: [
      { brand: "Gates", code: "6465MC" },
      { brand: "Dayco", code: "13A0875C" },
      { brand: "ContiTech", code: "AVX13X875" },
    ],
    donors: ["Kia Besta 2.2D (92–03)", "Mazda E2200 / B2200 (R2)"],
    specs: "**`13 × 875 mm`** tırtıllı V-kayış (`890 mm` dış boy)",
    checkNote:
      "Hidrolik direksiyonlu 1994 modellerde geçerlidir; kasnak gergisini `10–12 mm` esneme ile ayarla.",
  },
  {
    id: "kizdirma-bujisi",
    name: "Kızdırma Bujisi — 4 Adet (11V / 10.5V)",
    shortSpec: "11.0V (veya 10.5V) • M10 × 1.25 • Boy 84–87 mm",
    category: "yakit-elektrik",
    fitment: "teyitli",
    oemCodes: [
      { maker: "Kia", code: "0K710-18-140" },
      { maker: "Kia", code: "0K710-18-140A" },
      { maker: "Kia", code: "0K71E-18-140" },
      { maker: "Mazda", code: "S210-18-140" },
      { maker: "Mazda", code: "S501-18-140A" },
      { maker: "Mazda", code: "RFG1-18-601" },
    ],
    equivalents: [
      { brand: "NGK", code: "Y-701J", note: "11V • 1566" },
      { brand: "Bosch", code: "0 250 202 089", note: "11V" },
      { brand: "BERU", code: "GN 005", note: "11V • 0 100 226 336" },
      { brand: "Denso", code: "DG-146", note: "11V" },
      { brand: "NGK", code: "Y-107R", note: "10.5V erken • 1229" },
      { brand: "HKT", code: "PZ-33", note: "10.5V erken" },
      { brand: "Japanparts", code: "CE-K00", note: "11V" },
      { brand: "Ashika", code: "01-0K-K00", note: "11V" },
      { brand: "Febi", code: "24917", note: "11V" },
      { brand: "Blue Print", code: "ADM51803", note: "11V" },
      { brand: "Delphi", code: "HDS394", note: "11V" },
    ],
    donors: [
      "Kia Besta 2.2D (92–03)",
      "Kia Pregio / K2700 / Retona",
      "Kia Sportage I TD (RF)",
      "Mazda E2200 / B2500 / 323 / 626 / MPV",
      "Suzuki Vitara TD",
    ],
    specs:
      "**`11.0V`** (veya `10.5V`) • **`M10 × 1.25`** • `12 mm` uzun lokma • Boy **`84–87 mm`** (`11V`: `84–86 mm`, `10.5V Y-107R`: `87 mm`) • Dalma **`22–22.5 mm`** • `M4` (`7 mm` bara) • Tork `15–20 Nm`",
    checkNote:
      "Sökülen bujinin üstündeki voltaj damgasını (`11V` mi, `10.5V` mi), `M10 × 1.25` dişini ve `84–87 mm` boyunu mutlaka karşılaştır.",
    trapWarning:
      "**7 Volt (`7V`) bujiler** (`Bosch 0 250 202 007`, `Denso DG-114`, `BERU GV705`) 11V/12V Besta'ya takılırsa ucu şişip silindir kapağında erir! Ayrıca **`Denso DG-211`** (`92 mm` / `32 mm` dalma), `NGK Y-112M1` (`70 mm`) ve `24V` bujiler **uymaz**!",
    relatedArizaSlug: "soguk-havada-zor-calisiyor-kizdirma-bujisi",
  },
  {
    id: "stop-musuru-12v",
    name: "Mazot Pompası 12V Stop Müşürü (Yakıt Kesici)",
    shortSpec: "12V • 24 mm altıgen • M24 × 1.0 • Tek kablo",
    category: "yakit-elektrik",
    fitment: "teyitli",
    oemCodes: [
      { maker: "Zexel", code: "146650-0720" },
      { maker: "Hyundai", code: "39121-42020" },
      { maker: "VW", code: "028 130 135 B" },
    ],
    equivalents: [
      { brand: "Bosch", code: "0 330 001 015", note: "yeni: F 002 D13 640" },
      { brand: "Delphi", code: "7240-112" },
      { brand: "FAE", code: "73012" },
      { brand: "Meat & Doria", code: "9006" },
      { brand: "MEYLE", code: "100 130 0002" },
    ],
    donors: [
      "12V mekanik dağıtıcı pompalı dizeller",
      "Hyundai H100 / Galloper",
      "VW 1.6D / 1.9D",
      "Renault Trafic",
      "Peugeot / Citroen / Fiat eski mekanik dizeller",
    ],
    specs: "**`12V`** • `24 mm` altıgen gövde • İç yay + kauçuk uçlu piston • `M5` tek kablo ucu",
    checkNote:
      "Sökülen müşürle diş çapını (`M24 × 1.0`) ve kauçuk piston ucunu tezgahta birebir kıyasla.",
    trapWarning:
      "`24V` kamyon müşürleri ve geç model immobilizerli (siyah kutulu) stop müşürleri **uymaz**!",
    relatedArizaSlug: "mars-basiyor-egzozda-duman-yok-stop-musuru",
  },
  {
    id: "mazot-el-pompasi",
    name: "Mazot El Pompası (Filtre Kütüğü)",
    shortSpec: "M20 × 1.5 filtre dişi • 8 mm hortum rekoru",
    category: "yakit-elektrik",
    fitment: "birebir",
    oemCodes: [{ maker: "Kia", code: "0K70A-23-550A" }],
    equivalents: [
      { brand: "Valeo", code: "MFP101" },
      { brand: "Kore OEM / Mobis", code: "0K70A-23-550A" },
    ],
    donors: [
      "Kia Besta 2.2D",
      "Kia Ceres",
      "Kia Bongo / K2500 erken mekanik dizeller (hortum yönü teyitli)",
    ],
    specs:
      "Üstten basmalı el pompası • `10 / 12 mm` hava alma vidası • `M20 × 1.5` filtre dişi • `8 mm` hortum rekoru",
    checkNote: "Giriş-çıkış hortum yönü ile `8 mm` rekor çapını eski kütükle kıyasla.",
    relatedArizaSlug: "mars-basiyor-arac-calismiyor-mazot-hava",
  },
  {
    id: "mars-motoru-9-dis",
    name: "Marş Motoru (12V — 9 Diş)",
    shortSpec: "12V • 2.0 kW • 9 Diş • Flanş Ø 88 mm",
    category: "yakit-elektrik",
    fitment: "teyitli",
    oemCodes: [
      { maker: "Kia", code: "0R201-18-400" },
      { maker: "Kia", code: "0R201-18-400B" },
      { maker: "Mazda", code: "RF01-18-400" },
      { maker: "Mazda", code: "RF01-18-400A" },
      { maker: "Mazda", code: "RFL1-18-400" },
    ],
    equivalents: [
      { brand: "HELLA", code: "8EA 011 610-821" },
      { brand: "HC-Cargo", code: "110389", note: "F 032 110 389" },
      { brand: "Bosch", code: "0 986 014 971" },
      { brand: "Denso", code: "128000-0040" },
      { brand: "Valeo", code: "455605" },
      { brand: "Lucas", code: "LRS01113" },
    ],
    donors: [
      "Kia Besta 2.2D (R2)",
      "Kia Retona 2.0 TD (99–01)",
      "Kia Sportage I 2.0 TD (RF)",
      "Mazda E2200 / B2200 (R2)",
      "Mazda 323 / 626 Dizel (RF)",
    ],
    specs:
      "**`12V`** • `2.0 kW` • **`9 Diş`** • Saat yönü • Flanş Ø **`88 mm`** • 3 montaj deliği",
    checkNote:
      "Volan dişlisi sonradan değişmiş araçlarda 10 diş çıkabilir — sökülen marşın diş sayısını (`9 diş`) ve `88 mm` flanşı mutlaka say!",
    trapWarning: "**`11 dişli`** ve **`24V`** marş motorları Besta volanına **uymaz**!",
    relatedArizaSlug: "mars-basmiyor-tik-sesi-elektrik-yok",
  },
  {
    id: "sarj-dinamosu-vakumlu",
    name: "Şarj Dinamosu (Arka Vakum Pompalı) & Vakum Yağ Hortumu",
    shortSpec: "12V / 50A • Arka vakumlu • Yağ hortumu 32.5 cm",
    category: "yakit-elektrik",
    fitment: "teyitli",
    oemCodes: [
      { maker: "Mazda", code: "R201-18-300", note: "A–E dinamo" },
      { maker: "Mazda", code: "RF01-18-300", note: "Hitachi LR150-410" },
      { maker: "Kia", code: "0K710-14-710B", note: "vakum yağ hortumu 32.5 cm" },
    ],
    equivalents: [
      { brand: "HC-Cargo", code: "110699", note: "F 032 110 699" },
      { brand: "HELLA", code: "8EL 726 361-001" },
      { brand: "Bosch", code: "0 986 037 921" },
      { brand: "Delco Remy", code: "DRA3103" },
      { brand: "Herth+Buss", code: "J5113022" },
      { brand: "Kore OEM", code: "0K710-14-710B", note: "yağ hortumu" },
    ],
    donors: [
      "Mazda E2200 (84–03 R2)",
      "Ford Econovan (86–92)",
      "Kia Besta 2.2D / Ceres (yağ hortumu)",
    ],
    specs:
      "**`12V / 50A`** • Arka vakum pompalı • Tek kanallı `73.2 mm` kasnak • 2 pinli soket (`PL09`) • Yağ hortumu `32.5 cm`",
    checkNote:
      "Arka vakum pompası mil frezesi, yağ rekoru yönü ve 2 pinli soketi araç üstünden kıyasla.",
    trapWarning:
      "Hyundai H100 / Mitsubishi L300 vakumlu dinamoları kulak açısı, freze ve yağ bağlantısı farklı olduğu için birebir **uymaz**!",
    relatedArizaSlug: "aku-isigi-yandi-fren-sertlesti-vantilator-kayisi",
  },
  {
    id: "debriyaj-alt-merkezi",
    name: "Debriyaj Alt Merkezi (19.05 mm)",
    shortSpec: 'Piston Ø 19.05 mm (3/4") • Cıvata 52 mm • DOT 4',
    category: "aktarma",
    fitment: "birebir",
    oemCodes: [
      { maker: "Kia", code: "0S083-41-920" },
      { maker: "Kia", code: "0S093-41-920" },
      { maker: "Mazda", code: "S093-41-920" },
      { maker: "Mazda", code: "S093-41-920A" },
    ],
    equivalents: [
      { brand: "Blue Print", code: "ADM53611" },
      { brand: "TRW", code: "PJD138" },
      { brand: "Bosch", code: "0 986 AB8 806" },
      { brand: "SACHS", code: "6283 600 484" },
      { brand: "Brembo", code: "E 30 019" },
      { brand: "Japanparts", code: "CY-391" },
      { brand: "Ashika", code: "85-03-391" },
      { brand: "LPR", code: "3137" },
      { brand: "A.B.S.", code: "71659" },
      { brand: "TCIC", code: "CSC-112", note: "Kore/TR • 0S093-41-920 ile eşleştir" },
    ],
    donors: [
      "Kia Besta 2.2D (92–03)",
      "Kia Sportage I (97–03)",
      "Mazda E2200 (88–04)",
      "Mazda B-Serisi (85–02)",
    ],
    specs: 'Piston Ø **`19.05 mm` (3/4")** • Cıvata aralığı `52 mm` • Rekor `M10 × 1.0` • `DOT 4`',
    checkNote: "Hava alma rekoru üstte kalacak şekilde monte edilir (`8–10 mm` anahtar).",
    trapWarning:
      "**`Japanparts CY-K01`** / `Ashika 85-K0-001` / `Blue Print ADG03618` (`0K552-41-920`) **Kia Carnival** içindir — cıvata aralığı **uymaz**! Avrupa `QH CSC112` de Fiat/Alfa parçasıdır!",
    relatedArizaSlug: "debriyaj-pedali-dipte-kaldi-vitese-gecmiyor",
  },
  {
    id: "debriyaj-baski-balata-seti",
    name: "Debriyaj Baskı Balata Seti (225 mm / 22 Diş)",
    shortSpec: "Ø 225 mm (baskı 227 mm) • 22 Diş • 3'lü set",
    category: "aktarma",
    fitment: "teyitli",
    oemCodes: [
      { maker: "Kia", code: "0K954-16-410B", note: "baskı" },
      { maker: "Kia", code: "0K011-16-410A", note: "baskı" },
      { maker: "Kia", code: "0K011-16-460", note: "balata" },
      { maker: "Mazda", code: "R207-16-460A", note: "balata" },
      { maker: "Mazda", code: "R201-16-460C/D/E", note: "balata" },
      { maker: "Kia", code: "0K72A-16-510", note: "bilya" },
      { maker: "Mazda", code: "FE84-16-510", note: "bilya" },
    ],
    equivalents: [
      { brand: "Valeo", code: "821115", note: "KIK-004" },
      { brand: "LuK", code: "623 3110 00" },
      { brand: "SACHS", code: "3000 951 274" },
      { brand: "EXEDY", code: "KIK2006" },
      { brand: "Ashika", code: "92-K0-002" },
      { brand: "Japanparts", code: "KF-K02" },
      { brand: "Blue Print", code: "ADG030129" },
    ],
    donors: [
      "Kia Besta 2.2D (92–03)",
      "Asia Rocsta 2.2D (93–99)",
      "Kia Sportage I (94–03)",
      "Mazda E2200 (87–04 • 22 dişli)",
      "Mazda B2200 (85–96 R2)",
      "Mazda 626 (RF)",
    ],
    specs:
      "**Ø `225 mm`** (baskı `227 mm`) • **`22 Diş`** freze (`24.3 × 22.23 mm` göbek) • 3'lü set",
    checkNote:
      "Sökülen balatadaki göbek dişini (**22 diş**) ve çapı (**225 mm**) şanzıman inince mutlaka say!",
    trapWarning:
      "**3 kritik tuzak:** Geç Mazda E2200 **`23 dişli`** balatası (`ADM53126` / `EXEDY MZD070U` / `R215-16-460`), küçük **`215 mm`** setler (`SACHS 3000 274 001` / `Valeo 801509`) ve 2.7 Dizel / Pregio **`240 mm`** seti **uymaz**!",
    relatedArizaSlug: "debriyaj-pedali-dipte-kaldi-vitese-gecmiyor",
  },
  {
    id: "saft-istavrozu-gumz9",
    name: "Şaft İstavrozu / Mafsalı (26.5 mm İç Segmanlı)",
    shortSpec: "Tas Ø 26.5 mm • İç segman 49–50.4 mm • 4 segman",
    category: "aktarma",
    fitment: "birebir",
    oemCodes: [
      { maker: "Kia", code: "0N010-25-060A" },
      { maker: "Kia", code: "01757-25-060" },
      { maker: "Kia", code: "0K011-25-060" },
      { maker: "Mazda", code: "1757-25-060A" },
      { maker: "Mazda", code: "8BS1-25-060" },
      { maker: "Mazda", code: "N010-25-060A" },
    ],
    equivalents: [
      { brand: "GMB", code: "GUMZ-9" },
      { brand: "Blue Print", code: "ADM53902" },
      { brand: "Ashika", code: "66-0K-K00" },
      { brand: "Febest", code: "ASMZ-9" },
      { brand: "SKF", code: "UJ386" },
      { brand: "NTY", code: "NKW-KA-302" },
    ],
    donors: [
      "Kia Besta 2.2D (92–05)",
      "Kia Pregio (95+)",
      "Kia K2500 (03+)",
      "Kia Sportage I / Sorento I",
      "Mazda E2200 (83–04)",
      "Mazda B-Serisi (89–06)",
      "Ford Ranger (99–06)",
    ],
    specs:
      "Tas Ø **`26.5 mm`** • Toplam boy `~70–71 mm` • **İç segman arası `49–50.4 mm`** (4 adet iç segman)",
    checkNote:
      "Kumpasla tas çapının `26.5 mm` ve segmanların içten takmalı olduğunu doğrula.",
    trapWarning:
      "**`25 × 63.8 mm`** veya **`GUMZ-12`** (`24.06 × 71.4 mm`) mafsalları yuvada boşluk yapar, **uymaz**!",
    relatedArizaSlug: "saft-vuruntusu-titreme-cekici-kurali",
  },
  {
    id: "vites-halatlari-m10",
    name: "Vites Halatları & M10 Rot",
    shortSpec: "İleri-geri + sağa-sola çift halat • 1994 geçiş yılı",
    category: "aktarma",
    fitment: "teyitli",
    oemCodes: [
      { maker: "Kia", code: "0K710-46-500", note: "erken Besta" },
      { maker: "Kia", code: "0K710-46-600", note: "erken Besta" },
      { maker: "Kia", code: "0K71E-46-500E", note: "1995+ Hi-Besta" },
      { maker: "Kia", code: "0K71E-46-600E", note: "1995+ Hi-Besta" },
      { maker: "Kia", code: "0K710-46-640", note: "M10 rot" },
      { maker: "Kia", code: "0K710-46-650", note: "M10 rot" },
    ],
    equivalents: [
      { brand: "Kore OEM", code: "0K710-46-500", note: "Korjap / Mobis erken" },
      { brand: "Kore OEM", code: "0K710-46-600", note: "Korjap / Mobis erken" },
      { brand: "Kore OEM", code: "0K71E-46-500E", note: "Korjap / Mobis 1995+" },
      { brand: "Kore OEM", code: "0K71E-46-600E", note: "Korjap / Mobis 1995+" },
    ],
    donors: ["Kia Besta 2.2D (üretim yılına göre)"],
    specs: "İleri-geri (değiştirici) + sağa-sola (seçici) çift halat • Şanzıman ucu kilit segmanlı",
    checkNote:
      "**1994 geçiş yılıdır:** Kore OEM veya yerli halat üreticilerinde `0K710` ile `0K71E` halat toplam boyu ve mafsal ucu farklı olabilir — ruhsattaki şase no ve sökülen halat boyunu ölçmeden sipariş verme!",
    relatedArizaSlug: "vites-kolu-bosta-sallaniyor-vites-gecmiyor",
  },
  {
    id: "on-fren-balatasi-akebono",
    name: "Ön Fren Balatası (Akebono Kaliper — 133 × 52 mm)",
    shortSpec: "Akebono WVA 20002 • 133 × 52 × 15–16 mm",
    category: "fren",
    fitment: "teyitli",
    oemCodes: [
      { maker: "Kia", code: "0K710-33-28Z" },
      { maker: "Kia", code: "0K70Y-33-28Z" },
      { maker: "Kia", code: "0K71F-33-28Z" },
      { maker: "Mazda", code: "S083-49-280A" },
      { maker: "Mazda", code: "S083-49-280B" },
      { maker: "Mazda", code: "SF04-33-28Z" },
    ],
    equivalents: [
      { brand: "Blue Print", code: "ADM54267" },
      { brand: "Brembo", code: "P 49 010" },
      { brand: "TRW", code: "GDB737" },
      { brand: "TRW", code: "GDB983" },
      { brand: "Bosch", code: "0 986 460 020" },
      { brand: "Ferodo", code: "FVR757" },
      { brand: "Ferodo", code: "FVR547" },
      { brand: "MEYLE", code: "025 200 0215/W" },
      { brand: "ATE", code: "13.0460-5806.2" },
      { brand: "Sangsin Hi-Q", code: "SP1044" },
      { brand: "Ashika", code: "50-03-325" },
      { brand: "Japanparts", code: "PA-325AF" },
    ],
    donors: [
      "Kia Besta 2.2D (92–03)",
      "Asia Hi-Topic (93–99)",
      "Kia K2500 / K2700 (erken Akebono)",
      "Mazda E2200 (83–04)",
    ],
    specs:
      "**Akebono** kaliper (`WVA 20002`) • **`133 × 52 × 15–16 mm`** • Sesli aşınma uyarılı • `256 × 20 mm` 6 bijon disk",
    checkNote:
      "Teker sökülünce eski balatanın uzunluğunu ölç: `133 mm` ise Akebono (bu satır), `154 mm` ise geç model Sumitomo kaliperdir!",
    trapWarning:
      "Geç model Hi-Besta / Pregio / K2700 **Sumitomo** balatası (`0K72A-33-28Z`, `TRW GDB3263`, `Brembo P 30 044` — **`154 × 58.8 mm`**) Akebono kalipere **sığmaz**!",
  },
  {
    id: "arka-fren-balatasi-kampana",
    name: "Arka Fren Balatası (Kampana — 260 × 51 mm)",
    shortSpec: "İç Ø 260 mm × Genişlik 51 mm • Kampana pabuç",
    category: "fren",
    fitment: "teyitli",
    oemCodes: [
      { maker: "Kia", code: "0K710-26-38Z" },
      { maker: "Mazda", code: "S083-26-38Z" },
    ],
    equivalents: [
      { brand: "Blue Print", code: "ADM54135" },
      { brand: "Brembo", code: "S 49 514" },
      { brand: "Textar", code: "91040100" },
      { brand: "TRW", code: "GS8550" },
      { brand: "Sangsin", code: "SA044" },
      { brand: "Ashika", code: "55-K0-013" },
      { brand: "Japanparts", code: "GF-K13AF" },
      { brand: "Mando", code: "MLK03" },
    ],
    donors: ["Kia Besta 2.2D (92–03)", "Mazda E2200 (R2)"],
    specs: "**İç Ø `260 mm` × Genişlik `51 mm`** (kampana pabuç takımı)",
    checkNote: "Kampana iç çapını (`260 mm`) ve el freni kolu bağlantı pimini sökümde kontrol et.",
  },
];

export function getMuadilParcalarByArizaSlug(slug: string): MuadilParca[] {
  return MUADIL_PARCALAR.filter((p) => p.relatedArizaSlug === slug);
}

export function getCleanPartLabel(part: MuadilParca): string {
  return part.name
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
