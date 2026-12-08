import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ClipboardCheck, GraduationCap, Video } from "lucide-react";
import { KendinYapClient } from "@/components/kendin-yap-client";
import { TEN_CRITICAL_SPARES, TOOL_MODULE_GROUPS } from "@/data/bagaj-listesi";
import { DIY_LESSONS } from "@/data/kendin-yap";
import { DEFAULT_OG_IMAGE, SITE_OG_NAME, SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: `Kendin Yap / Ustadan Öğren — 1994 Kia Besta 2.2 Dizel (${DIY_LESSONS.length} Temel Beceri)`,
  description:
    "1994 Kia Besta 2.2 Dizel (Mazda R2) sahipleri için en az ustaya giderek kendi işini çözme rehberi: mazot filtresi, kızdırma bujisi, radyatör hortumu, termostat, V-kayışı, debriyaj alt merkezi, şaft istavrozu ve stop müşürü değişim adımları ve video çekim listesi.",
  keywords: [
    "Kia Besta kendin yap",
    "Kia Besta bakım rehberi",
    "Kia Besta mazot filtresi nasıl değiştirilir",
    "Kia Besta kızdırma bujisi değişimi",
    "Kia Besta termostat nasıl değiştirilir",
    "Kia Besta V kayışı değişimi",
    "Kia Besta debriyaj alt merkezi hava alma",
    "Kia Besta şaft istavrozu GUMZ-9",
    "Kia Besta stop müşürü değişimi",
    "Mazda R2 bakım aralıkları",
  ],
  alternates: { canonical: "/kendin-yap" },
  openGraph: {
    siteName: SITE_OG_NAME,
    title: "Kendin Yap / Ustadan Öğren — 1994 Kia Besta 2.2 Dizel",
    description:
      `${DIY_LESSONS.length} temel tamiri bir kere ustadan öğrenip videoya çek; kilometre aralıkları, kopyalanabilir parça kodları ve yol kenarı adımlarıyla her şehirde kendi işini kendin çöz.`,
    url: `${SITE_URL}/kendin-yap`,
    type: "website",
    locale: "tr_TR",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kendin Yap / Ustadan Öğren — 1994 Kia Besta 2.2 Dizel",
    description:
      `${DIY_LESSONS.length} temel tamiri bir kere ustadan öğrenip videoya çek; kilometre aralıkları ve yol kenarı adımlarıyla her şehirde kendi işini kendin çöz.`,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function KendinYapPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Kia Besta 2.2 Rehber",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Kendin Yap / Ustadan Öğren",
        item: `${SITE_URL}/kendin-yap`,
      },
    ],
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "1994 Kia Besta 2.2 Dizel — Kendin Yap & Ustadan Öğren Listesi",
    numberOfItems: DIY_LESSONS.length,
    itemListElement: DIY_LESSONS.map((lesson) => ({
      "@type": "ListItem",
      position: lesson.number,
      name: lesson.title,
      url: `${SITE_URL}/kendin-yap#${lesson.id}`,
      description: `${lesson.interval} — ${lesson.whyLearn}`,
    })),
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 print:max-w-none print:space-y-0 print:px-2 print:py-2">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />

      {/* Page Header */}
      <div className="space-y-4 border-b border-[#E8E8E8] pb-6 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8E8] bg-[#F8F9FA] px-3.5 py-1.5 text-xs font-bold text-[#646464] hover:border-[#2A2A2A] hover:bg-white hover:text-[#090C1D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Belirti İndeksine Dön
          </Link>

          <span className="inline-flex rounded-full border-2 border-[#2A2A2A] bg-white px-4 py-1 text-xs font-bold text-[#090C1D]">
            {DIY_LESSONS.length} Temel Beceri • Adım Adım
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD6FE] bg-[#F3F0FF] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.06em] text-[#6647F0]">
          <GraduationCap className="h-3.5 w-3.5 text-[#6647F0]" />
          USTADAN BİR KERE ÖĞREN • KENDİN YAP
        </span>

        <h1 className="font-display text-3xl font-extrabold tracking-[-0.035em] text-[#090C1D] sm:text-4xl">
          En Az Ustaya Giderek Kendi İşini Çözme Rehberi
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[#646464]">
          Her arızada çekici ve işçilik ödemek yerine bu{" "}
          <strong className="font-semibold text-[#090C1D]">
            {DIY_LESSONS.length} temel işlemi
          </strong>{" "}
          bir kere ustadan öğrenip videoya çek. Hangi şehre gidersen git, nerede yolda kalırsan kal
          neyi kaç kilometrede değiştireceğini ve nasıl yapacağını elinin altında tut.
        </p>

        {/* Quick 1-Line Workshop Video Tip */}
        <div className="flex items-start gap-2.5 rounded-[20px] border border-[#BAE6FD] bg-[#EFF8FF] px-4 py-3 text-xs leading-relaxed text-[#0369A1] sm:text-sm">
          <Video className="mt-0.5 h-4 w-4 shrink-0 text-[#0091FF]" />
          <p>
            <strong className="font-bold text-[#090C1D]">Ustaya Eğitim Teklifi Taktiği: </strong>
            Bir bakımda ustana &ldquo;abi ücretin neyse vereyim, şunları yaparken adım adım göster
            telefona çekeyim&rdquo; de. Her kartın içinde ustaya tam olarak neyi sorup çekeceğin
            hazır yazıyor.
          </p>
        </div>
      </div>

      {/* Interactive Filterable 13-Lesson Client */}
      <KendinYapClient />

      {/* Bottom Cross-Link to 10 Critical Spares */}
      <section className="flex flex-col justify-between gap-4 rounded-[22px] border border-[#A7F3D0] bg-[#ECFDF5] p-5 sm:flex-row sm:items-center print:hidden">
        <div className="flex items-start gap-3">
          <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#00C07A]" />
          <div>
            <h2 className="font-display text-base font-extrabold text-[#090C1D]">
              Bu İşlemlerde Gereken {TEN_CRITICAL_SPARES.length} Kritik Parçayı Bagajda Hazır Tut
            </h2>
            <p className="mt-0.5 text-xs leading-relaxed text-[#047857]">
              Birebir kopyalanabilir parça kodları, basılabilir bagaj posteri ve{" "}
              {TOOL_MODULE_GROUPS.length} modüllü takım çantası kontrol listesi.
            </p>
          </div>
        </div>
        <Link
          href="/bagaj-listesi"
          className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border-2 border-[#00C07A] bg-white px-4 py-1.5 text-xs font-bold text-[#047857] transition-colors hover:bg-[#ECFDF5]"
        >
          {TEN_CRITICAL_SPARES.length} Parça Listesini Aç
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </section>
    </div>
  );
}
