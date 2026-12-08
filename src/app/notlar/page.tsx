import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ClipboardCheck,
  NotebookPen,
  PackageCheck,
} from "lucide-react";
import { TEN_CRITICAL_SPARES } from "@/data/bagaj-listesi";
import { SAHA_NOTLARI } from "@/data/kullanici-notlari";
import { MUADIL_PARCALAR } from "@/data/muadil-parcalar";
import { DEFAULT_OG_IMAGE, SITE_OG_NAME, SITE_URL } from "@/data/site";
import { RichText } from "@/components/rich-text";

export const metadata: Metadata = {
  title: "Kia Besta 2.2 Saha ve Araç Teyit Notları",
  description:
    "1994 Kia Besta 2.2 Dizel (Mazda R2) sahipleri için parça almadan önce kontrol edilmesi gereken kritik noktalar ve gerçek saha tecrübeleri.",
  keywords: [
    "Kia Besta saha notları",
    "1994 Kia Besta parça kontrolü",
    "Kia Besta yağ filtresi 65 mm 98 mm",
    "Kia Besta vantilatör kayışı teyit",
    "Kia Besta termostat sökme uyarısı",
  ],
  alternates: { canonical: "/notlar" },
  openGraph: {
    siteName: SITE_OG_NAME,
    title: "Kia Besta 2.2 Saha ve Araç Teyit Notları",
    description:
      "1994 Kia Besta 2.2 Dizel (Mazda R2) için parça almadan önce kontrol edilmesi gereken kritik saha notları.",
    url: `${SITE_URL}/notlar`,
    type: "website",
    locale: "tr_TR",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kia Besta 2.2 Saha ve Araç Teyit Notları",
    description:
      "1994 Kia Besta 2.2 Dizel (Mazda R2) için parça almadan önce kontrol edilmesi gereken kritik saha notları.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function NotlarPage() {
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
        name: "Saha Notları",
        item: `${SITE_URL}/notlar`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="space-y-4 border-b border-[#E8E8E8] pb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8E8] bg-[#F8F9FA] px-3.5 py-1.5 text-xs font-bold text-[#646464] hover:border-[#2A2A2A] hover:bg-white hover:text-[#090C1D]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Belirti İndeksine Dön
        </Link>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD6FE] bg-[#F3F0FF] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.06em] text-[#6647F0]">
            <NotebookPen className="h-3.5 w-3.5" />
            SAHA NOTLARI
          </span>
        </div>

        <h1 className="font-display text-3xl font-extrabold tracking-[-0.035em] text-[#090C1D] sm:text-4xl">
          Parça Almadan Önce Kritik Notlar
        </h1>
        <p className="text-base text-[#646464]">
          30 yıllık 1994 Kia Besta 2.2 (Mazda R2) araçlarda sanayi katalog karmaşasından korunmak
          için derlenen gerçek saha notları.
        </p>
      </div>

      <div className="space-y-4">
        {SAHA_NOTLARI.map((not, i) => (
          <article
            key={not.id}
            className="flex items-start gap-4 rounded-[22px] border border-[#E8E8E8] bg-[#F8F9FA] p-5"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#2A2A2A] bg-white font-display text-base font-extrabold text-[#090C1D]">
              {i + 1}
            </span>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#D4D4D4] bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#2A2A2A]">
                  {not.tag}
                </span>
                <span className="text-xs text-[#838383]">{not.date}</span>
              </div>
              <h2 className="font-display text-lg font-bold text-[#090C1D]">{not.title}</h2>
              <p className="text-sm leading-relaxed text-[#646464]">
                <RichText text={not.body} />
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom Cross-Links */}
      <section aria-label="İlgili rehberler" className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/muadil-parcalar"
          className="group flex flex-col justify-between rounded-[22px] border border-[#E8E8E8] bg-[#F8F9FA] p-5 transition-colors hover:border-[#D97706] hover:bg-white"
        >
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <PackageCheck className="h-4 w-4 text-[#D97706]" />
              <h2 className="font-display text-base font-extrabold text-[#090C1D]">
                Muadil Parça Tablosu
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-[#646464]">
              {MUADIL_PARCALAR.length} parça için doğrulanmış OEM kodları, ortak araçlar ve yanlış
              parça tuzakları.
            </p>
          </div>
          <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#D4D4D4] bg-white px-3.5 py-1 text-xs font-bold text-[#090C1D] group-hover:border-[#D97706] group-hover:text-[#92400E]">
            {MUADIL_PARCALAR.length} Parçayı İncele
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          href="/bagaj-listesi"
          className="group flex flex-col justify-between rounded-[22px] border border-[#E8E8E8] bg-[#F8F9FA] p-5 transition-colors hover:border-[#00C07A] hover:bg-white"
        >
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="h-4 w-4 text-[#00C07A]" />
              <h2 className="font-display text-base font-extrabold text-[#090C1D]">
                Bagaj {TEN_CRITICAL_SPARES.length} Kritik Parça &amp; Takım Listesi
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-[#646464]">
              Yola çıkmadan bagajda hazır bulunması gereken yedek parçalar, poster ve takım
              çantası.
            </p>
          </div>
          <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#D4D4D4] bg-white px-3.5 py-1 text-xs font-bold text-[#090C1D] group-hover:border-[#00C07A] group-hover:text-[#047857]">
            Bagaj Listesini Aç
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
      </section>
    </div>
  );
}
