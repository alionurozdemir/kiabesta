import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Gauge,
  PackageCheck,
  Ruler,
} from "lucide-react";
import { MuadilParcalarClient } from "@/components/muadil-parcalar-client";
import { FITMENT_META, MUADIL_PARCALAR } from "@/data/muadil-parcalar";
import {
  BOOKLET_PAGE_MAP,
  DEFAULT_OG_IMAGE,
  SITE_OG_NAME,
  SITE_URL,
} from "@/data/site";

export const metadata: Metadata = {
  title: "1994 Kia Besta 2.2 Dizel (Mazda R2) Muadil Parça Tablosu",
  description:
    `1994 Kia Besta 2.2 Dizel (Mazda R2 / E2200) için katalog teyitli ${MUADIL_PARCALAR.length} kalem muadil parça tablosu: OEM, MANN, Filtron, GMB, NGK, Valeo, Brembo kodları, ortak araçlar ve yanlış parça uyarıları.`,
  keywords: [
    "Kia Besta muadil parça",
    "1994 Kia Besta parça kodları",
    "Mazda E2200 ortak parça",
    "Kia Besta yağ filtresi W 811/80",
    "Kia Besta termostat WW54EM-88A",
    "Kia Besta devirdaim GWMZ-30A",
    "Kia Besta triger kayışı CT532",
    "Kia Besta debriyaj seti 225 mm 22 diş",
    "Kia Besta fren balatası Akebono",
  ],
  alternates: { canonical: "/muadil-parcalar" },
  openGraph: {
    siteName: SITE_OG_NAME,
    title: "1994 Kia Besta 2.2 Dizel (Mazda R2) Muadil Parça Tablosu",
    description:
      `${MUADIL_PARCALAR.length} kritik parça için doğrulanmış OEM & muadil kodları, ortak araçlar ve sanayide sık yapılan yanlış parça uyarıları.`,
    url: `${SITE_URL}/muadil-parcalar`,
    type: "website",
    locale: "tr_TR",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "1994 Kia Besta 2.2 Dizel (Mazda R2) Muadil Parça Tablosu",
    description:
      `${MUADIL_PARCALAR.length} kritik parça için doğrulanmış OEM & muadil kodları, ortak araçlar ve yanlış parça uyarıları.`,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function MuadilParcalarPage() {
  const birebirCount = MUADIL_PARCALAR.filter((p) => p.fitment === "birebir").length;
  const teyitliCount = MUADIL_PARCALAR.filter((p) => p.fitment === "teyitli").length;
  const trapCount = MUADIL_PARCALAR.filter((p) => Boolean(p.trapWarning)).length;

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
        name: "Muadil Parça Tablosu",
        item: `${SITE_URL}/muadil-parcalar`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Page Header */}
      <div className="space-y-4 border-b border-[#E8E8E8] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8E8] bg-[#F8F9FA] px-3.5 py-1.5 text-xs font-bold text-[#646464] hover:border-[#2A2A2A] hover:bg-white hover:text-[#090C1D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Belirti İndeksine Dön
          </Link>

          <span className="inline-flex rounded-full border-2 border-[#2A2A2A] bg-white px-4 py-1 text-xs font-bold text-[#090C1D]">
            {MUADIL_PARCALAR.length} Doğrulanmış Parça
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.05em] text-[#047857] sm:px-3.5 sm:text-xs sm:tracking-[0.06em]">
          <PackageCheck className="h-3.5 w-3.5 shrink-0 text-[#00C07A]" />
          1994 KIA BESTA 2.2 DİZEL • MAZDA R2 (2184 CC)
        </span>

        <h1 className="font-display text-3xl font-extrabold tracking-[-0.035em] text-[#090C1D] sm:text-4xl">
          Muadil Parça &amp; Ortak Araçlar Tablosu
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[#646464]">
          1994 Kia Besta 2.2 Dizel (Mazda R2 SOHC 8V, arkadan itişli) için katalog ölçüleriyle
          birebir doğrulanmış OEM kodları, Türkiye&apos;de bulunan muadiller, ortak araçlar ve
          sanayide sık karıştırılan yanlış parça uyarıları.
        </p>
      </div>

      {/* 3-Card Fitment Legend (ClickUp Light Cards) */}
      <section aria-label="Uyumluluk etiket açıklamaları" className="grid gap-3 md:grid-cols-3">
        <div className="rounded-[20px] border border-[#E8E8E8] bg-[#F8F9FA] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.04em] text-[#047857]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#00C07A]" />
              {FITMENT_META.birebir.label}
            </span>
            <span className="font-mono text-xs font-bold text-[#090C1D]">{birebirCount} kalem</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#646464]">
            {FITMENT_META.birebir.description}
          </p>
        </div>

        <div className="rounded-[20px] border border-[#E8E8E8] bg-[#F8F9FA] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.04em] text-[#92400E]">
              <Ruler className="h-3.5 w-3.5 text-[#D97706]" />
              {FITMENT_META.teyitli.label}
            </span>
            <span className="font-mono text-xs font-bold text-[#090C1D]">{teyitliCount} kalem</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#646464]">
            {FITMENT_META.teyitli.description}
          </p>
        </div>

        <div className="rounded-[20px] border border-[#FECACA] bg-[#FEF2F2]/70 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FECACA] bg-white px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.04em] text-[#B91C1C]">
              <AlertTriangle className="h-3.5 w-3.5 text-[#DC2626]" />
              Yanlış Parça Uyarısı
            </span>
            <span className="font-mono text-xs font-bold text-[#B91C1C]">{trapCount} tuzak</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#7F1D1D]">
            Parçacının önerdiği şüpheli kodu arama kutusuna yaz: yanlış listede geçiyorsa kırmızı
            uyarıyla anında yakalarsın.
          </p>
        </div>
      </section>

      {/* Interactive Searchable Table & Mobile Cards */}
      <MuadilParcalarClient />

      {/* Bottom Cross-Links */}
      <section aria-label="İlgili rehberler" className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/ariza-bul"
          className="group flex flex-col justify-between rounded-[22px] border border-[#E8E8E8] bg-[#F8F9FA] p-5 transition-colors hover:border-[#0091FF] hover:bg-white"
        >
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-[#0091FF]" />
              <h2 className="font-display text-base font-extrabold text-[#090C1D]">
                3 Soruda Arıza Bul
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-[#646464]">
              Hangi parçanın arızalı olduğundan emin değil misin? 3 soruda belirtini teşhis et.
            </p>
          </div>
          <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#D4D4D4] bg-white px-3.5 py-1 text-xs font-bold text-[#090C1D] group-hover:border-[#0091FF] group-hover:text-[#0369A1]">
            Teşhis Akışını Başlat
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          href="/teknik-veriler"
          className="group flex flex-col justify-between rounded-[22px] border border-[#E8E8E8] bg-[#F8F9FA] p-5 transition-colors hover:border-[#6647F0] hover:bg-white"
        >
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Gauge className="h-4 w-4 text-[#6647F0]" />
              <h2 className="font-display text-base font-extrabold text-[#090C1D]">
                Hızlı Teknik Veriler (Sayfa {BOOKLET_PAGE_MAP.teknikKart})
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-[#646464]">
              Motor yağı kapasitesi, yağ numaraları, lastik PSI ve ön düzen (rot) değerleri.
            </p>
          </div>
          <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#D4D4D4] bg-white px-3.5 py-1 text-xs font-bold text-[#090C1D] group-hover:border-[#6647F0] group-hover:text-[#6647F0]">
            Teknik Verileri Gör
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
      </section>
    </div>
  );
}
