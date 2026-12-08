import type { CategoryKey } from "./arizalar";
import type { FitmentStatus } from "./muadil-parcalar";

export interface ChecklistGroup {
  id: string;
  title: string;
  theme: CategoryKey | "violet";
  spot?: string;
  items: { id: string; text: string }[];
}

export interface CriticalSpareCode {
  label: string;
  code: string;
}

export interface CriticalSpareCard {
  number: number;
  id: string;
  title: string;
  subtitle: string;
  image: string;
  fitmentStatus: FitmentStatus;
  linkedIds: string[];
  copyCodes: CriticalSpareCode[];
  mechanicNote: string;
  trapWarning: string;
  arizaSlug: string;
  diyLessonId: string;
}

export const TEN_CRITICAL_SPARES: CriticalSpareCard[] = [
  {
    number: 1,
    id: "v-kayisi-takimi",
    title: "V-Kayışı Takımı",
    subtitle: "Şarj, Vantilatör & Fren Vakumu",
    image: "/images/s04_vbelt_autodoc.png",
    fitmentStatus: "teyitli",
    linkedIds: ["sp-3"],
    copyCodes: [
      { label: "13×1125", code: "Gates 6475MC" },
      { label: "13×1125", code: "Dayco 13A1125C" },
      { label: "OEM", code: "0K016-18-381" },
      { label: "Direksiyon (13×875)", code: "Gates 6465MC" },
    ],
    mechanicNote:
      "Besta 2.2 R2, fren vakumu dinamoda; kayışım hazır (AVX13x1125) — 10–12 mm esnemeyle tak, arkadaki yağ hortumuna da bak.",
    trapWarning:
      "Bazı 1994 serilerde AVX13x1075 (Gates 6473MC) veya çift kanallı kasnak (2 adet eş kayış) çıkar — araç üstünden kontrol et.",
    arizaSlug: "aku-isigi-yandi-fren-sertlesti-vantilator-kayisi",
    diyLessonId: "v-kayisi",
  },
  {
    number: 2,
    id: "radyator-hortumlari",
    title: "Radyatör Hortumları",
    subtitle: "Üst & Alt Ana Su Hortumu (~32–35 mm)",
    image: "/images/bagaj_radiator_hoses.jpg",
    fitmentStatus: "teyitli",
    linkedIds: ["sp-19"],
    copyCodes: [
      { label: "Üst", code: "İbraş 20805" },
      { label: "Alt", code: "İbraş 20803" },
      { label: "Alt", code: "Kautek KI-RH007" },
      { label: "Üst OEM", code: "0K710-15-186" },
      { label: "Alt OEM", code: "0K743-15-185B" },
    ],
    mechanicNote:
      "Üst ve alt hortum bagajda hazır; kelepçeleri yenile, soğukken burnu yokuşta bırakıp radyatör havasını alalım.",
    trapWarning:
      "0K71E-15-186 / 0K71F-15-185 2.7 Hi-Besta içindir, alma! Radyatör ağızları 35 mm, alt hortum 32 mm kademelidir — numune dirsek açısı + şase no teyidiyle al.",
    arizaSlug: "su-hortumu-arka-kalorifer-patladi",
    diyLessonId: "radyator-hortumu",
  },
  {
    number: 3,
    id: "termostat-contasi",
    title: "Termostat & Contası",
    subtitle: "88°C Çift Kapaklı (Alt Bypasslı)",
    image: "/images/s03_thermostat_bypass.png",
    fitmentStatus: "birebir",
    linkedIds: ["sp-2"],
    copyCodes: [
      { label: "Tama", code: "Tama WW54EM-88A" },
      { label: "Vernet", code: "Vernet TH5980.88J" },
      { label: "Gates", code: "Gates TH30788G1" },
      { label: "OEM", code: "0K710-15-171" },
    ],
    mechanicNote:
      "Mazda R2 88°C çift kapaklı termostatım ve contam hazır; pirinç hava pimi yukarı bakacak şekilde takalım.",
    trapWarning:
      "Tek kapaklı 76–82°C (Tama W54-82), 52 mm takma ve asla söküp boş bırakma!",
    arizaSlug: "hararet-cok-hizli-yukseldi-termostat",
    diyLessonId: "termostat",
  },
  {
    number: 4,
    id: "radyator-kapagi",
    title: "Radyatör Kapağı",
    subtitle: "Sadece 0.9 Bar (Küçük Boğaz Ø 45 mm)",
    image: "/images/s02_cap_09bar.png",
    fitmentStatus: "birebir",
    linkedIds: ["sp-1"],
    copyCodes: [
      { label: "Gates", code: "Gates RC124" },
      { label: "Blue Print", code: "Blue Print ADC49902" },
      { label: "Vernet", code: "Vernet RC0050" },
      { label: "OEM", code: "0K202-15-205A" },
    ],
    mechanicNote:
      "Küçük Japon boğaz 0.9 Bar kapak elimde var; motor soğuyunca bunu takalım, sisteme 1.1 Bar kapak takma.",
    trapWarning:
      "1.1 Bar kapak 30 yıllık kalorifer peteğini, radyatörü ve hortumları patlatır!",
    arizaSlug: "hararet-yukseldi-hava-alma",
    diyLessonId: "radyator-hortumu",
  },
  {
    number: 5,
    id: "mazot-filtresi",
    title: "Mazot Filtresi",
    subtitle: "Vidalı Tip (M20 × 1.5)",
    image: "/images/s05_filter_pp922.png",
    fitmentStatus: "teyitli",
    linkedIds: ["sp-5"],
    copyCodes: [
      { label: "Filtron", code: "Filtron PP 922" },
      { label: "MANN", code: "MANN WK 920/3" },
      { label: "Mahle", code: "Mahle KC 59" },
      { label: "Bosch", code: "Bosch 1 457 434 452" },
      { label: "İnce Tip", code: "MANN WK 815 x" },
    ],
    mechanicNote:
      "M20×1.5 mazot filtrem hazır; takmadan içini temiz mazotla doldurup üstteki el pompasıyla havasını alalım.",
    trapWarning:
      "MANN WK 828 (3/4-16 UNF) uymaz! Gövde çapını (93 mm vs 76 mm) eskiyle kıyasla.",
    arizaSlug: "mars-basiyor-arac-calismiyor-mazot-hava",
    diyLessonId: "mazot-filtresi",
  },
  {
    number: 6,
    id: "stop-musuru",
    title: "Stop Müşürü",
    subtitle: "12V Yakıt Kesici (M24 × 1.0 • 24 mm)",
    image: "/images/s06_stop_solenoid_hd.png",
    fitmentStatus: "teyitli",
    linkedIds: ["sp-7"],
    copyCodes: [
      { label: "Bosch", code: "Bosch 0 330 001 015" },
      { label: "Yeni Nesil", code: "Bosch F 002 D13 640" },
      { label: "Delphi", code: "Delphi 7240-112" },
      { label: "Zexel OEM", code: "146650-0720" },
    ],
    mechanicNote:
      "12V mekanik pompa stop müşürü bagajda var; 24 mm ince anahtarla sökerken iç yay ve pistonu pompa içine düşürmeyelim.",
    trapWarning:
      "24V kamyon müşürü ve immobilizerli siyah kutulu müşür uymaz.",
    arizaSlug: "mars-basiyor-egzozda-duman-yok-stop-musuru",
    diyLessonId: "stop-musuru",
  },
  {
    number: 7,
    id: "saft-istavrozu",
    title: "Şaft İstavrozu",
    subtitle: "1–2 Adet (26.5 × 50.4 mm • 4 İç Segman)",
    image: "/images/s11_ujoint_gumz9.png",
    fitmentStatus: "birebir",
    linkedIds: ["sp-11"],
    copyCodes: [
      { label: "GMB", code: "GMB GUMZ-9" },
      { label: "Blue Print", code: "Blue Print ADM53902" },
      { label: "SKF", code: "SKF UJ386" },
      { label: "OEM", code: "0N010-25-060A" },
    ],
    mechanicNote:
      "26.5 mm iç segmanlı GMB GUMZ-9 istavrozum hazır; şaftı sökmeden önce balans işareti koyup preste değişelim.",
    trapWarning:
      "GUMZ-12 (24.06 mm) ve 25 × 63.8 mm uymaz! 2 parçalı şaftta toplam 3 mafsal bulunur.",
    arizaSlug: "saft-vuruntusu-titreme-cekici-kurali",
    diyLessonId: "saft-istavrozu",
  },
  {
    number: 8,
    id: "debriyaj-alt-merkezi",
    title: "Debriyaj Alt Merkezi",
    subtitle: "Hidrolik Döküm (19.05 mm • M10×1.0 Rekor)",
    image: "/images/s09_clutch_slave_csc112.png",
    fitmentStatus: "birebir",
    linkedIds: ["sp-10"],
    copyCodes: [
      { label: "Blue Print", code: "Blue Print ADM53611" },
      { label: "TRW", code: "TRW PJD138" },
      { label: "Japanparts", code: "Japanparts CY-391" },
      { label: "TCIC", code: "TCIC CSC-112" },
      { label: "OEM", code: "0S093-41-920" },
    ],
    mechanicNote:
      "19.05 mm döküm alt merkez ve DOT 4 bagajda var; M10×1.0 konik rekoru sıyırmadan söküp hava memesi üstte takalım.",
    trapWarning:
      "Japanparts CY-K01 (Carnival) ve Avrupa QH CSC112 uymaz!",
    arizaSlug: "debriyaj-pedali-dipte-kaldi-vitese-gecmiyor",
    diyLessonId: "debriyaj-alt-merkezi",
  },
  {
    number: 9,
    id: "kizdirma-bujileri",
    title: "Kızdırma Bujileri",
    subtitle: "En Az 2 Adet (11V / Erken 10.5V • M10×1.25)",
    image: "/images/s07_glowplug_photo.png",
    fitmentStatus: "teyitli",
    linkedIds: ["sp-8"],
    copyCodes: [
      { label: "11V", code: "NGK Y-701J" },
      { label: "10.5V Erken", code: "NGK Y-107R" },
      { label: "11V", code: "Bosch 0 250 202 089" },
      { label: "11V", code: "BERU GN 005" },
      { label: "OEM", code: "0K710-18-140" },
    ],
    mechanicNote:
      "12 mm derin lokmayla zorlamadan söküp eski voltajı (11V / 10.5V) kontrol edelim, yedek bujilerim hazır.",
    trapWarning:
      "7V buji asla alma (ucu şişip kapakta erir)! Eski bujinin voltajını mutlaka teyit et.",
    arizaSlug: "soguk-havada-zor-calisiyor-kizdirma-bujisi",
    diyLessonId: "kizdirma-bujisi",
  },
  {
    number: 10,
    id: "acil-tamir-sivi-seti",
    title: "Acil Tamir & Sıvı Seti",
    subtitle: "Kelepçe, Epoksi, Silikon Bant, 16 mm Ek & 5 L Saf Su + 1.5 L Antifriz",
    image: "/images/bagaj_emergency_kit.jpg",
    fitmentStatus: "birebir",
    linkedIds: ["sp-4", "sp-14", "sp-15", "sp-16", "sp-17", "sp-18"],
    copyCodes: [
      { label: "Epoksi", code: "Sun-Fix 100 g Epoksi" },
      { label: "Bant", code: "Tesa 4600 Silikon Bant" },
      { label: "Kalorifer", code: "16 mm Metal Ek Boru" },
      { label: "Kelepçe", code: "Worldforce 40'lı Kelepçe" },
      { label: "Sıvı", code: "5 L Saf Su + 1.5 L Antifriz" },
    ],
    mechanicNote:
      "16 mm ek boru, paslanmaz kelepçe, epoksi macun ve saf suyum bagajda hazır — geçici yama veya kalorifer iptali hemen yapılır.",
    trapWarning:
      "Toz/sıvı radyatör tıkayıcı asla dökme (kalorifer ve radyatör peteklerini tıkar).",
    arizaSlug: "on-radyator-delindi-acil-epoksi-yama",
    diyLessonId: "arka-kalorifer-yama",
  },
];

export const SPARE_PART_GROUPS: ChecklistGroup[] = [
  {
    id: "hararet-kayis",
    title: "HARARET & KAYIŞ YEDEKLERİ",
    theme: "red",
    items: [
      { id: "sp-1", text: "**Radyatör Kapağı (0.9 Bar):** `Gates RC124` / Mobis (`1.1 Bar` alma)" },
      { id: "sp-2", text: "**Çift Kapaklı Termostat (88°C):** `Tama WW54EM-88A` (`0K710-15-171`) + conta" },
      { id: "sp-3", text: "**Vantilatör (Şarj) Kayışı:** `AVX13x1125` (`Gates 6475MC` / `Dayco` / `Bando 13x1125` — çiftse 2 ad.)" },
      { id: "sp-19", text: "**Radyatör Hortumları (Üst & Alt):** Üst `İbraş 20805` (`0K710-15-186`) + Alt `İbraş 20803` / `Kautek KI-RH007` (`0K743-15-185B` — !!`0K71E/F` 2.7 içindir, alma!!)" },
      { id: "sp-4", text: "**Soğutma Sıvısı:** `5 L` saf su + `1.5 L` konsantre antifriz" },
    ],
  },
  {
    id: "yakit-elektrik",
    title: "YAKIT & ELEKTRİK YEDEKLERİ",
    theme: "amber",
    items: [
      { id: "sp-5", text: "**Mazot Filtresi:** `Filtron PP 922` / `MANN WK 920/3`" },
      { id: "sp-6", text: "**Mazot El Pompası:** `Valeo MFP101` / `0K70A-23-550A` + `1 m` `8 mm` hortum" },
      { id: "sp-7", text: "**12V Stop Müşürü:** `Bosch 0 330 001 015`" },
      { id: "sp-8", text: "**Kızdırma Bujisi (en az 2 ad.):** `11V` `NGK Y-701J` / `Bosch 0 250 202 089` veya erken seri `10.5V` `NGK Y-107R (1229)` (eski voltajı teyit et — !!`7V` alma!!)" },
      { id: "sp-9", text: "**Sigortalar:** `Mega Oto` 100'lü bıçak seti + `50A/60A` ana sigorta" },
    ],
  },
  {
    id: "yuruyen-aktarma",
    title: "YÜRÜYEN & AKTARMA YEDEKLERİ",
    theme: "blue",
    items: [
      { id: "sp-10", text: "**Debriyaj Alt Merkezi:** `Blue Print ADM53611` / `TRW PJD138` / `TCIC CSC-112` (`0S093-41-920` — !!`CY-K01` uymaz!!)" },
      { id: "sp-11", text: "**Şaft İstavrozu:** `GMB GUMZ-9` (`26.5×50.4 mm`, 4 segmanlı)" },
      { id: "sp-12", text: "**Hidrolik Yağı:** `DOT 4` fren/debriyaj hidroliği (`500 ml`)" },
      { id: "sp-13", text: "**Takviye Motor Yağı:** `1 L` `15W-40` dizel motor yağı (`API CF-4/CI-4`)" },
    ],
  },
  {
    id: "acil-yama",
    title: "ACİL YAMA & HORTUM KURTARMA",
    theme: "teal",
    items: [
      { id: "sp-14", text: "**Silikon Kurtarma Bandı:** `Tesa 4600` / `Vodaseal` / `Boss Tape`" },
      { id: "sp-15", text: "**Metal Epoksi Macun:** `Sun-Fix` 2 bileşenli macun (`100 g`)" },
      { id: "sp-16", text: "**Kalorifer Ek Borusu:** `16 mm` metal hortum ek borusu (rekor)" },
      { id: "sp-17", text: "**Hortum Kelepçeleri:** `Worldforce` 40'lı paslanmaz set (`12–50 mm`)" },
      { id: "sp-18", text: "**Temizlik & Sabitleme:** Balata spreyi + pas sökücü + `4.8 mm+` kalın cırt + `1.5 mm` tel" },
    ],
  },
];

export const TOOL_MODULE_GROUPS: ChecklistGroup[] = [
  {
    id: "modul-1",
    title: "MODÜL 1 — RULO BEZ ANAHTAR SETİ",
    theme: "blue",
    spot: "Sol yan göz — rulo sarılı (eksik anahtar gözle hemen görünür)",
    items: [
      { id: "tl-1", text: "`İzeltaş 0320 / 0330` 12 Parça Rulo Bez Kombine Anahtar (`8–24 mm`)" },
      { id: "tl-2", text: "**Ekstra `14 mm` Kombine:** Arka şaft flanşını karşılıklı tutmak için" },
      { id: "tl-3", text: "**`24 mm` İnce Açık Ağız:** Dar alandaki stop müşürünü sökmek için" },
      { id: "tl-4", text: "**`7 mm` + `8/10 mm` Yıldız + `10 mm` Rekor Anahtarı:** Kızdırma M4 barası, debriyaj memesi ve konik rekor için" },
    ],
  },
  {
    id: "modul-2",
    title: "MODÜL 2 — KAPAKLI LOKMA & EL ALETLERİ",
    theme: "violet",
    spot: "Ön koltuk arkası — kilitli sert metal/plastik kutu",
    items: [
      { id: "tl-5", text: '`İzeltaş 1113` 1/2" 24 Parça Metal Kutulu Lokma (`10–32 mm` + cırcır)' },
      { id: "tl-6", text: "**`12 mm` Derin Lokma (Ekstra):** Kızdırma bujisini kırmadan sökmek için" },
      { id: "tl-7", text: "**Tornavida & Kavrama:** Düz + yıldız tornavida, kombine pense, yan keski" },
      { id: "tl-8", text: "**`21 mm` Bijon Anahtarı + Uzatma:** Jant sökümü için bagajda sabit" },
    ],
  },
  {
    id: "modul-3",
    title: "MODÜL 3 — AYDINLATMA & ELEKTRİK TEST",
    theme: "amber",
    spot: "Torpido / kapı cebi — karanlıkta ilk ulaşılacak modül",
    items: [
      { id: "tl-9", text: "`Watton WT-629` Şarjlı Kafa Lambası (**iki el serbest** — koltuk altı için şart)" },
      { id: "tl-10", text: "`Watton WT-297` Mıknatıslı Tamirci Feneri (şaseye veya kaportaya yapışır)" },
      { id: "tl-11", text: "`Robodünya MAS830L` Dijital Multimetre + `12V` kontrol kalemi" },
      { id: "tl-12", text: "**`1.5 m` Kalın Acil Kablo:** İzole bant + ince zımpara ile birlikte" },
    ],
  },
  {
    id: "modul-4",
    title: "MODÜL 4 — AĞIR KURTARMA & HİDROLİK",
    theme: "teal",
    spot: "Bagaj arka köşe — ağır fermuarlı bez kurtarma çantası",
    items: [
      { id: "tl-13", text: "**`600A+` Kalın Bakır Takviye Kablosu** (ince alüminyum kablo dizeli çevirmez)" },
      { id: "tl-14", text: "**`50 cm` Şeffaf Hortum + `0.5 L` Pet Şişe** (debriyaj hava alma için)" },
      { id: "tl-15", text: "**2 Ad. Teker Takozu + Çekiç + Kısa Levye** (güvenlik, marş ve kayış)" },
      { id: "tl-16", text: "**Kalın Havlu Bez + İş Eldiveni + Yağlı Kalem** (kapak açma ve şaft işareti)" },
    ],
  },
];

export const WRENCH_MAP = [
  { size: "7 mm", use: "Buji Barası (M4)" },
  { size: "8/10 mm", use: "Debriyaj / Termostat" },
  { size: "12 mm", use: "Buji Derin / Kayış" },
  { size: "14 mm", use: "Şaft (×2) / Dinamo" },
  { size: "17 mm", use: "Enjektör Rekoru" },
  { size: "21 mm", use: "Teker Bijonu" },
  { size: "24 mm", use: "Stop Müşürü" },
] as const;
