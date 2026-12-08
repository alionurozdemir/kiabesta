import type { CategoryKey } from "./arizalar";

export interface ChecklistGroup {
  id: string;
  title: string;
  theme: CategoryKey | "violet";
  spot?: string;
  items: { id: string; text: string }[];
}

export const SPARE_PART_GROUPS: ChecklistGroup[] = [
  {
    id: "hararet-kayis",
    title: "HARARET & KAYIŞ YEDEKLERİ",
    theme: "red",
    items: [
      { id: "sp-1", text: "**Radyatör Kapağı (0.9 Bar):** `Gates RC124` / Mobis (`1.1 bar` alma)" },
      { id: "sp-2", text: "**Çift Kapaklı Termostat (88°C):** `Tama WW54EM-88A` (`0K710-15-171`) + conta" },
      { id: "sp-3", text: "**Vantilatör (Şarj) Kayışı:** `AVX13x1125` (`Gates 6475MC` / `Dayco` / `Bando 13x1125` — çiftse 2 ad.)" },
      { id: "sp-4", text: "**Soğutma Sıvısı:** `5 L` saf su + `1.5 L` konsantre antifriz" },
    ],
  },
  {
    id: "yakit-elektrik",
    title: "YAKIT & ELEKTRİK YEDEKLERİ",
    theme: "amber",
    items: [
      { id: "sp-5", text: "**Mazot Filtresi:** `Filtron PP 922` / `Mann WK 920/3`" },
      { id: "sp-6", text: "**Mazot El Pompası:** `Valeo MFP101` / `0K70A-23-550A` + `1 m` `8 mm` hortum" },
      { id: "sp-7", text: "**12V Stop Müşürü:** `Bosch 0330001015`" },
      { id: "sp-8", text: "**Kızdırma Bujisi:** `11V` `NGK Y-701J` / `Bosch 0 250 202 089` veya erken seri `10.5V` `NGK Y-107R (1229)` (eski voltajı teyit et — !!`7V` alma!!)" },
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
      { id: "sp-18", text: "**Temizlik & Sabitleme:** Balata spreyi + `4.8 mm+` kalın cırt + `1.5 mm` tel" },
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
      { id: "tl-4", text: "**`7 mm` + `8/10 mm` Yıldız:** Kızdırma M4 barası ve debriyaj memesi için" },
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

export const PART_VERIFY_THUMBS = [
  { src: "/images/s02_cap_09bar.png", label: "0.9 Bar Kapak" },
  { src: "/images/s03_thermostat_bypass.png", label: "WW54EM-88A" },
  { src: "/images/s04_vbelt_autodoc.png", label: "AVX13x1125" },
  { src: "/images/s05_filter_pp922.png", label: "Filtron PP 922" },
  { src: "/images/s06_stop_solenoid_hd.png", label: "Stop Müşürü" },
  { src: "/images/s12_clamps_kit.png", label: "40'lı Kelepçe" },
] as const;

export const WRENCH_MAP = [
  { size: "7 mm", use: "Buji Barası (M4)" },
  { size: "8/10 mm", use: "Debriyaj / Termostat" },
  { size: "12 mm", use: "Buji Derin / Kayış" },
  { size: "14 mm", use: "Şaft (×2) / Dinamo" },
  { size: "17 mm", use: "Enjektör Rekoru" },
  { size: "21 mm", use: "Teker Bijonu" },
  { size: "24 mm", use: "Stop Müşürü" },
] as const;
