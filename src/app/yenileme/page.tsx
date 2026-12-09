import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, GraduationCap, PackageCheck } from "lucide-react";
import { YenilemeClient } from "@/components/yenileme-client";
import { DIY_LESSONS } from "@/data/kendin-yap";
import { MUADIL_PARCALAR } from "@/data/muadil-parcalar";
import { DEFAULT_OG_IMAGE, SITE_OG_NAME, SITE_URL } from "@/data/site";
import { YENILEME_ITEMS } from "@/data/yenileme";

export const metadata: Metadata = {
  title: "Yenileme & Modifikasyon — Motor Boyama, Elektrik & Sensör Rehberi",
  description:
    "1994 Kia Besta 2.2 Dizel (Mazda R2) için külbütör kapağı ve termostat yuvası ısıya dayanıklı sprey boya alternatifleri (Motip, Dupli-Color, Akçalı), soket/ampul revizyonu ve ek sensör dokunuşları.",
  keywords: [
    "Kia Besta modifikasyon",
    "Kia Besta yenileme",
    "külbütör kapağı boyama",
    "ısıya dayanıklı motor sprey boya",
    "Motip 04031",
    "Motip 04032",
    "Dupli-Color Thermo-Spray 690",
    "Akçalı 926",
    "Mazda R2 motor temizlik",
    "Kia Besta elektrik tesisatı",
    "Kia Besta sensör ekleme",
  ],
  alternates: { canonical: "/yenileme" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: `${SITE_URL}/yenileme`,
    siteName: SITE_OG_NAME,
    title: "Yenileme & Modifikasyon — 1994 Kia Besta 2.2 Dizel",
    description:
      "Külbütör kapağı ve termostat yuvası için Türkiye'de bulunan 3 fiyat-performans ısıya dayanıklı sprey boya, güvenli uygulama kuralları ve elektrik/sensör yenileme alanı.",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yenileme & Modifikasyon — 1994 Kia Besta 2.2 Dizel",
    description:
      "Motor üstü ısıya dayanıklı sprey boyalar (Motip, Dupli-Color, Akçalı), güvenli uygulama kuralları ve gelecek elektrik/sensör dokunuşları.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function YenilemePage() {
  const readyCount = YENILEME_ITEMS.filter((i) => i.status === "hazir").length;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Yenileme & Modifikasyon",
        item: `${SITE_URL}/yenileme`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8E8] bg-[#F8F9FA] px-3.5 py-1.5 text-xs font-semibold text-[#646464] hover:border-[#D4D4D4] hover:text-[#090C1D]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Belirtilere Dön
        </Link>

        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#2A2A2A] bg-white px-3.5 py-1 font-mono text-xs font-bold text-[#090C1D]">
          {readyCount} Hazır Rehber • Genişleyebilir Alan
        </span>
      </div>

      {/* Hero */}
      <section className="space-y-3 border-b border-[#E8E8E8] pb-7">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#0F766E]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#16C0A4]" />
          YENİLEME &amp; UFAK DOKUNUŞLAR
        </span>
        <h1 className="font-display text-3xl font-extrabold tracking-[-0.035em] text-[#090C1D] sm:text-5xl">
          Yenileme &amp; Modifikasyon
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[#646464] sm:text-base">
          1994 Kia Besta&apos;nın motor üstünü temiz göstermek, eski soket ve ampul yuvalarını
          toparlamak veya araca ek sensör/gösterge takmak için kısa, net ve motora zarar vermeyen
          uygulama notları.
        </p>
      </section>

      <YenilemeClient />

      {/* Bottom Cross-Links */}
      <section className="grid gap-4 border-t border-[#E8E8E8] pt-8 md:grid-cols-2">
        <Link
          href="/kendin-yap"
          className="group flex items-start justify-between gap-4 rounded-[22px] border border-[#E8E8E8] bg-[#F8F9FA] p-5 transition-colors hover:border-[#0091FF] hover:bg-white"
        >
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#0369A1]">
              <GraduationCap className="h-3.5 w-3.5" />
              KENDİN YAP ({DIY_LESSONS.length} BECERİ)
            </span>
            <p className="font-display text-base font-extrabold text-[#090C1D]">
              Külbütör, Termostat &amp; Bakım Adımları
            </p>
            <p className="text-xs leading-relaxed text-[#646464]">
              Boyama yaparken parçayı sökmek istersen termostat ve bakım adımlarına göz at.
            </p>
          </div>
          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#838383] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0369A1]" />
        </Link>

        <Link
          href="/muadil-parcalar"
          className="group flex items-start justify-between gap-4 rounded-[22px] border border-[#E8E8E8] bg-[#F8F9FA] p-5 transition-colors hover:border-[#00C07A] hover:bg-white"
        >
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#047857]">
              <PackageCheck className="h-3.5 w-3.5" />
              MUADİL PARÇA TABLOSU ({MUADIL_PARCALAR.length} PARÇA)
            </span>
            <p className="font-display text-base font-extrabold text-[#090C1D]">
              OEM &amp; Doğrulanmış Parça Kodları
            </p>
            <p className="text-xs leading-relaxed text-[#646464]">
              Yenileme yaparken değişecek filtre, termostat, sensör ve conta kodlarını kontrol et.
            </p>
          </div>
          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#838383] transition-transform group-hover:translate-x-0.5 group-hover:text-[#047857]" />
        </Link>
      </section>
    </div>
  );
}
