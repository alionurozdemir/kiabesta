export type YenilemeCategory = "kozmetik" | "elektrik" | "sensor";

export type YenilemeStatus = "hazir" | "yakinda";

export interface SprayProductOption {
  brand: string;
  fullName: string;
  tierLabel: string;
  tierTone: "emerald" | "blue" | "amber";
  tempRating: string;
  priceRange: string;
  codes: { label?: string; code: string }[];
  whyChoose: string;
}

export interface YenilemeStep {
  action: string;
  detail: string;
}

export interface YenilemeItem {
  id: string;
  title: string;
  subtitle: string;
  category: YenilemeCategory;
  status: YenilemeStatus;
  duration?: string;
  difficulty?: string;
  costHint?: string;
  products?: SprayProductOption[];
  materials?: string[];
  steps?: YenilemeStep[];
  neverDoTitle?: string;
  neverDoItems?: { target: string; reason: string }[];
  plannedBullets?: string[];
}

export const YENILEME_CATEGORY_META: Record<
  YenilemeCategory,
  { label: string; dot: string; badge: string }
> = {
  kozmetik: {
    label: "Motor & Dış Temizlik",
    dot: "bg-[#16C0A4]",
    badge: "border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]",
  },
  elektrik: {
    label: "Elektrik & Soket",
    dot: "bg-[#F59E0B]",
    badge: "border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]",
  },
  sensor: {
    label: "Sensör & Konfor",
    dot: "bg-[#6647F0]",
    badge: "border-[#DDD6FE] bg-[#F3F0FF] text-[#6647F0]",
  },
};

/**
 * 1994 Kia Besta 2.2 Dizel (Mazda R2) — Yenileme & Ufak Dokunuşlar
 * Yeni bir modifikasyon, elektrik revizyonu veya sensör eklemek için bu diziye kayıt eklemen yeterlidir.
 */
export const YENILEME_ITEMS: YenilemeItem[] = [
  {
    id: "motor-ustu-isiya-dayanikli-boya",
    title: "Motor Üstü Temizlik & Isıya Dayanıklı Boya",
    subtitle:
      "Külbütör (supap) kapağı ve termostat yuvasının dışını motora zarar vermeden temiz gösterme rehberi.",
    category: "kozmetik",
    status: "hazir",
    duration: "45–60 dk + kuruma",
    difficulty: "Kolay • Evde / Garajda",
    costHint: "250–550 TL (400 ml)",
    products: [
      {
        brand: "Motip",
        fullName: "Motip Isıya Dayanıklı Sprey Boya (650°C–800°C)",
        tierLabel: "En Sağlam Oto Sınıfı",
        tierTone: "emerald",
        tempRating: "650°C – 800°C",
        priceRange: "~400–550 TL • 400 ml",
        codes: [
          { label: "Mat Siyah", code: "Motip 04031" },
          { label: "Alüminyum Gri", code: "Motip 04032" },
        ],
        whyChoose:
          "Silikon reçine esaslı oto serisidir; motor ısısıyla piştikten sonra yağ ve mazot sıçramasına en iyi dayanan seçenektir.",
      },
      {
        brand: "Dupli-Color",
        fullName: "Dupli-Color Thermo-Spray / Supertherm (690°C)",
        tierLabel: "Dengeli Fiyat / Performans",
        tierTone: "blue",
        tempRating: "690°C",
        priceRange: "~350–500 TL • 400 ml",
        codes: [
          { label: "Siyah / Gri", code: "Dupli-Color Thermo-Spray 690°C" },
          { label: "Seri Adı", code: "Dupli-Color Supertherm" },
        ],
        whyChoose:
          "Kayalar Kimya güvenceli Avrupa serisidir; alüminyum yüzeyde akma yapmadan düzgün ve ince kat tutar.",
      },
      {
        brand: "Akçalı",
        fullName: "Akçalı Isıya Dayanıklı Sprey Boya (600°C)",
        tierLabel: "Ekonomik • Her Hırdavatçıda",
        tierTone: "amber",
        tempRating: "600°C",
        priceRange: "~250–350 TL • 400 ml",
        codes: [
          { label: "Mat Siyah", code: "Akçalı 926" },
          { label: "Alüminyum Gri", code: "Akçalı 903" },
          { label: "Alternatif", code: "Polisan Isıya Dayanıklı 600°C" },
        ],
        whyChoose:
          "Sanayideki hırdavatçıda bile raftan alınır. Külbütör kapağı ve termostat yuvası 90–120°C gördüğü için fazlasıyla yeterlidir.",
      },
    ],
    materials: [
      "Balata spreyi (yağı temizlemek için)",
      "400–600 kum zımpara",
      "Maskeleme bandı + gazete",
      "İş eldiveni + toz maskesi",
    ],
    steps: [
      {
        action: "Parçayı sök veya etrafı sıkıca maskele",
        detail:
          "En temizi bakım zamanı **külbütör kapağını** veya **termostat kapağını** söküp dışarıda boyamaktır. Araç üstünde sıkarsan boya tozu kayışlara, dinamo içine ve soketlere yapışır — sökmüyorsan etrafı mutlaka gazete ve bantla sıkıca kapat.",
      },
      {
        action: "Yağı sıfırla ve hafifçe matlaştır (astar atma)",
        detail:
          "Yüzeyde en ufak yağ kalırsa boya tutmaz. Önce **balata spreyi** ve `400–600` kum zımparayla yağı ve oksidi tamamen temizleyip kurut. Silikon esaslı ısı boyaları doğrudan ham metale atılır — **astar kullanma**.",
      },
      {
        action: "2–3 ince kat sık (arada 10–15 dk bekle)",
        detail:
          "Tek seferde kalın boya atma; `25 cm` mesafeden ince katlar geç. Kalın kat hem dökülür hem de alüminyumun ısı atmasını (soğumasını) azaltır.",
      },
      {
        action: "Motor ısısıyla pişir (kürle)",
        detail:
          "Kuruyunca parçayı takıp motoru rölantide çalıştırarak ısıt; ilk ısınmada hafif duman ve koku normaldir. Boya ısı görüp tam sertleşmeden üstüne **mazot veya balata spreyi damlatma**.",
      },
    ],
    neverDoTitle: "MOTORA ZARAR VERME — BU 4 YERE ASLA BOYA GELMESİN",
    neverDoItems: [
      {
        target: "Conta oturma yüzeyi",
        reason: "Boya kalıntısı yüzey düzlüğünü bozar, yağ veya su kaçırır.",
      },
      {
        target: "Cıvata dişleri ve vida delikleri",
        reason: "Dişlerde boya birikirse cıvata sıkışır veya tam tork tutmaz.",
      },
      {
        target: "Karter havalandırma borusu içi",
        reason: "Boya tozu veya pulu yağ hattına / emmeye kaçmamalıdır.",
      },
      {
        target: "Motor şase kablosu temas noktası",
        reason: "Boya yalıtkandır — şase bağlantısının altına gelirse marş ve şarj zayıflar.",
      },
    ],
  },
  {
    id: "soket-ampul-duy-revizyonu",
    title: "Soket, Ampul Yuvası & Kablo Revizyonu",
    subtitle:
      "30 yıllık oksitli far/sinyal duylarını temizleme, gevşeyen fişleri yeni soket ve makaronla yenileme.",
    category: "elektrik",
    status: "yakinda",
    plannedBullets: [
      "Far, park ve stop ampul yuvalarında oksit temizliği + kontak spreyi uygulaması",
      "Isınıp gevreyen soketlerin standart otomotiv soketi ve ısıyla daralan makaronla yenilenmesi",
      "Koltuk altı ve şase topraklama (eksi hat) noktalarını parlatıp voltaj düşümünü bitirme",
    ],
  },
  {
    id: "ek-sensor-dijital-gosterge",
    title: "Ek Sensör & Dijital Takip Eklentileri",
    subtitle:
      "1994 Besta'nın eski tesisatını kesmeden hararet, akü voltajı ve pratik konfor sensörleri ekleme.",
    category: "sensor",
    status: "yakinda",
    plannedBullets: [
      "Gerçek zamanlı dijital hararet + akü voltaj takip ekranı (kontak beslemeli, ek sigortalı)",
      "Yağmur sensörü ve pratik kabin içi konfor eklentileri",
      "Orijinal tesisatı bozmadan sigorta çoğaltıcı (add-a-circuit) ile temiz bağlantı şeması",
    ],
  },
];
