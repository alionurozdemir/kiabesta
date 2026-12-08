import type { CategoryKey } from "./arizalar";

export type DiagnosticNodeId =
  | "q1-ana-belirti"
  | "q2-sogutma"
  | "q2-calismiyor"
  | "q2-aktarma"
  | "q3-kayis"
  | "q3-su-kacagi"
  | "q3-hararet"
  | "q3-elektrik"
  | "q3-yakit-atesleme"
  | "q3-debriyaj-vites"
  | "q3-saft";

export interface DiagnosticResult {
  arizaSlug: string;
  anchor?: string;
  altArizaSlug?: string;
  triageLevel: "caution" | "danger";
  dangerBanner?: string;
  summary: string;
  immediateAction: string;
}

export interface DiagnosticOption {
  id: string;
  label: string;
  shortTrail: string;
  hint: string;
  theme: CategoryKey;
  nextNodeId?: DiagnosticNodeId;
  result?: DiagnosticResult;
}

export interface DiagnosticNode {
  id: DiagnosticNodeId;
  step: 1 | 2 | 3;
  eyebrow: string;
  question: string;
  helper: string;
  options: DiagnosticOption[];
}

export const DIAGNOSTIC_START_NODE: DiagnosticNodeId = "q1-ana-belirti";

/**
 * 1994 Kia Besta 2.2 Dizel (Mazda R2) — 3 Soruda Arıza Bul Karar Ağacı
 * 12 arıza rehberinin tamamına (Sayfa 2 – Sayfa 13) tam 3 soruda ulaşır.
 */
export const DIAGNOSTIC_NODES: Record<DiagnosticNodeId, DiagnosticNode> = {
  "q1-ana-belirti": {
    id: "q1-ana-belirti",
    step: 1,
    eyebrow: "SORU 1 / 3 • ANA BELİRTİ",
    question: "Şu an araçta yaşadığın en belirgin durum hangisi?",
    helper: "Duruma en yakın seçeneğe dokun — 3 adımda doğru çözüm sayfasına yönlendirelim.",
    options: [
      {
        id: "q1-sogutma",
        label: "Hararet yükseldi, su/buhar geliyor veya akü ışığı yanıp fren sertleşti",
        shortTrail: "Hararet / Su / Kayış",
        hint: "Soğutma suyu, radyatör, hortum kaçağı ve vantilatör kayışı grubu",
        theme: "red",
        nextNodeId: "q2-sogutma",
      },
      {
        id: "q1-calismiyor",
        label: "Araç çalışmıyor, marş basmıyor veya soğukta zor çalışıyor",
        shortTrail: "Çalışmıyor / Marş",
        hint: "Akü, ana sigorta, marş motoru, mazot havası, stop müşürü ve kızdırma grubu",
        theme: "amber",
        nextNodeId: "q2-calismiyor",
      },
      {
        id: "q1-aktarma",
        label: "Vitese geçmiyor, debriyaj yumuşadı veya alttan vuruntu / sarsıntı var",
        shortTrail: "Vites / Debriyaj / Şaft",
        hint: "Debriyaj hidroliği, vites halatı, şaft istavrozu ve çekici grubu",
        theme: "blue",
        nextNodeId: "q2-aktarma",
      },
    ],
  },

  "q2-sogutma": {
    id: "q2-sogutma",
    step: 2,
    eyebrow: "SORU 2 / 3 • SOĞUTMA & KAYIŞ AYRIMI",
    question: "Göstergede veya motor çevresinde hangisi oluyor?",
    helper: "Fren pedalının sertliği ve dışarı akan su olup olmaması sorunu anında ayırır.",
    options: [
      {
        id: "q2-a1-kayis",
        label: "Akü ışığı yandı ve fren pedalı taş gibi sertleşti",
        shortTrail: "Akü ışığı + sert fren",
        hint: "Hararet de yükselmeye başlamış olabilir",
        theme: "red",
        nextNodeId: "q3-kayis",
      },
      {
        id: "q2-a2-su-kacagi",
        label: "Dışarı sıcak su fışkırıyor, damlıyor veya yoğun buhar çıkıyor",
        shortTrail: "Su kaçağı / buhar",
        hint: "Koltuk altından, aracın altından, ön ızgaradan veya su kabından",
        theme: "teal",
        nextNodeId: "q3-su-kacagi",
      },
      {
        id: "q2-a3-hararet",
        label: "Dışarı patlak hortum veya petek kaçağı yok ama hararet ibresi yükseliyor",
        shortTrail: "Kaçaksız hararet",
        hint: "Hortumlar kuru, motor suyu ısınıyor",
        theme: "red",
        nextNodeId: "q3-hararet",
      },
    ],
  },

  "q3-kayis": {
    id: "q3-kayis",
    step: 3,
    eyebrow: "SORU 3 / 3 • DİNAMO & KASNAK KONTROLÜ",
    question: "Güvenli yerde durup motoru kapat, ön koltuğu kaldır: hangisini görüyorsun?",
    helper: "Motor çalışırken koltuk altına eğilme. Önce motoru kapat, sonra kayışı ve dinamo arkasındaki yağ hortumunu kontrol et.",
    options: [
      {
        id: "q3-a1a-kayis-kopuk",
        label: "Vantilatör kayışı kopmuş, yerinden atmış veya aşırı gevşek",
        shortTrail: "Kayış kopmuş / atmış",
        hint: "Dinamo arkasında motor yağı fışkırması yok",
        theme: "red",
        result: {
          arizaSlug: "aku-isigi-yandi-fren-sertlesti-vantilator-kayisi",
          anchor: "adim-2",
          triageLevel: "caution",
          summary:
            "Mazda R2 motorda fren vakum pompası şarj dinamosunun arkasındadır. Vantilatör kayışı kopunca akü şarjı, fren desteği ve soğutma fanı aynı anda durur; `AVX13x1125` kayışı takıp `10–12 mm` esnemeyle ger.",
          immediateAction:
            "Frene iki ayakla güçlü basıp güvenli yerde dur, motoru kapat ve `12 / 14 mm` anahtarla yedek kayışı tak.",
        },
      },
      {
        id: "q3-a1b-vakum-yag",
        label: "Kayış sağlam ama dinamo arkasından motor yağı fışkırıyor",
        shortTrail: "Dinamo arkası yağ kaçağı",
        hint: "Arka vakum pompası yağ hortumu patlamış",
        theme: "red",
        result: {
          arizaSlug: "aku-isigi-yandi-fren-sertlesti-vantilator-kayisi",
          triageLevel: "danger",
          dangerBanner:
            "ASLA SÜRME! Dinamo arkasındaki `0K710-14-710B` vakum yağ hortumu patladığında motor yağı basınçla dışarı boşalır ve motor dakikalar içinde yatak sarar. Motoru hemen durdur ve çekici çağır.",
          summary:
            "Arka vakum yağ hortumu doğrudan motor yağ hattından beslenir; yolda bantla tutmaz, motoru tekrar çalıştırmak ağır motor hasarı verir.",
          immediateAction: "Motoru hemen kapat, tekrar marşa basma ve çekici çağır.",
        },
      },
    ],
  },

  "q3-su-kacagi": {
    id: "q3-su-kacagi",
    step: 3,
    eyebrow: "SORU 3 / 3 • SU KAÇAĞI KONUMU",
    question: "Sıcak su veya buhar tam olarak nereden geliyor?",
    helper: "Haşlanmamak için sıcak kapağa ve hortumlara dokunmadan uzaktan gözle kontrol et.",
    options: [
      {
        id: "q3-a2a-hortum",
        label: "Koltuk altından veya aracın altındaki su hortumlarından",
        shortTrail: "Alttaki hortum patlak",
        hint: "Kalın su hortumu veya arka kalorifere giden 16 mm çift hortum",
        theme: "teal",
        result: {
          arizaSlug: "su-hortumu-arka-kalorifer-patladi",
          triageLevel: "caution",
          summary:
            "Kaçak ince `16 mm` arka kalorifer hortumundaysa metal ek boru (rekor) ile arka kaloriferi iptal edebilirsin. Kalın ana hortumdaysa kendinden kaynayan silikon bantla sar ve radyatör kapağını 1. çentikte bırak.",
          immediateAction:
            "Motoru hemen durdur; hortumlara dokunmadan önce en az `20 dakika` soğumasını bekle.",
        },
      },
      {
        id: "q3-a2b-petek",
        label: "Ön ızgaradan, doğrudan ön radyatör peteğinden",
        shortTrail: "Ön radyatör peteği delik",
        hint: "Hortumlar kuru ve sağlam; ön petekten ince su fışkırıyor veya damlıyor",
        theme: "teal",
        result: {
          arizaSlug: "on-radyator-delindi-acil-epoksi-yama",
          triageLevel: "caution",
          summary:
            "Suyu deliğin altına indirip yüzeydeki yağı temizleyip kurula; `Sun-Fix` iki bileşenli epoksi macunla dıştan 20 dakikada yama yap. Toz veya sıvı radyatör tıkayıcı dökme — kanalları tıkar.",
          immediateAction:
            "Motoru soğut, suyu deliğin altına indirip kapağı 1. çentikte basınçsız kullanarak radyatörcüye git.",
        },
      },
      {
        id: "q3-a2c-kapaktan-tasiyor",
        label: "Hortum ve petek sağlam — sadece su kabından veya kapaktan kaynayıp taşıyor",
        shortTrail: "Kapaktan / kaptan taşıyor",
        hint: "Patlak hortum yok ama sistem kaynayıp suyu dışarı atıyor",
        theme: "red",
        result: {
          arizaSlug: "hararet-yukseldi-hava-alma",
          altArizaSlug: "hararet-cok-hizli-yukseldi-termostat",
          triageLevel: "danger",
          dangerBanner:
            "SICAK RADYATÖR KAPAĞINI AÇMA! Haşlanma riski çok yüksektir. En az `20–30 dakika` soğumasını bekle; motor soğuyup su eklediğinde radyatör ağzından egzoz kokulu kabarcık hiç kesilmeden geliyorsa kesinlikle sürme.",
          summary:
            "Su eksilmesi, su hortumlarında hava, arızalı `0.9 Bar` radyatör kapağı veya kapalı kalan termostat suyu kaptan taşırır. Önce güvenli hava alma adımlarını uygula, üst hortum sıcak alt soğuksa termostat sayfasına geç.",
          immediateAction:
            "Ön ve arka kaloriferi en sıcağa aç; ibre 1 dakikada düşmüyorsa motoru kapatıp `20–30 dk` soğut.",
        },
      },
    ],
  },

  "q3-hararet": {
    id: "q3-hararet",
    step: 3,
    eyebrow: "SORU 3 / 3 • HARARET HIZI & HORTUM TESTİ",
    question: "Hararet ne kadar hızlı yükseldi ve radyatör hortumları nasıl?",
    helper: "Üst ve alt kalın hortumların sıcaklık farkı termostat arızasını net biçimde ayırır.",
    options: [
      {
        id: "q3-a3a-termostat",
        label: "Birkaç dakikada hızla yükseldi; üst hortum çok sıcak, alt hortum soğuk",
        shortTrail: "Hızlı yükseldi / alt soğuk",
        hint: "Isınan su ön radyatöre geçemiyor",
        theme: "red",
        result: {
          arizaSlug: "hararet-cok-hizli-yukseldi-termostat",
          altArizaSlug: "hararet-yukseldi-hava-alma",
          triageLevel: "caution",
          summary:
            "Termostat kapalı kalmıştır. Mazda R2 sadece `88°C` çift kapaklı (alt bypasslı) `Tama WW54EM-88A` termostatla soğutur — termostatı söküp boş bırakma veya tek kapaklı takma.",
          immediateAction:
            "Motoru durdurup soğut; yedek `WW54EM-88A` yoksa en fazla `40 km/s` hızla harareti izleyerek tamirciye ulaş.",
        },
      },
      {
        id: "q3-a3b-hava-alma",
        label: "Kalorifer soğuk üflüyor, su eksilmiş/taşıyor veya trafikte yavaş yükseliyor",
        shortTrail: "Kalorifer soğuk / yavaş hararet",
        hint: "Su hortumlarında hava, kapak veya soğutma eksikliği",
        theme: "red",
        result: {
          arizaSlug: "hararet-yukseldi-hava-alma",
          altArizaSlug: "hararet-cok-hizli-yukseldi-termostat",
          triageLevel: "caution",
          summary:
            "Su eksilince Mazda R2'nin su hortumları hava yapar ve devirdaim zorlanır. Motor soğuduktan sonra aracı hafif yokuşta burnu yukarı park edip havasını al ve `0.9 Bar` kapağı kontrol et.",
          immediateAction:
            "İki kaloriferi en sıcağa aç, ibre inmiyorsa motoru kapat ve `20–30 dk` soğumasını bekle.",
        },
      },
    ],
  },

  "q2-calismiyor": {
    id: "q2-calismiyor",
    step: 2,
    eyebrow: "SORU 2 / 3 • MARŞ DAVRANIŞI",
    question: "Anahtarı çevirip marşa bastığında tam olarak ne oluyor?",
    helper: "Marş motorunun çevirip çevirmemesi elektrik ile yakıt/kızdırma sorununu ayırır.",
    options: [
      {
        id: "q2-b1-mars-basmiyor",
        label: 'Marş hiç basmıyor — tek "tık" sesi geliyor veya araçta hiç elektrik yok',
        shortTrail: "Marş basmıyor",
        hint: "Motor çevirmiyor; göstergeler sönük veya alttan tek ses var",
        theme: "amber",
        nextNodeId: "q3-elektrik",
      },
      {
        id: "q2-b2-mars-basiyor",
        label: "Marş normal basıyor ama motor çalışmıyor (veya soğukta çok zor çalışıyor)",
        shortTrail: "Marş basıyor ama almıyor",
        hint: "Marş çeviriyor fakat motor çalışmıyor (yakıtı yakmıyor)",
        theme: "amber",
        nextNodeId: "q3-yakit-atesleme",
      },
    ],
  },

  "q3-elektrik": {
    id: "q3-elektrik",
    step: 3,
    eyebrow: "SORU 3 / 3 • AKÜ, SİGORTA & MARŞ AYRIMI",
    question: "Gösterge ışıkları ve marş sesi ne durumda?",
    helper: "Göstergelerin parlak kalıp kalmaması akü ile marş motoru arızasını ayırır.",
    options: [
      {
        id: "q3-b1a-elektrik-yok",
        label: "Hiç elektrik yok veya marşa basınca göstergeler tamamen sönüyor",
        shortTrail: "Elektrik yok / göstergeler sönük",
        hint: "Koltuk altı akü başları, şase, 50A/60A ana sigorta veya bitik akü",
        theme: "amber",
        result: {
          arizaSlug: "mars-basmiyor-tik-sesi-elektrik-yok",
          anchor: "adim-1",
          triageLevel: "caution",
          summary:
            "Çoğu zaman koltuk altındaki akü kutup başı gevşek/oksitlidir veya akü yanındaki `50A/60A` ana sigorta kopmuştur. Akü bitikse `600A+` kalın bakır dizel kablosuyla takviye yap.",
          immediateAction:
            "Ön koltuğu kaldır; `10 / 12 mm` anahtarla akü kutup başlarını ve `50A/60A` ana sigortayı kontrol et.",
        },
      },
      {
        id: "q3-b1b-tek-tik",
        label: 'Göstergeler parlak yanıyor ama alttan tek "tık" sesi gelip kalıyor',
        shortTrail: 'Göstergeler parlak + tek "tık"',
        hint: "Akü dolu görünüyor; 9 dişli marş otomatiği veya kömürleri takılı",
        theme: "amber",
        result: {
          arizaSlug: "mars-basmiyor-tik-sesi-elektrik-yok",
          anchor: "adim-3",
          triageLevel: "caution",
          summary:
            "Göstergeler sönmüyorsa akü canlıdır; sorun marş otomatiği veya kömürlerindedir. El frenini çekip vitesi BOŞA alarak 9 dişli marşın çelik gövdesine çekiç sapıyla hafifçe vurup deneyebilirsin.",
          immediateAction:
            "El freni çekili ve vites **BOŞTA** iken canlı `B+` bakır ucundan uzak durarak 3. adımı uygula.",
        },
      },
    ],
  },

  "q3-yakit-atesleme": {
    id: "q3-yakit-atesleme",
    step: 3,
    eyebrow: "SORU 3 / 3 • YAKIT & KIZDIRMA AYRIMI",
    question: "Hava sıcaklığı, egzoz dumanı ve el pompası ne durumda?",
    helper: "Egzoz dumanının rengi (beyaz duman vs hiç duman yok) arızayı net şekilde ele verir.",
    options: [
      {
        id: "q3-b2a-soguk-kizdirma",
        label: "Hava soğuk, uzun marşta egzozdan beyaz duman atıyor ama zor çalışıyor",
        shortTrail: "Soğukta beyaz duman",
        hint: "Isınınca tek marşta çalışıyor, soğukta zorlanıyor",
        theme: "amber",
        result: {
          arizaSlug: "soguk-havada-zor-calisiyor-kizdirma-bujisi",
          triageLevel: "caution",
          summary:
            "Beyaz duman silindire mazot geldiğini ama yanmadığını gösterir — kızdırma rölesi veya bujiler ısıtmıyordur. Önce metal barada `12V` kontrol et; acil kızdırmada `8–10 saniyeyi` asla geçme.",
          immediateAction:
            "Buji barasında `12V` ara; `10.5V / 11V` bujilere `10 saniyeden` uzun direkt elektrik verme.",
        },
      },
      {
        id: "q3-b2b-stop-musuru",
        label:
          'Depoda mazot var, el pompası sert ama egzozda hiç duman yok — pompadan "tık" gelmiyor',
        shortTrail: "Duman yok / stop müşürü",
        hint: "Mazot pompası silindire yakıt açmıyor",
        theme: "amber",
        result: {
          arizaSlug: "mars-basiyor-egzozda-duman-yok-stop-musuru",
          altArizaSlug: "mars-basiyor-arac-calismiyor-mazot-hava",
          triageLevel: "caution",
          summary:
            "Mazot pompasındaki `12V` stop müşürüne elektrik gelmiyor veya iç pistonu sıkışmış. Önce müşür ucunda `12V` kontrol et; elektrik yoksa akü `(+)` kutbundan direkt kablo çek.",
          immediateAction:
            "Kontağı açıp `12V` kontrol kalemiyle tek kablolu stop müşürü fişinde elektrik ara.",
        },
      },
      {
        id: "q3-b2c-mazot-hava",
        label: "Mazot azaldı/bitti, tekleyip stop etti veya filtre el pompası yumuşak",
        shortTrail: "Mazot havası / yumuşak pompa",
        hint: "El pompasına 5–6 kez basınca sertleşmiyor",
        theme: "amber",
        result: {
          arizaSlug: "mars-basiyor-arac-calismiyor-mazot-hava",
          altArizaSlug: "mars-basiyor-egzozda-duman-yok-stop-musuru",
          triageLevel: "caution",
          summary:
            "Mazot borularına hava girmiş veya filtre tıkanmıştır. Filtre kafasındaki `10 / 12 mm` hava alma vidasını gevşetip el pompasıyla köpüksüz mazot gelene kadar havayı al; gerekirse `17 mm` enjektör somunlarını gevşet.",
          immediateAction:
            "Marşa tek seferde en fazla `10–12 saniye` bas; önce el pompasıyla filtreden hava al.",
        },
      },
    ],
  },

  "q2-aktarma": {
    id: "q2-aktarma",
    step: 2,
    eyebrow: "SORU 2 / 3 • VİTES & ŞAFT AYRIMI",
    question: "Sorun vites geçişinde mi, yoksa hareket hâlinde alttan gelen vuruntuda mı?",
    helper: "Araç hareket edebiliyorsa şaft kontrolü, vites tutmuyorsa debriyaj/halat ayrımı yapılır.",
    options: [
      {
        id: "q2-c1-debriyaj-vites",
        label: "Vitese geçmiyor, debriyaj pedalı yumuşadı veya vites kolu tutmuyor",
        shortTrail: "Vites / debriyaj",
        hint: "Dururken veya yolda vites geçiremiyorsun",
        theme: "blue",
        nextNodeId: "q3-debriyaj-vites",
      },
      {
        id: "q2-c2-saft",
        label:
          'Vitesler geçiyor ama kalkışta alttan "küt" sesi veya 50 km/s üstünde koltuk sarsılıyor',
        shortTrail: "Alttan vuruntu / sarsıntı",
        hint: "Arkadan itişli 2 parçalı şaft veya istavroz belirtisi",
        theme: "blue",
        nextNodeId: "q3-saft",
      },
    ],
  },

  "q3-debriyaj-vites": {
    id: "q3-debriyaj-vites",
    step: 3,
    eyebrow: "SORU 3 / 3 • DEBRİYAJ HİDROLİĞİ vs VİTES HALATI",
    question: "Debriyaj pedalına bastığında pedal nasıl hissediyor?",
    helper: "Pedalın sertliği debriyaj hidroliği ile vites halatı arızasını %100 ayırır.",
    options: [
      {
        id: "q3-c1a-debriyaj",
        label: "Debriyaj pedalı dipte kaldı veya sünger gibi yumuşak — 1. ve geri vitese geçmiyor",
        shortTrail: "Pedal dipte / yumuşak",
        hint: "Motor kapalıyken vites geçiyor ama çalışırken geçmiyor",
        theme: "blue",
        result: {
          arizaSlug: "debriyaj-pedali-dipte-kaldi-vitese-gecmiyor",
          triageLevel: "caution",
          summary:
            "Debriyaj hidroliği eksilmiş, borular hava yapmış veya şanzıman yanındaki `19.05 mm` alt merkez yağ kaçırıyordur. `DOT 4` tamamlayıp iki kişiyle `8 / 10 mm` memeden havayı al.",
          immediateAction:
            "Ön burundaki debriyaj hidrolik kabı seviyesine bak — `DOT 4` boyaya değerse hemen suyla yıka.",
        },
      },
      {
        id: "q3-c1b-vites-halati",
        label: "Debriyaj pedalı normal sertlikte ama vites kolu boşta serbest sallanıyor",
        shortTrail: "Debriyaj sağlam / kol boşta",
        hint: "Bazı vitesler hiç tutmuyor",
        theme: "blue",
        result: {
          arizaSlug: "vites-kolu-bosta-sallaniyor-vites-gecmiyor",
          triageLevel: "caution",
          summary:
            "Şanzıman yanındaki vites halatının plastik burcu kırılmış veya `M10` rot ucu pimden çıkmıştır. Motor kapalıyken yerine oturtup kalın cırt kelepçe veya bağlama teliyle çapraz X kilidi yap.",
          immediateAction:
            "Araç altına girmeden önce motoru **mutlaka kapat**, el frenini çek ve tekerlere takoz koy.",
        },
      },
    ],
  },

  "q3-saft": {
    id: "q3-saft",
    step: 3,
    eyebrow: "SORU 3 / 3 • ŞAFT GÜVENLİK DEĞERLENDİRMESİ",
    question: "Vuruntu ve boşluğun şiddeti nasıl?",
    helper: "Dağılmış istavrozla sürmek şaftın kopmasına ve araç altının parçalanmasına yol açar.",
    options: [
      {
        id: "q3-c2a-saft-hafif",
        label: "Kalkışta hafif vuruntu veya tıkırtı var — araç henüz dağılmış gibi değil",
        shortTrail: "Hafif vuruntu / tıkırtı",
        hint: "Gevşek arka flanş cıvatası veya başlangıç aşamasında istavroz boşluğu",
        theme: "blue",
        result: {
          arizaSlug: "saft-vuruntusu-titreme-cekici-kurali",
          anchor: "adim-1",
          triageLevel: "caution",
          summary:
            "Tekerlere takoz koyup vites boştayken şaftı elle kontrol et; arka flanştaki `4 adet 14 mm` cıvatada gevşeklik varsa sık. Sadece hafif boşluk varsa `40–50 km/s` altında sakin hızla tamirciye git.",
          immediateAction:
            "Motoru kapat, tekerlere takoz koy ve `2 adet 14 mm` anahtarla arka flanşı kontrol et.",
        },
      },
      {
        id: "q3-c2b-saft-dagilmis",
        label: "Şiddetli metalik vuruntu / istavroz dağılmış veya kopacak gibi hissediyor",
        shortTrail: "Şiddetli vuruntu / dağılmış",
        hint: "Yoğun sarsıntı, aşırı boşluk veya düşmüş istavroz kapağı",
        theme: "red",
        result: {
          arizaSlug: "saft-vuruntusu-titreme-cekici-kurali",
          anchor: "adim-4",
          triageLevel: "danger",
          dangerBanner:
            "ASLA SÜRME! İstavroz dağılıp şaft koparsa aracın altını ve şanzımanı parçalar. Kayar kasa veya arka tekeri kaldıran çekici çağır — arka teker yerde çekilecekse mutlaka arka flanşın `4 cıvatasını` söküp şaftı öne + yukarı bağla.",
          summary:
            "Arkadan itişli Kia Besta'da arka teker yerdeyken şaft takılı çekim şanzımanı yakar. Doğru çekici protokolüyle aracı güvenle sanayiye ulaştır.",
          immediateAction:
            "Aracı hemen kenara al, tekrar hareket ettirme ve 4. adımdaki çekici kuralını uygula.",
        },
      },
    ],
  },
};
