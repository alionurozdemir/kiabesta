export type CategoryKey = "red" | "amber" | "blue" | "teal";

export interface ArizaPhoto {
  src: string;
  alt: string;
  caption: string;
  callouts?: string[];
}

export interface ArizaSpec {
  slug: string;
  pageNum: number;
  category: CategoryKey;
  categoryLabel: string;
  shortTag: string;
  keywordPill: string;
  trigger: string;
  triggerDetail: string;
  title: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  diagnosis: {
    belirti: string;
    sebep: string;
    hizliTest: string;
  };
  tools: string[];
  bagItems: string[];
  bagTip: string;
  photos: ArizaPhoto[];
  diagramType?: "thermostat" | "clutch" | "shift" | "driveshaft";
  stepsHint: string;
  steps: { title: string; body: string }[];
  warningLevel: "danger" | "caution";
  warningTitle: string;
  warningText: string;
}

export const CATEGORY_META: Record<
  CategoryKey,
  {
    label: string;
    shortLabel: string;
    dotClass: string;
    pillClass: string;
    softCardClass: string;
    borderClass: string;
    textClass: string;
  }
> = {
  red: {
    label: "Hararet & Soğutma",
    shortLabel: "Hararet",
    dotClass: "bg-[#DC2626]",
    pillClass: "bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]",
    softCardClass: "bg-[#FEF2F2] border-[#FECACA]",
    borderClass: "border-[#DC2626]",
    textClass: "text-[#B91C1C]",
  },
  amber: {
    label: "Çalışmıyor / Yakıt & Elektrik",
    shortLabel: "Çalışmıyor",
    dotClass: "bg-[#D97706]",
    pillClass: "bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]",
    softCardClass: "bg-[#FFFBEB] border-[#FDE68A]",
    borderClass: "border-[#D97706]",
    textClass: "text-[#92400E]",
  },
  blue: {
    label: "Debriyaj / Vites / Şaft",
    shortLabel: "Vites / Şaft",
    dotClass: "bg-[#0091FF]",
    pillClass: "bg-[#EFF8FF] text-[#0369A1] border-[#BAE6FD]",
    softCardClass: "bg-[#EFF8FF] border-[#BAE6FD]",
    borderClass: "border-[#0091FF]",
    textClass: "text-[#0369A1]",
  },
  teal: {
    label: "Su Kaçağı & Acil Yama",
    shortLabel: "Su Kaçağı",
    dotClass: "bg-[#16C0A4]",
    pillClass: "bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4]",
    softCardClass: "bg-[#F0FDFA] border-[#99F6E4]",
    borderClass: "border-[#16C0A4]",
    textClass: "text-[#0F766E]",
  },
};

/**
 * 1994 Kia Besta 2.2 Dizel (Mazda R2) — 12 Acil Durum Arıza Kartı
 * İleride bir cümleyi güncellemek veya yeni bir arıza eklemek için bu dosyayı düzenlemeniz yeterlidir.
 */
export const ARIZALAR: ArizaSpec[] = [
  {
    slug: "hararet-yukseldi-hava-alma",
    pageNum: 2,
    category: "red",
    categoryLabel: "HARARET • SOĞUTMA",
    shortTag: "HARARET",
    keywordPill: "Hararet & Hava Alma",
    trigger: "Hararet yükseldi",
    triggerDetail: "kalorifer soğuk üflüyor veya su taşıyor",
    title: "Hararet Yükseldi / Su Kaynıyor",
    subtitle:
      "Hararet ibresi yükseliyor, kalorifer soğuk üflüyor veya su taşıyorsa güvenli şekilde havasını al.",
    seoTitle: "Kia Besta 2.2 Dizel Hararet ve Radyatör Hava Alma Rehberi (Mazda R2)",
    seoDescription:
      "1994 Kia Besta 2.2 dizel (Mazda R2) hararet yükseldiğinde ve su hortumları hava yaptığında adım adım güvenli hava alma, 0.9 Bar kapak ve conta kontrolü.",
    seoKeywords: [
      "kia besta hararet",
      "kia besta hava alma",
      "mazda r2 hararet",
      "kia besta 0.9 Bar radyatör kapağı",
    ],
    diagnosis: {
      belirti:
        "Hararet ibresi yükseldi, **kalorifer soğuk üflüyor** veya su kabından su taşıyor.",
      sebep:
        "Su eksilince **radyatör ve su hortumları hava yapar**; trafikte yükseliyorsa fan zayıftır.",
      hizliTest:
        "Su tam görünse bile **su hortumlarında hava** olabilir; hortumları elinle sıkıp bak.",
    },
    tools: ["5 L Saf Su", "Kalın Bez", "0.9 Bar Kapak", "Teker Takozu"],
    bagItems: [
      "**Radyatör Kapağı:** `0.9 Bar` (`Gates RC124` / Mobis — `1.1 Bar` takma).",
      "**Soğutma Sıvısı:** `5 L` saf su + antifriz karışımı.",
      "**Güvenlik:** Yokuşta park için teker takozu + kalın bez.",
    ],
    bagTip: "Sıcak radyatör kapağını asla çıplak elle açma — en az 20 dk soğut.",
    photos: [
      {
        src: "/images/s02_radiator.png",
        alt: "1994 Kia Besta Mazda R2 ön su radyatörü",
        caption: "Kia Besta / Mazda R2 Ön Radyatör",
      },
      {
        src: "/images/s02_cap_09bar.png",
        alt: "0.9 Bar yüksek tip radyatör kapağı",
        caption: "0.9 Bar Radyatör Kapağı (Sıcakken Açma)",
      },
    ],
    stepsHint: "Sırayla uygula — hararet düşerse devam et",
    steps: [
      {
        title: "Güvenli yerde dur, ön ve arka kaloriferi en sıcağa aç",
        body: "İki kaloriferi **en sıcak ve son fan** kademesine al, **1 dakika** rölantide izle. Hararet ibresi inmiyorsa motoru **hemen durdur**.",
      },
      {
        title: "Motor soğumadan radyatör kapağını açma",
        body: "En az **20–30 dakika** bekle. Kalın bezle ön burundaki radyatör kapağını önce **yarım tur** açıp buhar basıncını al, sonra tamamen aç.",
      },
      {
        title: "Aracı hafif yokuşta burnu yukarı park edip su doldur",
        body: "Radyatör kapağı motordan yüksekte kalsın ki **su hortumlarındaki hava yukarı kolayca çıksın**. El frenini çek, takoz koy (!!kriko üstünde motor çalıştırma!!), suyu doldur.",
      },
      {
        title: "Rölantide üst hortumu sıkarak havayı at",
        body: "Motoru rölantide çalıştır; üst su hortumunu elinle sıkarak **hava kabarcığı bitene kadar** su ekle. `0.9 Bar` kapağı sağlamca kapat.",
      },
    ],
    warningLevel: "danger",
    warningTitle: "KRİTİK UYARI — SİLİNDİR KAPAK / CONTA RİSKİ",
    warningText:
      "Radyatör ağzından **egzoz kokulu kabarcık** hiç kesilmeden geliyorsa veya suya yağ karışmışsa !!kesinlikle sürme!! — kapak/conta hasarı büyür, çekici çağır.",
  },
  {
    slug: "hararet-cok-hizli-yukseldi-termostat",
    pageNum: 3,
    category: "red",
    categoryLabel: "HARARET • SOĞUTMA",
    shortTag: "HARARET",
    keywordPill: "Termostat Kapalı Kaldı",
    trigger: "Hararet birkaç dakikada hızla yükseldi",
    triggerDetail: "üst hortum sıcak, alt hortum soğuk",
    title: "Hararet Çok Hızlı Yükseldi",
    subtitle:
      "Hararet birkaç dakikada yükseliyor; üst hortum sıcak, alt hortum soğuksa termostat açmıyordur.",
    seoTitle: "Kia Besta 2.2 Dizel Termostat Arızası ve WW54EM-88A Parça Kodu",
    seoDescription:
      "Kia Besta 2.2 Mazda R2 termostat kapalı kaldığında nasıl anlaşılır? Neden çift kapaklı Tama WW54EM-88A şarttır ve W54-82 neden takılmamalıdır?",
    seoKeywords: [
      "kia besta termostat",
      "mazda r2 termostat kodu",
      "WW54EM-88A",
      "0K710-15-171",
    ],
    diagnosis: {
      belirti:
        "Hararet ibresi **birkaç dakikada hızla yükseliyor**, ön radyatör hiç soğutmuyor.",
      sebep:
        "Termostat bozulup açılmazsa **ısınan su ön radyatöre gidemez**, motorun içinde kalır.",
      hizliTest:
        "Radyatörün **üst kalın hortumu çok sıcak**, alt hortumu soğuksa termostat su geçirmiyordur.",
    },
    tools: ["10 mm", "12 mm", "Lokma + Cırcır", "5 L Saf Su"],
    bagItems: [
      "**Çift Kapaklı Termostat (88°C):** `Tama WW54EM-88A` (`0K710-15-171`) + conta.",
      "**Yanlış Parça Uyarısı:** !!`W54-82` tek kapaklı Nissan parçasıdır, kullanılmaz!!.",
      "**Takviye:** Sökümde eksilen su için `5 L` saf su / antifriz.",
    ],
    bagTip: "Bu motor sadece çift kapaklı (bypasslı) termostatla soğutur.",
    photos: [
      {
        src: "/images/s03_thermostat_bypass.png",
        alt: "Tama WW54EM-88A çift kapaklı 88 derece termostat",
        caption: "Tama WW54EM-88A — Çift Kapaklı 88°C Termostat",
        callouts: ["Pirinç hava deliği (pim) YUKARI bakmalı", "Alt ikinci kapak (bypass) şart"],
      },
    ],
    diagramType: "thermostat",
    stepsHint: "Motor tamamen soğumadan kapağı sökme",
    steps: [
      {
        title: "Motoru soğut ve ön koltuğu kaldır",
        body: "Haşlanmamak için suyun soğumasını bekle. Ön koltuğu kaldırıp **üst radyatör hortumunun** motora girdiği alüminyum termostat kapağını bul.",
      },
      {
        title: "Termostat kapağını sök ve arızalı parçayı çıkar",
        body: "`10 mm` (veya `12 mm`) lokmayla **2 cıvatayı** sök. Kapağı ayır, bozulan eski termostatı ve ezilmiş contayı temizce çıkar.",
      },
      {
        title: "Yeni termostatı hava deliği yukarı bakacak şekilde tak",
        body: "Yedek `WW54EM-88A` termostatı üzerindeki küçük **hava deliği (pim) YUKARI** gelecek şekilde oturt, kapağı `10/12 mm` dengeli sık.",
      },
      {
        title: "Suyu tamamla ve su hortumlarının havasını al",
        body: "**Hararet & Hava Alma (Sayfa 2)** adımlarıyla hafif yokuşta suyu doldur, hava kabarcığı bitene kadar havasını alıp hararet ibresini kontrol et.",
      },
    ],
    warningLevel: "danger",
    warningTitle: "KRİTİK UYARI — TERMOSTATI SÖKÜP BOŞ BIRAKMA",
    warningText:
      "Bu motorun termostatı **çift kapaklıdır**. Termostatı söküp boş kapatırsan sıcak su radyatöre gitmez, motor içinde dönüp tekrar hararet yapar. Yedek yoksa **40 km/s hızı geçme**.",
  },
  {
    slug: "aku-isigi-yandi-fren-sertlesti-vantilator-kayisi",
    pageNum: 4,
    category: "red",
    categoryLabel: "HARARET • KAYIŞ & FREN",
    shortTag: "KAYIŞ / FREN",
    keywordPill: "Vantilatör / Şarj Kayışı",
    trigger: "Akü ışığı yandı, fren taş gibi sertleşti",
    triggerDetail: "hararet de yükselmeye başladı",
    title: "Akü Işığı Yandı, Fren Taş Gibi Sertleşti",
    subtitle:
      "Göstergede akü ışığı, hararet ve taş gibi fren aynı anda olduysa vantilatör kayışı kopmuştur — hemen dur.",
    seoTitle: "Kia Besta 2.2 Vantilatör Kayışı Ölçüsü (AVX13x1125) ve Fren Vakum Arızası",
    seoDescription:
      "Kia Besta 2.2 dizelde akü ışığı yanıp fren sertleştiğinde ne yapılır? AVX13x1125 kayış değişimi, gerginlik ayarı ve vakum yağ hortumu (0K710-14-710B) uyarısı.",
    seoKeywords: [
      "kia besta vantilatör kayışı",
      "kia besta kayış ölçüsü",
      "AVX13x1125",
      "kia besta fren sertleşti",
      "0K710-14-710B",
    ],
    diagnosis: {
      belirti:
        "Göstergede **akü ışığı yandı**, hararet yükseliyor ve **fren pedalı taş gibi sertleşti**.",
      sebep:
        "Bu araçta fren havasını (vakumu) dinamo üretir; **kayış kopunca akü, vantilatör (fan) ve fren durur**.",
      hizliTest:
        "Ön koltuk altından kasnaklara bak: kayış kopmuş, yerinden atmış veya aşırı gevşektir.",
    },
    tools: ["12 mm", "14 mm", "Kısa Levye", "İş Eldiveni"],
    bagItems: [
      "**Vantilatör Kayışı:** `AVX13x1125` (`Gates 6475MC` / `Dayco 13A1125C` / `Bando 13x1125`).",
      "**Çift Kasnak Notu:** Araçta çift kayış varsa bagajda mutlaka **2 adet** bulunsun.",
      "**Aydınlatma:** Geceyse şarjlı kafa lambası.",
    ],
    bagTip: "Fren desteği kesildiği için dururken pedala iki ayakla güçlü bas.",
    photos: [
      {
        src: "/images/s04_vbelt_autodoc.png",
        alt: "Gates 6475MC AVX13x1125 V kayışı",
        caption: "AVX13x1125 Vantilatör Kayışı (Esneme: 10–12 mm)",
      },
      {
        src: "/images/s04_alternator_ticimax.png",
        alt: "Kia Besta 12V vakumlu alternatör dinamo",
        caption: "12V Alternatör (Dinamo) + Arka Fren Vakumu",
        callouts: ["Arka vakum pompası & yağ hortumu", "Kayış kasnağı"],
      },
    ],
    stepsHint: "Kayış takıldıktan sonra yağ kaçağını da kontrol et",
    steps: [
      {
        title: "Frene güçlü basıp güvenli yerde dur ve motoru kapat",
        body: "Fren vakumu bittiği için pedala **iki ayakla tüm gücünle** bas, el freniyle kademeli destekle. Güvenli yerde durup motoru **hemen kapat**.",
      },
      {
        title: "Alternatör (dinamo) gergi ve alt cıvatalarını gevşet",
        body: "Ön koltuğu kaldır. Dinamonun üst gergi cıvatasını (`12 mm`) ve alt bağlantı cıvatasını (`14 mm`) gevşet, dinamoyu motora doğru it.",
      },
      {
        title: "Yeni AVX13x1125 kayışı takıp gerginliğini ayarla",
        body: "Yeni `AVX13x1125` kayışı kasnaklara oturt. Kısa levye ile dinamoyu gerdir; kayış ortası **başparmakla 10–12 mm** esneyecek sıkılıkta `12/14 mm` sık.",
      },
      {
        title: "Motoru çalıştır ve dinamo arkasında yağ kaçağına bak",
        body: "Marşa bas: göstergedeki **akü ışığı sönmeli**, fren pedalı **yumuşamalı**. Dinamo arkasındaki yağ hortumunda kaçak var mı ışıkla bak.",
      },
    ],
    warningLevel: "danger",
    warningTitle: "KRİTİK UYARI — DİNAMO ARKASI YAĞ HORTUMU",
    warningText:
      "Kayış sağlamken dinamo arkasındaki `0K710-14-710B` **vakum yağ hortumu** patlayıp motor yağı fışkırtıyorsa !!asla sürme!! — motor dakikalar içinde yatak sarar, çekici çağır.",
  },
  {
    slug: "mars-basiyor-arac-calismiyor-mazot-hava",
    pageNum: 5,
    category: "amber",
    categoryLabel: "ÇALIŞMIYOR • YAKIT & MARŞ",
    shortTag: "ÇALIŞMIYOR",
    keywordPill: "Mazot Hava / Filtre",
    trigger: "Marş basıyor ama araç çalışmıyor",
    triggerDetail: "yakıt azaldı veya el pompası yumuşak",
    title: "Marş Basıyor Ama Araç Çalışmıyor",
    subtitle:
      "Marş normal basıyor ama motor almıyor; depo dibe indiyse mazot boruları hava yapmıştır.",
    seoTitle: "Kia Besta 2.2 Dizel Mazot Hava Alma ve Filtre Kodu (Filtron PP 922)",
    seoDescription:
      "1994 Kia Besta 2.2 dizel marş basıyor ama çalışmıyorsa mazot havası nasıl alınır? El pompası (0K70A-23-550A), 17 mm enjektör rekoru ve Filtron PP 922 filtre.",
    seoKeywords: [
      "kia besta mazot hava alma",
      "kia besta çalışmıyor",
      "kia besta mazot filtresi",
      "Filtron PP 922",
      "0K70A-23-550A",
    ],
    diagnosis: {
      belirti:
        "**Marş basıyor ama motor çalışmıyor** — ya da çalışıp birkaç saniyede stop ediyor.",
      sebep:
        "Mazot bittiyse, filtre tıkandıysa veya hortum çatladıysa **mazot borularına hava girer**.",
      hizliTest:
        "El pompasına 5–6 kez bas: **sertleşmiyorsa** mazot borularında hava vardır.",
    },
    tools: ["17 mm Açık Ağız", "10 mm", "12 mm", "Temiz Bez"],
    bagItems: [
      "**Mazot Filtresi:** `Filtron PP 922` veya `MANN WK 920/3`",
      "**Hortum & El Pompası:** `8 mm` yakıt hortumu + kelepçe, el pompası `Valeo MFP101` / `0K70A-23-550A`",
      "**Geceyse:** Şarjlı **kafa lambasını** tak — iki elin serbest kalır.",
    ],
    bagTip: "Önce 1. adımı dene — çoğu zaman parça değiştirmeden çalışır.",
    photos: [
      {
        src: "/images/s05_primer_qukasoft.png",
        alt: "Kia Besta 0K70A-23-550A mazot el pompası ve hava alma vidası",
        caption: "El Pompası & Filtre Kafası (0K70A-23-550A)",
        callouts: ["Üstten basılan el pompası", "10/12 mm hava alma vidası"],
      },
      {
        src: "/images/s05_filter_pp922.png",
        alt: "Filtron PP 922 Kia Besta mazot filtresi ölçü şeması",
        caption: "Mazot Filtresi (Filtron PP 922) — Altında Su Tapası",
      },
    ],
    stepsHint: "Sırayla uygula — motor çalışırsa sonraki adıma geçme",
    steps: [
      {
        title: "Filtreden suyu boşalt ve el pompasıyla havayı al",
        body: "Filtrenin en altındaki su tahliye tapasına bak (su varsa akıt). Filtre kafasındaki `10/12 mm` hava alma vidasını hafifçe gevşet; üstteki el pompasına **kabarcıksız, temiz mazot** gelene kadar basıp vidayı geri sık.",
      },
      {
        title: "El pompası hiç sertleşmiyorsa hortumları kontrol et",
        body: "Defalarca bastığın hâlde pompa hâlâ yumuşaksa `8 mm` lastik yakıt hortumlarında çatlak, gevşek kelepçe veya el pompasının kenarından **mazot sızıntısı** var mı bak; arızalıysa değiştir.",
      },
      {
        title: "Motor hâlâ almıyorsa enjektör somunlarını gevşet",
        body: "Motorun üstündeki enjektörlere giren metal boruların `17 mm` somunlarını (ikişer ikişer veya 4'ünü) **yarım tur** gevşet. Mazot sıçramaması için diplerine **temiz bez** sar.",
      },
      {
        title: "Marşla havayı at, somunları sık ve aracı çalıştır",
        body: "Kontağı çevirip marşa bas; gevşettiğin boru diplerinden **köpüksüz, temiz mazot** fışkırdığını görünce `17 mm` somunları tek tek sık ve motoru çalıştır.",
      },
    ],
    warningLevel: "caution",
    warningTitle: "DİKKAT — MARŞ MOTORUNU YAKMA & GÖZÜNÜ KORU",
    warningText:
      "Marşa tek seferde en fazla **10–12 saniye** bas, aralarda **30 saniye** dinlendir. Gevşettiğin enjektör somunlarını mutlaka bezle sar — yüksek basınçlı mazot cilde veya göze sıçramasın.",
  },
  {
    slug: "mars-basiyor-egzozda-duman-yok-stop-musuru",
    pageNum: 6,
    category: "amber",
    categoryLabel: "ÇALIŞMIYOR • YAKIT & MARŞ",
    shortTag: "ÇALIŞMIYOR",
    keywordPill: "Stop Müşürü / Valfi",
    trigger: "Marş basıyor, egzozda hiç duman yok",
    triggerDetail: 'pompadan "tık" sesi gelmiyor',
    title: "Marş Basıyor, Egzozda Hiç Duman Yok",
    subtitle:
      "Depoda mazot var ve marş basıyor ama egzozda duman yoksa stop müşürü açmıyordur.",
    seoTitle: "Kia Besta 2.2 Stop Müşürü (Mazot Kesici Valf) Arızası ve Acil Çözüm",
    seoDescription:
      "Kia Besta 2.2 dizel marş basıyor ama egzozdan duman çıkmıyorsa Bosch 0 330 001 015 12V stop müşürü testi, aküden direkt kablo ve 24 mm acil iptal yöntemi.",
    seoKeywords: [
      "kia besta stop müşürü",
      "mazot kesici valf arızası",
      "Bosch 0 330 001 015",
      "mazda r2 stop selenoidi",
    ],
    diagnosis: {
      belirti:
        "Marş normal basıyor, depoda mazot var ama egzozdan **hiç duman çıkmıyor**.",
      sebep:
        "Mazot pompasındaki **12V stop müşürüne** elektrik gelmiyor veya iç pistonu sıkışmıştır.",
      hizliTest:
        'Kontağı açınca (marşa basmadan) pompayı dinle: hafif **"tık" sesi yoksa** valf açmıyordur.',
    },
    tools: ["24 mm İnce", "12V Kalem", "1.5 m Kablo", "8/10 mm"],
    bagItems: [
      "**Stop Müşürü (12V):** `Bosch 0 330 001 015` (yedek valf).",
      "**Söküm için:** `8 mm` (`M5` kablo somunu) + `10 mm` (akü `(-)` kutup başı) + temiz bez.",
      "**Test için:** `12V` kontrol kalemi + `1.5 m` yalıtımlı kablo.",
    ],
    bagTip: "Önce fişte 12V ara — çoğu zaman sadece kablo kopuktur.",
    photos: [
      {
        src: "/images/s06_stop_solenoid_hd.png",
        alt: "Bosch 0 330 001 015 12V dizel stop müşürü",
        caption: "Bosch 0 330 001 015 — 12V Stop Müşürü (24 mm)",
        callouts: ["24 mm altıgen gövde", "İç yay ve kauçuk uçlu iğne piston"],
      },
      {
        src: "/images/s06_r2_engine_pump.png",
        alt: "Mazda R2 2.2 dizel motor ve mazot pompası konumu",
        caption: "Mazda R2 Motor — Mazot Pompası Konumu",
      },
    ],
    stepsHint: "Sırayla dene — 2. adımda çalışırsa valfi sökmene gerek yok",
    steps: [
      {
        title: "Stop müşürü ucunda 12V elektrik kontrol et",
        body: "Kontağı aç. Mazot pompası arkasındaki **tek kablolu stop müşürü** ucuna `12V` kontrol kalemi değdir — lamba yanıyor mu bak.",
      },
      {
        title: "Elektrik gelmiyorsa aküden direkt kablo çek",
        body: '12V yoksa `1.5 m` kablo ile akü **(+)** kutbundan müşür fişine direkt elektrik ver. **"Tık"** sesi gelirse marşa basıp yola devam et.',
      },
      {
        title: "12V var ama valf açmıyorsa iç pistonu çıkar",
        body: "Önce akü **(-)** kutbunu (`10 mm`) ve üstteki `M5` kablo somununu (`8 mm`) sök. `24 mm` ince anahtarla müşürü aç; içindeki **küçük yay ve kauçuk uçlu iğne pistonu** çıkarıp boş gövdeyi geri tak.",
      },
      {
        title: "Sanayiye varınca motoru viteste boğarak durdur",
        body: "İç piston çıkarılınca motor **kontakla stop etmez**. El freni ve ayak freni basılıyken **4. veya 5. viteste** debriyajı yavaşça bırakıp durdur.",
      },
    ],
    warningLevel: "danger",
    warningTitle: "KRİTİK GÜVENLİK — PİSTONU DÜŞÜRME & KISA DEVRE",
    warningText:
      "Müşürü sökerken içindeki **yay ve iğne pistonun** pompa içine düşmesine izin verme. Aküden çektiğin kabloyu sökerken **(+)** ucunu şaseye değdirme.",
  },
  {
    slug: "soguk-havada-zor-calisiyor-kizdirma-bujisi",
    pageNum: 7,
    category: "amber",
    categoryLabel: "ÇALIŞMIYOR • SOĞUK HAVA",
    shortTag: "SOĞUKTA",
    keywordPill: "Kızdırma Sistemi",
    trigger: "Soğuk havada zor çalışıyor",
    triggerDetail: "egzozdan beyaz duman atıyor",
    title: "Soğuk Havada Araç Çok Zor Çalışıyor",
    subtitle:
      "Soğuk havada uzun marş basınca egzozdan beyaz duman çıkıyorsa kızdırma bujileri ısıtmıyordur.",
    seoTitle: "Kia Besta 2.2 Kızdırma Bujisi (11V NGK Y-701J / 10.5V Y-107R) Test ve Değişim",
    seoDescription:
      "Kia Besta 2.2 dizel soğukta geç çalışıyorsa 11V NGK Y-701J / Bosch 0 250 202 089 veya erken 10.5V NGK Y-107R buji testi, 7V voltaj tuzağı, 8–10 sn acil kızdırma ve 12 mm derin lokma değişimi.",
    seoKeywords: [
      "kia besta kızdırma bujisi",
      "NGK Y-701J",
      "Bosch 0 250 202 089",
      "NGK Y-107R",
      "kia besta soğukta çalışmıyor",
    ],
    diagnosis: {
      belirti:
        "Soğuk havada uzun marş basınca egzozdan **beyaz duman** atıyor, motor zor çalışıyor.",
      sebep:
        "Dizel motor soğukta **kızdırma bujisi** ısıtmadan yakıtı tutuşturamaz; röle veya bujiler yanmıştır.",
      hizliTest:
        "Kızdırma ışığı yanmıyor ya da ısınınca **tek marşta çalışıyorsa** sorun bujilerdedir.",
    },
    tools: ["12 mm Derin", "7/10 mm", "12V Kalem", "Kalın Kablo"],
    bagItems: [
      "**Kızdırma Bujisi:** `11V` `NGK Y-701J` / `Bosch 0 250 202 089` veya erken seri `10.5V` `NGK Y-107R (1229)` (`M10×1.25` — !!`7V` alma!!).",
      "**Söküm:** Pas sökücü / balata spreyi (sıkışık buji için).",
      "**Acil Besleme:** `1.5 m` kalın kablo (en fazla 8–10 sn).",
    ],
    bagTip: "11V / 10.5V bujilere en fazla 8–10 saniye elektrik ver.",
    photos: [
      {
        src: "/images/s07_glowplug_photo.png",
        alt: "Kia Besta 2.2 kızdırma bujisi",
        caption: "Kızdırma Bujisi (M10×1.25 • 12 mm Altıgen)",
      },
      {
        src: "/images/s07_glowplug_diagram.png",
        alt: "NGK Y-107R (10.5V erken seri) kızdırma bujisi teknik ölçü şeması",
        caption: "NGK Y-107R (10.5V Erken Seri) • 87 mm • 12 mm Altıgen",
        callouts: ["11V / 10.5V ısıtıcı uç (7V alma)", "12 mm altıgen / M4 (7 mm) bara"],
      },
    ],
    stepsHint: "Sıkışık bujiyi zorlama — kırılırsa silindir kapağı sökülür",
    steps: [
      {
        title: "Bujileri birleştiren metal barada 12V kontrol et",
        body: "Kontağı kızdırma konumuna çevir. 4 bujiyi birbirine bağlayan **metal barada** `12V` kontrol kalemi yanıyor mu test et.",
      },
      {
        title: "Röle bozuksa en fazla 8–10 saniye acil kızdırma yap",
        body: "Barada elektrik yoksa kalın kabloyla akü **(+)** ucundan baraya !!en fazla 8–10 saniye!! dokundur, kabloyu çekip hemen marşa bas.",
      },
      {
        title: "Yanık bujiyi tek tek kıvılcım testiyle bul",
        body: "`7 mm` anahtarla M4 somunları söküp barayı ayır. Akü **(+)** kabloyu her buji tepesine anlık dokundur — **kıvılcım yoksa** o buji yanıktır.",
      },
      {
        title: "Yanık bujiyi 12 mm derin lokmayla kırmadan değiştir",
        body: "Kontak kapalı ve akü **(-)** kutbu (`10 mm`) sökükken sıkışıksa pas sökücü sıkıp geri-ileri oynatarak sök. Yeni `11V` (`NGK Y-701J` / `Bosch 0 250 202 089`) veya erken seri `10.5V` (`NGK Y-107R`) bujiyi elle oturtup tatlı sık (`15–20 Nm`).",
      },
    ],
    warningLevel: "danger",
    warningTitle: "KRİTİK UYARI — VOLTAJ TUZAĞI (7V ALMA) & KIRMA RİSKİ",
    warningText:
      "Sökülen bujinin voltajını (`11V` `NGK Y-701J` veya erken seri `10.5V` `NGK Y-107R`) mutlaka teyit et — !!7V buji asla takma!! (ucu şişip kapakta erir). Aküden **10 saniyeden uzun** direkt elektrik de verme.",
  },
  {
    slug: "mars-basmiyor-tik-sesi-elektrik-yok",
    pageNum: 8,
    category: "amber",
    categoryLabel: "ÇALIŞMIYOR • ELEKTRİK & MARŞ",
    shortTag: "ELEKTRİK",
    keywordPill: "Akü / Sigorta / Marş",
    trigger: 'Marş basmıyor, tek "tık" sesi geliyor',
    triggerDetail: "veya araçta hiç elektrik yok",
    title: 'Marş Basmıyor: Tek "Tık" Sesi veya Elektrik Yok',
    subtitle:
      "Göstergeler sönüyor veya alttan tek 'tık' geliyorsa akü, ana sigorta ve marşa bak.",
    seoTitle: "Kia Besta Marş Basmıyor, Tek Tık Sesi ve Elektrik Yok Arızası",
    seoDescription:
      "1994 Kia Besta 2.2 marş basmadığında koltuk altı akü kutup temizliği, 50A/60A ana sigorta kontrolü, 9 dişli marş otomatiği ve dizel takviye protokolü.",
    seoKeywords: [
      "kia besta marş basmıyor",
      "kia besta ana sigorta",
      "kia besta marş motoru 9 diş",
      "dizel akü takviye",
    ],
    diagnosis: {
      belirti:
        'Kontağı çevirince göstergeler **sönüyor**, elektrik yok veya alttan tek **"tık"** geliyor.',
      sebep:
        "Oksitli akü başı, kopmuş **ana sigorta (50A/60A)**, bitik akü veya takılı marş otomatiği.",
      hizliTest:
        'Göstergeler parlak ama tek **"tık"** diyorsa akü dolu, **marş otomatiği** takılıdır.',
    },
    tools: ["10 mm", "12 mm", "600A+ Kablo", "Çekiç Sapı"],
    bagItems: [
      "**Sigorta:** Zımpara + `Mega Oto` 100'lü set + `50A/60A` ana sigorta.",
      "**Ölçüm:** `MAS830L` multimetre (sağlıklı akü en az **12.4V**).",
      "**Takviye:** `600A+` kalın bakır dizel takviye kablosu.",
    ],
    bagTip: "Marş gövdesine vururken canlı B+ ucundan uzak dur.",
    photos: [
      {
        src: "/images/s08_starter_motor.png",
        alt: "Mazda R2 12V 9 dişli marş motoru",
        caption: "12V 9 Dişli Marş Motoru (Çelik Gövdeye Hafif Vuruş)",
        callouts: ["Çelik gövdeye 3–4 hafif vuruş", "Canlı B+ bakır kutba VURMA!"],
      },
      {
        src: "/images/s08_fuses_kit.png",
        alt: "100 adet standart bıçak sigorta seti",
        caption: "Bıçak Sigorta Seti + Akü Yanı Ana Sigorta",
      },
    ],
    stepsHint: "Sırayla kontrol et — çoğu zaman kutup başı gevşektir",
    steps: [
      {
        title: "Koltuk altındaki akü başlarını ve şaseyi temizle",
        body: "Ön koltuğu kaldır. Gevşek veya yeşil oksitli akü kutup başlarını **önce (-) eksi, sonra (+) artı** (`10/12 mm`) sök, **zımparayla** parlat. Şase kablosunun gövde cıvatasını sık; takarken önce **(+)**, en son **(-)** bağla.",
      },
      {
        title: "Hiç elektrik yoksa akü yanındaki ana sigortaya bak",
        body: "Akü **(+)** hattından çıkan kalın `50A/60A` **ana sigorta / eriyen tel** kopmuş mu kontrol et; yanık sigortayı aynı amperde yedekle değiştir.",
      },
      {
        title: 'Göstergeler parlak ama tek "tık" varsa marş gövdesine vur',
        body: "El frenini çek, vitesi **BOŞA** al. Alttan 9 dişli marş motorunun **çelik gövdesine** çekiç sapıyla 3–4 kez hafifçe vurup marşa bas.",
      },
      {
        title: "Kalın bakır kabloyla dizel akü takviyesi yap",
        body: "`600A+` kalın bakır kabloyu önce **(+) → (+)**, sonra **(-) → motor bloğu** bağla. Takviye veren araç **hafif gazda (2000 devir)** 2 dk beklesin, sonra marşa bas.",
      },
    ],
    warningLevel: "caution",
    warningTitle: "DİKKAT — İNCE BENZİNLİ KABLO DİZELİ ÇEVİRMEZ",
    warningText:
      "`90–100 Ah` dizel aküyü ince alüminyum market kablosu çeviremez, sadece ısınır. Mutlaka **kalın bakır dizel takviye kablosu** kullan ve takviye veren aracı 2 dk hafif gazda beklet.",
  },
  {
    slug: "debriyaj-pedali-dipte-kaldi-vitese-gecmiyor",
    pageNum: 9,
    category: "blue",
    categoryLabel: "YÜRÜYEN • DEBRİYAJ",
    shortTag: "DEBRİYAJ",
    keywordPill: "Debriyaj Hidroliği",
    trigger: "Debriyaj pedalı dipte kaldı / yumuşadı",
    triggerDetail: "1. ve geri vitese geçmiyor",
    title: "Debriyaj Pedalı Dipte Kaldı / Vitese Geçmiyor",
    subtitle:
      "Debriyaj pedalı yumuşadı veya dipte kaldıysa hidrolik yağı eksilmiş ya da hava yapmıştır.",
    seoTitle: "Kia Besta Debriyaj Hava Alma ve Alt Merkez (ADM53611 / 0S093-41-920) Rehberi",
    seoDescription:
      "Kia Besta 2.2 debriyaj pedalı boşa düştüğünde DOT 4 hidrolik ekleme, 8/10 mm alt merkez (Blue Print ADM53611 / TCIC CSC-112 / 0S093-41-920) hava alma sırası ve acil hareket yöntemi.",
    seoKeywords: [
      "kia besta debriyaj hava alma",
      "kia besta debriyaj alt merkez",
      "Blue Print ADM53611",
      "TCIC CSC-112",
      "0S093-41-920",
    ],
    diagnosis: {
      belirti:
        "Pedal **sünger gibi** veya dipte kaldı; motor çalışırken **1. ve geri vitese geçmiyor**.",
      sebep:
        "Hidrolik eksilince **debriyaj boruları hava yapar** ya da **alt merkez** yağ kaçırır.",
      hizliTest:
        "Motor kapalıyken vites geçiyor ama çalışırken geçmiyorsa sorun **debriyaj hidroliğindedir**.",
    },
    tools: ["8 mm", "10 mm Yıldız", "50 cm Hortum", "Pet Şişe"],
    bagItems: [
      "**Hidrolik Yağı:** `DOT 4` fren/debriyaj hidroliği (`500 ml`).",
      "**Yedek Alt Merkez:** `Blue Print ADM53611` / `TRW PJD138` / `TCIC CSC-112` (OEM `0S093-41-920` — !!`CY-K01` uymaz!!).",
      "**Hava Alma Kiti:** `50 cm` şeffaf hortum + yarım litrelik boş pet şişe.",
    ],
    bagTip: "Hava alırken hidrolik kabı boşalmasın — sık sık ekle.",
    photos: [
      {
        src: "/images/s09_clutch_slave_csc112.png",
        alt: "Kia Besta debriyaj alt merkezi Blue Print ADM53611 / TCIC CSC-112 (0S093-41-920)",
        caption: "Debriyaj Alt Merkezi — ADM53611 / TCIC CSC-112 (0S093-41-920)",
        callouts: ["8/10 mm hava alma memesi", "Lastik körük kaçak kontrolü"],
      },
    ],
    diagramType: "clutch",
    stepsHint: "İki kişiyle yaklaşık 5 dakikada hava alınır",
    steps: [
      {
        title: "Hidrolik kabını bul ve DOT 4 ile MAX çizgisine doldur",
        body: "Ön burun servis kapağı / göğüs duvarı altındaki **debriyaj hidrolik kabını** `DOT 4` ile doldur; şanzıman yanındaki alt merkezde ıslaklık/kaçak kontrol et.",
      },
      {
        title: "Alt merkez hava memesine şeffaf hortumu geçir",
        body: "Hava alma memesine (`8 mm` veya `10 mm` yıldız) `50 cm` şeffaf hortumu sıkıca geçir, diğer ucunu dibinde az hidrolik bulunan pet şişeye daldır.",
      },
      {
        title: "İki kişi sırayla debriyajın havasını al",
        body: "Yardımcı pedala **4–5 kez basıp dipte tutsun**. Memeyi yarım tur aç, kabarcık çıkınca **kapat**, sonra pedalı bıraksın. Kabarcık bitene kadar tekrarla.",
      },
      {
        title: "Alt merkez tamamen patlaksa acil hareket yöntemi",
        body: "Hidrolik hiç tutmuyorsa önü tamamen boşken motoru kapat, **1. vitese** tak ve **marşla hareket et**. Gazı ayarlayarak sakin hızla en yakın tamirciye ulaş.",
      },
    ],
    warningLevel: "caution",
    warningTitle: "DİKKAT — DOT 4 BOYAYI YAKAR & MARŞLA KALKIŞ",
    warningText:
      "`DOT 4` hidrolik araç boyasını anında yakar — dökülürse bol suyla yıka. Acil marşla kalkışı sadece **düz ve önü tamamen açık** yolda dene; durmak için kontağı kapat.",
  },
  {
    slug: "vites-kolu-bosta-sallaniyor-vites-gecmiyor",
    pageNum: 10,
    category: "blue",
    categoryLabel: "YÜRÜYEN • VİTES",
    shortTag: "VİTES",
    keywordPill: "Vites Halatı & Burç",
    trigger: "Vites kolu boşta sallanıyor, vites geçmiyor",
    triggerDetail: "debriyaj sağlam ama vites tutmuyor",
    title: "Vites Kolu Boşta Sallanıyor / Vites Geçmiyor",
    subtitle:
      "Debriyaj sağlam ama vites kolu boşta sallanıyorsa şanzıman yanındaki halat ucu çıkmıştır.",
    seoTitle: "Kia Besta Vites Halatı Çıkması ve Acil Kelepçe Kilidi (0K710 / 0K71E)",
    seoDescription:
      "1994 Kia Besta vites kolu boşta sallanıyor ve vites geçmiyorsa 0K710-46-500/600 (erken) ve 0K71E-46-500E/600E (1995+) vites halatı plastik burcu ve M10 rot başı acil X kelepçe kilidi.",
    seoKeywords: [
      "kia besta vites geçmiyor",
      "kia besta vites halatı",
      "0K710-46-500",
      "0K710-46-600",
      "0K71E-46-500E",
      "0K71E-46-600E",
    ],
    diagnosis: {
      belirti:
        "Vites kolu **boşta gibi serbest sallanıyor**, bazı vitesler hiç tutmuyor.",
      sebep:
        "Şanzıman yanındaki halatın **plastik burcu kırılmış** veya `M10` ucu pimden çıkmıştır.",
      hizliTest:
        "Debriyaj pedalı normal sertlikteyse sorun şanzımanda değil, **vites halatındadır**.",
    },
    tools: ["Kalın Cırt", "1.5 mm Tel", "Pense", "Teker Takozu"],
    bagItems: [
      "**Sabitleme:** `4.8 mm+` kalın plastik cırt kelepçe + `1.5 mm` bağlama teli.",
      "**Güvenlik:** Teker takozu + şarjlı kafa lambası.",
      "**Referans OEM:** Halatlar `0K710-46-500/600` (erken) veya `0K71E-46-500E/600E` (`1995+`, boy teyitli), `M10` rot `0K710-46-640/650`.",
    ],
    bagTip: "Çapraz kelepçe kilidi sanayiye kadar güvenle götürür.",
    photos: [
      {
        src: "/images/s10_shift_cable_aksoy.png",
        alt: "Kia Besta vites halatı (0K710 erken / 0K71E 1995+) göz burcu ve M10 rot başı",
        caption: "Kia Besta Vites Halatı (0K710 / 0K71E) — Göz & Rot Ucu",
        callouts: ["Halat gözü / plastik burç", "M10 rot başı"],
      },
    ],
    diagramType: "shift",
    stepsHint: "Araç altına girmeden önce motoru mutlaka durdur",
    steps: [
      {
        title: "Motoru kapat, el frenini çek ve tekerlere takoz koy",
        body: "Aracı güvene aldıktan sonra kafa lambasıyla şanzıman yanındaki **2 adet vites halatını** ve manivela pimlerini kontrol et.",
      },
      {
        title: "Yerinden çıkan halat ucunu manivela pimine geri oturt",
        body: "Plastik burcu dağılıp yerinden çıkan **halat gözünü** veya `M10` bağlantı ucunu şanzıman manivela pimine tam yerine geçir.",
      },
      {
        title: 'Pimin üstünden çapraz "X" kelepçe kilidi yap',
        body: 'Pim ve halat gözünün üstünden **2–3 adet kalın cırt kelepçeyi** (`4.8 mm+`) veya `1.5 mm` teli çapraz **"X"** sarıp penseyle sık.',
      },
      {
        title: "Motor kapalıyken tüm vitesleri tek tek test et",
        body: "**1–2–3–4–5–R** geçişleri sorunsuzsa vitesi sert çekmeden sanayiye git ve kalıcı burç veya halat taktır.",
      },
    ],
    warningLevel: "caution",
    warningTitle: "GÜVENLİK KURALI — MOTOR ÇALIŞIRKEN ARAÇ ALTINA GİRME",
    warningText:
      "Şanzıman manivelasını elle oynatırken araç yanlışlıkla vitese geçip hareket edebilir. Motor mutlaka **kapalı**, el freni çekili ve tekerler **takozlu** olsun.",
  },
  {
    slug: "saft-vuruntusu-titreme-cekici-kurali",
    pageNum: 11,
    category: "blue",
    categoryLabel: "YÜRÜYEN • ŞAFT & ÇEKİCİ",
    shortTag: "ŞAFT / ÇEKİCİ",
    keywordPill: "Şaft İstavrozu",
    trigger: 'Kalkışta alttan "küt" sesi geliyor',
    triggerDetail: "50 km/s üstünde koltuk sarsılıyor",
    title: 'Kalkışta Alttan "Küt" Vuruyor / Sarsıntı Var',
    subtitle:
      "Kalkışta vuruntu veya 50 km/s üstünde sarsıntı varsa şaft istavrozu boşluk yapmıştır.",
    seoTitle: "Kia Besta Şaft İstavrozu (GMB GUMZ-9) ve Doğru Çekici Kuralı",
    seoDescription:
      "Kia Besta arkadan itişli 2 parçalı şaft vuruntusu, GMB GUMZ-9 istavroz ölçüsü (26.5x50.4 mm), 14 mm flanş cıvataları ve şanzımanı yakmadan çekici kuralı.",
    seoKeywords: [
      "kia besta şaft istavrozu",
      "GMB GUMZ-9",
      "kia besta şaft vuruntusu",
      "arkadan itişli çekici kuralı",
    ],
    diagnosis: {
      belirti:
        'Kalkışta metalik **"küt"** sesi veya `50–70 km/s` üstünde koltukları sarsan titreşim.',
      sebep:
        "2 parçalı şafttaki **istavroz bilyası** (`GUMZ-9`) dağılmış veya arka flanş cıvataları gevşemiştir.",
      hizliTest:
        "Takozlu, vites boşta ve el freni inikken şaftı salla: **tıkırtı/boşluk** varsa şafttadır.",
    },
    tools: ["2× 14 mm", "12 mm", "Tel", "Keçeli Kalem"],
    bagItems: [
      "**Yedek İstavroz:** `GMB GUMZ-9` (`26.5 × 50.4 mm`, 4 segmanlı).",
      "**Güvenlik & İşaretleme:** Teker takozu + yağlı keçeli kalem (flanş hizası için).",
      "**Bağlama:** Kalın bağlama teli + kafa lambası.",
    ],
    bagTip: "Şaft dağıldıysa sürme — koparsa araç altını parçalar.",
    photos: [
      {
        src: "/images/s11_ujoint_gumz9.png",
        alt: "GMB GUMZ-9 şaft istavrozu ve 4 segmanı",
        caption: "GMB GUMZ-9 Şaft İstavrozu (26.5×50.4 mm)",
      },
    ],
    diagramType: "driveshaft",
    stepsHint: "İstavroz bilyası dağılmışsa kesinlikle sürme",
    steps: [
      {
        title: "Tekerlere takoz koyup güvenli boşluk testi yap",
        body: "Motoru kapat, vitesi **BOŞA** al ve el frenini indir (şafttaki yük boşalsın). Şaftı iki elinle çevirip salla — istavrozda tıkırtı veya orta askıda yırtık ara.",
      },
      {
        title: "Gevşek arka diferansiyel flanş cıvatalarını sık",
        body: "Arka flanştaki **4 adet `14 mm`** (bazı seride `12 mm`) cıvatayı **2 adet `14 mm`** anahtarla karşılıklı kontrol et; gevşekse hemen sık.",
      },
      {
        title: "Hafif boşlukta en fazla 40–50 km/s sür, dağılmışsa dur",
        body: "Sadece hafif boşluk varsa sakin hızla tamirciye git. İstavroz kapağı düşmüş veya bilya dağılmışsa !!kesinlikle sürme!!.",
      },
      {
        title: "Çekici çağırırken doğru şaft kuralını uygula",
        body: "Öncelik **kayar kasa** veya **arka tekeri kaldıran** çekicidir. Arka teker yerde çekilecekse flanşı kalemle işaretle, 4 cıvatayı sök, şaftı **öne + yukarı** bağla.",
      },
    ],
    warningLevel: "danger",
    warningTitle: "KRİTİK UYARI — ARKA TEKER YERDE ŞAFTLI ÇEKİM ŞANZIMANI YAKAR",
    warningText:
      "Şaftı söktükten sonra şanzımandan **arkaya doğru kaymasına izin verme** — aksi hâlde şanzıman yağı boşalır. Sökülen şaft mutlaka **öne itili + yukarı** sıkıca bağlı olsun.",
  },
  {
    slug: "su-hortumu-arka-kalorifer-patladi",
    pageNum: 12,
    category: "teal",
    categoryLabel: "SU KAÇAĞI • ACİL YAMA",
    shortTag: "SU KAÇAĞI",
    keywordPill: "Su Hortumu / Kalorifer",
    trigger: "Koltuk altından buhar ve sıcak su geliyor",
    triggerDetail: "su hortumu patladı",
    title: "Koltuk Altından Buhar ve Sıcak Su Geliyor",
    subtitle:
      "Araç altından buhar ve sıcak su geliyorsa kaloriferi ek boruyla iptal et veya silikon sar.",
    seoTitle: "Kia Besta Su Hortumu ve Arka Kalorifer Patlağı Acil Çözüm",
    seoDescription:
      "1994 Kia Besta arka kalorifer 16 mm hortumu patladığında metal ek boru ile iptal etme ve ana hortuma kendinden kaynayan silikon bant sarma rehberi.",
    seoKeywords: [
      "kia besta su hortumu patladı",
      "kia besta arka kalorifer iptali",
      "16 mm hortum ek borusu",
      "silikon kurtarma bandı",
    ],
    diagnosis: {
      belirti:
        "Koltuk altından veya aracın altından **yoğun beyaz buhar** ve sıcak su fışkırıyor.",
      sebep:
        "Eskiyen kalın su hortumu veya arka kalorifere giden **`16 mm` lastik hortumlar** yarılmıştır.",
      hizliTest:
        "Aracın altından akan suyu takip et: ince `16 mm` çift hortumdaysa **arka kalorifer** patlamıştır.",
    },
    tools: ["7–8 mm", "Tornavida", "16 mm Rekor", "Silikon Bant"],
    bagItems: [
      "**Kalorifer İptali:** `16 mm` metal ek boru (rekor) + `Worldforce` kelepçeler.",
      "**Acil Bant:** Silikon bant (`Tesa 4600` / `Vodaseal` / `Boss Tape`).",
      "**Takviye:** `5 L` saf su + temiz bez.",
    ],
    bagTip: "Kapağı 1. çentikte bırak — basınç yamayı patlatmasın.",
    photos: [
      {
        src: "/images/s12_hose_connector_16mm.png",
        alt: "16 mm metal hortum ek borusu rekoru",
        caption: "16 mm Metal Ek Boru (Rekor)",
      },
      {
        src: "/images/s12_silicone_tape_hd.png",
        alt: "Kendinden kaynayan silikon tamir bandı",
        caption: "Silikon Kaynayan Bant",
      },
      {
        src: "/images/s12_clamps_kit.png",
        alt: "40 parça paslanmaz hortum kelepçe seti",
        caption: "40'lı Paslanmaz Kelepçe Seti",
      },
    ],
    stepsHint: "Haşlanmamak için hortumlara dokunmadan önce 20 dk soğut",
    steps: [
      {
        title: "Motoru hemen durdur ve 20 dakika soğumasını bekle",
        body: "Koltuk kapağını aç, buhar dinip hortumlar elle tutulacak sıcaklığa inmeden müdahale etme.",
      },
      {
        title: "Kaçak arka kaloriferdeyse 16 mm ek boruyla iptal et",
        body: "Motordan arkaya giden **2 adet `16 mm` hortumu** sök. İki ucu `16 mm` **metal ek boru + 2 kelepçe** ile birbirine bağlayıp arka kaloriferi devre dışı bırak.",
      },
      {
        title: "Kaçak ana kalın hortumdaysa silikon bantla sıkıca sar",
        body: "Hortum yüzeyini bezle kurula. Kendinden kaynayan silikon bandı **iki katına kadar gerdirerek** yarığın **5 cm sağına ve soluna en az 6 kat** üst üste sar.",
      },
      {
        title: "Suyu doldur, kapağı 1. çentikte bırakıp sanayiye git",
        body: "Radyatör kapağını **1. çentikte (tam sıkmadan)** bırak ki iç basınç yamayı patlatmasın. Sakin hızla harareti izleyerek sanayiye ulaş.",
      },
    ],
    warningLevel: "caution",
    warningTitle: "USTA İPUCU — SİLİKON BANT GERİLMEDEN KAYNAMAZ",
    warningText:
      "Kendinden kaynayan silikon bant yapışkanlı değildir — şeffaf koruma filmini soyup **iki katına kadar sertçe gerdirerek** kendi üstüne sarınca tek parça kauçuğa dönüşür.",
  },
  {
    slug: "on-radyator-delindi-acil-epoksi-yama",
    pageNum: 13,
    category: "teal",
    categoryLabel: "SU KAÇAĞI • ACİL YAMA",
    shortTag: "RADYATÖR",
    keywordPill: "Radyatör Acil Yama",
    trigger: "Ön radyatörden ince su fışkırıyor",
    triggerDetail: "veya petekten sürekli su damlıyor",
    title: "Ön Radyatörden İnce Su Fışkırıyor",
    subtitle:
      "Hortumlar sağlam ama ön radyatör peteğinde delik varsa 20 dakikada epoksiyle yama yap.",
    seoTitle: "Kia Besta Radyatör Delindi — Sun-Fix Epoksi ile Acil Yama Rehberi",
    seoDescription:
      "Kia Besta ön radyatör peteğinden su fışkırdığında Sun-Fix 2 bileşenli epoksi macunla yolda 20 dakikada yama yapma ve basınçsız sürüş rehberi.",
    seoKeywords: [
      "kia besta radyatör delindi",
      "radyatör acil yama",
      "sun-fix radyatör tamiri",
      "radyatör tıkayıcı zararları",
    ],
    diagnosis: {
      belirti:
        "Ön ızgaradan buhar geliyor; **radyatör peteğinden** ince su fışkırıyor veya damlıyor.",
      sebep:
        "Yoldan sıçrayan taş veya yıllanmış petek metalindeki küçük delikten su kaçıyor.",
      hizliTest:
        "Hortumlar kuru ve sağlamsa, ıslaklık ön petekteyse dıştan **epoksi yama** yapılır.",
    },
    tools: ["Sun-Fix", "Balata Spreyi", "Zımpara", "Temiz Bez"],
    bagItems: [
      "**Metal Epoksi Macun:** `Sun-Fix` 2 bileşenli macun (`100 g`) + `5 L` saf su.",
      "**Yüzey Hazırlığı:** Balata spreyi, ince zımpara, temiz kuru bez.",
      "**Koruma:** İş eldiveni (macunu ellerin temizken yoğurmak için).",
    ],
    bagTip: "Islak metalde epoksi tutmaz — suyu deliğin altına indir.",
    photos: [
      {
        src: "/images/s13_sunfix_epoxy.png",
        alt: "Sun-Fix 2 bileşenli metal epoksi macun",
        caption: "Sun-Fix 2 Bileşenli Macun (2 dk Yoğur)",
      },
      {
        src: "/images/s02_radiator.png",
        alt: "Kia Besta ön radyatör peteği",
        caption: "Ön Radyatör Peteği (Delik Su Üstünde Kuru Olmalı)",
        callouts: ["Kurut + yağı temizle + hafif zımparala"],
      },
    ],
    stepsHint: "Macunun taş gibi sertleşmesi için 15–20 dk sabret",
    steps: [
      {
        title: "Motoru soğut ve suyu deliğin altına indir",
        body: "Motor tamamen soğuyunca radyatör alt musluğundan veya hortumdan biraz su boşalt — **delik noktası tamamen kuru** kalmalı.",
      },
      {
        title: "Delik etrafındaki yağı temizle ve hafif zımparala",
        body: "Delik çevresindeki antifriz ve yağı **balata spreyi + temiz bezle** iyice temizle. Metal yüzeyi **zımpara ile hafifçe pürüzlendirip** kuru tut.",
      },
      {
        title: "Sun-Fix macunu yoğur, deliğe bastır ve 15–20 dk bekle",
        body: "Sarı + mavi macundan eşit parça kopar, **tek renk (yeşil)** olana kadar **2 dk** yoğur. Deliğe bastırarak iyice yedir ve taş gibi sertleşmesini bekle.",
      },
      {
        title: "Suyu tamamla, kapağı 1. çentikte bırakıp radyatörcüye git",
        body: "Radyatör kapağını **1. çentikte (basınçsız)** bırak ki yama açılmasın. Hararet ibresini gözleyerek en yakın radyatörcüye ulaş.",
      },
    ],
    warningLevel: "caution",
    warningTitle: "USTA NOTU — TOZ RADYATÖR TIKAYICI DÖKME",
    warningText:
      "Piyasadaki ucuz toz veya sıvı tıkayıcılar Mazda R2'nin ince **kalorifer peteklerini ve motor su kanallarını tıkar**. Dıştan `Sun-Fix` yama yapıp basınçsız gitmek en güvenli çözümdür.",
  },
];

export function getArizaBySlug(slug: string): ArizaSpec | undefined {
  return ARIZALAR.find((a) => a.slug === slug);
}
