import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Compass, PackageCheck, Wrench } from "lucide-react";
import { DiagnosticWizard } from "@/components/diagnostic-wizard";
import { ARIZALAR } from "@/data/arizalar";
import { MUADIL_PARCALAR } from "@/data/muadil-parcalar";
import { DEFAULT_OG_IMAGE, SITE_OG_NAME, SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "3 Soruda Arıza Bul — 1994 Kia Besta 2.2 Dizel Teşhis Akışı",
  description:
    "1994 Kia Besta 2.2 Dizel (Mazda R2) için 3 soruda yol kenarı arıza teşhis akışı. Hararet, çalışmama, mazot havası, stop müşürü, debriyaj, vites ve şaft sorunlarını anında tespit et.",
  keywords: [
    "Kia Besta arıza teşhis",
    "Kia Besta 3 soruda arıza bul",
    "1994 Kia Besta arıza",
    "Mazda R2 arıza bulma",
    "Kia Besta yol kenarı yardım",
  ],
  alternates: { canonical: "/ariza-bul" },
  openGraph: {
    siteName: SITE_OG_NAME,
    title: "3 Soruda Arıza Bul — 1994 Kia Besta 2.2 Dizel Teşhis Akışı",
    description:
      "Yolda veya park hâlinde ne olduğunu bilmiyorsan 3 basit soruyu yanıtla, doğrudan doğru çözüm sayfasına ulaş.",
    url: `${SITE_URL}/ariza-bul`,
    type: "website",
    locale: "tr_TR",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "3 Soruda Arıza Bul — 1994 Kia Besta 2.2 Dizel Teşhis Akışı",
    description:
      "Yolda veya park hâlinde ne olduğunu bilmiyorsan 3 basit soruyu yanıtla, doğrudan doğru çözüm sayfasına ulaş.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function ArizaBulPage() {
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
        name: "3 Soruda Arıza Bul",
        item: `${SITE_URL}/ariza-bul`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6">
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
            {ARIZALAR.length} Arıza • 3 Adım
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-[#EFF8FF] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.06em] text-[#0369A1]">
          <Compass className="h-3.5 w-3.5 text-[#0091FF]" />
          YOL KENARI HIZLI TEŞHİS
        </span>

        <h1 className="font-display text-3xl font-extrabold tracking-[-0.035em] text-[#090C1D] sm:text-4xl">
          3 Soruda Arıza Bul
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[#646464]">
          1994 Kia Besta 2.2 Dizel (Mazda R2) için yaşadığın belirtiye göre 3 kısa soruyu yanıtla;
          tehlikeli durumları ayırıp doğrudan ilgili çözüm sayfasına ve doğru adıma ulaş.
        </p>
      </div>

      {/* Interactive 3-Step Wizard */}
      <DiagnosticWizard mode="full" />

      {/* Quick Cross-Links */}
      <section aria-label="Diğer araçlar" className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/#belirti-indeksi"
          className="group flex flex-col justify-between rounded-[22px] border border-[#E8E8E8] bg-[#F8F9FA] p-5 transition-colors hover:border-[#0091FF] hover:bg-white"
        >
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Wrench className="h-4 w-4 text-[#0091FF]" />
              <h2 className="font-display text-base font-extrabold text-[#090C1D]">
                Tüm {ARIZALAR.length} Belirti İndeksi
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-[#646464]">
              Arızanı zaten biliyorsan kelimeyle arayıp doğrudan ilgili sayfayı aç.
            </p>
          </div>
          <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#D4D4D4] bg-white px-3.5 py-1 text-xs font-bold text-[#090C1D] group-hover:border-[#0091FF] group-hover:text-[#0369A1]">
            Belirti Listesine Git
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          href="/muadil-parcalar"
          className="group flex flex-col justify-between rounded-[22px] border border-[#E8E8E8] bg-[#F8F9FA] p-5 transition-colors hover:border-[#00C07A] hover:bg-white"
        >
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <PackageCheck className="h-4 w-4 text-[#00C07A]" />
              <h2 className="font-display text-base font-extrabold text-[#090C1D]">
                Muadil Parça Tablosu
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-[#646464]">
              Parçacıda OEM, MANN/Filtron/GMB/NGK muadil kodlarını ve yanlış parça uyarılarını gör.
            </p>
          </div>
          <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#D4D4D4] bg-white px-3.5 py-1 text-xs font-bold text-[#090C1D] group-hover:border-[#00C07A] group-hover:text-[#047857]">
            {MUADIL_PARCALAR.length} Parça Tablosunu Aç
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
      </section>
    </div>
  );
}
