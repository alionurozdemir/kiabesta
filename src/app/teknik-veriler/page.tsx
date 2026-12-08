import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, PackageCheck } from "lucide-react";
import { RichText } from "@/components/rich-text";
import { MUADIL_PARCALAR } from "@/data/muadil-parcalar";
import {
  BOOKLET_PAGE_MAP,
  DEFAULT_OG_IMAGE,
  SITE_OG_NAME,
  SITE_URL,
} from "@/data/site";
import { TECH_SPEC_CARDS, type TechSpecCard } from "@/data/teknik-veriler";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "1994 Kia Besta 2.2 Dizel (Mazda R2) Teknik Veriler, Yağ, Kayış ve PSI",
  description:
    "1994 Kia Besta 2.2 Dizel Mazda R2 motor yağı kapasitesi (15W-40), yağ filtresi (MANN W 811/80, Filtron OP 617, W 1114/80), mazot filtresi (Filtron PP 922), AVX13x1125 kayış, lastik basıncı ve ön düzen (rot) değerleri.",
  keywords: [
    "Kia Besta teknik veriler",
    "Kia Besta motor yağı kapasitesi",
    "Kia Besta lastik basıncı PSI",
    "Kia Besta rot ayarları",
    "Mazda R2 supap ayarı",
    "Kia Besta yağ filtresi",
    "Kia Besta kayış ölçüsü",
  ],
  alternates: { canonical: "/teknik-veriler" },
  openGraph: {
    siteName: SITE_OG_NAME,
    title: "1994 Kia Besta 2.2 Dizel (Mazda R2) Teknik Veriler, Yağ, Kayış ve PSI",
    description:
      "Mazda R2 motor için doğrulanmış yağ kapasiteleri, filtre ve kayış kodları, lastik PSI ve ön düzen (rot) değerleri.",
    url: `${SITE_URL}/teknik-veriler`,
    type: "website",
    locale: "tr_TR",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "1994 Kia Besta 2.2 Dizel (Mazda R2) Teknik Veriler",
    description:
      "Mazda R2 motor için doğrulanmış yağ kapasiteleri, filtre ve kayış kodları, lastik PSI ve ön düzen değerleri.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const CARD_THEME: Record<TechSpecCard["theme"], { dot: string; pill: string }> = {
  violet: { dot: "bg-[#6647F0]", pill: "border-[#DDD6FE] bg-[#F3F0FF] text-[#6647F0]" },
  red: { dot: "bg-[#DC2626]", pill: "border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]" },
  amber: { dot: "bg-[#D97706]", pill: "border-[#FDE68A] bg-[#FFFBEB] text-[#92400E]" },
  teal: { dot: "bg-[#16C0A4]", pill: "border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]" },
  blue: { dot: "bg-[#0091FF]", pill: "border-[#BAE6FD] bg-[#EFF8FF] text-[#0369A1]" },
  emerald: { dot: "bg-[#00C07A]", pill: "border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]" },
};

export default function TeknikVerilerPage() {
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
        name: "Teknik Veriler",
        item: `${SITE_URL}/teknik-veriler`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="flex flex-col justify-between gap-5 border-b border-[#E8E8E8] pb-6 sm:flex-row sm:items-end">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8E8] bg-[#F8F9FA] px-3.5 py-1.5 text-xs font-bold text-[#646464] hover:border-[#2A2A2A] hover:bg-white hover:text-[#090C1D]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Belirti İndeksine Dön
            </Link>
            <span className="inline-flex rounded-full border-2 border-[#2A2A2A] bg-white px-4 py-1 text-xs font-bold text-[#090C1D]">
              Sayfa {BOOKLET_PAGE_MAP.teknikKart}
            </span>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-[#DDD6FE] bg-[#F3F0FF] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.06em] text-[#6647F0]">
            <span className="h-2 w-2 rounded-full bg-[#6647F0]" />
            HIZLI TEKNİK REFERANS KARTI
          </span>

          <h1 className="font-display text-3xl font-extrabold tracking-[-0.035em] text-[#090C1D] sm:text-4xl">
            1994 Kia Besta 2.2 Dizel — Teknik Veriler
          </h1>
          <p className="max-w-2xl text-base text-[#646464]">
            Mazda R2 motor (2184 cc) için servis kataloglarından doğrulanmış sıvı kapasiteleri,
            filtre/termostat kodları, kayış ölçüleri, lastik PSI ve ön düzen ayarları.
          </p>
        </div>

        <div className="relative h-28 w-36 shrink-0 overflow-hidden rounded-2xl border border-[#E8E8E8] bg-white p-2">
          <Image
            src="/images/s06_r2_engine_pump.png"
            alt="Mazda R2 2.2 dizel motor"
            fill
            sizes="144px"
            className="object-contain p-1.5"
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {TECH_SPEC_CARDS.map((card) => {
          const st = CARD_THEME[card.theme];
          return (
            <section
              key={card.id}
              className="rounded-[22px] border border-[#E8E8E8] bg-[#F8F9FA] p-4 sm:p-5"
            >
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.05em]",
                  st.pill
                )}
              >
                <span className={cn("h-2 w-2 rounded-full", st.dot)} />
                {card.title}
              </span>

              <div className="mt-4 overflow-hidden rounded-2xl border border-[#E8E8E8] bg-white">
                <dl className="divide-y divide-[#E8E8E8]">
                  {card.rows.map((row, idx) => (
                    <div
                      key={row.label}
                      className={cn(
                        "grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-12 sm:items-center sm:gap-3",
                        idx % 2 === 1 ? "bg-[#F8F9FA]" : "bg-white"
                      )}
                    >
                      <dt className="text-xs font-bold text-[#090C1D] sm:col-span-4 sm:text-[13px]">
                        {row.label}
                      </dt>
                      <dd className="text-xs leading-relaxed text-[#646464] sm:col-span-8 sm:text-[13px]">
                        <RichText text={row.value} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          );
        })}
      </div>

      <div className="flex flex-col justify-between gap-3 rounded-[22px] border border-[#A7F3D0] bg-[#ECFDF5] p-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-2.5">
          <PackageCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#00C07A]" />
          <div>
            <p className="font-display text-base font-extrabold text-[#090C1D]">
              Tüm {MUADIL_PARCALAR.length} Kalem OEM, Muadil Kodlar ve Ortak Araçlar
            </p>
            <p className="text-xs text-[#047857]">
              Parçacıda tek tıkla kopyalamak ve yanlış parça tuzaklarını görmek için Muadil Parça Tablosunu aç.
            </p>
          </div>
        </div>
        <Link
          href="/muadil-parcalar"
          className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border-2 border-[#00C07A] bg-white px-4 py-1.5 text-xs font-bold text-[#047857] hover:bg-[#ECFDF5]"
        >
          Muadil Tablosunu Aç
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
