import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, GraduationCap } from "lucide-react";
import { BagajChecklistClient } from "@/components/bagaj-checklist-client";
import {
  TEN_CRITICAL_SPARES,
  TOOL_MODULE_GROUPS,
  WRENCH_MAP,
} from "@/data/bagaj-listesi";
import { DIY_LESSONS } from "@/data/kendin-yap";
import {
  BOOKLET_PAGE_MAP,
  DEFAULT_OG_IMAGE,
  SITE_OG_NAME,
  SITE_URL,
} from "@/data/site";

export const metadata: Metadata = {
  title: `Yolda Bırakmayacak ${TEN_CRITICAL_SPARES.length} Kritik Yedek Parça & Modüler Takım Çantası`,
  description:
    `1994 Kia Besta 2.2 Dizel (Mazda R2) bagajında her zaman bulunması gereken ${TEN_CRITICAL_SPARES.length} kritik yedek parça, birebir OEM/muadil kodları, basılabilir poster ve ${TOOL_MODULE_GROUPS.length} modüllü takım çantası listesi.`,
  keywords: [
    "Kia Besta bagaj yedek parça",
    "Kia Besta 10 kritik parça",
    "1994 Kia Besta parça kodları",
    "Kia Besta V kayışı Gates 6475MC",
    "Kia Besta radyatör hortumu İbraş 20805",
    "Kia Besta termostat WW54EM-88A",
    "Kia Besta şaft istavrozu GUMZ-9",
    "Kia Besta debriyaj alt merkezi ADM53611",
    "Kia Besta kızdırma bujisi NGK Y-701J",
    "Kia Besta takım çantası",
  ],
  alternates: { canonical: "/bagaj-listesi" },
  openGraph: {
    siteName: SITE_OG_NAME,
    title: `Yolda Bırakmayacak ${TEN_CRITICAL_SPARES.length} Kritik Yedek Parça — 1994 Kia Besta 2.2 Dizel`,
    description:
      `Bagajda her zaman bulunması gereken ${TEN_CRITICAL_SPARES.length} kritik parça, tek tıkla kopyalanan birebir kodlar, ustaya söyleyeceğin notlar ve modüler takım çantası.`,
    url: `${SITE_URL}/bagaj-listesi`,
    type: "website",
    locale: "tr_TR",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `Yolda Bırakmayacak ${TEN_CRITICAL_SPARES.length} Kritik Yedek Parça — 1994 Kia Besta 2.2 Dizel`,
    description:
      `Bagajda her zaman bulunması gereken ${TEN_CRITICAL_SPARES.length} kritik parça, birebir kodlar, basılabilir poster ve ${TOOL_MODULE_GROUPS.length} modüllü takım çantası.`,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function BagajListesiPage() {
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
        name: "Bagaj 10 Kritik Parça & Takım Listesi",
        item: `${SITE_URL}/bagaj-listesi`,
      },
    ],
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "1994 Kia Besta 2.2 Dizel — Yolda Bırakmayacak 10 Kritik Yedek Parça",
    numberOfItems: TEN_CRITICAL_SPARES.length,
    itemListElement: TEN_CRITICAL_SPARES.map((item) => ({
      "@type": "ListItem",
      position: item.number,
      name: `${item.title} (${item.subtitle})`,
      description: `${item.copyCodes.map((c) => c.code).join(", ")} — ${item.mechanicNote}`,
    })),
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 print:max-w-none print:space-y-0 print:px-2 print:py-2">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />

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
            {TEN_CRITICAL_SPARES.length} Kritik Parça • Sayfa {BOOKLET_PAGE_MAP.bagajParcalar} –{" "}
            {BOOKLET_PAGE_MAP.bagajTakim}
          </span>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.06em] text-[#047857]">
          <span className="h-2 w-2 rounded-full bg-[#00C07A]" />
          BAGAJ ACİL DURUM KONTROL LİSTESİ
        </span>

        <h1 className="font-display text-3xl font-extrabold tracking-[-0.035em] text-[#090C1D] sm:text-4xl">
          Yolda Bırakmayacak {TEN_CRITICAL_SPARES.length} Kritik Parça &amp; Takım Çantası
        </h1>
        <p className="max-w-3xl text-base text-[#646464]">
          1994 Kia Besta 2.2 Dizel (Mazda R2) için zor bulunan ama yolda bırakan{" "}
          {TEN_CRITICAL_SPARES.length} kritik yedek parça, tek tıkla kopyalanan birebir kodlar,
          basılabilir bagaj posteri ve dağınıklığı önleyen {TOOL_MODULE_GROUPS.length} modüllü takım
          çantası düzeni.
        </p>
      </div>

      {/* Synced 10-Card Showcase + Persistent Detailed Checklist */}
      <BagajChecklistClient />

      {/* 1-Second Metric Wrench Map */}
      <section className="rounded-[22px] border border-[#E8E8E8] bg-[#F8F9FA] p-5 print:hidden">
        <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.07em] text-[#838383]">
          1 SANİYELİK METRİK ANAHTAR HARİTASI — MAZDA R2 MOTOR
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {WRENCH_MAP.map((w) => (
            <div
              key={w.size}
              className="flex flex-col items-center justify-center rounded-2xl border border-[#D4D4D4] bg-white px-3 py-3.5 text-center"
            >
              <span className="font-mono text-base font-bold text-[#090C1D]">{w.size}</span>
              <span className="mt-1 text-[11px] font-semibold text-[#646464]">{w.use}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Cross-Link to Kendin Yap */}
      <section className="flex flex-col justify-between gap-4 rounded-[22px] border border-[#DDD6FE] bg-[#F3F0FF] p-5 sm:flex-row sm:items-center print:hidden">
        <div className="flex items-start gap-3">
          <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[#6647F0]" />
          <div>
            <h2 className="font-display text-base font-extrabold text-[#090C1D]">
              Bu Parçaları Her Seferinde İşçilik Ödemeden Kendin Değiştirmeyi Öğren
            </h2>
            <p className="mt-0.5 text-xs leading-relaxed text-[#646464]">
              {DIY_LESSONS.length} temel işlemin kilometre aralığı, 3–4 adımlık özeti ve ustadan
              öğrenip videoya çekeceğin soru listesi tek sayfada.
            </p>
          </div>
        </div>
        <Link
          href="/kendin-yap"
          className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border-2 border-[#6647F0] bg-white px-4 py-1.5 text-xs font-bold text-[#6647F0] transition-colors hover:bg-[#F3F0FF]"
        >
          Kendin Yap Rehberini Aç
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </section>
    </div>
  );
}
