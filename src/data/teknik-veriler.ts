export interface TechSpecCard {
  id: string;
  title: string;
  theme: "violet" | "red" | "amber" | "teal" | "blue" | "emerald";
  rows: { label: string; value: string }[];
}

export const TECH_SPEC_CARDS: TechSpecCard[] = [
  {
    id: "motor",
    title: "MOTOR & MEKANİK AYARLAR",
    theme: "violet",
    rows: [
      { label: "Motor Kodu", value: "**Mazda R2** • `2184 cc` 4 Sil. SOHC 8V Atmosferik Dizel" },
      { label: "Ateşleme Sırası", value: "`1 – 3 – 4 – 2`" },
      { label: "Rölanti Devri", value: "`725 – 750 RPM`" },
      { label: "Supap (Soğuk)", value: "Emme `0.25 mm` | Egzoz `0.35 mm`" },
      { label: "Triger Kayışı", value: "`164 Diş × 25.4 mm` (`ContiTech CT532` / `Gates 5300XS`)" },
      { label: "Kızdırma Bujisi", value: "`11V` `NGK Y-701J` / `Bosch 0 250 202 089` • Erken `10.5V` `NGK Y-107R` (`12 mm` / `M4=7 mm`)" },
      { label: "Marş / Akü", value: "Marş `12V 9 Diş` | Akü `12V 90–100 Ah`" },
    ],
  },
  {
    id: "sivilar",
    title: "SIVI KAPASİTELERİ & YAĞ NUMARALARI",
    theme: "red",
    rows: [
      { label: "Motor Yağı", value: "**`5.8 – 6.5 L`** • `15W-40` (API CF-4/CI-4)" },
      { label: "Karter Tapası", value: "`17 / 19 mm` (`M14 × 1.5`)" },
      { label: "Soğutma Suyu", value: "**`8.5 – 9.0 L`** • `%50` Antifriz (`0.9 Bar`)" },
      { label: "Manuel Şanzıman", value: "**`2.0 – 2.2 L`** • `75W-90 / 80W-90 GL-4`" },
      { label: "Diferansiyel", value: "**`1.3 – 1.6 L`** • `85W-90 GL-5`" },
      { label: "Fren / Debriyaj", value: "`DOT 4` Hidrolik" },
      { label: "Hid. Direksiyon", value: "`ATF Dexron II / III`" },
    ],
  },
  {
    id: "filtreler",
    title: "FİLTRELER & TERMOSTAT KODLARI",
    theme: "amber",
    rows: [
      { label: "Yağ Filtresi (65 mm)", value: "**`MANN W 811/80`** / **`Filtron OP 617`** / `Mahle OC 205` (eski `W 920/41` üretimden kalktı)" },
      { label: "Yağ Filtresi (98 mm)", value: "**`MANN W 1114/80`** / **`Filtron OP 589`** — !!`W 814/80`, `W 920/45` ve `M26×1.5` UYMAZ!!" },
      { label: "Mazot Filtresi", value: "**`Filtron PP 922`** / **`MANN WK 920/3`** / `Mahle KC 59` (!!`WK 828` UYMAZ!!)" },
      { label: "Mazot El Pompası", value: "`Valeo MFP101` / `0K70A-23-550A`" },
      { label: "Stop Müşürü", value: "**`Bosch 0 330 001 015`** (`12V` • `24 mm`)" },
      { label: "Termostat 88°C", value: "**`Tama WW54EM-88A`** Çift Kapaklı (!!`W54-82` ve `52 mm` OLMAZ!!)" },
      { label: "Devirdaim (Su Pomp.)", value: "**`GMB GWMZ-30A`** / `Aisin WPZ-014` (`22 Diş` triger tahrikli — !!`GWMZ-35A` UYMAZ!!)" },
    ],
  },
  {
    id: "kayislar",
    title: "KAYIŞLAR & AKTARMA KODLARI",
    theme: "teal",
    rows: [
      { label: "Vantilatör Kayışı", value: "**`AVX13x1125`** (`Gates 6475MC` / `Dayco` / `Bando`)" },
      { label: "Kayış Teyidi", value: "Araçtan `1075/1125` ve tek/çift teyit et; esneme `10–12 mm`" },
      { label: "Direksiyon Kayışı", value: "**`AVX13x875`**" },
      { label: "Debriyaj Alt Mrk.", value: "`Blue Print ADM53611` / `TRW PJD138` / `TCIC CSC-112` (`0S093-41-920` — !!`CY-K01` UYMAZ!!)" },
      { label: "Vites Halatı", value: "`0K710-46-500/600` (erken) veya `0K71E-46-500E/600E` (`1995+`, boy teyitli)" },
      { label: "Şaft İstavrozu", value: "**`GMB GUMZ-9`** (`26.5 × 50.4 mm`)" },
    ],
  },
  {
    id: "lastik",
    title: "LASTİK BASINCI (PSI) & BİJON",
    theme: "blue",
    rows: [
      { label: "Standart Lastik", value: "**`185R14C (8PR)`** Ticari Yük Lastiği" },
      { label: "Boş Basınç", value: "Ön **`50–51 PSI`** | Arka **`50–58 PSI`**" },
      { label: "Yüklü Basınç", value: "Ön **`54–58 PSI`** | Arka **`60 PSI`**" },
      { label: "Alternatif Ebat", value: "`205R14C`: Ön **`48 PSI`** | Arka **`55 PSI`**" },
      { label: "Jant / Bijon", value: "`6×139.7` • Göbek `108.1 mm` • **`21 mm`** (`M12×1.5`)" },
    ],
  },
  {
    id: "on-duzen",
    title: "ÖN DÜZEN (ROT / KAMBER / KASTER)",
    theme: "emerald",
    rows: [
      { label: "Toplam Rot (Toe)", value: "**`0°00' – +0°38'`** (`0 – +3.8 mm` içe kapanık)" },
      { label: "Kamber (Camber)", value: "**`0°00' ± 0°30'`**" },
      { label: "Kaster (Caster)", value: "**`+3°20' – +4°10'`**" },
      { label: "Çekiş Tipi", value: "Arkadan İtişli (RWD) — 2 Parçalı Şaft" },
      { label: "Çekici Kuralı", value: "Kayar kasa / arka teker havada; yerde `4× 14 mm` flanş sök" },
    ],
  },
];
