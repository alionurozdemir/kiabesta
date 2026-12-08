export type DiyCategoryKey =
  | "rutin-bakim"
  | "sogutma-kayis"
  | "yakit-elektrik"
  | "aktarma-yuruyen";

export type DiyDifficulty = "kolay" | "orta" | "tezgah";

export interface DiyPartCode {
  label: string;
  code: string;
}

export interface DiyStep {
  action: string;
  detail: string;
}

export interface DiyLesson {
  number: number;
  id: string;
  title: string;
  category: DiyCategoryKey;
  interval: string;
  whyLearn: string;
  difficulty: DiyDifficulty;
  duration: string;
  tools: string[];
  partCodes: DiyPartCode[];
  steps: DiyStep[];
  mechanicVideoPrompt: string;
  safetyWarning: string;
  arizaSlug?: string;
}

export interface MechanicBoundaryItem {
  id: string;
  title: string;
  interval: string;
  reason: string;
}

export const DIY_CATEGORY_META: Record<
  DiyCategoryKey,
  { label: string; shortLabel: string; dotClass: string; pillClass: string }
> = {
  "rutin-bakim": {
    label: "Rutin Bakım",
    shortLabel: "Rutin Bakım",
    dotClass: "bg-[#00C07A]",
    pillClass: "border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]",
  },
  "sogutma-kayis": {
    label: "Soğutma & Kayış",
    shortLabel: "Soğutma & Kayış",
    dotClass: "bg-[#DC2626]",
    pillClass: "border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]",
  },
  "yakit-elektrik": {
    label: "Yakıt & Elektrik",
    shortLabel: "Yakıt & Elektrik",
    dotClass: "bg-[#D97706]",
    pillClass: "border-[#FDE68A] bg-[#FFFBEB] text-[#92400E]",
  },
  "aktarma-yuruyen": {
    label: "Aktarma & Yürüyen",
    shortLabel: "Aktarma & Yürüyen",
    dotClass: "bg-[#0091FF]",
    pillClass: "border-[#BAE6FD] bg-[#EFF8FF] text-[#0369A1]",
  },
};

export const DIY_CATEGORY_ORDER: DiyCategoryKey[] = [
  "rutin-bakim",
  "sogutma-kayis",
  "yakit-elektrik",
  "aktarma-yuruyen",
];

export const DIY_DIFFICULTY_META: Record<
  DiyDifficulty,
  { label: string; pillClass: string }
> = {
  kolay: {
    label: "Kolay • Yol Kenarı",
    pillClass: "border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]",
  },
  orta: {
    label: "Orta • Sakin El İşi",
    pillClass: "border-[#FDE68A] bg-[#FFFBEB] text-[#92400E]",
  },
  tezgah: {
    label: "Söküm Kendin • Pres Tezgah",
    pillClass: "border-[#DDD6FE] bg-[#F3F0FF] text-[#6647F0]",
  },
};

/**
 * 1994 Kia Besta 2.2 Dizel (Mazda R2) — Ustadan Bir Kere Öğren, Ömür Boyu Kendin Yap!
 * Yeni beceri eklemek için bu diziye 1 obje eklemeniz yeterlidir.
 */
export const DIY_LESSONS: DiyLesson[] = [
  {
    number: 1,
    id: "koltuk-kapagi-stepne",
    title: "Ön Koltuk Kapağı Açma, Parça Yerleri & Stepne / Kriko Güvenliği",
    category: "rutin-bakim",
    interval: "İlk gün 1 kere öğren • Uzun yol öncesi hızlı kontrol",
    whyLearn:
      "Gece karanlığında veya yağmurda hararet, akü ya da kayış için hangi mandalın nerede olduğunu bilmek panik yaşamayı bitirir.",
    difficulty: "kolay",
    duration: "10 dk",
    tools: ["21 mm Bijon", "Kriko", "2 Ad. Teker Takozu", "Kafa Lambası"],
    partCodes: [
      { label: "Bijon Anahtarı", code: "21 mm" },
      { label: "Takoz", code: "2 Adet Teker Takozu" },
    ],
    steps: [
      {
        action: "Ön koltuk kapağını aç ve sabitle:",
        detail:
          "1994 Besta'da ön koltuk mandalı ve kilit dili kasaya göre farklılık gösterebilir; koltuğu geriye kaldırıp emniyet kancasının / desteğinin tam oturduğundan emin ol.",
      },
      {
        action: "6 ana parçanın yerini gözünle işaretle:",
        detail:
          "Yağ çubuğu, **mazot el pompası**, **stop müşürü**, **termostat gövdesi**, **dinamo / V-kayışı** ve **akü + ana sigorta** yerlerini parmağınla tek tek bul.",
      },
      {
        action: "Stepne indirme ve kriko basma noktasını dene:",
        detail:
          "Arka alttaki stepne tutucu mekanizmasının (zincirli vinç veya sepet cıvatası) paslanıp kaynamadığını test et; krikoyu şase kirişine basmadan önce **teker takozu** koy.",
      },
    ],
    mechanicVideoPrompt:
      "Usta, koltuk kapağını açıp şu 6 parçayı (termostat, stop müşürü, mazot el pompası, kızdırma barası, dinamo kayışı, ana sigorta) parmağınla göster; bir de bu aracın stepnesini indirme ve kriko basma yerini videoya çekeyim.",
    safetyWarning:
      "Ön koltuk kapağı desteğini tam kilitlemeden elini motora sokma; kriko altındayken teker takozu olmadan aracın altına asla yatma.",
  },
  {
    number: 2,
    id: "mazot-filtresi",
    title: "Mazot Filtresi Nasıl Değiştirilir & Hava Nasıl Alınır?",
    category: "rutin-bakim",
    interval: "Her 10.000–15.000 km • Su tahliyesi her 5.000 km",
    whyLearn:
      "Kirli yakıt veya hava yapan dizel en çok yolda bırakan sebeptir; bunu 1 kere öğrenince her şehirde 15 dakikada aracı kendin yürütürsün.",
    difficulty: "kolay",
    duration: "15–20 dk",
    tools: ["10/12 mm Anahtar", "Filtre Kayışı", "17 mm Açık Ağız", "Bez"],
    partCodes: [
      { label: "Filtron", code: "Filtron PP 922" },
      { label: "MANN", code: "MANN WK 920/3" },
      { label: "Mahle", code: "Mahle KC 59" },
      { label: "İnce Tip", code: "MANN WK 815 x" },
    ],
    steps: [
      {
        action: "Alt su sensörünü sök, eski filtreyi çevirip çıkar:",
        detail:
          "Alt tahliye/su sensörü kablosunu ayırıp küçük bir kap koy; filtreyi saat yönünün tersine çevirerek kütükten sök ve gövde çapını (`93 mm` mi `76 mm` mi) yeniyle kıyasla.",
      },
      {
        action: "Yeni filtreyi temiz mazotla doldurup elle sık:",
        detail:
          "Yeni filtrenin üst lastik contasını parmağınla hafifçe yağla/mazotla ıslat, içini temiz mazotla doldur ve kütüğe **sadece elle** tatlıca sık (anahtarla ezme).",
      },
      {
        action: "Üst el pompasıyla sistemin havasını al:",
        detail:
          "Kütük üstündeki `10/12 mm` hava alma vidasını hafifçe gevşet, üstteki el pompasına **kabarcıksız temiz mazot** gelene kadar bas ve pompayı sertleşmiş hâlde tutarken vidayı sık.",
      },
      {
        action: "Çalışmazsa enjektör borusundan son havayı at:",
        detail:
          "Marş basıp çalışmazsa `17 mm` açık ağızla 1–2 enjektör somununu yarım tur gevşetip bezle sar, kısa marşla köpüksüz mazot fışkırınca hemen sık.",
      },
    ],
    mechanicVideoPrompt:
      "Usta, filtreyi sökerken alttaki su sensörünün kablosunu nereden ayırıyoruz ve hava alma vidası hangisi? Bir de el pompası kaç basışta sertleşiyor, videoda göster.",
    safetyWarning:
      "`MANN WK 828` (`3/4-16 UNF`) Besta'nın `M20 × 1.5` kütüğüne uymaz! Enjektör hattından hava alırken marşa `10–12 saniyeden` uzun basma, aralarda `30 saniye` dinlendir; etrafta alev/sigara olmasın.",
    arizaSlug: "mars-basiyor-arac-calismiyor-mazot-hava",
  },
  {
    number: 3,
    id: "kizdirma-bujisi",
    title: "Kızdırma Bujisi Nasıl Test Edilir & Kırmadan Değiştirilir?",
    category: "yakit-elektrik",
    interval: "Soğukta zor çalışınca • Kış öncesi ölçüm (yaklaşık 2–3 yılda bir)",
    whyLearn:
      "Kışın soğuk şehirde sabah çalışmayan dizeli tek tek buji testiyle teşhis edip kırıp kapak söktürmeden değiştirebilirsin.",
    difficulty: "orta",
    duration: "25–35 dk",
    tools: ["7 mm Yıldız", "10 mm", "12 mm Derin Lokma", "Pas Sökücü", "12V Kalem / Multimetre"],
    partCodes: [
      { label: "11V", code: "NGK Y-701J" },
      { label: "11V", code: "Bosch 0 250 202 089" },
      { label: "11V", code: "BERU GN 005" },
      { label: "10.5V Erken", code: "NGK Y-107R" },
    ],
    steps: [
      {
        action: "Kontak KAPALI, akü BAĞLI iken yanık bujiyi test et:",
        detail:
          "`7 mm` ile M4 somunları söküp 4 bujiyi birleştiren metal barayı ayır. Akü **(+)** ucundan ince kabloyu her buji tepesine anlık dokundur — **kıvılcım yoksa** (veya multimetrede `0.8–1.5 Ω` okumuyorsa) o buji yanıktır.",
      },
      {
        action: "Sökmeden ÖNCE akü (-) kutbunu ayır:",
        detail:
          "Test bittikten sonra anahtarla kısa devre yapmamak için `10 mm` anahtarla akünün **(-)** eksi kutbunu mutlaka sök.",
      },
      {
        action: "12 mm derin lokmayla zorlamadan, ileri-geri oynatarak sök:",
        detail:
          "Buji diplerini üfleyip pas sökücü sık, 10 dakika bekle. Sıkışıksa asla abanma — çeyrek tur aç, hafifçe geri kapat yaparak dişleri kırmadan çıkar.",
      },
      {
        action: "Eski voltajı oku ve yeni bujiyi elle oturt:",
        detail:
          "Çıkan bujinin üstündeki damgayı (`11V` `NGK Y-701J` mi, erken `10.5V` `NGK Y-107R` mi) teyit et. Yeniyi elle diş kaptırmadan takıp tatlı sık (`15–20 Nm`), barayı bağla ve akü **(-)** ucunu tak.",
      },
    ],
    mechanicVideoPrompt:
      "Usta, bu araçtaki bujilerin 11V mi 10.5V mi olduğunu ve sıkışmış bujiyi kırmadan hissiyatla nasıl geri-ileri oynattığını videoya alayım.",
    safetyWarning:
      "!!7V buji asla takma!! (ucu şişip silindir kapağında erir). Testi kontak kapalı akü bağlıyken yap, söküm öncesi mutlaka akü (-) kutbunu ayır; kırılan buji silindir kapağı söktürür!",
    arizaSlug: "soguk-havada-zor-calisiyor-kizdirma-bujisi",
  },
  {
    number: 4,
    id: "radyator-hortumu",
    title: "Radyatör Hortumu Nasıl Değiştirilir & Yokuşta Hava Nasıl Alınır?",
    category: "sogutma-kayis",
    interval: "Şişme / çatlak / sertleşme görünce • 3–4 yılda bir kontrol",
    whyLearn:
      "30 yıllık kauçuk hortum yolda patladığında elinde yedek hortum ve kelepçe varsa çekici çağırmadan motoru kurtarırsın.",
    difficulty: "kolay",
    duration: "25–35 dk",
    tools: ["Düz/Yıldız Tornavida", "7/8 mm Lokma", "Maket Bıçağı", "İnce Zımpara"],
    partCodes: [
      { label: "Üst", code: "İbraş 20805" },
      { label: "Alt", code: "İbraş 20803" },
      { label: "Alt", code: "Kautek KI-RH007" },
      { label: "Üst OEM", code: "0K710-15-186" },
      { label: "Alt OEM", code: "0K743-15-185B" },
      { label: "Kapak 0.9 Bar", code: "Gates RC124" },
    ],
    steps: [
      {
        action: "Motor tam soğukken kapağı aç ve kelepçeleri gevşet:",
        detail:
          "Hortumlar ılık veya soğukken radyatör kapağını yavaşça açıp basıncı boşalt; eski paslı kelepçeleri gevşetip altına leğen koy.",
      },
      {
        action: "Yapışmış hortumu keserek çıkar, boğazı temizle:",
        detail:
          "Radyatör plastik/pirinç boğazını kırmamak için hortumu kanırtma — uçtan maket bıçağıyla uzunlamasına çizip soy, metal ağızdaki kireci ince zımparayla sil.",
      },
      {
        action: "Yeni hortumu paslanmaz kelepçeyle oturt:",
        detail:
          "Yeni hortumu boğaza tam geçir, paslanmaz kelepçeyi boğaz dudağının hemen gerisine koyup sık (fazla sıkıp plastik ağzı çatlatma).",
      },
      {
        action: "Burnu yokuşta bırakıp radyatör havasını al:",
        detail:
          "Aracı hafif yokuşta **burnu yukarı** gelecek şekilde (el freni + takozlu) al, ön-arka kaloriferi en sıcağa aç. Saf su + antifriz doldurup üst hortumu elinle sıkarak kabarcık bitene kadar tamamla, **`0.9 Bar`** kapağı kapat.",
      },
    ],
    mechanicVideoPrompt:
      "Usta, üst ve alt radyatör hortumunun bağlantı yerlerini, dirsek yönünü ve motor çalışırken hortumu sıkarak havayı nasıl tam aldığını videoya çekeyim.",
    safetyWarning:
      "`0K71E-15-186` ve `0K71F-15-185` **2.7 Hi-Besta** içindir, uymaz! Sıcak radyatör kapağını asla açma ve `1.1 Bar` kapak takma!",
    arizaSlug: "su-hortumu-arka-kalorifer-patladi",
  },
  {
    number: 5,
    id: "termostat",
    title: "Termostat (88°C Çift Kapaklı) Nasıl Değiştirilir?",
    category: "sogutma-kayis",
    interval: "Hararet hızla fırlarsa veya kışın hiç ısınmazsa • 4–5 yılda bir",
    whyLearn:
      "Yanlış tek kapaklı termostat takan ya da 'sökelim serin çalışsın' diyen ustaya karşı R2 motorunu hararetten korursun.",
    difficulty: "orta",
    duration: "30–40 dk",
    tools: ["10 mm", "12 mm", "Maket Bıçağı / Spatula", "Silikon Sıvı Conta (İnce)"],
    partCodes: [
      { label: "Tama", code: "Tama WW54EM-88A" },
      { label: "Vernet", code: "Vernet TH5980.88J" },
      { label: "Gates", code: "Gates TH30788G1" },
      { label: "OEM", code: "0K710-15-171" },
    ],
    steps: [
      {
        action: "Motor soğukken suyu biraz indir ve kapağı sök:",
        detail:
          "Radyatör alt tapasından 2–3 litre suyu temiz kaba boşalt; termostat boğazındaki `10/12 mm` cıvataları söküp kapağı ayır.",
      },
      {
        action: "Eski contayı kazı, yüzeyi pürüzsüz yap:",
        detail:
          "Blok ve kapak üzerindeki yapışmış eski kağıt conta artıklarını alüminyumu çizmeden tamamen temizle.",
      },
      {
        action: "88°C çift kapaklı termostatı hava pimi YUKARI tak:",
        detail:
          "Yeni `Tama WW54EM-88A` termostatın alttaki ikinci bypass kapağını gözle gör, **küçük pirinç hava tahliye pimi saat 12 (yukarı)** yönünde kalacak şekilde yeni contayla yerleştirip cıvataları karşılıklı tatlı sık.",
      },
      {
        action: "Suyu tamamlayıp yokuşta havasını al ve kaçağa bak:",
        detail:
          "Burnu yokuşta kaloriferler sıcakta havasını al; hararet ibresi ortaya gelince alt hortumun ısındığını (termostatın açtığını) ve kapaktan terleme olmadığını doğrula.",
      },
    ],
    mechanicVideoPrompt:
      "Usta, termostat boğazının yerini, alt bypass kanalının nasıl kapandığını ve pirinç hava piminin tam hangi yöne baktığını yakından çekeyim.",
    safetyWarning:
      "Tek kapaklı `76–82°C` (`Tama W54-82`), `52 mm` termostat takma ve **asla söküp boş bırakma** — alt bypass kapanmazsa su radyatöre gitmez, motor tekrar hararet yapar!",
    arizaSlug: "hararet-cok-hizli-yukseldi-termostat",
  },
  {
    number: 6,
    id: "v-kayisi",
    title: "V-Kayışı Takımı Nasıl Değiştirilir & Gerginlik Ayarı",
    category: "sogutma-kayis",
    interval: "Her 40.000 km veya 3 yıl • Çatlak / ıslık sesi gelince",
    whyLearn:
      "Kayış kopunca akü ışığı yanar, vantilatör durur ve fren taş gibi sertleşir — 20 dakikalık bir iş için gece yolda kalmazsın.",
    difficulty: "kolay",
    duration: "20–30 dk",
    tools: ["12 mm", "14 mm", "Kısa Levye / Odun Takoz", "İş Eldiveni"],
    partCodes: [
      { label: "13×1125", code: "Gates 6475MC" },
      { label: "13×1125", code: "Dayco 13A1125C" },
      { label: "OEM", code: "0K016-18-381" },
      { label: "Direksiyon (13×875)", code: "Gates 6465MC" },
      { label: "Vakum Yağ Hortumu", code: "0K710-14-710B" },
    ],
    steps: [
      {
        action: "Dinamo gergi ve alt cıvatalarını gevşet:",
        detail:
          "Ön koltuğu kaldır; dinamonun üst kızak cıvatasını (`12 mm`) ve alt bağlantı cıvatasını (`14 mm`) gevşetip dinamoyu motora doğru it (önünde direksiyon kayışı varsa önce onun gergisini gevşet).",
      },
      {
        action: "Eski kayışı çıkar, kasnak kanallarını temizle:",
        detail:
          "Kopan veya çatlayan kayışı çıkar. Çift kanallı kasnak varsa **iki kayışı da eş takım** olarak değiştir; kasnak içindeki yağ/kauçuk tortusunu bezle sil.",
      },
      {
        action: "Yeni kayışı tak ve 10–12 mm esneme ile ger:",
        detail:
          "Kayışı kasnak kanallarına tam oturt, kısa levyeyi dinamo gövdesine (alüminyum pervaneye değil!) dayayıp ger. En uzun düz kısımda başparmakla basınca **`10–12 mm` esneme** verince `12 mm` ve `14 mm` cıvataları sık.",
      },
      {
        action: "Arka vakum pompası yağ hortumunu kontrol et:",
        detail:
          "Dinamo arkasındaki fren vakum pompasına giden yağ hortumunda (`0K710-14-710B`) sertleşme veya yağ terlemesi varsa not al; o hortum patlarsa dakikalar içinde motor yağı boşalır.",
      },
    ],
    mechanicVideoPrompt:
      "Usta, benim araç tek kayış mı çift kayış mı, üstündeki ölçüyü beraber okuyalım; bir de levyeyi dinamoda nereye dayayıp 10–12 mm gerginliği nasıl anlıyorsun, videoya çekeyim.",
    safetyWarning:
      "Kayış koparsa fren vakumu hemen biter — pedala iki ayakla basıp derhal dur! Bazı 1994 serilerde `AVX13x1075` (`Gates 6473MC`) çıkabilir, araç üstünden teyit et.",
    arizaSlug: "aku-isigi-yandi-fren-sertlesti-vantilator-kayisi",
  },
  {
    number: 7,
    id: "debriyaj-alt-merkezi",
    title: "Debriyaj Alt Merkezi Nasıl Değiştirilir & Hava Alma",
    category: "aktarma-yuruyen",
    interval: "Pedal dipte kalınca veya körükten hidrolik terleyince",
    whyLearn:
      "Alt merkez keçesi patlayıp hidrolik kaçırınca araç vitese geçmez; 2 cıvata + 1 rekorluk bu işi bilirsen bagajdaki yedekle 30 dakikada yola dönersin.",
    difficulty: "orta",
    duration: "30–45 dk",
    tools: ["10 mm Rekor Anahtarı", "12 mm", "8/10 mm Yıldız", "50 cm Şeffaf Hortum + Pet Şişe"],
    partCodes: [
      { label: "Blue Print", code: "Blue Print ADM53611" },
      { label: "TRW", code: "TRW PJD138" },
      { label: "Japanparts", code: "Japanparts CY-391" },
      { label: "TCIC", code: "TCIC CSC-112" },
      { label: "Hidrolik", code: "DOT 4" },
    ],
    steps: [
      {
        action: "Takoz koy, M10×1.0 konik rekoru önce gevşet:",
        detail:
          "Aracı düz zeminde takozla. Şanzıman yanındaki alt merkezde bakır pul/banjo yoktur — `M10 × 1.0` konik metal boru rekorunu **10 mm yarıklı rekor anahtarıyla** gövde sabitken yarım tur gevşet.",
      },
      {
        action: "2 gövde cıvatasını sök ve yeniyi hava memesi ÜSTTE tak:",
        detail:
          "`12 mm` ile 2 cıvatayı söküp eski merkezi çıkar. Yeni `19.05 mm` döküm alt merkezi itme çubuğu çatala tam basacak ve **hava alma memesi üstte** kalacak şekilde tak; rekoru diş kaptırmadan elle başlatıp sık.",
      },
      {
        action: "Hazneyi DOT 4 ile doldur, şeffaf hortumu memeye geçir:",
        detail:
          "Debriyaj hidrolik kabını `DOT 4` ile doldur. `50 cm` şeffaf hortumu hava alma memesine geçir, diğer ucunu içi biraz hidrolikli pet şişeye daldır.",
      },
      {
        action: "Yardımcıyla 'pompala – basılı tut' yaparak havayı al:",
        detail:
          "İçerideki pedala 3–4 kez basıp dipte tutarken memeyi `8/10 mm` ile yarım tur aç, hava+sıvı aksın, **pedal kalkmadan memeyi kapat**. Kabarcık bitip pedal sertleşene kadar tekrarla (hazne asla boşalmasın).",
      },
    ],
    mechanicVideoPrompt:
      "Usta, M10×1.0 konik rekoru sıyırmadan nasıl gevşetiyoruz, itme çubuğu çatala nasıl oturuyor ve havasını tek seferde nasıl alıyoruz — baştan sona çekeyim.",
    safetyWarning:
      "Rekor somununu düz açık ağızla zorlayıp yuvarlatma! `Japanparts CY-K01` (Carnival) ve Avrupa `QH CSC112` uymaz. `DOT 4` boyayı çözer, dökülürse suyla hemen yıka.",
    arizaSlug: "debriyaj-pedali-dipte-kaldi-vitese-gecmiyor",
  },
  {
    number: 8,
    id: "saft-istavrozu",
    title: "Şaft Boşluk Kontrolü, Söküm & İstavroz (GUMZ-9) Mantığı",
    category: "aktarma-yuruyen",
    interval: 'Kalkışta "küt" sesi / 50–70 km/s titreme başlayınca • Yılda 1 kontrol',
    whyLearn:
      "İstavroz boşluğunu erken yakalarsan şaft kopmadan kurtarırsın; gerekirse şaftı kendin söküp en yakın tornacıda elindeki GMB GUMZ-9'u bastırırsın.",
    difficulty: "tezgah",
    duration: "45–60 dk (söküm) + pres",
    tools: ["2 Ad. 14 mm Kombine", "Yağlı Kalem", "En Az 2 (Tercihen 4) Teker Takozu", "Segman Pensesi (Tezgah)"],
    partCodes: [
      { label: "GMB", code: "GMB GUMZ-9" },
      { label: "Blue Print", code: "Blue Print ADM53902" },
      { label: "SKF", code: "SKF UJ386" },
      { label: "OEM", code: "0N010-25-060A" },
    ],
    steps: [
      {
        action: "Dümdüz zeminde tekerlerin HEM ÖNÜNE HEM ARKASINA takoz koy:",
        detail:
          "Şaftı elle kontrol etmek için **vites boşta ve el freni inik** olmalıdır — bu yüzden araç milim kaymamalı! Dümdüz zeminde en az 2 tekerin hem önünü hem arkasını sağlam takozla kilitlemeden alta asla girme.",
      },
      {
        action: "2 parçalı şafttaki 3 mafsalda boşluk kontrolü yap:",
        detail:
          "Şaftı iki elinle kavrayıp ters yönlerde burk ve yukarı-aşağı yokla. 2 parçalı şaftta toplam **3 adet** `GUMZ-9` istavroz bulunur; hangisinde çıtırtı, pas tozu veya boşluk varsa tespit et.",
      },
      {
        action: "Sökmeden önce yağlı kalemle balans işareti at:",
        detail:
          "Arka diferansiyel flanşına ve orta askı / kayıcı freze birleşimine **düz çizgi hâlinde balans işareti** koy. İki adet `14 mm` anahtarla arka 4 flanş cıvatasını sök, şaftı çıkar (şanzıman ucuna yağ akmaması için temiz bez/poşet bağla).",
      },
      {
        action: "İstavrozu preste/mengenede bastırıp aynı işaretten tak:",
        detail:
          "4 adet iç segman ve sıkı taslar için **hidrolik pres veya ağır mengene** gerekir; yol kenarında çekiçle kulakları yamultma — söktüğün şaftı bagajdaki `GMB GUMZ-9` ile herhangi bir tamirci/tornacıda 15 dk'da bastırıp işaret hizasından geri tak.",
      },
    ],
    mechanicVideoPrompt:
      "Usta, liftte 3 istavrozdaki boşluğu elle nasıl anlıyorsun, balans çizgisini tam nereye atıyorsun ve orta askı bilyası sağlam mı — videoya alayım.",
    safetyWarning:
      "El freni inik ve vites boştayken araç yürüyebilir — **dümdüz zemin + tekerlerin hem ön hem arkasına takoz** şart! `GUMZ-12` (`24.06 mm`) ve `25 × 63.8 mm` uymaz!",
    arizaSlug: "saft-vuruntusu-titreme-cekici-kurali",
  },
  {
    number: 9,
    id: "stop-musuru",
    title: "Stop Müşürü (12V) Nasıl Test Edilir, Değiştirilir & Acil İptal Edilir?",
    category: "yakit-elektrik",
    interval: "Marş basıp egzozda hiç duman yokken veya araç stop etmeyince",
    whyLearn:
      "Küçücük bir 12V valf yüzünden aracı çekiciye yükletmek yerine 15 dakikada test edip değiştirir ya da acil iptalle eve dönersin.",
    difficulty: "kolay",
    duration: "15–25 dk",
    tools: ["24 mm İnce Açık Ağız", "8 mm", "10 mm", "12V Kontrol Kalemi", "1.5 m Kablo", "Balata Spreyi"],
    partCodes: [
      { label: "Bosch", code: "Bosch 0 330 001 015" },
      { label: "Yeni Nesil", code: "Bosch F 002 D13 640" },
      { label: "Delphi", code: "Delphi 7240-112" },
      { label: "Zexel OEM", code: "146650-0720" },
    ],
    steps: [
      {
        action: "Kontak açıkken tek kabloda 12V ve 'tık' sesini dinle:",
        detail:
          "Mazot pompasının üst arka kısmındaki tek kablolu müşür ucuna kontak açıkken `12V` kontrol kalemi değdir. Kabloyu söküp dokundurduğunda net **'tık-tık'** sesi gelmelidir.",
      },
      {
        action: "Kabloda elektrik yoksa akü (+) uçtan direkt test et:",
        detail:
          "Kontak tesisatında kopukluk varsa `1.5 m` kablo ile akü **(+)** ucundan müşür tepesine dokundur — 'tık' sesi gelip araç çalışırsa sorun müşürde değil tesisat/sigortadadır.",
      },
      {
        action: "Akü (-) kutbunu ve üst M5 kablo somununu sök, 24 mm ile çıkar:",
        detail:
          "Elektrik var ama 'tık' yoksa önce `10 mm` ile akü **(-)** kutbunu ayır, çevreyi balata spreyiyle temizle (pompaya toz kaçmasın!) ve `8 mm` ile üstteki `M5` kablo somununu sök. Sonra `24 mm` ince açık ağızla müşürü yavaşça çıkar; **içindeki küçük yay ve kauçuk pistonu pompa içine düşürme**.",
      },
      {
        action: "Yeniyi tak (yedek yoksa yay+pistonu çıkarıp acil sür):",
        detail:
          "Bagajdaki `Bosch 0 330 001 015` müşürü tak. Yedek yoksa sadece içindeki küçük yay ve pistonu çıkarıp boş gövdeyi geri sık — motor çalışır, durdurmak için **4. viteste el freni çekiliyken debriyajla boğup stop et**.",
      },
    ],
    mechanicVideoPrompt:
      "Usta, mazot pompasındaki stop müşürünün tam yerini ve 24 mm anahtarın hangi açıdan girdiğini görelim; bir de kabloyu değdirince çıkan 'tık' sesini videoya kaydedeyim.",
    safetyWarning:
      "`24V` kamyon ve siyah kutulu immobilizerli müşürler uymaz! Aküden çekilen acil **(+)** kablosu şaseye değerse sigorta/kablo yakar.",
    arizaSlug: "mars-basiyor-egzozda-duman-yok-stop-musuru",
  },
  {
    number: 10,
    id: "yag-hava-filtresi",
    title: "Motor Yağı, Yağ Filtresi (65 mm vs 98 mm) & Hava Filtresi Değişimi",
    category: "rutin-bakim",
    interval: "Motor yağı & filtre: Her 5.000–7.500 km • Hava filtresi: 10.000 km",
    whyLearn:
      "R2 dizel motorun uzun ömrünün %80'i zamanında temiz yağdır; her bakımda işçilik ödemeden ve yanlış filtre taktırmadan kendin yaparsın.",
    difficulty: "kolay",
    duration: "30–40 dk",
    tools: ["17 / 19 mm Karter Anahtarı", "Filtre Kayışı", "8–10 L Leğen", "Huni", "Bez"],
    partCodes: [
      { label: "Yağ (65 mm)", code: "MANN W 811/80" },
      { label: "Hava", code: "Blue Print ADM52227" },
      { label: "Yağ (65 mm)", code: "Filtron OP 617" },
      { label: "Yağ (98 mm)", code: "MANN W 1114/80" },
      { label: "Hava OEM", code: "0K790-23-603B" },
      { label: "Motor Yağı", code: "15W-40 API CF-4/CI-4" },
    ],
    steps: [
      {
        action: "Motor ılıkken karter tapasını söküp yağı iyice süz:",
        detail:
          "Aracı düz zeminde takozla, altına en az 8–10 litrelik leğen koy. Motor ılıkken (kaynar değil!) karter tapasını söküp eski yağı son damlasına kadar süz.",
      },
      {
        action: "Yağ filtresinin conta çapını (65 mm mi 98 mm mi) teyit et:",
        detail:
          "Eski filtreyi sök, bloğa yapışık eski conta kalmadığından emin ol. Yeni filtrenin (`W 811/80` veya geniş `W 1114/80`) contasını temiz yağla ıslatıp **sadece elle** sık.",
      },
      {
        action: "Tapayı yeni pulla kapatıp 5.8–6.5 L 15W-40 yağ doldur:",
        detail:
          "Önce `5.5 L` koyup motoru 1 dakika çalıştır, yağ lambası sönsün ve altta sızıntı olmasın. 5 dakika bekleyip **yağ çubuğundan** `6.5 L`'yi aşmadan tam çizgiye tamamla.",
      },
      {
        action: "Basamaklı hava filtresini (0K790-23-603B) yenile:",
        detail:
          "Hava kazanı klipslerini aç, içindeki tozu nemli bezle sil ve basamaklı yuvarlak kartuşu tam oturtup kapağı kilitle.",
      },
    ],
    mechanicVideoPrompt:
      "Usta, benim karter tapası kaç numara anahtar ve bloğumdaki yağ filtresi kütüğü 65 mm standart mı 98 mm geniş flanş mı — ilk değişimde videoya çekeyim.",
    safetyWarning:
      "`MANN W 814/80`, `W 920/45`, Hyundai H100 `M26` yağ filtreleri ve Mazda E2200 hava filtresi (`ADM52233`) Besta'ya **uymaz**! Çıkan atık yağı toprağa/gidere dökme, sanayide atık yağ variline bırak.",
  },
  {
    number: 11,
    id: "arka-kalorifer-yama",
    title: "Arka Kalorifer (16 mm) İptali & Acil Su Kaçağı Yaması",
    category: "sogutma-kayis",
    interval: "Yolda şase altından su fışkırdığında veya radyatör delindiğinde",
    whyLearn:
      "Besta'nın kronik çürüyen şase altı arka kalorifer boruları yolda patladığında 15 dakikada iptal edip hararetsiz yola devam edersin.",
    difficulty: "kolay",
    duration: "15–25 dk",
    tools: ["Tornavida / 7 mm", "Maket Bıçağı", "İnce Zımpara", "Balata Spreyi"],
    partCodes: [
      { label: "Ek Boru", code: "16 mm Metal Ek Boru" },
      { label: "Silikon Bant", code: "Tesa 4600 Silikon Bant" },
      { label: "Epoksi", code: "Sun-Fix 100 g Epoksi" },
      { label: "Kelepçe", code: "Worldforce 40'lı Kelepçe" },
    ],
    steps: [
      {
        action: "Motoru durdur, en az 20 dakika soğut ve kaçak yerini tespit et:",
        detail:
          "Haşlanmamak için hortumlara dokunmadan önce en az **`20 dakika` soğumasını bekle**. Buhar veya su akıntısı şase altından / arka koltuk hizasından geliyorsa suçlu arka kaloriferin `16 mm` gidiş-dönüş borularıdır.",
      },
      {
        action: "Arka hattı 16 mm ek boruyla 'U' köprü yapıp iptal et:",
        detail:
          "Hortumlar elle tutulacak sıcaklığa indikten sonra koltuk altından arkaya giden iki `16 mm` kauçuk hortumu ayır; motor tarafından gelen iki ucu **`16 mm` metal ek boruyla** birbirine bağlayıp iki paslanmaz kelepçeyle sık (motor soğutması kesintisiz devam eder).",
      },
      {
        action: "Hortum yarığına silikon bant, radyatör deliğine Sun-Fix uygula:",
        detail:
          "Hortum yarığında yüzeyi kurutup kendinden kaynayan silikon bandı **iki katına kadar gerdirerek** yarım bindirmeli sar. Radyatör deliğinde su seviyesini deliğin altına indir, zımpara + balata spreyiyle kurutup yoğurduğun `Sun-Fix` epoksiyi bastır (`15–20 dk` sertleşmesini bekle).",
      },
      {
        action: "Saf su tamamla ve kapağı 1. çentikte (basınçsız) kapat:",
        detail:
          "Acil yama basınç altında atmasın diye radyatör kapağını tam sıkmadan **1. çentikte** bırak, hararet ibresini izleyerek sakin hızda sanayiye ulaş.",
      },
    ],
    mechanicVideoPrompt:
      "Usta, koltuk altından arka kalorifere ayrılan 16 mm gidiş-dönüş hortumları tam hangileri, parmağınla göster — yolda gerekirse saniyede bulayım.",
    safetyWarning:
      "Haşlanmamak için hortumlara dokunmadan önce en az **`20 dakika` soğut**! Toz veya sıvı radyatör tıkayıcıyı sisteme **asla dökme** (petekleri ve ince su kanallarını kalıcı olarak tıkar).",
    arizaSlug: "su-hortumu-arka-kalorifer-patladi",
  },
  {
    number: 12,
    id: "vites-halati-kilidi",
    title: "Vites Halatı Çıkınca Çapraz 'X' Kelepçe Kilidi",
    category: "aktarma-yuruyen",
    interval: "Vites kolu aniden boşa çıkıp sallandığında",
    whyLearn:
      "20 liralık plastik halat burcu parçalanınca şanzıman sağlam olduğu hâlde araç yürümez; bu kilitle dakikalar içinde tüm vitesleri geri kazanırsın.",
    difficulty: "kolay",
    duration: "15–20 dk",
    tools: ["Yan Keski", "Kafa Lambası", "2 Ad. Teker Takozu"],
    partCodes: [
      { label: "Kalın Cırt", code: "4.8 mm+ Kalın Cırt" },
      { label: "Tel", code: "1.5 mm Bağlama Teli" },
      { label: "Erken OEM", code: "0K710-46-500" },
      { label: "1995+ OEM", code: "0K71E-46-500E" },
    ],
    steps: [
      {
        action: "Motoru kapat, el frenini çek, takoz koy ve şanzıman yanındaki 2 halata bak:",
        detail:
          "Vites kolu ileri-geri veya sağa-sola boşta sallanıyorsa şanzıman üzerindeki iki halat başından (seçici / değiştirici) birinin plastik burcu dağılıp pimden çıkmıştır.",
      },
      {
        action: "Halat gözünü mafsal pimine geri oturt:",
        detail:
          "Çıkan halat ucunu metal pime tam oturt; pimin üstünde kalan kırık plastik parçaları temizle.",
      },
      {
        action: "Çapraz 'X' şeklinde en az 2 kalın cırt veya telle kilitle:",
        detail:
          "Halatın tekrar yerinden atmaması için pim ve kol başı etrafından **çapraz 'X' formunda** en az 2 adet `4.8 mm+` kalın plastik kelepçe (veya `1.5 mm` yumuşak tel) geçirip sık, fazlalıkları kes.",
      },
      {
        action: "Motor kapalıyken tüm vitesleri (1–5 ve geri) dene:",
        detail:
          "Kelepçe kolun dönmesini kasmadan kilitlemelidir. Tüm vitesler pürüzsüz geçiyorsa sanayiye kadar güvenle sürebilirsin.",
      },
    ],
    mechanicVideoPrompt:
      "Usta, şanzıman üstündeki iki vites halatının pimleri nereden ulaşılıyor (üstten mi alttan mı) ve hangisi ileri-geri hangisi sağa-sola, videoya çekeyim.",
    safetyWarning:
      "Araç altına girmeden önce **motoru mutlaka kapat**, el frenini çek ve tekerlere takoz koy! 1994 geçiş yılıdır — yeni halat alırken `0K710` (erken) ile `0K71E` (1995+) boyu ve mafsal ucu farklı olabilir; eski halatı ölçmeden sipariş verme!",
    arizaSlug: "vites-kolu-bosta-sallaniyor-vites-gecmiyor",
  },
  {
    number: 13,
    id: "aku-sigorta-mars",
    title: "Akü Kutup Temizliği, 50A/60A Ana Sigorta & Marş Otomatiği Kontrolü",
    category: "yakit-elektrik",
    interval: "6 ayda bir kutup temizliği • Marş basmayınca veya tek 'tık' gelince",
    whyLearn:
      "Çoğu 'marş bitti / elektrik gitti' vakası sadece oksitli bir kutup başı, gevşek şase ya da takılı marş otomatiğidir.",
    difficulty: "kolay",
    duration: "15–20 dk",
    tools: ["10 mm", "12 mm", "İnce Zımpara", "Çekiç Sapı", "600A+ Bakır Takviye"],
    partCodes: [
      { label: "Ana Sigorta", code: "50A/60A Ana Sigorta" },
      { label: "Takviye Kablosu", code: "600A+ Bakır Takviye" },
      { label: "Marş (9 Diş)", code: "HELLA 8EA 011 610-821" },
    ],
    steps: [
      {
        action: "Kutupları sökerken DAİMA önce (-) eksi, sonra (+) artıyı sök:",
        detail:
          "Koltuk altındaki akü başlarında beyaz/yeşil oksit varsa `10/12 mm` ile önce **(-)** kutbu, sonra **(+)** kutbu ayır. Kurşun başları ve kelepçe içini ince zımparayla parlat, takarken önce **(+)**, en son **(-)** bağla.",
      },
      {
        action: "Araçta hiç elektrik yoksa 50A/60A ana sigortaya bak:",
        detail:
          "Gösterge ışıkları bile yanmıyorsa akü yakınındaki sigorta kutusunda `50A/60A` ana sigortanın eriyip erimediğini kontrol et ve yedekle değiştir.",
      },
      {
        action: "El frenini çek, vitesi BOŞA al; tek 'tık' varsa marş otomatiğine dokun:",
        detail:
          "El frenini çek, vitesi **BOŞA** al. Akü dolu ama alttan tek **'tık'** sesi geliyorsa marş motorunun üzerindeki küçük silindir otomatiğin **yalnızca çelik gövdesine** tahta çekiç sapıyla 2–3 kez hafifçe vurup tekrar marş dene — **canlı `B+` bakır kalın kablo ucuna metal alet değdirme**!",
      },
      {
        action: "Takviye yaparken 600A+ bakır kablo ve doğru sırayı kullan:",
        detail:
          "İki aracı birbirine değdirme. Kırmızıyı **(+) → (+)** bağla; siyahı yardımcı aracın **(-)** kutbundan alıp en son kendi aracının **motor bloğuna / şasesine** tuttur, 2–3 dk şarj edip marş bas.",
      },
    ],
    mechanicVideoPrompt:
      "Usta, benim araçta 50A/60A ana sigorta kutusu tam nerede ve marş motorunun otomatiğine alttan/üstten nereden ulaşılıyor — videoya çekeyim.",
    safetyWarning:
      "Akü **(+)** kutbu sökülürken anahtar şaseye değerse veya marş otomatiğindeki **canlı `B+`** kalın kablo ucu çelik gövdeye kısa devre yaparsa ağır kıvılcım/yangın çıkar — daima önce **(-)** sök! İnce alüminyum kablo 2.2 dizeli çevirmez.",
    arizaSlug: "mars-basmiyor-tik-sesi-elektrik-yok",
  },
];

export const USTAYA_BIRAK_ITEMS: MechanicBoundaryItem[] = [
  {
    id: "triger-devirdaim",
    title: "Triger Kayışı, Gergi & 22 Dişli Devirdaim",
    interval: "Her 60.000–90.000 km veya 4–5 yıl",
    reason:
      "Mazda R2 triger kopunca supap eğen bir motordur; 1 diş sente kaçması veya kayış kopması motoru dağıtır. Doğru kodları (`CT532` 164 diş + `GT20120` + `GWMZ-30A`) sen al, montajı tecrübeli ustaya yaptır.",
  },
  {
    id: "soguk-supap-ayari",
    title: "Soğuk Supap Ayarı (Sentil)",
    interval: "Her 20.000–40.000 km",
    reason:
      "Emme `0.25 mm` / Egzoz `0.35 mm` hassas soğuk sentil ayarı ister; sıkı kalan supap yanar, gevşek supap çekişi düşürür ve ses yapar.",
  },
  {
    id: "pompa-enjektor",
    title: "Mazot Pompası İçi & Enjektör Meme Ayarı",
    interval: "Siyah duman, çekiş düşüşü veya pompa gövde kaçağında",
    reason:
      "Mekanik pompa içi, avans ayarı ve enjektör açma basıncı (`135 Bar`) pompacı test tezgahı ister; dışarıdan sadece stop müşürü ve hava alma yapılır.",
  },
  {
    id: "fren-revizyonu",
    title: "Fren Ana Merkezi, Kaliper & Kampana Revizyonu",
    interval: "Balata bitince veya fren hissi zayıflayınca",
    reason:
      "Fren doğrudan can güvenliğidir; doğru `133 mm` Akebono ön balata (`ADM54267`) veya `260 mm` arka kampana pabucunu (`ADM54135`) alıp frenciye taktır.",
  },
];

export const ARIZA_TO_DIY_LESSON_ID: Record<string, string> = {
  "hararet-yukseldi-hava-alma": "radyator-hortumu",
  "hararet-cok-hizli-yukseldi-termostat": "termostat",
  "aku-isigi-yandi-fren-sertlesti-vantilator-kayisi": "v-kayisi",
  "mars-basiyor-arac-calismiyor-mazot-hava": "mazot-filtresi",
  "mars-basiyor-egzozda-duman-yok-stop-musuru": "stop-musuru",
  "soguk-havada-zor-calisiyor-kizdirma-bujisi": "kizdirma-bujisi",
  "mars-basmiyor-tik-sesi-elektrik-yok": "aku-sigorta-mars",
  "debriyaj-pedali-dipte-kaldi-vitese-gecmiyor": "debriyaj-alt-merkezi",
  "vites-kolu-bosta-sallaniyor-vites-gecmiyor": "vites-halati-kilidi",
  "saft-vuruntusu-titreme-cekici-kurali": "saft-istavrozu",
  "su-hortumu-arka-kalorifer-patladi": "arka-kalorifer-yama",
  "on-radyator-delindi-acil-epoksi-yama": "arka-kalorifer-yama",
};

export function getDiyLessonByArizaSlug(slug: string): DiyLesson | undefined {
  const mappedId = ARIZA_TO_DIY_LESSON_ID[slug];
  if (mappedId) {
    return DIY_LESSONS.find((l) => l.id === mappedId);
  }
  return DIY_LESSONS.find((l) => l.arizaSlug === slug);
}
